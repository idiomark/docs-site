# Idiomark Cloud 구현 요약

**날짜:** 2026-02-19
**상태:** V1 완료

---

## 개요

Idiomark Cloud는 Idiomark를 위한 자기 주권 신원 인프라를 제공합니다. 사용자는 암호화 키를 소유하며, 단일 신원으로 모든 AI 플랫폼에서 인증할 수 있습니다.

---

## 아키텍처

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │────▶│   PostgreSQL    │
│  (Next.js)      │     │   (Fastify)     │     │   Database      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │────▶│   Cabinet API   │
│   (Chrome/FF)   │     │   (Profile Sync)│
└─────────────────┘     └─────────────────┘
```

---

## 구현된 컴포넌트

### 1. 백엔드 API (`packages/api`)

| 컴포넌트 | 파일 | 설명 |
|-----------|------|-------------|
| Identity Generation | `lib/identity.ts` | Ed25519 키 생성, 서명, 검증 |
| Adapter Signup | `routes/api/auth/adapter-signup.ts` | OAuth 기반 계정 생성 |
| Challenge Auth | `routes/api/auth/challenge.ts` | 챌린지-응답 인증 |
| GitHub OAuth | `routes/api/auth/oauth-github.ts` | 실제 GitHub OAuth 흐름 |
| Profile Service | `services/profile.service.ts` | 프로필 CRUD 작업 |

### 2. 웹 프론트엔드 (`web/app/cloud`)

| 페이지 | 라우트 | 설명 |
|------|-------|-------------|
| Dashboard | `/cloud` | 익스텐션 상태 표시가 포함된 어댑터 가입 |
| Dashboard | `/cloud/dashboard` | OAuth 콜백 처리기 |
| Profile | `/cloud/profile` | 성격 프로필 조회/편집 |
| Account | `/cloud/account` | 신원 및 어댑터 관리 |
| Layout | `layout.tsx` | 로그아웃이 포함된 공유 탐색 |

### 3. 브라우저 익스텐션 (`packages/browser-extension`)

| 컴포넌트 | 설명 |
|-----------|-------------|
| `cloud-api.ts` | 챌린지-응답 인증이 포함된 API 클라이언트 |
| `background.ts` | 익스텐션 백그라운드 워커 |
| `idiomark-web.ts` | 웹 앱 통신용 콘텐츠 스크립트 |

### 4. 문서 (`docs/cloud`)

| 문서 | 설명 |
|----------|-------------|
| `README.md` | 사용자 가이드 |
| `API.md` | 개발자 통합 |
| `DEVELOPER.md` | 기술적 구현 |
| `SECURITY.md` | 보안 조치 |

---

## 보안 기능

### 인증

| 기능 | 구현 |
|---------|---------------|
| 자기 주권 신원 | 클라이언트 측에서 생성된 Ed25519 키 |
| 개인 키 저장 | 브라우저 익스텐션 chrome.storage |
| 챌린지-응답 | 패스워드리스 인증 |
| JWT 세션 | 7일 만료 |
| 로그아웃 | 세션 삭제, 홈으로 리디렉션 |

### 보호 조치

| 기능 | 구현 |
|---------|---------------|
| 삭제 확인 | "DELETE MY IDENTITY" 입력 필요 |
| Raw JSON 토글 | 기본 숨김 |
| Origin 검증 | postMessage에 승인된 origin만 허용 |
| 세션 쿠키 | httpOnly, 프로덕션에서 secure |

---

## 사용자 흐름

### 신규 사용자 가입

```
1. 사용자가 /cloud 방문
2. GitHub 어댑터 클릭
3. GitHub OAuth로 리디렉션
4. GitHub에서 인증
5. /cloud/dashboard로 리디렉션
6. 신원 생성, 세션 저장
7. 익스텐션이 postMessage로 신원 수신
```

### 기존 사용자

```
1. 사용자가 /cloud 방문
2. 익스텐션이 감지되어 "connected" 상태 표시
3. 익스텐션이 챌린지-응답으로 자동 인증
4. Cabinet API에서 프로필 동기화
```

### 프로필 생성

```
1. 사용자가 /cloud/profile 방문 (프로필 없음)
2. "Create Profile" 클릭
3. /extract로 리디렉션
4. 플랫폼 선택, 인증
5. 성격 추출
6. 프로필이 클라우드에 저장
```

---

## 환경 변수

### 백엔드 (`packages/api/.env`)

```bash
# GitHub OAuth
GITHUB_CLIENT_ID=your-client-id
GITHUB_CLIENT_SECRET=your-client-secret

# URLs
FRONTEND_URL=http://localhost:3001

# Auth
JWT_SECRET=your-jwt-secret
COOKIE_SECRET=your-cookie-secret

