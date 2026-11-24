# 认证与加密快速上手

**版本:** 1.0.0
**最后更新:** 2025-02-13
**阅读时间:** 约 10 分钟

---

## 概述 {#overview}

Idiomark 实现了一套**自定义认证与加密系统**，核心特性如下：

| 特性 | 实现 |
|----------|----------------|
| **访客模式** | Redis 会话（1 小时 TTL） |
| **认证** | scrypt 密码哈希 + JWT 令牌 |
| **加密** | AES-256-GCM（每用户独立密钥） |
| **MFA** | TOTP（RFC 6238）- 兼容 Google Authenticator |
| **合规** | 从设计上符合 GDPR、BIPA、CCPA |

**关键设计决策：** 每用户独立加密意味着**连我们自己也无法读取用户数据**。

---

## 5 分钟环境搭建

### 1. 克隆并安装

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
pnpm install
```

### 2. 启动服务（Docker）

```bash
docker-compose up -d
# 启动 PostgreSQL（端口 5432）和 Redis（端口 6379）
```

### 3. 初始化数据库

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 4. 启动开发服务器

```bash
# 终端 1：API 服务器（端口 3000）
cd packages/api && pnpm dev

# 终端 2：Web 应用（端口 3001）
cd web && pnpm dev
```

### 5. 验证安装

```bash
# 检查 API 健康状态
curl http://localhost:3000/api/health

# 打开 Web 应用
open http://localhost:3001
```

---

## 核心概念（5 分钟版）

### 访客流程 {#guest-flow}

```
User uploads Idiomark file
    ↓
Guest session created (Redis, 1hr TTL)
    ↓
Personality extracted
    ↓
Results saved to guest session
    ↓
Prompt: "Create account to save"
    ↓
[User clicks signup → Migration]
```

**访客会话**是 Redis 中的临时存储。用户注册时，其数据会被：
1. 迁移至 PostgreSQL
2. 使用用户的个人密钥加密
3. 访客会话过期失效

---

### 认证流程 {#authentication-flow}

```
User enters email/password
    ↓
scrypt verification (N=16384)
    ↓
JWT token generated (30-day expiry)
    ↓
Token stored in httpOnly cookie
    ↓
Subsequent requests verified
```

**要点：**
- 密码使用 **scrypt** 哈希（内存困难型，抗暴力破解）
- JWT 令牌存储在 **httpOnly cookie** 中（XSS 无法窃取）
- 令牌在 **30 天**后过期

---

### 加密流程 {#encryption-flow}

```
User signup
    ↓
Unique 32-byte encryption key generated
    ↓
Key stored in user_encryption_keys table
    ↓
[User creates profile]
    ↓
Personality data encrypted with user's key
    ↓
Only ciphertext stored in database
    ↓
[User logs in later]
    ↓
Data decrypted with user's key
```

**关键：** 每个用户拥有独立密钥。即使是数据库管理员也无法读取人格数据。

---

## 常见操作（可直接复制）

### 创建访客会话

```typescript
// packages/api/src/lib/session-store.ts
import { createGuestSession } from './session-store'

const session = await createGuestSession({
  idiomarkData: { ... },
  results: { ... },
})

// Response:
{
  "id": "guest_abc123...",
  "expiresAt": "2025-02-13T11:00:00.000Z"
}
```

**API 端点：** `POST /api/v1/guest-sessions`

---

### 注册用户

```bash
curl -X POST http://localhost:3000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123",
    "consents": {
      "dataProcessing": true,
      "marketing": false
    }
  }'
```

**响应：**
```json
{
  "userId": "550e8400-...",
  "sessionToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**访客数据交接：** 附带 `Cookie: guest_session_id=<id>` 即可迁移访客数据。

---

### 用户登录

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }'
```

**响应：** 设置 `session_token` cookie（httpOnly）

---

### 创建加密档案

```typescript
// packages/api/src/utils/aes-gcm.ts
import { encrypt, generateKey } from './aes-gcm'

// Get user's encryption key
const userKey = await getUserEncryptionKey(userId)

// Encrypt personality data
const encrypted = encrypt(personalityData, userKey)

