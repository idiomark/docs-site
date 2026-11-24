# Idiomark Cloud - API 集成

前端如何连接后端 API。

## 架构

```
┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │
│  (Next.js)      │     │   (Fastify)     │
└─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │     │   PostgreSQL    │
│   (Chrome/FF)   │────▶│   Database      │
└─────────────────┘     └─────────────────┘
```

## 身份验证流程 {#authentication-flow}

### 首次注册

```
1. 用户点击适配器按钮
2. 前端调用 /api/v1/auth/adapter-signup
3. 后端生成 Ed25519 密钥对
4. 私钥仅返回一次给前端
5. 用户通过 OAuth 提供方完成身份验证
6. 后端存储公钥、用户 ID 和提供方
7. 签发 JWT 令牌
```

### 老用户登录

```
1. 用户点击适配器按钮
2. 前端向 /api/v1/auth/challenge 请求挑战
3. 后端返回随机挑战字符串
4. 前端使用保存的私钥对挑战进行签名
5. 前端将签名发送到 /api/v1/auth/verify-challenge
6. 后端对照公钥验证签名
7. 签发 JWT 令牌
```

## API 端点 {#api-endpoints}

### 身份验证

| 端点 | 方法 | 描述 |
|----------|--------|-------------|
| `/api/v1/auth/adapter-signup` | POST | 通过 OAuth 创建账号 |
| `/api/v1/auth/challenge` | POST | 获取用于签名的挑战 |
| `/api/v1/auth/verify-challenge` | POST | 验证已签名的挑战 |
| `/api/v1/auth/me` | GET | 获取当前用户信息 |
| `/api/v1/auth/logout` | POST | 结束会话 |

### 画像

| 端点 | 方法 | 描述 |
|----------|--------|-------------|
| `/api/v1/profiles` | GET | 列出用户的画像 |
| `/api/v1/profiles` | POST | 创建新画像 |
| `/api/v1/profiles/:id` | GET | 获取特定画像 |
| `/api/v1/profiles/:id` | PUT | 更新画像 |
| `/api/v1/profiles/:id` | DELETE | 删除画像 |
| `/api/v1/profiles/:id/share` | POST | 生成分享令牌 |

## 请求/响应示例

### 注册

**请求：**
```http
POST /api/v1/auth/adapter-signup
Content-Type: application/json

{
  "provider": "github",
  "code": "abc123-oauth-code"
}
```

**响应：**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "profile": {
      "id": "user_abc123",
      "identity": {
        "publicKey": "MCowBQYDK2VwAyEA...",
        "privateKey": "MC4CAQAwBQYDK2VwBS..."  // ONLY on signup!
      }
    },
    "isNewUser": true
  }
}
```

### 挑战

**请求：**
```http
POST /api/v1/auth/challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA..."
}
```

**响应：**
```json
{
  "challenge": "idiomark-challenge-1234567890-abc-xyz"
}
```

### 验证挑战

**请求：**
```http
POST /api/v1/auth/verify-challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA...",
  "signature": "signature-base64-string"
}
```

**响应：**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

## 错误处理

所有错误遵循以下格式：

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

常见错误代码：

| 代码 | 描述 |
|------|-------------|
| `INVALID_PROVIDER` | 不支持该 OAuth 提供方 |
| `INVALID_CODE` | OAuth 代码无效或已过期 |
| `CHALLENGE_EXPIRED` | 挑战已过期 |
| `INVALID_SIGNATURE` | 签名验证失败 |
| `USER_NOT_FOUND` | 公钥未关联任何用户 |

## 令牌使用

在 Authorization 请求头中包含 JWT：

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

令牌 7 天后过期。通过挑战流程重新认证以刷新。
