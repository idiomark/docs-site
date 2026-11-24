# 认证与加密开发者指南

**版本:** 1.0.0
**最后更新:** 2025-02-13
**目标读者:** 贡献者、维护者

---

## 贡献指南 {#contributing-guidelines}

### 代码审查流程 {#code-review-process}

所有涉及认证/加密代码的变更都需要：

1. **安全审查**（自动：security reviewer）
2. **规范符合性检查**（自动：spec reviewer）
3. **实现审查**（维护者批准）

### PR 检查清单

- [ ] 测试已添加/更新（要求 100% 覆盖率）
- [ ] 文档已更新
- [ ] 已评估安全影响
- [ ] 迁移已包含（如涉及 schema 变更）
- [ ] 向后兼容性已验证（除非是主版本）

---

## 项目结构 {#project-structure}

```
packages/api/src/
├── lib/                      # Core libraries
│   ├── crypto.ts              # Password hashing (scrypt)
│   ├── session-store.ts        # Guest session CRUD (Redis)
│   ├── totp.ts                # TOTP generation/verification
│   └── user-store.ts          # User CRUD (PostgreSQL)
│
├── middleware/                 # Request middleware
│   ├── auth.middleware.ts     # JWT verification
│   └── guest-rate-limit.ts    # Rate limiting (Redis INCR)
│
├── routes/                     # API endpoints
│   └── api/
│       ├── auth/
│       │   ├── signup.ts      # User registration
│       │   ├── login.ts       # User login
│       │   └── logout.ts      # User logout
│       └── guest-session.ts  # Guest sessions
│
├── services/                   # Business logic
│   └── profile-encrypted.service.ts  # Encrypted profile CRUD
│
├── utils/                      # Utilities
│   ├── aes-gcm.ts            # AES-256-GCM encryption
│   └── encryption.ts         # Legacy libsodium (deprecated)
│
└── __tests__/                  # Test suites
    ├── utils/aes-gcm.test.ts
    ├── middleware/guest-rate-limit.test.ts
    └── api/...

web/
├── app/
│   ├── account/page.tsx       # Settings & Billing
│   ├── signup/page.tsx        # User registration
│   └── providers/
│       └── auth-provider.tsx  # Auth context & hooks
│
└── components/
    └── playground/
        └── save-button.tsx    # Auth-aware save component
```

---

## 核心概念 {#core-concepts}

### 访客会话生命周期 {#guest-session-lifecycle}

```typescript
// 1. Create guest session
const session = await createGuestSession({
  idiomarkData: myPersonalityData,
  results: extractionResults,
})

// 2. Update during usage
await updateGuestSession(session.id, {
  results: newResults,
})

// 3. Migrate to user account (on signup)
const user = await createUser(email, passwordHash, consents)
const migrated = await saveMigratedData(user.id, {
  idiomarkData: session.idiomarkData,
  results: session.results,
})
await expireGuestSession(session.id)

// 4. Session auto-expires after 1 hour (Redis TTL)
```

**要点：**
- 会话存储在 Redis 中（而非数据库）
- 1 小时 TTL，自动过期
- 用户注册时迁移至 PostgreSQL
- 迁移过程中使用用户密钥加密数据

---

### 用户认证流程 {#user-authentication-flow}

```typescript
// 1. User signs up
const { userId, sessionToken } = await signup(email, password, consents)

// 2. JWT stored in httpOnly cookie
reply.cookie('session_token', sessionToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60, // 7 days
})

// 3. Subsequent requests verified by middleware
fastify.addHook('onRequest', authenticateToken)

// 4. Protected routes access user
const { userId } = request.user
```

**要点：**
- 密码使用 scrypt 哈希（N=16384）
- JWT 令牌 30 天后过期
- httpOnly 阻止 XSS 访问
- SameSite=lax 防止 CSRF

---

### 每用户加密 {#per-user-encryption}

```typescript
// 1. User signup generates unique encryption key
const encryptionKey = generateEncryptionKey() // 32 random bytes
await pg.query(
  'INSERT INTO user_encryption_keys (user_id, key, algorithm) VALUES ($1, $2, $3)',
  [user.id, encryptionKey, 'aes-256-gcm']
)

// 2. Profile data encrypted with user's key
const encrypted = encrypt(personalityData, userKey)
await pg.query(
  'INSERT INTO profiles (user_id, personality_encrypted, iv, tag) VALUES ($1, $2, $3, $4)',
  [userId, encrypted.ciphertext, encrypted.iv, encrypted.tag]
)

// 3. Data decrypted on access (only for user)
const userKey = await getUserEncryptionKey(userId)
const decrypted = decrypt({ iv, ciphertext, tag }, userKey)
```

