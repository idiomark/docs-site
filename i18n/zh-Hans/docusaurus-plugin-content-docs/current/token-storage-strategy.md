# 令牌存储策略

**日期：** 2026-02-12
**状态：** 技术规范
**适用范围：** Idiomark Connect、适配器、Web 应用

## 摘要

本文档定义了 Idiomark 应用的令牌存储策略。推荐方案是**混合模型**：后端使用安全存储，前端使用短生命周期的会话令牌。

**核心原则：** 绝不将长期有效的访问令牌或刷新令牌存入浏览器 localStorage。把后端当作安全的令牌保险库。

---

## 威胁模型

### 我们防范的威胁

| 威胁 | 描述 | 风险等级 |
|--------|-------------|------------|
| **XSS 攻击** | 恶意脚本读取 localStorage | 高 |
| **CSRF 攻击** | 跨站请求伪造 | 中 |
| **物理设备失窃** | 设备被未经授权访问 | 中 |
| **MITM 攻击** | 网络中间人拦截（HTTPS 可缓解） | 低 |
| **内部威胁** | 被策反的员工/管理员 | 低 |

### 我们保护的对象

- **平台 OAuth 令牌**（Twitter、GitHub、Discord 等）
- **Idiomark Connect API 密钥**
- 用于长期访问的**刷新令牌**
- **用户认证会话**

---

## 对比：localStorage vs. 后端存储

### localStorage / sessionStorage

#### 优点
- 实现简单
- 无需后端基础设施
- 降低服务器负载
- 读写速度快

#### 缺点
- **任何 JavaScript 都能访问**（XSS 漏洞）
- 无法自动过期（需要手动清理）
- 默认不加密
- 跨子域共享（可能泄漏）
- 无法集中吊销
- 容量仅约 5-10MB

### 安全的后端存储

#### 优点
- **可防 XSS**（JavaScript 无法访问）
- 具备集中吊销能力
- 可实现静态加密
- 具备审计日志能力
- 支持安全的令牌轮换
- 跨设备可用

#### 缺点
- 需要额外的基础设施
- 令牌操作增加延迟
- 实现更复杂
- 需要安全的会话管理

---

## 推荐策略：混合方案

### 架构

```
┌─────────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────┐      ┌─────────────────┐                       │
│  │   Frontend      │      │  httpOnly Cookie │                       │
│  │   (Next.js)     │◄────►│  (Session Token) │                       │
│  │                 │      │  - 15 min TTL    │                       │
│  │  No sensitive   │      │  - HttpOnly      │                       │
│  │  tokens stored  │      │  - Secure        │                       │
│  │  in memory only │      │  - SameSite      │                       │
│  └────────┬────────┘      └─────────────────┘                       │
│           │                                                        │
└───────────┼────────────────────────────────────────────────────────┘
            │ HTTPS
            │
┌───────────┼────────────────────────────────────────────────────────┐
│           │              BACKEND (Token Vault)                       │
├───────────┼────────────────────────────────────────────────────────┤
│           ▼                                                        │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Secure Storage                             │   │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │   │
│  │  │ Platform    │ │ Platform    │ │ Idiomark Connect         │   │   │
│  │  │ Tokens      │ │ Refresh     │ │ API Keys            │   │   │
│  │  │ (encrypted) │ │ Tokens      │ │ (encrypted)         │   │   │
│  │  └─────────────┘ └─────────────┘ └─────────────────────┘   │   │
│  │                                                             │   │
│  │  - Encryption at rest (AES-256)                             │   │
│  │  - Token rotation on refresh                               │   │
│  │  - Centralized revocation                                   │   │
│  │  - Audit logging                                            │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Token Proxy Layer                           │   │
│  │  GET  /api/tokens/:platform   → Returns proxied request      │   │
│  │  POST /api/tokens/:platform  → Stores new token             │   │
│  │  DEL  /api/tokens/:platform  → Revokes token                │   │
│  └─────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────┘
```

### 令牌类型与存储位置

| 令牌类型 | 存储位置 | TTL | 轮换策略 |
|------------|------------------|-----|-------------------|
| **访问令牌**（平台） | 后端加密存储 | 1-2 小时 | 使用刷新令牌自动刷新 |
| **刷新令牌**（平台） | 后端加密存储 | 30-90 天 | 使用时轮换 |
| **API 密钥**（Idiomark） | 后端加密存储 | 不过期 | 手动轮换 |
| **会话令牌**（用户认证） | httpOnly cookie | 15 分钟 | 有活动时刷新 |
| **CSRF 令牌** | 服务器端校验器 | 每个会话 | 敏感操作时重新生成 |

---

## 实施指南

### 1. 前端（浏览器）

```typescript
// ✅ 正确做法：不存储敏感令牌
// 会话由 httpOnly cookie 处理
const response = await fetch('/api/extract', {
  method: 'POST',
  credentials: 'include', // 发送会话 cookie
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ platform: 'twitter', username })
})

// ❌ 错误做法：绝对不要这样写
localStorage.setItem('twitter_token', token)
localStorage.setItem('api_key', apiKey)
```

### 2. 后端（令牌保险库）

