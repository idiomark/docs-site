# 认证与加密架构

**版本:** 1.0.0
**最后更新:** 2025-02-13
**状态:** 生产就绪

## 概述 {#overview}

本文档描述 Idiomark 的**自定义认证与加密架构**。我们选择从零构建而非使用托管服务（Clerk、NextAuth.js、Auth0），以获得最大程度的控制权、安全合规性和长期独立性。

### 关键设计决策

| 决策 | 理由 |
|----------|------------|
| **自定义 NextAuth.js v5** | 对会话管理、JWT 实现和 OAuth 集成点的完全控制 |
| **AES-256-GCM 加密** | 行业标准的认证加密；与 Node.js 内置 crypto 兼容（无 libsodium 依赖问题） |
| **每用户独立加密密钥** | 连我们自己也无法读取用户数据；从设计上符合 GDPR/BIPA |
| **访客到用户迁移** | 零门槛启动：用户以访客身份提取人格，随后无缝迁移到付费账户 |
| **Redis 存储访客会话** | 基于 TTL 的快速会话，支持自动过期；与限流兼容 |
| **PostgreSQL 存储持久数据** | ACID 合规、JSON 支持、生态成熟 |

---

## 系统架构 {#system-architecture}

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   Next.js     │  │   Next.js     │  │   Next.js     │       │
│  │   Web App     │  │   Web App     │  │   Web App     │       │
│  │   (Playground) │  │   (Signup)    │  │   (Account)    │       │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘       │
│          │                     │                     │                     │
│          │ useAuth() Hook      │ authConfig          │ useAuth() Hook      │
│          │                     │                     │                     │
└──────────┼─────────────────────┼─────────────────────┼─────────────────────┘
           │                     │                     │
           ▼                     ▼                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        API GATEWAY                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │   Fastify     │  │   Fastify     │  │   Fastify     │  │  Fastify │  │