**要点：**
- 每个用户拥有独立的 32 字节密钥
- 即使管理员也无法解密用户数据
- AES-256-GCM 提供认证加密
- 密钥存储在独立表中（user_encryption_keys）

---

## 常见任务 {#common-tasks}

### 添加新的 API 端点

**文件：** `packages/api/src/routes/feature/`

```typescript
// routes/feature/routes.ts
import { FastifyInstance } from 'fastify'
import { authenticateToken } from '../../middleware/auth.middleware'

export async function featureRoutes(fastify: FastifyInstance) {
  // Require authentication
  fastify.addHook('onRequest', authenticateToken)

  // GET /feature
  fastify.get('/', async (request, reply) => {
    const { userId } = request as any).user

    // Business logic here
    const data = await getFeatureData(userId)

    reply.send(data)
  })
}
```

**在主服务器中注册：**

```typescript
// server.ts
import { featureRoutes } from './routes/feature/routes'

async function startServer() {
  await fastify.register(featureRoutes)
}
```

---

### 添加限流

**文件：** `packages/api/src/middleware/feature-rate-limit.ts`

```typescript
import type { Context } from 'fastify'

interface RateLimitConfig {
  endpoint: string
  limit: number
  window: number // seconds
}

export async function featureRateLimit(
  config: RateLimitConfig
) {
  return async (request: any, reply: any) => {
    const redis = request.server.redis
    const ip = request.ip

    const key = `rate:${config.endpoint}:${ip}`
    const result = await redis.incr(key)

    if (result === 1) {
      await redis.expire(key, config.window)
    }

    reply.header('X-RateLimit-Limit', config.limit.toString())
    reply.header('X-RateLimit-Remaining', Math.max(0, config.limit - result).toString())
    reply.header('X-RateLimit-Reset', (Date.now() + config.window * 1000).toString())

    if (result > config.limit) {
      return reply.status(429).send({
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please try again later.',
        retryAfter: config.window,
      })
    }
  }
}
```

**用法：**

```typescript
import { featureRateLimit } from '../../middleware/feature-rate-limit'

export async function featureRoutes(fastify: FastifyInstance) {
  fastify.addHook('onRequest', featureRateLimit({
    endpoint: 'feature',
    limit: 100,
    window: 3600, // 1 hour
  }))

  // ... routes
}
```

---

### 添加数据库迁移

**文件：** `packages/api/src/db/migrations/002_feature.sql`

```sql
-- Migration: Add feature columns
-- Author: Your Name <you@example.com>
-- Date: 2025-02-13

-- Add new table
CREATE TABLE IF NOT EXISTS user_features (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  feature_key VARCHAR(100) NOT NULL,
  feature_value TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, feature_key)
);

-- Create index
CREATE INDEX IF NOT EXISTS idx_user_features_user_id ON user_features(user_id);
```

**执行迁移：**

```bash
cd packages/api
pnpm db:migrate
```

**回滚（如需要）：**

```sql
DROP TABLE IF EXISTS user_features CASCADE;
```

---

### 扩展认证提供者（Auth Provider）

**文件：** `web/app/providers/auth-provider.tsx`

```typescript
// Add new function to context
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

// Add new capability
const loginWithMFA = async (email: string, password: string, code: string) => {
  setIsLoading(true)
  setError(null)

  try {
    const response = await fetch(`${authConfig.endpoints.login}/mfa`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password, code }),
    })

    if (!response.ok) {
      throw new Error(await response.json().error)
    }

    // Update state...
  } catch (err: any) {
    setError(err.message)
  } finally {
    setIsLoading(false)
  }
}

// Expose in context value
<AuthContext.Provider value={{ ..., loginWithMFA }}>
  {children}
</AuthContext.Provider>
```

**在组件中使用：**

```typescript
import { useAuth } from '@/app/providers/auth-provider'

function MyComponent() {
  const { loginWithMFA, isAuthenticated } = useAuth()

  const handleLogin = async () => {
    await loginWithMFA('user@example.com', 'password', '123456')
  }

  return <button onClick={handleLogin}>Login with MFA</button>
}
```

---

## 测试指南 {#testing-guidelines}

### 单元测试

**文件：** `packages/api/src/__tests__/lib/crypto.test.ts`