# Database
DATABASE_URL=postgres://...
```

### 프론트엔드 (`web/.env.local`)

```bash
NEXT_PUBLIC_API_URL=http://localhost:3002
```

---

## 데이터베이스 스키마

### users
```sql
id              UUID PRIMARY KEY
github_id       TEXT UNIQUE
username        TEXT
email           TEXT
avatar_url      TEXT
created_at      TIMESTAMP
```

### profiles
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
name            TEXT
personality     JSONB
public_key      TEXT UNIQUE
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

### refresh_tokens
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
token           TEXT UNIQUE
expires_at      TIMESTAMP
created_at      TIMESTAMP
```

---

## API 엔드포인트

### 인증

| 메서드 | 엔드포인트 | 설명 |
|--------|----------|-------------|
| POST | `/api/v1/auth/adapter-signup` | OAuth를 통한 계정 생성 |
| POST | `/api/v1/auth/challenge` | 서명용 챌린지 조회 |
| POST | `/api/v1/auth/verify-challenge` | 서명된 챌린지 검증 |
| GET | `/api/v1/auth/me` | 현재 사용자 조회 |
| POST | `/api/v1/auth/logout` | 세션 종료 |
| GET | `/api/v1/auth/oauth/github` | GitHub OAuth 시작 |
| GET | `/api/v1/auth/oauth/github/callback` | OAuth 콜백 |

### 프로필

| 메서드 | 엔드포인트 | 설명 |
|--------|----------|-------------|
| GET | `/api/v1/profiles` | 사용자 프로필 목록 조회 |
| POST | `/api/v1/profiles` | 프로필 생성 |
| GET | `/api/v1/profiles/:id` | 프로필 조회 |
| PUT | `/api/v1/profiles/:id` | 프로필 업데이트 |
| DELETE | `/api/v1/profiles/:id` | 프로필 삭제 |
| POST | `/api/v1/profiles/:id/share` | 공유 토큰 생성 |

---

## 익스텐션 통신

### 메시지 타입

| 타입 | 방향 | 설명 |
|------|-----------|-------------|
| `Idiomark_CHECK_EXTENSION` | 웹 → 익스텐션 | 설치 여부 확인 |
| `Idiomark_EXTENSION_READY` | 익스텐션 → 웹 | 익스텐션 상태 |
| `Idiomark_IDENTITY_TRANSFER` | 웹 → 익스텐션 | OAuth 후 신원 전송 |
| `Idiomark_IDENTITY_TRANSFER_RESULT` | 익스텐션 → 웹 | 전송 결과 |
| `Idiomark_REQUEST_SYNC` | 웹 → 익스텐션 | 프로필 동기화 트리거 |
| `Idiomark_SYNC_RESULT` | 익스텐션 → 웹 | 동기화 결과 |

---

## 알려진 제한사항

| 제한사항 | 상태 | 계획 |
|------------|------|------|
| GitHub OAuth만 지원 | 현재 | Twitter, Discord 등 추가 |
| 레이트 리미팅 없음 | TODO | 프로덕션 전 추가 |
| 인메모리 챌린지 저장소 | 현재 | Redis로 교체 |
| 2FA 없음 | 향후 | 2026년 2분기 |
| 세션 관리 UI 없음 | 향후 | 세션 조회/철회 |

---

## 테스트

### 유닛 테스트

```bash
cd packages/api && pnpm test
```

### E2E 테스트

```bash
cd web && pnpm e2e cloud
```

### 수동 테스트

1. API 시작: `cd packages/api && pnpm dev`
2. 웹 시작: `cd web && pnpm dev`
3. 방문: http://localhost:3001/cloud
4. GitHub 클릭 → OAuth 완료
5. 대시보드에 사용자 정보가 표시되는지 확인

---

## 배포 체크리스트

- [ ] GitHub OAuth App 구성
- [ ] 환경 변수 설정
- [ ] 데이터베이스 마이그레이션 실행
- [ ] HTTPS 활성화
- [ ] CORS origin 구성
- [ ] 챌린지용 Redis 설정
- [ ] 레이트 리미팅 추가
- [ ] 로깅 구성

---

## 커밋 히스토리

| SHA | 설명 |
|-----|-------------|
| `437d131` | Challenge-based authentication |
| `55e5d5a` | Cloud nav link |
| `a4cb3ad` | Cloud dashboard page |
| `c0788f0` | Extension identity storage |
| `e726621` | Simplified popup UI |
| `982517f` | Integration tests |
| `4d4eb92` | Match main site aesthetic |
| `9097814` | Raw JSON toggle |
| `e5ab0c2` | Logout + delete confirmation |
| `cf5d8c0` | Frontend redesign |

---

## 다음 단계

1. **실제 OAuth** - Twitter, Discord, Bluesky 추가
2. **레이트 리미팅** - 인증 엔드포인트 보호
3. **Redis** - 인메모리 챌린지 저장소 교체
4. **2FA** - 2단계 인증
5. **세션 관리** - 세션 조회/철회
6. **감사 로깅** - 보안 이벤트 추적