// Store in database
await pg.query(
  'INSERT INTO profiles (user_id, personality_encrypted, iv, tag) VALUES ($1, $2, $3, $4)',
  [userId, encrypted.ciphertext, encrypted.iv, encrypted.tag]
)
```

**API 端点：** `POST /api/v1/profiles`（需要认证）

---

### 启用 MFA（TOTP）

```bash
# Step 1: Initiate setup
curl -X POST http://localhost:3000/api/v1/mfa/setup \
  -H "Cookie: session_token=<token>"

# Response: { "token": "verification_token_from_email" }

# Step 2: Complete setup (with TOTP code)
curl -X POST http://localhost:3000/api/v1/mfa/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: session_token=<token>" \
  -d '{
    "token": "verification_token_from_email",
    "code": "123456"
  }'
```

**响应：**
```json
{
  "secret": "encrypted_secret...",
  "uri": "otpauth://totp/...",
  "backupCodes": ["12345678", ...]
}
```

---

## 前端集成

### 使用认证上下文

```typescript
// web/app/page.tsx
'use client'

import { useAuth } from '@/app/providers/auth-provider'

export default function MyPage() {
  const { user, isAuthenticated, isLoading } = useAuth()

  if (isLoading) return <div>...</div>
  if (!isAuthenticated) return <div>Please sign in</div>

  return <div>Welcome, {user.email}</div>
}
```

### 感知认证状态的保存按钮

```typescript
// web/components/playground/save-button.tsx
import { SaveButton } from '@/components/playground/save-button'

<SaveButton
  idiomarkData={myPersonalityData}
  filename="my-profile.idiomark.json"
/>
```

**行为：**
- **访客：** 提示下载 + 创建账户的 CTA
- **已登录：** 保存到加密云存储

---

## 环境变量

**开发环境最低配置：**

```bash
# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=idiomark_protocol
POSTGRES_USER=idiomark_user
POSTGRES_PASSWORD=dev_password_123

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=dev_password_123
REDIS_DB=0

# API
API_PORT=3000
NODE_ENV=development
JWT_SECRET=dev_jwt_secret_minimum_32_characters

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**生成密钥：**

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database password (24+ bytes)
openssl rand -base64 24

# Redis password (24+ bytes)
openssl rand -base64 24
```

---

## 数据库模式

### users {#users}

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  gdpr_consent_at TIMESTAMPTZ,
  marketing_consent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### user_encryption_keys {#user_encryption_keys}

```sql
CREATE TABLE user_encryption_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key TEXT NOT NULL,          -- Base64-encoded 32-byte key
  algorithm VARCHAR(50) NOT NULL DEFAULT 'aes-256-gcm',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### profiles {#profiles}

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  cloud_id VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  idiomark_version VARCHAR(50) NOT NULL,
  personality_encrypted TEXT NOT NULL,  -- AES-256-GCM ciphertext
  iv VARCHAR(255) NOT NULL,               -- Initialization vector
  tag VARCHAR(255) NOT NULL,              -- Authentication tag
  encrypted_at TIMESTAMPTZ NOT NULL,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### user_mfa {#user_mfa}