```typescript
import { describe, it, expect } from 'vitest'
import { hashPassword, verifyPassword } from '../../lib/crypto'

describe('Password Hashing', () => {
  it('should hash password correctly', async () => {
    const password =
      'securePassword123'
    const hash = await hashPassword(password)

    expect(hash).toBeTruthy()
    expect(hash).toMatch(/^[a-f0-9]+:[a-f0-9]+$/) // salt:hash format
  })

  it('should verify correct password', async () => {
    const password =
      'securePassword123'
    const hash = await hashPassword(password)
    const isValid = await verifyPassword(password, hash)

    expect(isValid).toBe(true)
  })

  it('should reject wrong password', async () => {
    const password =
      'securePassword123'
    const wrongPassword =
      'wrongPassword'
    const hash = await hashPassword(password)
    const isValid = await verifyPassword(wrongPassword, hash)

    expect(isValid).toBe(false)
  })

  it('should generate unique hashes for same password', async () => {
    const password =
      'securePassword123'
    const hash1 = await hashPassword(password)
    const hash2 = await hashPassword(password)

    expect(hash1).not.toBe(hash2) // Different salts
  })
})
```

**运行测试：**

```bash
cd packages/api
pnpm test crypto
```

---

### 集成测试

**文件：** `packages/api/src/__tests__/api/auth/login.test.ts`

```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { buildTestServer } from '../helpers'

describe('POST /api/v1/auth/login', () => {
  let server: any

  beforeAll(async () => {
    server = await buildTestServer()
  })

  afterAll(async () => {
    await server.close()
  })

  it('should login with valid credentials', async () => {
    const response = await server.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: {
        email: 'test@example.com',
        password: 'password123',
      },
    })

    expect(response.statusCode).toBe(200)
    expect(response.json()).toMatchObject({
      userId: expect.any(String),
      email: 'test@example.com',
      sessionToken: expect.any(String),
    })
  })

  it('should reject invalid credentials', async () => {
    const response = await server.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: {
        email: 'test@example.com',
        password: 'wrongpassword',
      },
    })

    expect(response.statusCode).toBe(401)
    expect(response.json()).toMatchObject({
      error: 'Invalid email or password',
    })
  })
})
```

**运行测试：**

```bash
cd packages/api
pnpm test:coverage
```

---

## 安全模式 {#security-patterns}

### 输入清洗

```typescript
// BAD: Unsanitized input
const query = `SELECT * FROM users WHERE email = '${email}'`

// GOOD: Parameterized query
const result = await pg.query(
  'SELECT * FROM users WHERE email = $1',
  [email]
)
```

---

### 错误处理

```typescript
// BAD: Exposing internal errors
reply.send({ error: err.message })

// GOOD: Generic error messages, logging details
try {
  await sensitiveOperation()
} catch (error) {
  request.log.error(error) // Log details
  reply.status(500).send({
    error: 'Operation failed',
    message: 'Please try again later',
  })
}
```

---

### 时间安全操作

```typescript
// BAD: Vulnerable to timing attacks
if (user.passwordHash === storedHash) {
  // Login
}

// GOOD: timingSafeEqual (crypto module)
import { timingSafeEqual } from 'crypto'
return timingSafeEqual(user.passwordHash, storedHash)
```

---

## 代码风格 {#code-style}

### TypeScript 指南

**使用严格类型：**

```typescript
// BAD: `any`
function processData(data: any) {
  return data.value
}

// GOOD: Explicit types
interface UserData {
  value: string
  timestamp: number
}

function processData(data: UserData): string {
  return data.value
}
```

**避免类型断言：**

```typescript
// BAD: Type assertion
const user = data as User

// GOOD: Type guard
function isUser(data: unknown): data is User {
  return typeof data === 'object' &&
    data !== null &&
    'email' in data &&
    'id' in data
}

if (isUser(data)) {
  // TypeScript knows `data` is User
}
```

---

### 命名约定

| 类型 | 约定 | 示例 |
|------|-------------|---------|
| 接口 | PascalCase | `UserProfile` |
| 类型 | PascalCase | `SignupRequest` |
| 函数 | camelCase | `hashPassword` |
| 常量 | SCREAMING_SNAKE | `MAX_LOGIN_ATTEMPTS` |
| 私有成员 | 前置下划线 | `_internalHelper` |

---

## 性能优化 {#performance-optimization}

### 数据库查询

**使用索引：**

```sql
-- Add index for common query pattern
CREATE INDEX idx_profiles_user_updated
  ON profiles(user_id, updated_at DESC);
```

