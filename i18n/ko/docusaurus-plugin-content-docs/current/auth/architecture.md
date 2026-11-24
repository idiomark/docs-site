# 인증 및 암호화 아키텍처

**버전:** 1.0.0
**마지막 업데이트:** 2025-02-13
**상태:** 프로덕션 준비 완료

## 개요

이 문서는 Idiomark의 **커스텀 인증 및 암호화 아키텍처**를 설명합니다. 최대한의 제어력, 보안 규정 준수, 장기적인 독립성을 위해 관리형 서비스(Clerk, NextAuth.js, Auth0)를 사용하는 대신 직접 구축하기로 결정했습니다.

### 핵심 설계 결정

| 결정 | 근거 |
|----------|------------|
| **커스텀 NextAuth.js v5** | 세션 관리, JWT 구현, OAuth 통합 지점에 대한 완전한 제어 |
| **AES-256-GCM 암호화** | 업계 표준 인증 암호화; Node.js 내장 crypto와 호환 (libsodium 의존성 문제 없음) |
| **사용자별 암호화 키** | 당사조차 사용자 데이터를 읽을 수 없음; GDPR/BIPA 설계 단계부터 준수 |
| **게스트-사용자 마이그레이션** | 마찰 없는 시작: 사용자가 게스트로 성격(personality)을 추출한 뒤 유료 계정으로 원활하게 전환 |
| **게스트 세션용 Redis** | 자동 만료 기능을 갖춘 빠른 TTL 기반 세션; rate limiting과 호환 |
| **영구 데이터용 PostgreSQL** | ACID 준수, JSON 지원, 성숙한 생태계 |

---

## 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   Next.js     │  │   Next.js     │  │   Next.js     │       │
│  │   Web App     │  │   Web App     │  │   Web App     │       │
│  │   (Playground) │  │   (Signup)    │  │   (Account)    │       │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘       │
│          │                     │                     │                     │
│          │ useAuth() Hook      │ authConfig          │ useAuth() Hook      │
│          │                     │                     │                     │
└──────────┼─────────────────────┼─────────────────────┼─────────────────────┘
           │                     │                     │
           ▼                     ▼                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        API GATEWAY                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │   Fastify     │  │   Fastify     │  │   Fastify     │  │  Fastify │  │