```sql
CREATE TABLE user_mfa (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  secret_encrypted TEXT NOT NULL,     -- TOTP secret (encrypted)
  uri_encrypted TEXT NOT NULL,        -- otpauth:// URI (encrypted)
  backup_codes_encrypted TEXT,       -- Backup codes (encrypted)
  iv VARCHAR(255) NOT NULL,
  tag VARCHAR(255) NOT NULL,
  verified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## API 端点速查

### 访客会话 {#guest-sessions}

| 方法 | 端点 | 认证 | 说明 |
|--------|----------|------|-------------|
| POST | /api/v1/guest-sessions | ❌ | 创建访客会话 |
| GET | /api/v1/guest-sessions/:id | ❌ | 获取访客会话 |
| PATCH | /api/v1/guest-sessions/:id | ❌ | 更新访客会话 |
| DELETE | /api/v1/guest-sessions/:id | ❌ | 使访客会话过期 |

### 认证 {#authentication-endpoints}

| 方法 | 端点 | 认证 | 说明 |
|--------|----------|------|-------------|
| POST | /api/v1/auth/signup | ❌ | 创建账户 |
| POST | /api/v1/auth/login | ❌ | 登录 |
| POST | /api/v1/auth/logout | ❌ | 登出 |

### 档案 {#profile-endpoints}

| 方法 | 端点 | 认证 | 说明 |
|--------|----------|------|-------------|
| GET | /api/v1/profiles | ✅ | 列出档案 |
| GET | /api/v1/profiles/:id | ✅ | 获取档案（解密） |
| POST | /api/v1/profiles | ✅ | 创建档案（加密） |
| PUT | /api/v1/profiles/:id | ✅ | 更新档案 |
| DELETE | /api/v1/profiles/:id | ✅ | 删除档案 |
| POST | /api/v1/profiles/:id/share | ✅ | 生成分享令牌 |
| GET | /api/v1/profiles/import/:token | ✅ | 导入分享档案 |

### MFA

| 方法 | 端点 | 认证 | 说明 |
|--------|----------|------|-------------|
| GET | /api/v1/mfa/status | ✅ | 检查 MFA 是否启用 |
| POST | /api/v1/mfa/setup | ✅ | 开始 MFA 设置 |
| POST | /api/v1/mfa/enable | ✅ | 完成 MFA 设置 |
| POST | /api/v1/mfa/disable | ✅ | 停用 MFA |
| POST | /api/v1/mfa/verify | ✅ | 校验 TOTP 代码 |

---

## 限流 {#rate-limits}

| 端点 | 限制 | 时间窗口 | 范围 |
|----------|-------|--------|-------|
| POST /auth/signup | 5/小时 | 1 小时 | IP 地址 |
| POST /auth/login | 20/小时 | 1 小时 | IP 地址 |
| POST /guest-sessions | 5/小时 | 1 小时 | IP 地址 |
| PATCH /guest-sessions/:id | 20/小时 | 1 小时 | IP 地址 |

**响应头（触发限流时）：**
```http
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 3
X-RateLimit-Reset: 1739462400
```

---

## 安全检查清单

### 开发环境

- [ ] 已设置环境变量（本地使用 `.env`）
- [ ] PostgreSQL 密码**不是** `dev_password_123`（重新生成）
- [ ] Redis 密码**不是** `dev_password_123`（重新生成）
- [ ] JWT_SECRET **不是** `dev_jwt_secret_...`（重新生成）
- [ ] `NODE_ENV=development`（防止误用生产标志）

### 生产环境

- [ ] `NODE_ENV=production`
- [ ] 数据库密码：24+ 字节随机数据
- [ ] Redis 密码：24+ 字节随机数据
- [ ] JWT_SECRET：32+ 字节随机数据
- [ ] 已启用 HTTPS（SSL/TLS 证书）
- [ ] 防火墙已配置（UFW 或云厂商防火墙）
- [ ] 备份已自动化（每日）
- [ ] 监控已配置（Datadog/NewRelic）
- [ ] 已安装 fail2ban（防暴力破解）
- [ ] CSP 响应头已配置
- [ ] 数据库访问已限制（IP 白名单）

---

## 故障排查 {#troubleshooting}

### "Module not found" 错误

**原因：** 循环依赖

**解决方案：** 使用动态导入
```typescript
// Before
import { encrypt } from './utils/aes-gcm'

// After
const { encrypt } = await import('./utils/aes-gcm')
```

---

### 测试期间出现 "Rate limit exceeded"

**原因：** 测试之间未清空 Redis

**解决方案：**
```typescript
afterEach(async () => {
  await redis.flushall() // Clear all keys
})
```

---

### "Guest session not found" 错误

**原因：** 会话已过期（1 小时 TTL）或 ID 无效

**调试：**
```bash
redis-cli
> GET guest:abc123...
(nil)  # Session doesn't exist
```

---

### "Authentication tag mismatch" 错误

**原因：** 数据被篡改，或加密密钥错误

**调试：**
```typescript
// Verify key retrieval
const userKey = await getUserEncryptionKey(userId)
console.log('Key found:', !!userKey)

// Verify IV format
const ivBuffer = Buffer.from(encrypted.iv, 'base64')
console.log('IV length:', ivBuffer.length) // Should be 12
```

---

## 后续步骤

1. **阅读架构文档** - [完整架构文档](./architecture)
2. **查看 API** - API 参考（尚未发布）
3. **理解安全性** - [安全文档](/SECURITY)
4. **部署** - [部署指南](./deployment)
5. **参与贡献** - [开发者指南](./developer)

---

## 支持

- 📧 **问题反馈：** [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- 💬 **Discord：** `#idiomark` 频道
- 📧 **邮箱：** dev@pcol.org

---

## 变更日志

| 版本 | 日期 | 变更 |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | 初始快速上手指南 |