**只查询需要的列：**

```typescript
// BAD: SELECT *
const result = await pg.query('SELECT * FROM profiles WHERE user_id = $1', [userId])

// GOOD: SELECT specific columns
const result = await pg.query(
  'SELECT id, cloud_id, name, updated_at FROM profiles WHERE user_id = $1',
  [userId]
)
```

---

### Redis 操作

**使用 pipeline：**

```typescript
// BAD: Multiple round-trips
await redis.incr(key)
await redis.expire(key, 3600)

// GOOD: Pipeline (single round-trip)
const multi = redis.multi()
multi.incr(key)
multi.expire(key, 3600)
await multi.exec()
```

**设置合理的 TTL：**

```typescript
// Guest sessions: 1 hour
await redis.setex(sessionKey, JSON.stringify(data), 3600)

// Rate limiting: 1 hour
await redis.setex(rateKey, count, 3600)

// Cache: 5 minutes
await redis.setex(cacheKey, value, 300)
```

---

### 加密性能

**复用 IV 生成逻辑：**

```typescript
// BAD: Generate IV per character (slow)
for (const char of plaintext) {
  const iv = generateIV() // Too many IVs
}

// GOOD: One IV per encryption
const iv = generateIV()
const cipher = createCipheriv('aes-256-gcm', key, iv)
```

---

## 调试 {#debugging}

### 启用详细日志

```bash
# Set debug environment variable
DEBUG=* pnpm dev
```

### 数据库查询

```typescript
// Enable query logging
const pg = fastify.pg
pg.on('query', (query) => {
  console.log('SQL:', query.sql)
  console.log('Params:', query.params)
})
```

### Redis 命令

```bash
# Monitor Redis operations
redis-cli monitor
```

---

## 部署 {#deployment}

### 构建生产版本

```bash
cd packages/api
pnpm build
```

### 环境校验

```typescript
// Fail fast if required env vars missing
const required = [
  'POSTGRES_HOST',
  'POSTGRES_PASSWORD',
  'REDIS_HOST',
  'JWT_SECRET',
]

for (const env of required) {
  if (!process.env[env]) {
    throw new Error(`Missing required environment variable: ${env}`)
  }
}
```

### 健康检查

```typescript
// Add to server.ts
fastify.get('/health', async (request, reply) => {
  // Check database
  try {
    await fastify.pg.query('SELECT 1')
  } catch (error) {
    return reply.status(503).send({ status: 'unhealthy', database: 'disconnected' })
  }

  // Check Redis
  try {
    await fastify.redis.ping()
  } catch (error) {
    return reply.status(503).send({ status: 'unhealthy', redis: 'disconnected' })
  }

  reply.send({ status: 'healthy', timestamp: new Date().toISOString() })
})
```

---

## 常见问题 {#common-issues}

### "Module not found" 错误

**原因：** 循环依赖

**解决方案：**
```typescript
// BAD: Direct import causing cycle
import { encrypt } from './utils/encryption'

// GOOD: Dynamic import
const { encrypt } = await import('./utils/aes-gcm')
```

---

### "JWT verification failed" 错误

**原因：** 令牌过期或格式错误

**调试：**
```typescript
try {
  const decoded = fastify.jwt.verify(token)
} catch (error: any) {
  console.error('JWT Error:', {
    name: error.name,
    message: error.message,
    expired: error.expiredAt,
  })
}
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

## 资源 {#resources}

### 内部资源

- [架构](./architecture) - 系统设计
- **API 参考** - 端点文档
- **安全** - 安全分析
- [部署](./deployment) - 环境搭建指南

### 外部资源

- [Fastify 文档](https://fastify.io/docs/latest/)
- [PostgreSQL 文档](https://www.postgresql.org/docs/)
- [Redis 文档](https://redis.io/docs/)
- [JWT.io](https://jwt.io/)
- [NIST SP 800-38B](https://csrc.nist.gov/pubs/detail/SP-800-38B)

---

## 获取帮助 {#getting-help}

### 有疑问？

- 📧 创建 GitHub issue（非安全问题）
- 💬 加入 Discord 的 `#idiomark` 频道
- 📧 邮箱：dev@idiomark.org

### 发现安全问题？

- 🔒 邮箱：security@idiomark.org
- 🔑 PGP：`0xABCD1234...`（已公开）
- ⏱️ 披露窗口：90 天

---

## 变更日志

| 版本 | 日期 | 变更 |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | 初始开发者指南 |
