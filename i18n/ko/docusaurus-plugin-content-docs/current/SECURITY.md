# Idiomark 보안 문서

**버전**: 1.0.0 | **최종 업데이트**: 2026-02-10

이 문서는 Idiomark의 보안 고려 사항, 모범 사례, 구현 가이드라인을 다룹니다.

---

## 목차

1. [개요](#overview)
2. [데이터 프라이버시](#data-privacy)
3. [OAuth 보안](#oauth-security)
4. [파일 보안](#file-security)
5. [API 보안](#api-security)
6. [프라이버시 모범 사례](#privacy-best-practices)
7. [보안 감사 체크리스트](#security-audit-checklist)
8. [취약점 보고](#vulnerability-reporting)

---

## 개요 {#overview}

Idiomark는 **프라이버시 우선(privacy-first)** 아키텍처로 설계되었습니다. 이 프로토콜은 추출, 분석, 추론의 전체 수명 주기에서 사용자 제어, 데이터 최소화, 투명한 데이터 처리를 최우선으로 합니다.

### 보안 원칙

1. **사용자 제어**: 사용자가 자신의 데이터와 성격 프로필을 소유합니다
2. **데이터 최소화**: 필요한 데이터만 수집하고 처리합니다
3. **투명성**: 모든 데이터 수집 및 처리 내역이 공개됩니다
4. **원본 데이터 영구 저장 금지**: 플랫폼 데이터는 처리만 하고 보관하지 않습니다
5. **기본 보안 유지**: 모든 구현은 보안 모범 사례를 따릅니다

---

## 데이터 프라이버시 {#data-privacy}

### 수집하는 데이터

Idiomark는 공개 콘텐츠 또는 사용자 소유의 플랫폼 콘텐츠에서 **파생된 성격 데이터**를 수집합니다. 이 프로토콜은 원본 플랫폼 콘텐츠를 영구 보관하지 않습니다.

| 데이터 유형 | 출처 | 저장 기간 | 보존 정책 |
|-----------|--------|------------------|------------------|
| **공개 콘텐츠** | Twitter, GitHub, Reddit | 일시적(즉시 처리) | 보관하지 않음 |
| **사용자 메타데이터** | 플랫폼 API | 세션 동안만 | 완료 시 삭제 |
| **OAuth 토큰** | 플랫폼 인증 | 보안 저장소에만 | 철회 가능 |
| **Idiomark 파일** | 생성된 분석 결과 | 사용자 제어 | 사용자 관리 |

### 데이터 분류

```
┌─────────────────────────────────────────────────────────────┐
│                    DATA CLASSIFICATION                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  PUBLIC DATA         ← Tweets, issues, comments (public)    │
│       ↓                                                    │
│  DERIVED DATA        ← Personality metrics (aggregated)     │
│       ↓                                                    │
│  SENSITIVE DATA      ← OAuth tokens, credentials (protected)│
│       ↓                                                    │
│  PERSONAL DATA       ← User identity, preferences (private) │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 데이터 저장 가이드라인

#### 원본 플랫폼 데이터

**영구 저장해서는 안 됩니다(MUST NOT)**. 플랫폼의 원본 콘텐츠(트윗, 이슈, 댓글)는 다음과 같이 처리해야 합니다:

1. 메모리에서 가져와서(fetch) 처리합니다
2. 즉시 정규화된 형식으로 변환합니다
3. 성격 추출 후 폐기합니다

```typescript
// 나쁜 예: 원본 플랫폼 데이터 저장
const rawTweets = await fetchTweets()
await db.save('raw_tweets', rawTweets) // ❌ 프라이버시 위반

// 좋은 예: 처리 후 폐기
const rawTweets = await fetchTweets()
const normalized = rawTweets.map(t => normalize(t))
const personality = await analyze(normalized)
// rawTweets는 가비지 컬렉션됨 ✅
```

#### Idiomark 파일 저장

Idiomark 파일에는 원본 콘텐츠가 아닌 **파생된 성격 지표**가 담깁니다. Idiomark 파일을 저장할 때는:

1. 사용자가 제어하는 저장소(로컬 파일 시스템, 사용자 제공 클라우드)를 사용합니다
2. 민감한 배포 환경을 위한 선택적 암호화를 구현합니다
3. 책임 추적을 위한 메타데이터 타임스탬프를 포함합니다

```typescript
// 권장 Idiomark 파일 저장 방식
interface IdiomarkStorage {
  save(file: IdiomarkFile, options: {
    encrypt?: boolean,
    key?: string,
    location: 'local' | 'user-cloud'
  }): Promise<void>
}
```

### 보존 정책

| 데이터 유형 | 보존 기간 | 삭제 메커니즘 |
|-----------|------------------|--------------------|
| 원본 플랫폼 콘텐츠 | 0초 | 처리 직후 즉시 삭제 |
| 세션 데이터 | 24시간 | 자동 세션 정리 |
| OAuth 토큰 | 철회할 때까지 | 사용자 주도 철회 |
| Idiomark 파일 | 무기한 | 사용자 제어 삭제 |
| 작업 결과 | 7일 | 자동 정리 |

---

## OAuth 보안 {#oauth-security}

### PKCE 플로우 (권장)

Idiomark 구현은 지원하는 모든 OAuth 2.0 플로우에서 **PKCE(Proof Key for Code Exchange)**를 사용해야 합니다(MUST).

#### 구현 예시

```typescript
// 코드 검증자(verifier)와 챌린지 생성
async function generatePKCE() {
  // 1. 코드 검증자 생성 (암호학적으로 안전한 난수)
  const codeVerifier = generateRandomString(43)

  // 2. 코드 챌린지 생성 (SHA-256 해시)
  const encoder = new TextEncoder()
  const data = encoder.encode(codeVerifier)
  const digest = await crypto.subtle.digest('SHA-256', data)
  const codeChallenge = base64URLEncode(digest)

  return { codeVerifier, codeChallenge }
}

// 인가 요청
const authUrl = `https://platform.com/oauth/authorize?` + new URLSearchParams({
  response_type: 'code',
  client_id: CLIENT_ID,
  redirect_uri: REDIRECT_URI,
  scope: 'tweet.read users.read',
  state: generateState(),
  code_challenge: codeChallenge,
  code_challenge_method: 'S256'
})
```

### 토큰 처리

#### 안전한 저장

OAuth 토큰은 반드시 안전하게 저장해야 합니다:

```typescript
// 환경 기반 설정
const oauthConfig = {
  clientId: process.env.PLATFORM_CLIENT_ID,
  clientSecret: process.env.PLATFORM_CLIENT_SECRET, // 서버 측 전용
  redirectUri: process.env.PLATFORM_REDIRECT_URI
}

// 토큰 저장 (클라이언트에 절대 노출 금지)
interface TokenStorage {
  getToken(userId: string): Promise<string | null>
  setToken(userId: string, token: string): Promise<void>
  deleteToken(userId: string): Promise<void>
}
```

#### 토큰 수명 주기

```typescript
// 오류 처리를 포함한 토큰 갱신
async function refreshAccessToken(refreshToken: string) {
  try {
    const response = await fetch(tokenEndpoint, {
      method: 'POST',
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
        client_id: clientId,
        client_secret: clientSecret
      })
    })

    if (!response.ok) {
      // 갱신 실패 시 토큰 철회
      await revokeToken(refreshToken)
      throw new Error('Token refresh failed')
    }

    return await response.json()
  } catch (error) {
    // 로컬 토큰 저장소 비우기
    await tokenStorage.delete(userId)
    throw error
  }
}
```

### 스코프 제한

Idiomark 구현은 **최소한의 필요 스코프**만 요청해야 합니다(MUST):

| 플랫폼 | 필요 스코프 | 용도 |
|----------|-----------------|---------|
| Twitter | `tweet.read`, `users.read` | 트윗 및 사용자 프로필 읽기 |
| GitHub | `read:user`, `repo` (상태 전용) | 사용자 프로필 및 리포지토리 메타데이터 읽기 |
| Reddit | `history`, `read` | 사용자의 게시 이력 읽기 |

```typescript
// 플랫폼별 스코프 설정
const SCOPE_LIMITS = {
  twitter: ['tweet.read', 'users.read', 'like.read'],
  github: ['read:user', 'read:org', 'public_repo'],
  reddit: ['history', 'read', 'subscribe']
}

function validateScopes(platform: string, scopes: string[]) {
  const allowed = SCOPE_LIMITS[platform]
  const invalid = scopes.filter(s => !allowed.includes(s))

  if (invalid.length > 0) {
    throw new Error(`Invalid scopes for ${platform}: ${invalid.join(', ')}`)
  }
}
```

### State 파라미터 보안

항상 안전하고 예측 불가능한 state 파라미터를 사용하세요:

```typescript
// 암호학적으로 안전한 state 생성
function generateState(): string {
  const array = new Uint8Array(16)
  crypto.getRandomValues(array)
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

// 검증을 위해 서버 측에 state 저장
interface StateStore {
  set(state: string, timestamp: number): void
  get(state: string): { timestamp: number } | null
  delete(state: string): void
}

// 콜백에서 state 검증
async function handleCallback(code: string, state: string, redirectUri: string) {
  const stored = stateStore.get(state)

  if (!stored) {
    throw new Error('Invalid state parameter')
  }

  // state 유효 기간 확인 (10분 후 거부)
  if (Date.now() - stored.timestamp > 10 * 60 * 1000) {
    stateStore.delete(state)
    throw new Error('State expired')
  }

  stateStore.delete(state)

  // 토큰 교환 진행...
}
```

---

## 파일 보안 {#file-security}

### Idiomark 파일 구조

`.idiomark` 파일 형식은 **자체 완결적(self-contained)**이며 **안전**하도록 설계되었습니다:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 1250,
      "timeframe": {
        "from": "2023-01-01T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": {},
    "patterns": {},
    "domains": [],
    "values": [],
    "knowledge": {}
  },
  "signature": "<hash>"
}
```

### 파일 무결성

Idiomark 파일은 무결성 검증을 위한 서명을 포함해야 합니다(SHOULD):

```typescript
// 서명 생성
import { createHash } from 'crypto'

function signIdiomarkFile(idiomarkData: IdiomarkFile): string {
  // 해시 계산에서 signature 필드 제외
  const { signature, ...dataToSign } = idiomarkData

  // 일관된 해싱을 위해 키 정렬
  const normalized = JSON.stringify(dataToSign, Object.keys(dataToSign).sort())

  // SHA-256 해시 생성
  return createHash('sha256').update(normalized).digest('hex')
}

// 서명 검증
function verifyIdiomarkFile(idiomarkData: IdiomarkFile): boolean {
  const { signature } = idiomarkData

  if (!signature) {
    return false // 서명 없는 파일은 신뢰하지 않음
  }

  const computed = signIdiomarkFile(idiomarkData)
  return computed === signature
}
```

### 민감 데이터 처리

Idiomark 파일에 포함해서는 안 됩니다(SHOULD NOT):

- **원본 플랫폼 콘텐츠** (트윗, 게시물, 댓글의 원문)
- **비공개 자격 증명** (API 키, 토큰)
- 필요한 메타데이터를 넘어서는 **개인 식별 정보(PII)**
- **제3자 콘텐츠** (해당 엔티티 이외 사용자의 콘텐츠)

```typescript
// Idiomark 생성 전 콘텐츠 살균(sanitization)
function sanitizeContent(content: NormalizedContent[]): SanitizedContent[] {
  return content.map(item => ({
    id: item.id,
    text: item.text,
    // 원본 플랫폼 데이터 제거
    timestamp: item.timestamp,
    metrics: item.metrics,
    metadata: {
      language: item.metadata?.language,
      // 민감한 메타데이터 제거
      hashtags: item.metadata?.hashtags,
      mentions: item.metadata?.mentions
    }
  }))
}
```

### 파일 암호화 (선택 사항)

민감한 배포 환경에서는 Idiomark 파일을 암호화할 수 있습니다:

```typescript
// 선택적 AES-256-GCM 암호화
import { createCipheriv, createDecipheriv, randomBytes, scrypt } from 'crypto'

async function encryptIdiomarkFile(
  idiomarkData: IdiomarkFile,
  password: string
): Promise<{ data: Buffer; iv: Buffer; salt: Buffer }> {
  const salt = randomBytes(16)
  const iv = randomBytes(16)

  // 비밀번호로부터 키 유도
  const key = await scrypt(password, salt, 32) as Buffer

  // 데이터 암호화
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const plaintext = JSON.stringify(idiomarkData)
  const encrypted = Buffer.concat([
    cipher.update(plaintext, 'utf8'),
    cipher.final()
  ])
  const authTag = cipher.getAuthTag()

  return {
    data: Buffer.concat([encrypted, authTag]),
    iv,
    salt
  }
}
```

---

## API 보안 {#api-security}

### 속도 제한

모든 플랫폼 어댑터는 플랫폼의 속도 제한을 반드시 존중해야 합니다:

```typescript
// Twitter 속도 제한 (3시간당 300회 요청)
interface RateLimiter {
  requests: number
  maxRequests: number
  windowStart: number
  windowDuration: number
}

async function checkRateLimit(limiter: RateLimiter): Promise<void> {
  const now = Date.now()
  const windowElapsed = now - limiter.windowStart

  // 윈도우가 만료되었으면 초기화
  if (windowElapsed > limiter.windowDuration) {
    limiter.requests = 0
    limiter.windowStart = now
  }

  // 한도에 도달하면 대기
  if (limiter.requests >= limiter.maxRequests) {
    const waitTime = limiter.windowDuration - windowElapsed
    await sleep(waitTime)
    limiter.requests = 0
    limiter.windowStart = Date.now()
  }

  limiter.requests++
}
```

#### 플랫폼별 한도

| 플랫폼 | 속도 제한 | 구현 방식 |
|----------|-----------|----------------|
| Twitter | 300 req / 3hr | 슬라이딩 윈도우 |
| GitHub | 5000 req / hr | 헤더 기반 |
| Reddit | 60 req / min | 고정 윈도우 |

### 입력 검증

모든 API 입력은 반드시 검증해야 합니다:

```typescript
// 플랫폼 검증
const SUPPORTED_PLATFORMS = ['twitter', 'github', 'reddit'] as const

function validatePlatforms(platforms: string[]): ValidationResult {
  if (!platforms || platforms.length === 0) {
    return { valid: false, error: 'At least one platform required' }
  }

  const invalid = platforms.filter(p => !SUPPORTED_PLATFORMS.includes(p as any))
  if (invalid.length > 0) {
    return { valid: false, error: `Invalid platforms: ${invalid.join(', ')}` }
  }

  return { valid: true }
}

// 샘플 크기 검증
function validateSampleSize(size: number): ValidationResult {
  if (size < 10) return { valid: false, error: 'Minimum 10 items required' }
  if (size > 10000) return { valid: false, error: 'Maximum 10000 items allowed' }
  return { valid: true }
}

// 파일명 검증
function validateFilename(filename: string): ValidationResult {
  if (!filename || filename.length === 0 || filename.length > 255) {
    return { valid: false, error: 'Filename must be 1-255 characters' }
  }

  // 경로 탐색(path traversal) 방지
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    return { valid: false, error: 'Invalid filename characters' }
  }

  // 실행 파일 확장자 방지
  if (/\.(exe|sh|bat|cmd|ps1)$/i.test(filename)) {
    return { valid: false, error: 'Executable files not allowed' }
  }

  return { valid: true }
}
```

### 인증

프로덕션 배포에서는 API 인증을 구현하세요:

```typescript
// API 키 인증 미들웨어
interface APIKey {
  key: string
  userId: string
  rateLimit: number
  scopes: string[]
}

async function authenticateAPI(request: Request): Promise<APIKey | null> {
  const apiKey = request.headers.get('X-API-Key')

  if (!apiKey) {
    return null
  }

  // 데이터베이스에서 키 조회
  const key = await db.apiKeys.findUnique({ where: { key: apiKey } })

  if (!key || key.revoked) {
    return null
  }

  // 속도 제한 확인
  const usage = await db.apiUsage.count({
    where: { apiKeyId: key.id, timestamp: { gte: Date.now() - 3600000 } }
  })

  if (usage >= key.rateLimit) {
    throw new Error('Rate limit exceeded')
  }

  return key
}
```

### 오류 처리

오류 메시지에 민감한 정보를 노출해서는 안 됩니다:

```typescript
// 나쁜 예: 내부 정보 노출
return NextResponse.json({
  error: 'Database connection failed: Connection refused at localhost:5432'
}, { status: 500 })

// 좋은 예: 일반적인 오류 메시지
return NextResponse.json({
  error: 'Internal server error',
  code: 'INTERNAL_ERROR'
}, { status: 500 })

// 개발 환경에서는 서버 측에 상세 로깅 사용
console.error('Database error:', {
  message: error.message,
  stack: error.stack,
  timestamp: new Date().toISOString()
})
```

---

## 프라이버시 모범 사례 {#privacy-best-practices}

### 사용자 동의

데이터 추출 전에 명시적인 동의를 반드시 받아야 합니다(MUST):

```typescript
interface ConsentRecord {
  userId: string
  platforms: string[]
  timestamp: number
  ipAddress: string
  userAgent: string
}

// 동의 기록
async function recordConsent(
  userId: string,
  platforms: string[],
  request: Request
): Promise<void> {
  const consent: ConsentRecord = {
    userId,
    platforms,
    timestamp: Date.now(),
    ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
    userAgent: request.headers.get('user-agent') || 'unknown'
  }

  await db.consents.create({ data: consent })
}

// 동의 확인
async function checkConsent(userId: string, platform: string): Promise<boolean> {
  const consent = await db.consents.findFirst({
    where: {
      userId,
      platforms: { has: platform }
    }
  })

  return !!consent
}
```

### 삭제권

사용자는 자신의 데이터를 삭제할 수 있어야 합니다(MUST):

```typescript
// GDPR/CCPA 준수
async function deleteUserData(userId: string): Promise<void> {
  // Idiomark 파일 삭제
  await db.idiomarkFiles.deleteMany({ where: { userId } })

  // 동의 기록 삭제
  await db.consents.deleteMany({ where: { userId } })

  // OAuth 토큰 삭제
  await db.oauthTokens.deleteMany({ where: { userId } })

  // 작업 이력 삭제
  await db.extractionJobs.deleteMany({ where: { userId } })

  // 감사를 위해 삭제 로그 기록
  await db.auditLog.create({
    data: {
      action: 'DELETE_USER_DATA',
      userId,
      timestamp: Date.now(),
      reason: 'User request'
    }
  })
}
```

### 데이터 이동권

사용자는 자신의 데이터를 내보낼 수 있어야 합니다(MUST):

```typescript
// 데이터 내보내기 기능
async function exportUserData(userId: string): Promise<DataExport> {
  const [idiomarkFiles, consents, jobs] = await Promise.all([
    db.idiomarkFiles.findMany({ where: { userId } }),
    db.consents.findMany({ where: { userId } }),
    db.extractionJobs.findMany({ where: { userId } })
  ])

  return {
    format: 'idiomark-export',
    version: '1.0',
    exportedAt: new Date().toISOString(),
    data: {
      idiomarkFiles,
      consents,
      jobs
    }
  }
}
```

### 프라이버시 보호 분석

집계와 익명화를 사용하세요:

```typescript
// 익명화된 지표
interface AnonymizedMetrics {
  sampleSize: number
  timeframe: { from: string; to: string }
  platform: string
  // 사용자 식별자 없음
}

// 지표에 대한 차등 프라이버시
function addNoise(value: number, epsilon: number = 0.1): number {
  // 차등 프라이버시를 위한 라플라스 노이즈 추가
  const scale = 1 / epsilon
  const u = Math.random() - 0.5
  return value + -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u))
}
```

---

## 보안 감사 체크리스트 {#security-audit-checklist}

### 구현 검토

- [ ] PKCE를 적용한 OAuth 2.0 구현
- [ ] state 파라미터 검증
- [ ] 토큰 저장소 보안 확보 (클라이언트에 절대 노출 금지)
- [ ] 플랫폼별 속도 제한 구현
- [ ] 모든 API 엔드포인트의 입력 검증
- [ ] XSS 방지를 위한 출력 인코딩
- [ ] SQL 인젝션 방지 (파라미터화된 쿼리)
- [ ] 상태 변경 작업에 대한 CSRF 보호

### 데이터 보호

- [ ] 원본 플랫폼 데이터 영구 저장 금지
- [ ] Idiomark 파일에 원본 콘텐츠 미포함
- [ ] 추출 전 사용자 동의 획득
- [ ] 삭제권 구현
- [ ] 데이터 내보내기 기능 제공
- [ ] 민감한 배포를 위한 암호화 옵션 제공
- [ ] 보안 이벤트에 대한 감사 로깅

### API 보안

- [ ] 프로덕션용 API 키 인증
- [ ] API 키별 속도 제한
- [ ] 요청 크기 제한
- [ ] 타임아웃 설정
- [ ] 오류 메시지에 내부 정보 미노출
- [ ] 보안 헤더 (CORS, CSP 등)
- [ ] 프로덕션에서 HTTPS 전용

### 플랫폼 어댑터

- [ ] 최소 스코프만 요청
- [ ] 플랫폼 속도 제한 준수
- [ ] 토큰 갱신 구현
- [ ] API 실패에 대한 오류 처리
- [ ] 대용량 데이터셋을 위한 페이지네이션 지원
- [ ] 네트워크 요청의 타임아웃 처리

### 컴플라이언스

- [ ] GDPR 준수 (EU 사용자)
- [ ] CCPA 준수 (캘리포니아 사용자)
- [ ] 개인정보 처리방침 게시
- [ ] 서비스 약관 게시
- [ ] 쿠키 정책 (해당되는 경우)
- [ ] 데이터 처리 계약서 제공

---

## 취약점 보고 {#vulnerability-reporting}

### 책임 있는 공개(Responsible Disclosure)

보안 취약점을 발견하셨다면 책임 있는 방식으로 보고해 주시기 바랍니다.

### 보고 절차

1. **이메일**: `security@idiomark.org`로 상세 내용 전송
2. **포함 내용**: 설명, 재현 단계, 영향 평가
3. **응답 기간**: 48시간 이내 응답을 목표로 합니다
4. **공개**: 수정 사항이 배포된 후 조율된 공개(coordinated disclosure) 진행

### 보안 정책

- 보고된 모든 취약점을 조사합니다
- 보안 권고문에서 연구자를 표기합니다
- 연구자와 협력하여 문제를 이해하고 수정합니다
- 수정 과정 전체에서 기밀을 유지합니다

### 버그 바운티

현재 공식 버그 바운티 프로그램은 운영하지 않습니다. 다만 책임 있는 공개를 인정하며, 당사의 재량으로 중대 취약점에 대해 보상을 제공할 수 있습니다.

### 보안 권고문

과거 보안 권고문은 다음 위치에 게시될 예정입니다:
```
https://github.com/idiomark/security-advisories
```

---

## 추가 리소스

### 관련 문서

- [Idiomark 명세](./spec.md) - 전체 프로토콜 명세
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [PKCE RFC 7636](https://datatracker.ietf.org/doc/html/rfc7636)

### 보안 표준

- **OWASP Top 10**: 웹 애플리케이션 보안 위험
- **OWASP ASVS**: 애플리케이션 보안 검증 표준
- **GDPR**: 일반 개인정보 보호법(유럽)
- **CCPA**: 캘리포니아 소비자 개인정보 보호법

### 연락처

보안 관련 문의사항:
- 이메일: `security@idiomark.org`
- PGP 키: 키서버에서 확인 가능

---

**Copyright (C) 2026 Idiomark contributors. Licensed under BUSL 1.1.**
