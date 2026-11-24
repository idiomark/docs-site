# Idiomark OAuth 플로우 아키텍처

## 목적

Idiomark는 **디지털 셀프 소버린티(self-sovereignty)**를 위해 설계되었습니다. 사용자는 공식 OAuth 인증을 통해 자신의 성격(personality) 데이터를 직접 추출합니다. 이것은 스크래핑 도구가 아닙니다.

## 인증 패턴

### 1. OAuth 2.0 (셀프 소버린티에 권장)

**플로우:**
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

**핵심 포인트:**
- 사용자는 **자신의 계정**에 대한 접근을 직접 승인합니다
- 토큰은 **인증된 사용자 본인의 데이터에만** 접근할 수 있습니다
- Idiomark는 다른 사용자의 데이터를 가져올 수 없습니다
- 스코프(scope)는 명시적으로 지정됩니다 (예: `read:org`, `read:user`)

---

### 2. 봇 토큰 (Discord, Slack, Telegram)

**패턴:**
```
User creates bot on platform → Gets bot token → Invites bot to THEIR servers
```

**접근 범위:**
- 봇은 **초대된 서버/채널에만** 접근할 수 있습니다
- 초대받지 않은 서버에는 접근할 수 없습니다
- 봇은 해당 서버의 메시지만 볼 수 있습니다

**보안:**
- 봇 토큰은 **서버 측 시크릿**으로 관리해야 합니다 (클라이언트 코드에 노출 금지)
- 사용자가 직접 봇을 초대해야 합니다 (Idiomark가 자동으로 초대할 수 없음)

---

### 3. 로컬 파일 가져오기 (Signal, WhatsApp)

**패턴:**
```
User exports data from platform → Uploads .idiomark/.db file → Parser reads local file
```

**접근 범위:**
- **로컬에서 내보낸 파일만** 읽습니다
- API 접근이 필요하지 않습니다
- 사용자가 명시적으로 파일을 제공합니다

**보안:**
- 처리는 **전적으로 클라이언트 측**에서 이루어집니다
- 외부 서버로 데이터가 전송되지 않습니다
- 파싱 후 파일은 폐기됩니다

---

### 4. 세션 쿠키/스크래핑 (TikTok, Behance)

**패턴:**
```
User provides session cookies → Scrapes public profile → Fragile, may violate ToS
```

**접근 범위:**
- **공개 데이터만** 대상으로 합니다 (누구나 볼 수 있는 데이터)
- 취약합니다 (쿠키 만료, 플랫폼의 스크래퍼 차단)
- 플랫폼 이용약관을 위반할 수 있습니다

**면책 조항:**
- 진지한 용도로는 권장하지 않습니다
- 공식 API가 존재하지 않는 경우에만 사용하세요
- UI에 "스크래핑"임을 명확히 표시하세요

---

## 구현 체크리스트

### 각 OAuth 어댑터별

- [ ] 플랫폼 개발자 포털에서 OAuth 앱 등록
- [ ] 리다이렉트 URI 설정: `https://your-domain.com/api/oauth/callback/{platform}`
- [ ] `client_id`와 `client_secret`을 환경 변수에 저장
- [ ] CSRF 방지를 위한 state 파라미터 구현
- [ ] 액세스 토큰을 안전하게 저장 (httpOnly 쿠키 또는 암호화된 DB)
- [ ] 리프레시 토큰 지원 (플랫폼이 제공하는 경우)
- [ ] 토큰 만료를 우아하게 처리
- [ ] 접근 권한을 해제하는 "연결 해제" 버튼 제공

### 보안 요구 사항

- 토큰을 localStorage에 저장하면 **안 됩니다** (XSS에 취약)
- `client_secret`을 클라이언트 측 코드에 노출하면 **안 됩니다**
- OAuth 콜백에는 **항상** HTTPS를 사용하세요
- 콜백에서 state 파라미터를 **항상** 검증하세요
- 퍼블릭 클라이언트에는 **항상** PKCE(Proof Key for Code Exchange)를 사용하세요

---

## 플랫폼별 OAuth URL

### GitHub
- **인증 URL:** `https://github.com/login/oauth/authorize`
- **토큰 URL:** `https://github.com/login/oauth/access_token`
- **스코프:** `read:user`, `read:org`, `repo` (비공개 저장소의 경우)
- **문서:** https://docs.github.com/en/apps/oauth-apps

### Twitter/X
- **인증 URL:** `https://twitter.com/i/oauth2/authorize`
- **토큰 URL:** `https://api.twitter.com/2/oauth2/token`
- **스코프:** `tweet.read`, `users.read`, `like.read`
- **문서:** https://developer.twitter.com/en/docs/authentication/oauth-2-0

### Reddit
- **인증 URL:** `https://www.reddit.com/api/v1/authorize`
- **토큰 URL:** `https://www.reddit.com/api/v1/access_token`
- **스코프:** `read`, `identity`, `history`, `subscribe`
- **문서:** https://github.com/reddit-archive/reddit/wiki/OAuth2

### Discord
- **인증 URL:** `https://discord.com/oauth2/authorize`
- **토큰 URL:** `https://discord.com/api/oauth2/token`
- **스코프:** 봇 전용 (`identify`, `guilds`, `messages.read`)
- **문서:** https://discord.com/developers/docs/topics/oauth2

---

## 예시: 콜백 핸들러 (Next.js App Router)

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

  // 에러 처리
  if (error) {
    return NextResponse.redirect(
      `/extract?error=${encodeURIComponent(error)}`
    )
  }

  // state 검증 (CSRF 방어)
  const savedState = await getStoredState(state)
  if (!savedState) {
    return NextResponse.redirect('/extract?error=invalid_state')
  }

  // 코드를 토큰으로 교환
  const token = await exchangeCodeForToken(params.platform, code)

  // 토큰을 안전하게 저장 (httpOnly 쿠키)
  const response = NextResponse.redirect('/extract')
  response.cookies.set(`idiomark_${params.platform}_token`, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30일
    path: '/'
  })

  return response
}
```

---

## 토큰 저장 전략

### 권장: 서버 측 세션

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

### 비권장: 클라이언트 측 저장

```
❌ localStorage - XSS에 취약
❌ sessionStorage - XSS에 취약
❌ URL params - 접근 로그에 기록됨
```

---

## 개인정보 및 윤리 성명

**Idiomark는 다음을 위해 설계되었습니다:**
- ✅ 사용자가 자신의 디지털 발자국을 직접 추출하는 것
- ✅ 휴대 가능한 성격 프로필 만들기
- ✅ 개인 데이터에 대한 셀프 소버린티

**Idiomark는 다음을 위해 설계되지 않았습니다:**
- ❌ 타인의 공개 데이터 스크래핑
- ❌ 감시나 배경 조사
- ❌ 동의 없는 비공개 데이터 접근
- ❌ 경쟁사 정보 수집

**사용자는 반드시:**
- 자신이 소유한 계정에서만 데이터를 추출해야 합니다
- 접근하는 데이터에 대한 명시적 권한을 가져야 합니다
- 플랫폼 이용약관을 존중해야 합니다
- 데이터 보호 법률(GDPR, CCPA)을 준수해야 합니다

---

*마지막 업데이트: 2025-02-12*
