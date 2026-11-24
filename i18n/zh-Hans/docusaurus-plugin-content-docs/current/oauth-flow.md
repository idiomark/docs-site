# Idiomark OAuth 流程架构

## 目的

Idiomark 为**数字自我主权**而设计 —— 用户通过官方 OAuth 认证提取**他们自己的**个性数据。这不是一个爬取工具。

## 认证模式

### 1. OAuth 2.0（自我主权的推荐方式）

**流程：**
```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│    Idiomark      │         │   Platform   │         │     User    │
│   (Web UI)  │         │   (GitHub,   │         │  (Browser)   │
│             │         │   Twitter,    │         │             │
└──────┬──────┘         │   Reddit...)  │         └──────┬──────┘
       │               └──────┬──────┘               │
       │                      │                       │
   1. Click                     │                  2. Redirect
      "Connect"                      │                  to platform
              │                            │                 login
              ▼                            │
    Generate                       ◄────────────────────────┘
   state+nonce
      & redirect
       to
    platform
       │
       │
    3. Store
     state
   (session)
       │
       │
    4. Redirect
    user with:
    - client_id
    - redirect_uri
    - scope
    - state
       │
       ▼
┌─────────────────────────────────┐
│     User logs in           │
│     & grants permission     │
│     to YOUR OWN account     │
└────────────┬────────────────┘
             │
   5. Platform
    redirects
   back with:
   - code
   - state
             │
             ▼
┌─────────────────────────────────┐
│   Idiomark receives callback      │
│   - Verify state           │
│   - Exchange code for token │
│   - Store token securely    │
└────────────┬────────────────┘
             │
   6. Use token
   to fetch
   AUTHENTICATED
   USER'S OWN
   DATA
```

**要点：**
- 用户授权访问的是**他们自己的账户**
- Token 仅授权访问**已认证用户本人的数据**
- Idiomark 无法获取其他用户的数据
- 授权范围（scope）是显式声明的（如 `read:org`、`read:user`）

---

### 2. Bot Token（Discord、Slack、Telegram）

**模式：**
```
User creates bot on platform → Gets bot token → Invites bot to THEIR servers
```

**访问范围：**
- Bot 只能访问**被邀请加入的服务器/频道**
- Bot 无法访问未被邀请的服务器
- Bot 仅能看到上述服务器中的消息

**安全性：**
- Bot token 必须作为**服务端机密**保存（绝不出现在客户端代码中）
- 用户必须亲自邀请 bot（Idiomark 不能自动邀请）

---

### 3. 本地文件导入（Signal、WhatsApp）

**模式：**
```
User exports data from platform → Uploads .idiomark/.db file → Parser reads local file
```

**访问范围：**
- 仅读取**用户本地导出的文件**
- 无需 API 访问
- 文件由用户显式提供

**安全性：**
- 处理**仅在客户端进行**
- 不向外部服务器发送任何数据
- 解析完成后文件即被丢弃

---

### 4. Session Cookie / 爬取（TikTok、Behance）

**模式：**
```
User provides session cookies → Scrapes public profile → Fragile, may violate ToS
```

**访问范围：**
- 仅限**公开数据**（任何人都能看到的内容）
- 脆弱（cookie 会过期，平台会封锁爬虫）
- 可能违反平台服务条款

**免责声明：**
- 不建议用于正式用途
- 仅在没有官方 API 时使用
- 在 UI 中明确标注为"爬取"

---

## 实施清单

### 每个 OAuth 适配器

- [ ] 在平台开发者门户注册 OAuth 应用
- [ ] 设置重定向 URI：`https://your-domain.com/api/oauth/callback/{platform}`
- [ ] 将 `client_id` 和 `client_secret` 存入环境变量
- [ ] 实现 state 参数以防止 CSRF
- [ ] 安全存储 access token（httpOnly cookie 或加密数据库）
- [ ] 支持 refresh token（如果平台提供）
- [ ] 优雅处理 token 过期
- [ ] 提供"断开连接"按钮以撤销授权

### 安全要求

- **绝不**将 token 存入 localStorage（易受 XSS 攻击）
- **绝不**在客户端代码中暴露 `client_secret`
- OAuth 回调**始终**使用 HTTPS
- 回调时**始终**校验 state 参数
- 公共客户端**始终**使用 PKCE（Proof Key for Code Exchange）

---

## 各平台 OAuth 地址

### GitHub
- **认证 URL：** `https://github.com/login/oauth/authorize`
- **Token URL：** `https://github.com/login/oauth/access_token`
- **Scopes：** `read:user`、`read:org`、`repo`（仅私有仓库）
- **文档：** https://docs.github.com/en/apps/oauth-apps

### Twitter/X
- **认证 URL：** `https://twitter.com/i/oauth2/authorize`
- **Token URL：** `https://api.twitter.com/2/oauth2/token`
- **Scopes：** `tweet.read`、`users.read`、`like.read`
- **文档：** https://developer.twitter.com/en/docs/authentication/oauth-2-0

### Reddit
- **认证 URL：** `https://www.reddit.com/api/v1/authorize`
- **Token URL：** `https://www.reddit.com/api/v1/access_token`
- **Scopes：** `read`、`identity`、`history`、`subscribe`
- **文档：** https://github.com/reddit-archive/reddit/wiki/OAuth2

### Discord
- **认证 URL：** `https://discord.com/oauth2/authorize`
- **Token URL：** `https://discord.com/api/oauth2/token`
- **Scopes：** Bot 专属（`identify`、`guilds`、`messages.read`）
- **文档：** https://discord.com/developers/docs/topics/oauth2

---

## 示例：回调处理器（Next.js App Router）

```typescript
// app/api/oauth/callback/[platform]/route.ts

import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { platform: string } }
) {
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const error = searchParams.get('error')

  // Handle errors
  if (error) {
    return NextResponse.redirect(
      `/extract?error=${encodeURIComponent(error)}`
    )
  }

  // Verify state (CSRF protection)
  const savedState = await getStoredState(state)
  if (!savedState) {
    return NextResponse.redirect('/extract?error=invalid_state')
  }

  // Exchange code for token
  const token = await exchangeCodeForToken(params.platform, code)

  // Store token securely (httpOnly cookie)
  const response = NextResponse.redirect('/extract')
  response.cookies.set(`idiomark_${params.platform}_token`, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: '/'
  })

  return response
}
```

---

## Token 存储策略

### 推荐：服务端会话

```
┌─────────────────────────────────────┐
│  OAuth Callback                 │
│  - Exchange code for token       │
│  - Create encrypted session       │
│  - Return httpOnly cookie        │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Subsequent API Requests         │
│  - Cookie sent automatically    │
│  - Server decrypts session      │
│  - Server makes API call       │
│  - Returns data to client      │
└─────────────────────────────────────┘
```

### 不推荐：客户端存储

```
❌ localStorage - Vulnerable to XSS
❌ sessionStorage - Vulnerable to XSS
❌ URL params - Logged in access logs
```

---

## 隐私与伦理声明

**Idiomark 的设计用途：**
- ✅ 用户提取**他们自己的**数字足迹
- ✅ 创建可移植的个性档案
- ✅ 对个人数据的自我主权

**Idiomark 不用于：**
- ❌ 爬取他人的公开数据
- ❌ 监控或背景调查
- ❌ 未经同意访问私人数据
- ❌ 竞争情报

**用户必须：**
- 仅从自己拥有的账户提取数据
- 对所访问的数据拥有明确许可
- 遵守平台服务条款
- 遵守数据保护法律（GDPR、CCPA）

---

*最后更新：2025-02-12*