```typescript
// 安全令牌存储接口
interface TokenVault {
  // 存储加密令牌
  store(userId: string, platform: string, token: OAuthToken): Promise<void>

  // 取回令牌用于 API 代理
  retrieve(userId: string, platform: string): Promise<OAuthToken | null>

  // 吊销用户的全部令牌
  revokeAll(userId: string): Promise<void>

  // 轮换刷新令牌
  rotateRefreshToken(userId: string, platform: string): Promise<string>
}

// 静态加密
class EncryptedTokenVault implements TokenVault {
  private encryptionKey: Buffer

  async store(userId: string, platform: string, token: OAuthToken) {
    const encrypted = await this.encrypt(token)
    await db.tokens.create({
      userId,
      platform,
      accessToken: encrypted.accessToken,
      refreshToken: encrypted.refreshToken,
      expiresAt: token.expiresAt
    })
  }
}
```

### 3. 令牌代理模式

```typescript
// 前端通过我们的后端请求数据
// 后端将存储的令牌附加到出站请求上
app.get('/api/proxy/twitter/user', async (req, res) => {
  const userId = req.session.userId

  // 取回存储的令牌
  const token = await tokenVault.retrieve(userId, 'twitter')
  if (!token) {
    return res.status(401).json({ error: 'Not connected' })
  }

  // 携带令牌请求 Twitter
  const twitterResponse = await fetch('https://api.twitter.com/2/users/me', {
    headers: { Authorization: `Bearer ${token.accessToken}` }
  })

  return res.json(await twitterResponse.json())
})
```

### 4. 会话管理

```typescript
// httpOnly cookie 配置
app.use(session({
  store: RedisStore({ client: redisClient }),
  secret: process.env.SESSION_SECRET,
  cookie: {
    httpOnly: true,      // JavaScript 不可访问
    secure: true,        // 仅限 HTTPS
    sameSite: 'strict',  // CSRF 防护
    maxAge: 15 * 60 * 1000, // 15 分钟
    path: '/'
  },
  rolling: true,         // 有活动时重置过期时间
  resave: false,
  saveUninitialized: false
}))
```

---

## 安全清单

### 开发阶段
- [ ] localStorage 或 sessionStorage 中不存任何访问令牌
- [ ] URL 或查询参数中不携带令牌
- [ ] 会话 cookie 为 httpOnly 且 secure
- [ ] 状态变更操作携带 CSRF 令牌
- [ ] 生产环境强制 HTTPS

### 后端阶段
- [ ] 令牌静态加密（AES-256 或更强）
- [ ] 数据库凭据与应用凭据分离
- [ ] 已实现令牌轮换
- [ ] 提供集中吊销端点
- [ ] 令牌操作有审计日志

### OAuth 流程
- [ ] 使用 PKCE（Proof Key for Code Exchange）
- [ ] 使用 state 参数防止 CSRF
- [ ] 校验 redirect_uri
- [ ] 使用安全随机的重定向 URL
- [ ] 授权码短生命周期

---

## 各平台注意事项

### Twitter/X
- 访问令牌：2 小时
- 需要刷新令牌轮换
- API v2 有额外的安全要求

### GitHub
- 访问令牌：吊销前一直有效（不会自动过期）
- 存入后端并设置手动过期（建议 30 天）
- 支持令牌 scope

### Discord
- 访问令牌：约 7 天
- 刷新令牌：30 天
- 机器人应用需要存储 webhook 令牌

---

## 迁移路径

### 现状（如果正在使用 localStorage）
1. **立即**：添加后端令牌存储端点
2. **迁移**：将现有令牌批量迁移到后端
3. **弃用**：为 localStorage 访问添加警告
4. **移除**：删除 localStorage 令牌处理逻辑

### 时间线
| 阶段 | 周期 | 行动 |
|-------|----------|--------|
| 1 | 立即 | 构建后端令牌保险库 |
| 2 | 1 周 | 实现基于后端存储的 OAuth 流程 |
| 3 | 2 周 | 迁移现有用户 |
| 4 | 1 个月 | 弃用 localStorage 模式 |
| 5 | 2 个月 | 移除 localStorage 代码路径 |

---

## 对 Idiomark Connect 的建议

### 核心原则
> **"浏览器是不可信环境。所有敏感凭据必须存放在服务端，前端只持有短生命周期的会话标识符。"**

### 实施优先级
1. **阶段 1**（MVP）：后端令牌保险库 + httpOnly 会话
2. **阶段 2**：令牌轮换与集中吊销
3. **阶段 3**：多设备同步 + 加密备份
4. **阶段 4**：面向企业的硬件安全模块（HSM）

### localStorage 的可接受用例
| 数据类型 | localStorage 可以吗？ | 说明 |
|-----------|------------------|-------|
| 会话 ID（令牌引用） | ✅ 可以 | 仅限非敏感引用 |
| 用户偏好 | ✅ 可以 | 非敏感设置 |
| UI 状态 | ✅ 可以 | 临时 UI 状态 |
| 访问令牌 | ❌ 不行 | 用后端 |
| 刷新令牌 | ❌ 不行 | 用后端 |
| API 密钥 | ❌ 不行 | 用后端 |
| 密码 | ❌ 不行 | 永远不要存储 |

---

## 参考资料

- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [MDN: Web Storage API security considerations](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Stop using JWT for sessions](https://joeprevite.com/stop-using-jwt-for-sessions)

---

*文档版本：1.0*
*最后更新：2026-02-12*
