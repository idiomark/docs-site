# 인증 및 암호화 퀵 스타트

**버전:** 1.0.0
**마지막 업데이트:** 2025-02-13
**읽는 시간:** 약 10분

---

## 개요

Idiomark는 다음과 같은 핵심 기능을 갖춘 **커스텀 인증 및 암호화 시스템**을 구현합니다:

| 기능 | 구현 |
|----------|----------------|
| **게스트 모드** | Redis 세션 (1시간 TTL) |
| **인증** | scrypt 비밀번호 해싱 + JWT 토큰 |
| **암호화** | AES-256-GCM (사용자별 키) |
| **MFA** | TOTP (RFC 6238) - Google Authenticator 호환 |
| **규정 준수** | 설계 단계부터 GDPR, BIPA, CCPA 준수 |

**핵심 설계 결정:** 사용자별 암호화는 **당사조차 사용자 데이터를 읽을 수 없음**을 의미합니다.

---

## 5분 설정

### 1. 클론 및 설치

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
pnpm install
```

### 2. 서비스 시작 (Docker)

```bash
docker-compose up -d
# Starts PostgreSQL (port 5432) and Redis (port 6379)
```

### 3. 데이터베이스 초기화

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 4. 개발 서버 시작

```bash
# Terminal 1: API server (port 3000)
cd packages/api && pnpm dev

# Terminal 2: Web app (port 3001)
cd web && pnpm dev
```

### 5. 설정 검증

```bash
# Check API health
curl http://localhost:3000/api/health

# Open web app
open http://localhost:3001
```

---

## 핵심 개념 (5분 안에)

### 게스트 흐름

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

**게스트 세션**은 Redis의 임시 저장소입니다. 사용자가 회원가입하면 데이터는:
1. PostgreSQL로 마이그레이션
2. 개인 키로 암호화
3. 게스트 세션 만료

---

### 인증 흐름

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

**핵심 포인트:**
- 비밀번호는 **scrypt**로 해싱 (메모리 하드, 무차별 대입 공격에 강함)
- JWT 토큰은 **httpOnly 쿠키**에 저장 (XSS로 탈취 불가)
- 토큰은 **30일** 후 만료

---

### 암호화 흐름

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

**중요:** 각 사용자는 자신만의 키를 가집니다. 데이터베이스 관리자조차 성격(personality) 데이터를 읽을 수 없습니다.

---

## 일반적인 작업 (복사-붙여넣기)

### 게스트 세션 생성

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

**API 엔드포인트:** `POST /api/v1/guest-sessions`

---

### 사용자 회원가입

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

**응답:**
```json
{
  "userId": "550e8400-...",
  "sessionToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**게스트 핸드오프:** 게스트 데이터를 마이그레이션하려면 `Cookie: guest_session_id=<id>`를 포함하세요.

---

### 사용자 로그인

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }'
```

**응답:** `session_token` 쿠키 설정 (httpOnly)

---

### 암호화된 프로필 생성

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

**API 엔드포인트:** `POST /api/v1/profiles` (인증 필요)

---

### MFA 활성화 (TOTP)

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

**응답:**
```json
{
  "secret": "encrypted_secret...",
  "uri": "otpauth://totp/...",
  "backupCodes": ["12345678", ...]
}
```

---

## 프론트엔드 통합

### Auth Context 사용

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

### 인증 인식 저장 버튼

```typescript
// web/components/playground/save-button.tsx
import { SaveButton } from '@/components/playground/save-button'

<SaveButton
  idiomarkData={myPersonalityData}
  filename="my-profile.idiomark.json"
/>
```

**동작:**
- **게스트:** 다운로드 프롬프트 + 계정 생성 CTA
- **로그인 상태:** 암호화된 클라우드 스토리지에 저장

---

## 환경 변수

**개발용 최소 구성:**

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

**시크릿 생성:**

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database password (24+ bytes)
openssl rand -base64 24

# Redis password (24+ bytes)
openssl rand -base64 24
```

---

## 데이터베이스 스키마

### users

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

### user_encryption_keys

