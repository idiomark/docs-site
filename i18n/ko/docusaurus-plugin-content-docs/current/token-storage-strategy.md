# 토큰 저장 전략

**날짜:** 2026-02-12
**상태:** 기술 명세
**적용 대상:** Idiomark Connect, 어댑터, 웹 애플리케이션

## 요약

이 문서는 Idiomark 애플리케이션을 위한 토큰 저장 전략을 정의합니다. 권장 접근 방식은 **하이브리드 모델**입니다. 안전한 백엔드 저장소와 프런트엔드의 짧은 수명 세션 토큰을 함께 사용합니다.

**핵심 원칙:** 장수명 액세스 토큰이나 리프레시 토큰을 브라우저 localStorage에 절대 저장하지 않습니다. 백엔드를 안전한 토큰 볼트로 사용합니다.

---

## 위협 모델

### 방어 대상

| 위협 | 설명 | 위험 수준 |
|--------|-------------|------------|
| **XSS 공격** | 악성 스크립트가 localStorage를 읽음 | 높음 |
| **CSRF 공격** | 사이트 간 요청 위조 | 중간 |
| **물리적 기기 도난** | 무단 기기 접근 | 중간 |
| **MITM 공격** | 네트워크 가로채기 (HTTPS로 완화) | 낮음 |
| **내부자 위협** | 침해된 직원/관리자 | 낮음 |

### 보호 대상

- **플랫폼 OAuth 토큰** (Twitter, GitHub, Discord 등)
- **Idiomark Connect API 키**
- 장기 접근을 위한 **리프레시 토큰**
- **사용자 인증 세션**

---

## 비교: localStorage vs. 백엔드 저장

### localStorage / sessionStorage

#### 장점
- 구현이 간단함
- 백엔드 인프라가 필요 없음
- 서버 부하 감소
- 빠른 읽기/쓰기

#### 단점
- **모든 JavaScript가 접근 가능** (XSS 취약점)
- 자동 만료 없음 (수동 정리 필요)
- 기본적으로 암호화되지 않음
- 서브도메인 간 공유됨 (잠재적 유출)
- 중앙에서 철회할 수 없음
- 약 5-10MB로 제한됨

### 안전한 백엔드 저장

#### 장점
- **XSS로부터 보호됨** (JavaScript가 접근 불가)
- 중앙화된 철회 기능
- 저장 시 암호화 구현 가능
- 감사 로깅 기능
- 안전한 토큰 로테이션 지원
- 여러 기기에서 동작

#### 단점
- 추가 인프라 필요
- 토큰 작업에 지연 시간 추가
- 더 복잡한 구현
- 안전한 세션 관리 필요

---

## 권장 전략: 하이브리드 접근

### 아키텍처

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

### 토큰 유형과 저장 위치

| 토큰 유형 | 저장 위치 | TTL | 로테이션 전략 |
|------------|------------------|-----|-------------------|
| **액세스 토큰** (플랫폼) | 백엔드 암호화 | 1-2시간 | 리프레시 토큰으로 자동 갱신 |
| **리프레시 토큰** (플랫폼) | 백엔드 암호화 | 30-90일 | 사용 시 로테이션 |
| **API 키** (Idiomark) | 백엔드 암호화 | 만료 없음 | 수동 로테이션 |
| **세션 토큰** (사용자 인증) | httpOnly 쿠키 | 15분 | 활동 시 갱신 |
| **CSRF 토큰** | 서버 기반 검증기 | 세션별 | 민감한 작업 시 재생성 |

---

## 구현 가이드라인

### 1. 프런트엔드 (브라우저)

```typescript
// ✅ GOOD: No sensitive tokens stored
// Session handled by httpOnly cookie
const response = await fetch('/api/extract', {
  method: 'POST',
  credentials: 'include', // Sends session cookie
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ platform: 'twitter', username })
})

// ❌ BAD: Never do this
localStorage.setItem('twitter_token', token)
localStorage.setItem('api_key', apiKey)
```

### 2. 백엔드 (토큰 볼트)

