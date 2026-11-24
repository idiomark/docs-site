# Idiomark - API 레퍼런스

모든 Idiomark 서비스의 완전한 API 문서입니다.

## 목차

1. [스토리지 API](#storage-api)
2. [싱크 WebSocket API](#sync-websocket-api)
3. [신원 API](#identity-api)
4. [팀 API](#teams-api)
5. [추론 API](#inference-api)

---

## 스토리지 API {#storage-api}

Idiomark 파일을 위한 클라우드 스토리지 엔드포인트입니다.

### 베이스 URL

```
https://api.idiomark.org/storage
```

### 인증

모든 요청에는 Authorization 헤더에 API 키가 필요합니다:

```
Authorization: Bearer YOUR_API_KEY
```

### 엔드포인트

#### 파일 목록

```http
GET /api/storage/files
```

**쿼리 파라미터:**

| 파라미터 | 타입 | 기본값 | 설명 |
|-----------|------|---------|-------------|
| limit | integer | 100 | 반환할 파일의 최대 개수 |
| offset | integer | 0 | 건너뛸 파일 개수 |
| sortBy | string | created | 정렬 필드 (created, updated, name) |
| order | string | desc | 정렬 순서 (asc, desc) |

**응답:**

```json
{
  "files": [
    {
      "idiomark": "1.0.0",
      "id": "uuid-v4",
      "created": "2024-01-01T00:00:00Z",
      "updated": "2024-01-01T00:00:00Z",
      "metadata": { ... },
      "personality": { ... }
    }
  ],
  "total": 100,
  "limit": 100,
  "offset": 0
}
```

#### 파일 조회

```http
GET /api/storage/files/:id
```

**응답:**

```json
{
  "idiomark": "1.0.0",
  "id": "uuid-v4",
  "created": "2024-01-01T00:00:00Z",
  "updated": "2024-01-01T00:00:00Z",
  "metadata": { ... },
  "personality": { ... },
  "signature": "..."
}
```

#### 파일 생성

```http
POST /api/storage/files
```

**요청 본문:**

```json
{
  "idiomark": "1.0.0",
  "id": "uuid-v4",
  "created": "2024-01-01T00:00:00Z",
  "updated": "2024-01-01T00:00:00Z",
  "metadata": { ... },
  "personality": { ... }
}
```

**응답:**

```json
{
  "id": "uuid-v4",
  "version": "1",
  "etag": "abc123...",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### 파일 업데이트

```http
PUT /api/storage/files/:id
```

**요청 본문:** 파일 생성과 동일

**응답:** 파일 생성과 동일

#### 파일 삭제

```http
DELETE /api/storage/files/:id
```

**응답:**

```json
{
  "success": true
}
```

#### 존재 여부 확인

```http
HEAD /api/storage/files/:id
```

**응답:**
- `200 OK` - 파일이 존재함
- `404 Not Found` - 파일이 존재하지 않음

#### 싱크 트리거

```http
POST /api/storage/sync
```

**요청 본문:**

```json
{
  "fileId": "uuid-v4"
}
```

**응답:**

```json
{
  "success": true,
  "syncedAt": "2024-01-01T00:00:00Z"
}
```

#### 헬스 체크

```http
GET /api/storage/health
```

**응답:**

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00Z",
  "storage": {
    "type": "s3",
    "bucket": "idiomark-files",
    "region": "us-east-1"
  }
}
```

---

## 싱크 WebSocket API {#sync-websocket-api}

WebSocket을 사용하는 실시간 동기화입니다.

### 서버 URL

```
wss://api.idiomark.org/sync
```

### 인증

URL에 토큰을 넣거나 첫 메시지로 전송하여 연결합니다:

```
wss://api.idiomark.org/sync?token=YOUR_TOKEN
```

### 클라이언트 → 서버 메시지

#### 구독(Subscribe)

```json
{
  "type": "subscribe",
  "channel": "idiomark:file-id",
  "timestamp": 1234567890
}
```

#### 구독 해제(Unsubscribe)

```json
{
  "type": "unsubscribe",
  "channel": "idiomark:file-id",
  "timestamp": 1234567890
}
```

#### 싱크 요청 (풀)

```json
{
  "type": "sync:pull",
  "since": 1234567890,
  "timestamp": 1234567890
}
```

#### 프레즌스 갱신

```json
{
  "type": "presence:update",
  "status": "online",
  "data": {
    "typing": true
  },
  "timestamp": 1234567890
}
```

#### 핑(Ping)

```json
{
  "type": "ping",
  "timestamp": 1234567890
}
```

### 서버 → 클라이언트 메시지

#### 파일 생성됨

```json
{
  "type": "file:created",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### 파일 갱신됨

```json
{
  "type": "file:updated",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### 파일 삭제됨

```json
{
  "type": "file:deleted",
  "fileId": "uuid-v4",
  "timestamp": 1234567890
}
```

#### 싱크 시작됨

```json
{
  "type": "sync:started",
  "files": 5,
  "timestamp": 1234567890
}
```

#### 싱크 완료됨

```json
{
  "type": "sync:completed",
  "files": 5,
  "errors": 0,
  "timestamp": 1234567890
}
```

#### 싱크 충돌

```json
{
  "type": "sync:conflict",
  "fileId": "uuid-v4",
  "localVersion": "2",
  "remoteVersion": "3",
  "timestamp": 1234567890
}
```

#### 프레즌스 온라인

```json
{
  "type": "presence:online",
  "userId": "user-id",
  "device": "browser",
  "timestamp": 1234567890
}
```

#### 프레즌스 오프라인

```json
{
  "type": "presence:offline",
  "userId": "user-id",
  "timestamp": 1234567890
}
```

#### 프레즌스 타이핑

```json
{
  "type": "presence:typing",
  "userId": "user-id",
  "isTyping": true,
  "timestamp": 1234567890
}
```

#### 퐁(Pong)

```json
{
  "type": "pong",
  "timestamp": 1234567890
}
```

#### 오류

```json
{
  "type": "error",
  "message": "Error description",
  "code": 4000,
  "timestamp": 1234567890
}
```

### 채널

| 패턴 | 설명 | 예시 |
|---------|-------------|---------|
| `idiomark:{fileId}` | 특정 파일의 업데이트 | `idiomark:abc-123-def` |
| `user:{userId}` | 사용자의 모든 파일 | `user:user-123` |
| `presence:{userId}` | 사용자 프레즌스 | `presence:user-123` |

---

## 신원 API {#identity-api}

영지식 증명(zero-knowledge proof) 기반의 신원 검증입니다.

### 베이스 URL

```
https://api.idiomark.org/identity
```

### 엔드포인트

#### 키 쌍 생성

```http
POST /api/identity/generate
```

**요청 본문:**

```json
{
  "type": "ed25519"
}
```

**응답:**

```json
{
  "did": "did:idiomark:abc123...",
  "publicKey": "base64-public-key",
  "keyId": "abc123",
  "keyType": "ed25519",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

#### 클레임 발급

```http
POST /api/identity/issue
```

**요청 본문:**

```json
{
  "subject": "did:idiomark:user-id",
  "type": "platform:ownership",
  "data": {
    "platform": "twitter",
    "username": "@user",
    "userId": "123456",
    "profileUrl": "https://twitter.com/user"
  },
  "expiresAt": "2024-12-31T23:59:59Z"
}
```

**응답:**

```json
{
  "claim": { /* IdentityClaim */ },
  "id": "claim-id",
  "type": "platform:ownership",
  "subject": "did:idiomark:user-id",
  "issuer": "did:idiomark:issuer-id",
  "issuedAt": "2024-01-01T00:00:00Z",
  "expiresAt": "2024-12-31T23:59:59Z"
}
```

#### 클레임 철회

```http
DELETE /api/identity/claims/:id
```

**요청 본문:**

```json
{
  "reason": "No longer valid"
}
```

**응답:**

```json
{
  "success": true,
  "claim": { /* revoked claim */ }
}
```

#### 클레임 조회

```http
GET /api/identity/claims?subject=:subject
```

**응답:**

```json
{
  "subject": "did:idiomark:user-id",
  "claims": [ /* IdentityClaim[] */ ],
  "count": 5
}
```

#### 클레임 검증

```http
POST /api/identity/verify
```

**요청 본문:**

```json
{
  "claimId": "claim-id"
}
```

**응답:**

```json
{
  "claimId": "claim-id",
  "valid": true,
  "trustLevel": "high",
  "verifiedAt": "2024-01-01T00:00:00Z",
  "verifier": "idiomark-identity-verifier",
  "metadata": {
    "checks": ["revocation_check", "proof_verification", ...],
    "proofValid": true,
    "signatureValid": true,
    "notExpired": true,
    "notRevoked": true
  }
}
```

#### 신뢰 점수 조회

```http
GET /api/identity/trust/:subject
```

**응답:**

```json
{
  "subject": "did:idiomark:user-id",
  "score": 85,
  "level": "high",
  "breakdown": {
    "platformScore": 80,
    "ageScore": 60,
    "claimScore": 40,
    "proofScore": 90,
    "peerScore": 50
  },
  "calculatedAt": "2024-01-01T00:00:00Z"
}
```

#### ZK 증명 생성

```http
POST /api/identity/prove
```

**요청 본문:**

```json
{
  "type": "ownership",
  "publicInputs": {
    "username": "@user"
  },
  "privateInputs": {
    "privateKey": "..."
  },
  "verifier": "did:idiomark:verifier-id"
}
```

**응답:**

```json
{
  "proof": { /* ZeroKnowledgeProof */ },
  "type": "ownership",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

---

## 팀 API {#teams-api}

팀 협업 및 접근 제어입니다.

### 베이스 URL

```
https://api.idiomark.org/teams
```

### 엔드포인트

#### 팀 목록

```http
GET /api/teams
```

**응답:**

```json
{
  "teams": [ /* Team[] */ ],
  "count": 5
}
```

#### 팀 생성

```http
POST /api/teams
```

**요청 본문:**

```json
{
  "name": "My Team",
  "description": "Team for AI personalities",
  "slug": "my-team",
  "tier": "pro"
}
```

**응답:** Team 객체

#### 팀 조회

```http
GET /api/teams/:slug
```

**응답:** Team 객체

#### 팀 업데이트

```http
PUT /api/teams/:slug
```

**요청 본문:**

```json
{
  "name": "Updated Team Name",
  "description": "New description"
}
```

**응답:** 업데이트된 Team 객체

#### 팀 삭제

```http
DELETE /api/teams/:slug
```

**응답:**

```json
{
  "success": true
}
```

#### 멤버 목록

```http
GET /api/teams/:slug/members
```

**쿼리 파라미터:**

| 파라미터 | 타입 | 설명 |
|-----------|------|-------------|
| status | string | 상태로 필터 (active, pending 등) |
| roleId | string | 역할로 필터 |
| limit | integer | 최대 결과 수 |
| offset | integer | 페이지네이션 오프셋 |

**응답:**

```json
{
  "members": [ /* TeamMember[] */ ],
  "count": 10
}
```

#### 멤버 추가

```http
POST /api/teams/:slug/members
```

**요청 본문:**

```json
{
  "userId": "user-id",
  "roles": ["member"],
  "email": "user@example.com",
  "displayName": "User Name"
}
```

**응답:** TeamMember 객체

#### 멤버 제거

```http
DELETE /api/teams/:slug/members/:memberId
```

**응답:**

```json
{
  "success": true
}
```

#### 멤버 역할 업데이트

```http
PUT /api/teams/:slug/members/:memberId/roles
```

**요청 본문:**

```json
{
  "roles": ["admin", "member"]
}
```

**응답:** 업데이트된 TeamMember 객체

#### 리소스 목록

```http
GET /api/teams/:slug/resources
```

**쿼리 파라미터:**

| 파라미터 | 타입 | 설명 |
|-----------|------|-------------|
| type | string | 리소스 유형으로 필터 |
| scope | string | 스코프로 필터 |
| limit | integer | 최대 결과 수 |
| offset | integer | 페이지네이션 오프셋 |

**응답:**

```json
{
  "resources": [ /* SharedResource[] */ ],
  "count": 25
}
```

#### 리소스 공유

```http
POST /api/teams/:slug/resources
```

**요청 본문:**

```json
{
  "type": "idiomark:files",
  "resourceId": "file-id",
  "name": "My Personality",
  "scope": "roles",
  "allowedRoles": ["admin", "member"],
  "description": "Shared personality"
}
```

**응답:** SharedResource 객체

#### 리소스 공유 해제

```http
DELETE /api/teams/:slug/resources/:resourceId
```

**응답:**

```json
{
  "success": true
}
```

#### 초대 목록

```http
GET /api/teams/:slug/invitations
```

**응답:**

```json
{
  "invitations": [ /* Invitation[] */ ],
  "count": 3
}
```

#### 초대 생성

```http
POST /api/teams/:slug/invitations
```

**요청 본문:**

```json
{
  "email": "user@example.com",
  "roles": ["member"],
  "message": "Join our team!",
  "expiresInSeconds": 604800
}
```

**응답:** 토큰이 포함된 Invitation 객체

#### 초대 수락

```http
POST /api/invitations/:token/accept
```

**응답:**

```json
{
  "team": {
    "id": "team-id",
    "name": "Team Name",
    "slug": "team-slug"
  },
  "member": { /* TeamMember */ }
}
```

#### 초대 거절

```http
POST /api/invitations/:token/decline
```

**응답:**

```json
{
  "success": true
}
```

#### 초대 철회

```http
DELETE /api/teams/:slug/invitations/:invitationId
```

**응답:**

```json
{
  "success": true
}
```

#### 권한 확인

```http
POST /api/teams/:slug/permissions/check
```

**요청 본문:**

```json
{
  "userId": "user-id",
  "resource": "idiomark:files",
  "action": "read",
  "resourceId": "file-id"
}
```

**응답:**

```json
{
  "result": "allowed",
  "matchedPermissions": [ /* Permission[] */ ],
  "userRoles": ["member"],
  "error": null
}
```

---

## 추론 API {#inference-api}

성격 기반 응답을 생성합니다.

### 베이스 URL

```
https://api.idiomark.org/inference
```

### 엔드포인트

#### 응답 생성

```http
POST /api/inference/generate
```

**요청 본문:**

```json
{
  "message": "Hello! How are you today?",
  "personalityId": "file-id",
  "context": [
    {
      "role": "user",
      "content": "Hi there!",
      "timestamp": 1234567890
    }
  ],
  "options": {
    "temperature": 0.7,
    "maxTokens": 500
  }
}
```

**응답:**

```json
{
  "response": "Hello! I'm doing well, thanks for asking!",
  "personalityId": "file-id",
  "model": "claude-3-opus",
  "tokensUsed": 45,
  "timestamp": "2024-01-01T00:00:00Z"
}
```

#### 응답 스트리밍

```http
POST /api/inference/stream
```

**요청 본문:** 응답 생성과 동일

**응답:** Server-Sent Events (SSE) 스트림

```
data: {"delta": "Hello", "done": false, "personalityId": "file-id"}
data: {"delta": "!", "done": false, "personalityId": "file-id"}
data: {"delta": "", "done": true, "personalityId": "file-id"}
```

---

## 오류 코드

| 코드 | 설명 |
|------|-------------|
| 4000 | 잘못된 요청 |
| 4001 | 인증 실패 |
| 4002 | 권한 없음 |
| 4003 | 속도 제한 |
| 4004 | 찾을 수 없음 |
| 4005 | 검증 오류 |
| 5000 | 내부 서버 오류 |
| 5001 | 서비스 이용 불가 |

---

## 속도 제한

| 등급 | 요청/분 | 버스트 |
|------|-----------------|-------|
| Free | 60 | 10 |
| Pro | 600 | 100 |
| Enterprise | 6000 | 1000 |

속도 제한 헤더가 응답에 포함됩니다:

```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1234567890
```