│  │   /guest/*    │  │   /auth/*     │  │   /profiles/*  │  │  /mfa   │  │
│  │   Routes      │  │   Routes       │  │   Routes       │  │ Routes  │  │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘  └───┬────┘  │
│          │                     │                     │              │        │
│          ▼                     ▼                     ▼              ▼        │
└──────────┼─────────────────────┼─────────────────────┼──────────────┼────────┘
           │                     │                     │              │
           │              ┌─────────────────────────┐       │              │
           │              │  MIDDLEWARE LAYER         │       │              │
           │              │  ┌───────────────────┐ │       │              │
           │              │  │  authenticateToken   │ │       │              │
           │              │  │  guestRateLimit    │ │       │              │
           │              │  └───────────────────┘ │       │              │
           │              └─────────────────────────┘       │              │
           │                                        │              │
┌─────────────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │  PostgreSQL   │  │    Redis      │  │    Redis      │  │PostgreSQL │  │
│  │  - users       │  │ - guest:*    │  │ - rate:*     │  │ - profiles │  │
│  │  - user_mfa    │  │ Sessions     │  │ Rate Limiting │  │ - user_*  │  │
│  │  - profiles    │  │ (1hr TTL)   │  │ (1hr window)  │  │ Tables   │  │
│  └───────────────┘  └──────────────┘  └──────────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 데이터 흐름

### 게스트 흐름 (인증되지 않음)

```
User Uploads Idiomark File
    │
    ▼
┌───────────────────┐
│  Web Playground    │
│  - Guest Session    │
│  - localStorage     │
└────────┬───────────┘
         │
         ▼ POST /api/v1/guest-sessions
┌─────────────────────────────┐
│  Guest Session Middleware     │
│  - Rate Limit Check          │
│  - Create Redis Entry          │
└────────┬────────────────────┘
         │
         ▼ Personality Extraction API
┌──────────────────────────────────┐
│  Core Package                   │
│  - Extract Personality            │
│  - Generate Results             │
└────────┬─────────────────────────┘
         │
         ▼ Save to Guest Session (Redis)
         │
         ▼ Show "Create Account" Prompt
         │
         ▼ User Clicks Signup → Migration Flow
```

### 회원가입 흐름 (게스트 핸드오프)

```
User Submits Signup Form
    │
    ▼ POST /api/v1/auth/signup
┌────────────────────────────────┐
│  Signup Handler                 │
│  1. Validate Email/Password     │
│  2. Hash Password (scrypt)       │
│  3. Create User Record           │
│  4. Generate Encryption Key      │
│  ┌─────────────────────────┐    │
│  │  GUEST SESSION HANDOFF  │    │
│  │  5. Check guest_session  │    │
│  │     cookie              │    │
│  │  6. Get guest data from  │    │
│  │     Redis              │    │
│  │  7. Encrypt with user's │    │
│  │     key               │    │
│  │  8. Create profile      │    │
│  │  9. Expire guest sess  │    │
│  └─────────────────────────┘    │
│  10. Generate JWT Token          │
│  11. Set session_cookie          │
└────────┬───────────────────────┘
         │
         ▼ 201 Created + Redirect to /account
```

### 인증된 사용자 흐름

```
User Logs In
    │
    ▼ POST /api/v1/auth/login
┌────────────────────────────┐
│  Login Handler               │
│  1. scrypt Verify           │
│  2. Generate JWT Token        │
│  3. Set session_cookie        │
└────────┬────────────────────┘
         │
         ▼ Redirect to /account
         │
    ┌──┴─────────────────────────┐
    │  Authenticated User Session  │
    │  - JWT in httpOnly cookie  │
    │  - /account Settings         │
    │  - /account Billing          │
    │  - Cloud Save Button         │
    └──┬─────────────────────────┘
         │
         ▼ POST /api/v1/profiles (Save to Cloud)
┌───────────────────────────────────────┐
│  Profile Service                          │
│  1. authenticateToken Middleware          │
│  2. Get user's encryption key           │
│  3. AES-256-GCM encrypt personality      │
│  4. Store in PostgreSQL                  │
└─────────────────────────────────────────────┘
```

---

## 보안 계층

### 계층 1: 네트워크 보안
- **Rate Limiting**: IP 기반, 엔드포인트별 (Redis INCR)
- **CORS**: 프로덕션 도메인에 맞게 구성
- **HTTPonly 쿠키**: 세션 토큰을 XSS로 접근할 수 없음
- **Secure 플래그**: 쿠키는 HTTPS에서만 전송 (프로덕션)

### 계층 2: 인증
- **비밀번호 해싱**: scrypt, N=16384, 64바이트 출력
- **JWT 토큰**: 30일 만료, 24시간 롤링 갱신
- **세션 관리**: 서버 측 검증, httpOnly 전용
- **MFA 지원**: 2FA용 TOTP (RFC 6238)

### 계층 3: 암호화
- **알고리즘**: AES-256-GCM (인증 암호화)
- **키 관리**: 사용자별 키 (32바이트, 무작위)
- **IV/Nonce**: 암호화마다 96비트 무작위 IV
- **인증 태그**: 128비트 인증 태그 (변조 감지)
- **키 저장소**: PostgreSQL에 암호화된 키 저장 (user_encryption_keys 테이블)

### 계층 4: 데이터 보호
- **GDPR 준수**: 사용자 데이터 암호화, 내보내기 가능, 삭제 가능
- **BIPA 준수**: 생체 데이터 암호화, 동의 추적
- **프라이버시 바이 디자인**: 서버조차 성격(personality) 데이터를 읽을 수 없음
- **잊힐 권리**: DELETE /api/v1/profiles/:id 로 모든 데이터 삭제

---

## 위협 모델

| 위협 | 대응 |
|--------|------------|
| **무차별 대입 비밀번호 공격** | scrypt 해싱 (느림), rate limiting (시간당 5회) |
| **세션 하이재킹** | httpOnly 쿠키, SameSite=lax, JWT 검증 |
| **XSS 세션 탈취** | httpOnly로 JavaScript 접근 차단, 짧은 토큰 만료 |
| **CSRF 공격** | SameSite 쿠키 속성, 상태 변경 시 토큰 검증 |
| **SQL 인젝션** | 파라미터화된 쿼리 (PostgreSQL $1, $2 등) |
| **데이터 유출** | 사용자별 AES-256-GCM 암호화 (DB 유출 = 무용지물) |
| **내부자 위협** | 사용자별 키; 관리자조차 사용자 데이터 복호화 불가 |
| **리플레이 공격** | JWT 만료, TOTP 시간 창 검증 |
| **MITM 공격** | HTTPS 전용, 인증서 피닝 (프로덕션) |

---

## 기술 스택

### 프론트엔드
- **프레임워크**: Next.js 15+ (App Router)
- **UI**: Tailwind CSS + shadcn/ui 컴포넌트
- **상태**: React Context (useAuth 훅)
- **저장소**: localStorage (게스트 세션)

### 백엔드
- **런타임**: Node.js 20+
- **프레임워크**: Fastify 4+
- **데이터베이스**: PostgreSQL 16+ (@fastify/postgres 사용)
- **캐시**: Redis 7+ (ioredis 사용)
- **암호화**: Node.js 내장 crypto (외부 의존성 없음)

### 라이브러리
```json
{
  "dependencies": {
    "fastify": "^4.0.0",
    "@fastify/jwt": "^7.0.0",
    "@fastify/postgres": "^5.0.0",
    "ioredis": "^5.0.0",
    "next": "^15.0.0",
    "react": "^19.0.0"
  }
}
```

---

## 규정 준수

### GDPR (일반 데이터 보호 규정)
- ✅ **적법한 근거**: 회원가입 시 명시적 동의 (필수 체크박스)
- ✅ **데이터 최소화**: 성격(personality) 데이터만 저장
- ✅ **접근권**: GET /api/v1/profiles 가 사용자 데이터를 반환
- ✅ **이동권**: 언제든지 .idiomark 파일 다운로드 가능
- ✅ **삭제권**: DELETE /api/v1/profiles/:id 로 모든 데이터 삭제
- ✅ **동의 추적**: gdpr_consent_at, marketing_consent_at 타임스탬프
- ✅ **암호화**: AES-256-GCM으로 적절한 보안 조치 제공

### BIPA (일리노이주 생체정보 프라이버시법)
- ✅ **서면 동의**: 회원가입 시 명시적 체크박스
- ✅ **데이터 보존**: 사용자가 언제든지 삭제 가능
- ✅ **암호화**: 생체 데이터 저장 시 암호화
- ✅ **판매 금지**: 마케팅 동의는 선택 사항이며 별도 추적
- ✅ **비공개**: is_public 플래그 기본값은 false

### CCPA (캘리포니아 소비자 프라이버시법)
- ✅ **알 권리**: /account 페이지에 저장된 모든 데이터 표시
- ✅ **삭제권**: 계정 삭제 옵션 제공
- ✅ **거부권**: 마케팅 동의 체크박스
- ✅ **판매 금지**: 데이터를 제3자에 판매하지 않음

---

## 관련 문서

- **API 레퍼런스** - 모든 엔드포인트와 스키마
- [보안 문서](/SECURITY) - 상세 보안 분석
- [배포 가이드](./deployment) - 설정 및 구성
- [개발자 가이드](./developer) - 기여 및 확장

---

## 변경 로그

| 버전 | 날짜 | 변경 내용 |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | 최초 커스텀 인증 구현 |
