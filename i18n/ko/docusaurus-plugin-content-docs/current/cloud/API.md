# Idiomark Cloud - API 통합

프론트엔드가 백엔드 API에 연결하는 방식을 설명합니다.

## 아키텍처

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

## 인증 흐름 {#authentication-flow}

### 최초 가입

```
1. 사용자가 어댑터 버튼 클릭
2. 프론트엔드가 /api/v1/auth/adapter-signup 호출
3. 백엔드가 Ed25519 키 쌍 생성
4. 개인 키가 프론트엔드에 딱 한 번 반환됨
5. 사용자가 OAuth 제공자로 인증
6. 백엔드가 공개 키, 사용자 ID, 제공자 저장
7. JWT 토큰 발급
```

### 기존 사용자

```
1. 사용자가 어댑터 버튼 클릭
2. 프론트엔드가 /api/v1/auth/challenge에 챌린지 요청
3. 백엔드가 무작위 챌린지 문자열 반환
4. 프론트엔드가 저장된 개인 키로 챌린지 서명
5. 프론트엔드가 서명을 /api/v1/auth/verify-challenge로 전송
6. 백엔드가 공개 키로 서명 검증
7. JWT 토큰 발급
```

## API 엔드포인트 {#api-endpoints}

### 인증

| 엔드포인트 | 메서드 | 설명 |
|----------|--------|-------------|
| `/api/v1/auth/adapter-signup` | POST | OAuth를 통한 계정 생성 |
| `/api/v1/auth/challenge` | POST | 서명용 챌린지 조회 |
| `/api/v1/auth/verify-challenge` | POST | 서명된 챌린지 검증 |
| `/api/v1/auth/me` | GET | 현재 사용자 정보 조회 |
| `/api/v1/auth/logout` | POST | 세션 종료 |

### 프로필

| 엔드포인트 | 메서드 | 설명 |
|----------|--------|-------------|
| `/api/v1/profiles` | GET | 사용자 프로필 목록 조회 |
| `/api/v1/profiles` | POST | 새 프로필 생성 |
| `/api/v1/profiles/:id` | GET | 특정 프로필 조회 |
| `/api/v1/profiles/:id` | PUT | 프로필 업데이트 |
| `/api/v1/profiles/:id` | DELETE | 프로필 삭제 |
| `/api/v1/profiles/:id/share` | POST | 공유 토큰 생성 |

## 요청/응답 예제

### 가입

**요청:**
```http
POST /api/v1/auth/adapter-signup
Content-Type: application/json

{
  "provider": "github",
  "code": "abc123-oauth-code"
}
```

**응답:**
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

### 챌린지

**요청:**
```http
POST /api/v1/auth/challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA..."
}
```

**응답:**
```json
{
  "challenge": "idiomark-challenge-1234567890-abc-xyz"
}
```

### 챌린지 검증

**요청:**
```http
POST /api/v1/auth/verify-challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA...",
  "signature": "signature-base64-string"
}
```

**응답:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

## 에러 처리

모든 에러는 다음 형식을 따릅니다:

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

주요 에러 코드:

| 코드 | 설명 |
|------|-------------|
| `INVALID_PROVIDER` | 지원되지 않는 OAuth 제공자 |
| `INVALID_CODE` | OAuth 코드가 유효하지 않거나 만료됨 |
| `CHALLENGE_EXPIRED` | 챌린지가 만료됨 |
| `INVALID_SIGNATURE` | 서명 검증 실패 |
| `USER_NOT_FOUND` | 공개 키와 연결된 사용자가 없음 |

## 토큰 사용

Authorization 헤더에 JWT를 포함하세요:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

토큰은 7일 후 만료됩니다. 챌린지 흐름을 통해 재인증하여 갱신하세요.
