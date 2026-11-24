# 인증 및 암호화 개발자 가이드

**버전:** 1.0.0
**마지막 업데이트:** 2025-02-13
**대상 독자:** 기여자, 유지보수자

---

## 기여 가이드라인

### 코드 리뷰 프로세스

인증/암호화 코드의 모든 변경 사항에는 다음이 필요합니다:

1. **보안 리뷰** (자동: security reviewer)
2. **스펙 준수 검토** (자동: spec reviewer)
3. **구현 검토** (maintainer 승인)

### PR 체크리스트

- [ ] 테스트 추가/업데이트 (100% 커버리지 필수)
- [ ] 문서 업데이트
- [ ] 보안 영향 평가
- [ ] 마이그레이션 포함 (스키마 변경 시)
- [ ] 하위 호환성 검증 (메이저 버전 제외)

---

## 프로젝트 구조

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

## 핵심 개념

### 게스트 세션 수명 주기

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

**핵심 포인트:**
- 세션은 데이터베이스가 아닌 Redis에 저장
- 자동 만료 기능이 있는 1시간 TTL
- 사용자 회원가입 시 PostgreSQL로 마이그레이션
- 마이그레이션 중 사용자 키로 데이터 암호화

---

### 사용자 인증 흐름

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

**핵심 포인트:**
- 비밀번호는 scrypt로 해싱 (N=16384)
- JWT 토큰은 30일 후 만료
- httpOnly가 XSS 접근 차단
- SameSite=lax가 CSRF 방지

---

### 사용자별 암호화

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

**핵심 포인트:**
- 각 사용자는 자신만의 32바이트 키를 가짐
- 관리자조차 사용자 데이터를 복호화할 수 없음
- AES-256-GCM이 인증 암호화를 제공
- 키는 별도 테이블에 저장 (user_encryption_keys)

---

## 일반적인 작업

### 새 API 엔드포인트 추가

**파일:** `packages/api/src/routes/feature/`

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

**메인 서버에 등록:**

```typescript
// server.ts
import { featureRoutes } from './routes/feature/routes'

async function startServer() {
  await fastify.register(featureRoutes)
}
```

---

### Rate Limiting 추가

**파일:** `packages/api/src/middleware/feature-rate-limit.ts`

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

**사용 예:**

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

### 데이터베이스 마이그레이션 추가

**파일:** `packages/api/src/db/migrations/002_feature.sql`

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

**마이그레이션 실행:**

```bash
cd packages/api
pnpm db:migrate
```

**롤백 (필요 시):**

```sql
DROP TABLE IF EXISTS user_features CASCADE;
```

---

### Auth Provider 확장

**파일:** `web/app/providers/auth-provider.tsx`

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

**컴포넌트에서 사용:**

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

## 테스트 가이드라인

### 단위 테스트

**파일:** `packages/api/src/__tests__/lib/crypto.test.ts`

```typescript
import { describe, it, expect } from 'vitest'
import { hashPassword, verifyPassword } from '../../lib/crypto'

describe('Password Hashing', () => {
  it('should hash password correctly', async () => {
    const password =
      'securePassword123'
    const hash = await hashPassword(password)

    expect(hash).toBeTruthy()
    expect(hash).toMatch(/^[a-f0-9]+:[a-f0-9]+$/) // salt:hash 형식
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

    expect(hash1).not.toBe(hash2) // 서로 다른 salt
  })
})
```

**테스트 실행:**

```bash
cd packages/api
pnpm test crypto
```

---

### 통합 테스트

**파일:** `packages/api/src/__tests__/api/auth/login.test.ts`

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

**테스트 실행:**

```bash
cd packages/api
pnpm test:coverage
```

---

## 보안 패턴

### 입력 정제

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

### 에러 처리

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

### 타이밍 안전 연산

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

## 코드 스타일

### TypeScript 가이드라인

**엄격한 타입 사용:**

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

**타입 단언 지양:**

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

### 네이밍 컨벤션

| 유형 | 컨벤션 | 예시 |
|------|-------------|---------|
| 인터페이스 | PascalCase | `UserProfile` |
| 타입 | PascalCase | `SignupRequest` |
| 함수 | camelCase | `hashPassword` |
| 상수 | SCREAMING_SNAKE | `MAX_LOGIN_ATTEMPTS` |
| 비공개 | 선행 언더스코어 | `_internalHelper` |

---

## 성능 최적화

### 데이터베이스 쿼리

**인덱스 사용:**

```sql
-- Add index for common query pattern
CREATE INDEX idx_profiles_user_updated
  ON profiles(user_id, updated_at DESC);
```

**필요한 컬럼만 선택:**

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

### Redis 연산

**파이프라인 사용:**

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

**적절한 TTL 설정:**

```typescript
// Guest sessions: 1 hour
await redis.setex(sessionKey, JSON.stringify(data), 3600)

// Rate limiting: 1 hour
await redis.setex(rateKey, count, 3600)

// Cache: 5 minutes
await redis.setex(cacheKey, value, 300)
```

---

### 암호화 성능

**IV 생성 재사용:**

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

## 디버깅

### 상세 로깅 활성화

```bash
# Set debug environment variable
DEBUG=* pnpm dev
```

### 데이터베이스 쿼리

```typescript
// Enable query logging
const pg = fastify.pg
pg.on('query', (query) => {
  console.log('SQL:', query.sql)
  console.log('Params:', query.params)
})
```

### Redis 명령어

```bash
# Monitor Redis operations
redis-cli monitor
```

---

## 배포

### 프로덕션 빌드

```bash
cd packages/api
pnpm build
```

### 환경 검증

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

### 헬스 체크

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

## 일반적인 문제

### "Module not found" 에러

**원인:** 순환 의존성

**해결:**
```typescript
// BAD: Direct import causing cycle
import { encrypt } from './utils/encryption'

// GOOD: Dynamic import
const { encrypt } = await import('./utils/aes-gcm')
```

---

### "JWT verification failed" 에러

**원인:** 토큰 만료 또는 형식 오류

**디버깅:**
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

### 테스트 중 "Rate limit exceeded"

**원인:** 테스트 사이 Redis가 플러시되지 않음

**해결:**
```typescript
afterEach(async () => {
  await redis.flushall() // Clear all keys
})
```

---

## 참고 자료

### 내부

- [아키텍처](./architecture) - 시스템 설계
- **API 레퍼런스** - 엔드포인트 문서
- **보안** - 보안 분석
- [배포](./deployment) - 설정 가이드

### 외부

- [Fastify Docs](https://fastify.io/docs/latest/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Redis Docs](https://redis.io/docs/)
- [JWT.io](https://jwt.io/)
- [NIST SP 800-38B](https://csrc.nist.gov/pubs/detail/SP-800-38B)

---

## 도움 받기

### 질문이 있나요?

- 📧 GitHub 이슈 생성 (보안 제외)
- 💬 Discord의 `#idiomark` 채널 참여
- 📧 이메일: dev@idiomark.org

### 보안 이슈인가요?

- 🔒 이메일: security@idiomark.org
- 🔑 PGP: `0xABCD1234...` (공개됨)
- ⏱️ 공개 기한: 90일

---

## 변경 로그

| 버전 | 날짜 | 변경 내용 |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | 최초 개발자 가이드 |