```typescript
// Secure token storage interface
interface TokenVault {
  // Store encrypted token
  store(userId: string, platform: string, token: OAuthToken): Promise<void>

  // Retrieve token for API proxying
  retrieve(userId: string, platform: string): Promise<OAuthToken | null>

  // Revoke all tokens for user
  revokeAll(userId: string): Promise<void>

  // Rotate refresh token
  rotateRefreshToken(userId: string, platform: string): Promise<string>
}

// Encryption at rest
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

### 3. 토큰 프록시 패턴

```typescript
// Frontend requests data through our backend
// Backend adds the stored token to the outbound request
app.get('/api/proxy/twitter/user', async (req, res) => {
  const userId = req.session.userId

  // Retrieve stored token
  const token = await tokenVault.retrieve(userId, 'twitter')
  if (!token) {
    return res.status(401).json({ error: 'Not connected' })
  }

  // Make request to Twitter with token
  const twitterResponse = await fetch('https://api.twitter.com/2/users/me', {
    headers: { Authorization: `Bearer ${token.accessToken}` }
  })

  return res.json(await twitterResponse.json())
})
```

### 4. 세션 관리

```typescript
// httpOnly cookie configuration
app.use(session({
  store: RedisStore({ client: redisClient }),
  secret: process.env.SESSION_SECRET,
  cookie: {
    httpOnly: true,      // Not accessible to JavaScript
    secure: true,        // HTTPS only
    sameSite: 'strict',  // CSRF protection
    maxAge: 15 * 60 * 1000, // 15 minutes
    path: '/'
  },
  rolling: true,         // Reset expiration on activity
  resave: false,
  saveUninitialized: false
}))
```

---

## 보안 체크리스트

### 개발 시
- [ ] localStorage나 sessionStorage에 액세스 토큰 없음
- [ ] URL이나 쿼리 파라미터에 토큰 없음
- [ ] 세션 쿠키가 httpOnly이고 secure임
- [ ] 상태 변경 작업에 CSRF 토큰 있음
- [ ] 프로덕션에서 HTTPS 강제

### 백엔드
- [ ] 토큰이 저장 시 암호화됨 (AES-256 이상)
- [ ] 데이터베이스 자격 증명이 앱 자격 증명과 분리됨
- [ ] 토큰 로테이션 구현됨
- [ ] 중앙화된 철회 엔드포인트 있음
- [ ] 토큰 작업의 감사 로깅 있음

### OAuth 플로우
- [ ] PKCE(Proof Key for Code Exchange) 사용
- [ ] CSRF 방지를 위한 state 파라미터
- [ ] redirect_uri 검증
- [ ] 안전하고 무작위적인 리다이렉트 URL 사용
- [ ] 짧은 수명의 인가 코드

---

## 플랫폼별 고려 사항

### Twitter/X
- 액세스 토큰: 2시간
- 리프레시 토큰 로테이션 필요
- API v2에 대한 추가 보안 요구 사항 존재

### GitHub
- 액세스 토큰: 철회 시까지 유효 (자동 만료 없음)
- 수동 만료를 두고 백엔드에 저장 (30일 권장)
- 토큰 스코프 지원

### Discord
- 액세스 토큰: 약 7일
- 리프레시 토큰: 30일
- 봇 애플리케이션에는 웹훅 토큰 저장 필요

---

## 마이그레이션 경로

### 현재 상태 (localStorage 사용 시)
1. **즉시**: 백엔드 토큰 저장 엔드포인트 추가
2. **마이그레이션**: 기존 토큰을 백엔드로 대량 이전
3. **지원 중단**: localStorage 접근에 경고 추가
4. **제거**: localStorage 토큰 처리 제거

### 타임라인
| 단계 | 기간 | 작업 |
|-------|----------|--------|
| 1 | 즉시 | 백엔드 토큰 볼트 구축 |
| 2 | 1주 | 백엔드 저장을 사용하는 OAuth 플로우 구현 |
| 3 | 2주 | 기존 사용자 마이그레이션 |
| 4 | 1개월 | localStorage 패턴 지원 중단 |
| 5 | 2개월 | localStorage 코드 경로 제거 |

---

## Idiomark Connect를 위한 권고 사항

### 핵심 원칙
> **"브라우저는 신뢰할 수 없는 환경입니다. 모든 민감한 자격 증명은 짧은 수명의 세션 식별자와 함께 서버 측에 저장되어야 합니다."**

### 구현 우선순위
1. **1단계** (MVP): httpOnly 세션을 갖춘 백엔드 토큰 볼트
2. **2단계**: 토큰 로테이션과 중앙화된 철회
3. **3단계**: 암호화된 백업을 갖춘 멀티 기기 동기화
4. **4단계**: 엔터프라이즈용 하드웨어 보안 모듈(HSM)

### localStorage의 허용 가능한 사용 사례
| 데이터 유형 | localStorage 사용 가능? | 비고 |
|-----------|------------------|-------|
| 세션 ID (토큰 참조) | ✅ 예 | 민감하지 않은 참조만 |
| 사용자 설정 | ✅ 예 | 민감하지 않은 설정 |
| UI 상태 | ✅ 예 | 임시 UI 상태 |
| 액세스 토큰 | ❌ 아니요 | 백엔드 사용 |
| 리프레시 토큰 | ❌ 아니요 | 백엔드 사용 |
| API 키 | ❌ 아니요 | 백엔드 사용 |
| 비밀번호 | ❌ 아니요 | 절대 저장 금지 |

---

## 참고 자료

- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [MDN: Web Storage API security considerations](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Stop using JWT for sessions](https://joeprevite.com/stop-using-jwt-for-sessions)

---

*문서 버전: 1.0*
*마지막 업데이트: 2026-02-12*