```sql
CREATE TABLE user_encryption_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key TEXT NOT NULL,          -- Base64-encoded 32-byte key
  algorithm VARCHAR(50) NOT NULL DEFAULT 'aes-256-gcm',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### profiles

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

### user_mfa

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

## API 엔드포인트 빠른 참조

### 게스트 세션

| 메서드 | 엔드포인트 | 인증 | 설명 |
|--------|----------|------|-------------|
| POST | /api/v1/guest-sessions | ❌ | 게스트 세션 생성 |
| GET | /api/v1/guest-sessions/:id | ❌ | 게스트 세션 조회 |
| PATCH | /api/v1/guest-sessions/:id | ❌ | 게스트 세션 업데이트 |
| DELETE | /api/v1/guest-sessions/:id | ❌ | 게스트 세션 만료 |

### 인증

| 메서드 | 엔드포인트 | 인증 | 설명 |
|--------|----------|------|-------------|
| POST | /api/v1/auth/signup | ❌ | 계정 생성 |
| POST | /api/v1/auth/login | ❌ | 로그인 |
| POST | /api/v1/auth/logout | ❌ | 로그아웃 |

### 프로필

| 메서드 | 엔드포인트 | 인증 | 설명 |
|--------|----------|------|-------------|
| GET | /api/v1/profiles | ✅ | 프로필 목록 |
| GET | /api/v1/profiles/:id | ✅ | 프로필 조회 (복호화) |
| POST | /api/v1/profiles | ✅ | 프로필 생성 (암호화) |
| PUT | /api/v1/profiles/:id | ✅ | 프로필 업데이트 |
| DELETE | /api/v1/profiles/:id | ✅ | 프로필 삭제 |
| POST | /api/v1/profiles/:id/share | ✅ | 공유 토큰 생성 |
| GET | /api/v1/profiles/import/:token | ✅ | 공유된 프로필 가져오기 |

### MFA

| 메서드 | 엔드포인트 | 인증 | 설명 |
|--------|----------|------|-------------|
| GET | /api/v1/mfa/status | ✅ | MFA 활성화 여부 확인 |
| POST | /api/v1/mfa/setup | ✅ | MFA 설정 시작 |
| POST | /api/v1/mfa/enable | ✅ | MFA 설정 완료 |
| POST | /api/v1/mfa/disable | ✅ | MFA 비활성화 |
| POST | /api/v1/mfa/verify | ✅ | TOTP 코드 검증 |

---

## Rate Limits

| 엔드포인트 | 제한 | 윈도우 | 범위 |
|----------|-------|--------|-------|
| POST /auth/signup | 5/시간 | 1시간 | IP 주소 |
| POST /auth/login | 20/시간 | 1시간 | IP 주소 |
| POST /guest-sessions | 5/시간 | 1시간 | IP 주소 |
| PATCH /guest-sessions/:id | 20/시간 | 1시간 | IP 주소 |

**응답 헤더 (제한 시):**
```http
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 3
X-RateLimit-Reset: 1739462400
```

---

## 보안 체크리스트

### 개발

- [ ] 환경 변수 설정 (로컬에서 `.env` 사용)
- [ ] PostgreSQL 비밀번호가 `dev_password_123`이 아님 (새로 생성)
- [ ] Redis 비밀번호가 `dev_password_123`이 아님 (새로 생성)
- [ ] JWT_SECRET이 `dev_jwt_secret_...`이 아님 (새로 생성)
- [ ] `NODE_ENV=development` (프로덕션 플래그 방지)

### 프로덕션

- [ ] `NODE_ENV=production`
- [ ] 데이터베이스 비밀번호: 24바이트 이상 무작위
- [ ] Redis 비밀번호: 24바이트 이상 무작위
- [ ] JWT_SECRET: 32바이트 이상 무작위
- [ ] HTTPS 활성화 (SSL/TLS 인증서)
- [ ] 방화벽 구성 (UFW 또는 클라우드 제공자)
- [ ] 백업 자동화 (매일)
- [ ] 모니터링 구성 (Datadog/NewRelic)
- [ ] fail2ban 설치 (무차별 대입 공격 방어)
- [ ] CSP 헤더 구성
- [ ] 데이터베이스 접근 제한 (IP 화이트리스트)

---

## 문제 해결

### "Module not found" 에러

**원인:** 순환 의존성

**해결:** 동적 import 사용
```typescript
// Before
import { encrypt } from './utils/aes-gcm'

// After
const { encrypt } = await import('./utils/aes-gcm')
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

### "Guest session not found" 에러

**원인:** 세션 만료 (1시간 TTL) 또는 잘못된 ID

**디버깅:**
```bash
redis-cli
> GET guest:abc123...
(nil)  # Session doesn't exist
```

---

### "Authentication tag mismatch" 에러

**원인:** 데이터 변조 또는 잘못된 암호화 키

**디버깅:**
```typescript
// Verify key retrieval
const userKey = await getUserEncryptionKey(userId)
console.log('Key found:', !!userKey)

// Verify IV format
const ivBuffer = Buffer.from(encrypted.iv, 'base64')
console.log('IV length:', ivBuffer.length) // Should be 12
```

---

## 다음 단계

1. **아키텍처 읽기** - [전체 아키텍처 문서](./architecture)
2. **API 검토** - API 레퍼런스 (아직 공개되지 않음)
3. **보안 이해** - [보안 문서](/SECURITY)
4. **배포** - [배포 가이드](./deployment)
5. **기여** - [개발자 가이드라인](./developer)

---

## 지원

- 📧 **이슈:** [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- 💬 **Discord:** `#idiomark` 채널
- 📧 **이메일:** dev@pcol.org

---

## 변경 로그

| 버전 | 날짜 | 변경 내용 |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | 최초 퀵 스타트 가이드 |