│  │   /guest/*    │  │   /auth/*     │  │   /profiles/*  │  │  /mfa   │  │
│  │   Routes      │  │   Routes       │  │   Routes       │  │ Routes  │  │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘  └───┬────┘  │
│          │                     │                     │              │        │
│          ▼                     ▼                     ▼              ▼        │
└──────────┼─────────────────────┼─────────────────────┼──────────────┼────────┘
           │                     │                     │              │
           │              ┌─────────────────────────┐       │              │
           │              │  MIDDLEWARE LAYER         │       │              │
           │              │  ┌───────────────────┐ │       │              │
           │              │  │  authenticateToken   │ │       │              │
           │              │  │  guestRateLimit    │ │       │              │
           │              │  └───────────────────┘ │       │              │
           │              └─────────────────────────┘       │              │
           │                                        │              │
┌─────────────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │  PostgreSQL   │  │    Redis      │  │    Redis      │  │PostgreSQL │  │
│  │  - users       │  │ - guest:*    │  │ - rate:*     │  │ - profiles │  │
│  │  - user_mfa    │  │ Sessions     │  │ Rate Limiting │  │ - user_*  │  │
│  │  - profiles    │  │ (1hr TTL)   │  │ (1hr window)  │  │ Tables   │  │
│  └───────────────┘  └──────────────┘  └──────────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 数据流

### 访客流程（未认证）

```
User Uploads Idiomark File
    │
    ▼
┌───────────────────┐
│  Web Playground    │
│  - Guest Session    │
│  - localStorage     │
└────────┬───────────┘
         │
         ▼ POST /api/v1/guest-sessions
┌─────────────────────────────┐
│  Guest Session Middleware     │
│  - Rate Limit Check          │
│  - Create Redis Entry          │
└────────┬────────────────────┘
         │
         ▼ Personality Extraction API
┌──────────────────────────────────┐
│  Core Package                   │
│  - Extract Personality            │
│  - Generate Results             │
└────────┬─────────────────────────┘
         │
         ▼ Save to Guest Session (Redis)
         │
         ▼ Show "Create Account" Prompt
         │
         ▼ User Clicks Signup → Migration Flow
```

### 注册流程（访客交接）

```
User Submits Signup Form
    │
    ▼ POST /api/v1/auth/signup
┌────────────────────────────────┐
│  Signup Handler                 │
│  1. Validate Email/Password     │
│  2. Hash Password (scrypt)       │
│  3. Create User Record           │
│  4. Generate Encryption Key      │
│  ┌─────────────────────────┐    │
│  │  GUEST SESSION HANDOFF  │    │
│  │  5. Check guest_session  │    │
│  │     cookie              │    │
│  │  6. Get guest data from  │    │
│  │     Redis              │    │
│  │  7. Encrypt with user's │    │
│  │     key               │    │
│  │  8. Create profile      │    │
│  │  9. Expire guest sess  │    │
│  └─────────────────────────┘    │
│  10. Generate JWT Token          │
│  11. Set session_cookie          │
└────────┬───────────────────────┘
         │
         ▼ 201 Created + Redirect to /account
```

### 已认证用户流程

```
User Logs In
    │
    ▼ POST /api/v1/auth/login
┌────────────────────────────┐
│  Login Handler               │
│  1. scrypt Verify           │
│  2. Generate JWT Token        │
│  3. Set session_cookie        │
└────────┬────────────────────┘
         │
         ▼ Redirect to /account
         │
    ┌──┴─────────────────────────┐
    │  Authenticated User Session  │
    │  - JWT in httpOnly cookie  │
    │  - /account Settings         │
    │  - /account Billing          │
    │  - Cloud Save Button         │
    └──┬─────────────────────────┘
         │
         ▼ POST /api/v1/profiles (Save to Cloud)
┌───────────────────────────────────────┐
│  Profile Service                          │
│  1. authenticateToken Middleware          │
│  2. Get user's encryption key           │
│  3. AES-256-GCM encrypt personality      │
│  4. Store in PostgreSQL                  │
└─────────────────────────────────────────────┘
```

---

## 安全层级

### 第 1 层：网络安全
- **限流**：基于 IP，按端点区分（Redis INCR）
- **CORS**：针对生产域名配置
- **HTTPonly Cookie**：会话令牌无法通过 XSS 访问
- **Secure 标志**：Cookie 仅通过 HTTPS 发送（生产环境）

### 第 2 层：认证 {#authentication}
- **密码哈希**：scrypt，N=16384，64 字节输出
- **JWT 令牌**：30 天过期，24 小时滚动更新
- **会话管理**：服务端校验，仅使用 httpOnly
- **MFA 支持**：TOTP（RFC 6238）用于两步验证

### 第 3 层：加密
- **算法**：AES-256-GCM（认证加密）
- **密钥管理**：每用户独立密钥（32 字节，随机生成）
- **IV/Nonce**：每次加密使用 96 位随机 IV
- **认证标签**：128 位认证标签（防篡改检测）
- **密钥存储**：密钥加密后存于 PostgreSQL（user_encryption_keys 表）

### 第 4 层：数据保护
- **GDPR 合规**：用户数据加密存储、可导出、可删除
- **BIPA 合规**：生物特征数据加密，同意记录可追溯
- **隐私即设计**：即使是服务器也无法读取人格数据
- **被遗忘权**：DELETE /api/v1/profiles/:id 删除全部数据

---

## 威胁模型 {#threat-model}

| 威胁 | 缓解措施 |
|--------|------------|
| **暴力破解密码** | scrypt 哈希（计算缓慢）、限流（每小时 5 次） |
| **会话劫持** | httpOnly cookie、SameSite=lax、JWT 校验 |
| **XSS 会话窃取** | httpOnly 阻止 JavaScript 访问，令牌短有效期 |
| **CSRF 攻击** | SameSite cookie 属性，状态变更时进行令牌校验 |
| **SQL 注入** | 参数化查询（PostgreSQL $1、$2 等） |
| **数据泄露** | 每用户 AES-256-GCM 加密（数据库被盗 = 无法利用） |
| **内部威胁** | 每用户独立密钥；即使管理员也无法解密用户数据 |
| **重放攻击** | JWT 过期机制，TOTP 时间窗口校验 |
| **中间人攻击** | 仅限 HTTPS，证书固定（生产环境） |

---

## 技术栈

### 前端
- **框架**：Next.js 15+（App Router）
- **UI**：Tailwind CSS + shadcn/ui 组件
- **状态**：React Context（useAuth hook）
- **存储**：localStorage（访客会话）

### 后端
- **运行时**：Node.js 20+
- **框架**：Fastify 4+
- **数据库**：PostgreSQL 16+（通过 @fastify/postgres）
- **缓存**：Redis 7+（通过 ioredis）
- **加密**：Node.js 内置 crypto（无外部依赖）

### 依赖库
```json
{
  "dependencies": {
    "fastify": "^4.0.0",
    "@fastify/jwt": "^7.0.0",
    "@fastify/postgres": "^5.0.0",
    "ioredis": "^5.0.0",
    "next": "^15.0.0",
    "react": "^19.0.0"
  }
}
```

---

## 合规性

### GDPR（通用数据保护条例）
- ✅ **合法依据**：注册时的明确同意（必选复选框）
- ✅ **数据最小化**：仅存储人格数据
- ✅ **访问权**：GET /api/v1/profiles 返回用户数据
- ✅ **可携带权**：随时下载 .idiomark 文件
- ✅ **删除权**：DELETE /api/v1/profiles/:id 删除全部数据
- ✅ **同意追踪**：gdpr_consent_at、marketing_consent_at 时间戳
- ✅ **加密**：AES-256-GCM 提供适当的安全措施

### BIPA（伊利诺伊州生物特征信息隐私法）
- ✅ **书面同意**：注册时的明确复选框
- ✅ **数据保留**：用户可随时删除
- ✅ **加密**：生物特征数据静态加密
- ✅ **不出售**：营销同意为可选项，单独追踪
- ✅ **不披露**：is_public 标志默认为 false

### CCPA（加州消费者隐私法）
- ✅ **知情权**：/account 页面展示所有存储数据
- ✅ **删除权**：提供账户删除选项
- ✅ **选择退出权**：营销同意复选框
- ✅ **不出售**：数据绝不出售给第三方

---

## 相关文档

- **API 参考** - 全部端点与数据模式
- [安全文档](/SECURITY) - 详细的安全分析
- [部署指南](./deployment) - 安装与配置
- [开发者指南](./developer) - 贡献与扩展

---

## 变更日志

| 版本 | 日期 | 变更 |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | 初始自定义认证实现 |
