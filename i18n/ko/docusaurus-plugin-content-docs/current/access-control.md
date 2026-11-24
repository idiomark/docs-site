---
title: 접근 제어 API
sidebar_label: Access Control
description: Idiomark를 위한 세분화된 권한, 팀 관리, 엔터프라이즈 SSO
---

# 접근 제어 API

`@idiomark/api-access-control`은 Idiomark를 위한 세분화된 권한, 팀 관리, 프로필 ACL, 선택적 공개(selective disclosure), 엔터프라이즈 SSO 통합을 제공하는 Fastify 기반 API 서버입니다.

## 기술 스택

- **Fastify** — 고성능 Node.js 프레임워크
- **PostgreSQL** — 영구 저장소
- **Casbin** — RBAC + ABAC 인가
- **JWT** — 토큰 인증
- **Swagger** — `/docs`에서 자동 생성된 API 문서

## 설치

```bash
cd packages/api-access-control
pnpm install
```

## 설정

```bash
# Server
PORT=3001
HOST=0.0.0.0
LOG_LEVEL=info

# Database
DATABASE_URL=postgres://postgres:postgres@localhost:5432/idiomark_access_control

# Authentication
JWT_SECRET=your-secret-key-here

# CORS (comma-separated origins)
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

## 실행

```bash
# Development
pnpm dev

# Production
pnpm build && pnpm start
```

API는 `http://localhost:3001`에서, Swagger 문서는 `http://localhost:3001/docs`에서 이용할 수 있습니다.

## API 엔드포인트

### 권한

```
POST   /api/v1/permissions           Create permission
GET    /api/v1/permissions           List user permissions
GET    /api/v1/permissions/user      Current user's permissions
GET    /api/v1/permissions/:id       Get by ID
PUT    /api/v1/permissions/:id       Update
DELETE /api/v1/permissions/:id       Delete
POST   /api/v1/permissions/check     Check permission
```

### 팀

```
POST   /api/v1/teams                     Create team
GET    /api/v1/teams                     List user teams
GET    /api/v1/teams/:id                 Get team
PUT    /api/v1/teams/:id                 Update team
DELETE /api/v1/teams/:id                 Delete team
POST   /api/v1/teams/:id/members         Add member
GET    /api/v1/teams/:id/members         List members
PUT    /api/v1/teams/:id/members/:userId Update member
DELETE /api/v1/teams/:id/members/:userId Remove member
```

### 프로필 ACL

```
POST   /api/v1/profiles/:id/acl              Set ACL
GET    /api/v1/profiles/:id/acl              Get ACL
PUT    /api/v1/profiles/acl/:aclId           Update ACL entry
DELETE /api/v1/profiles/:id/acl              Clear ACL
DELETE /api/v1/profiles/acl/:aclId           Delete entry
GET    /api/v1/profiles/:id/check            Check access
POST   /api/v1/profiles/:id/disclosure       Set selective disclosure
GET    /api/v1/profiles/:id/disclosure       Get disclosures
DELETE /api/v1/profiles/:id/disclosure       Delete disclosure
GET    /api/v1/profiles/:id/fields           Visible fields
GET    /api/v1/profiles/:id/fields/:path/check  Check field visibility
```

### 엔터프라이즈 SSO

```
GET    /api/v1/enterprise/sso/config           List configs
POST   /api/v1/enterprise/sso/config           Create config
GET    /api/v1/enterprise/sso/config/:id       Get config
PUT    /api/v1/enterprise/sso/config/:id       Update config
DELETE /api/v1/enterprise/sso/config/:id       Delete config
GET    /api/v1/enterprise/sso/:id/login        Get auth URL
GET    /api/v1/enterprise/sso/:id/callback     SSO callback
GET    /api/v1/enterprise/sso/config/:id/users User mappings
GET    /api/v1/enterprise/sso/user             Current user SSO
POST   /api/v1/enterprise/sso/config/:id/disconnect/:externalUserId  Disconnect
```

## 권한 수준

| 수준     | 설명                     |
| ------- | ------------------------------- |
| `read`  | 리소스 조회 |
| `write` | 리소스 수정 |
| `admin` | 권한 관리 |
| `owner` | 삭제를 포함한 전체 제어 |

## 공개 범위 수준

| 수준     | 설명                  |
| --------- | ---------------------------- |
| `public`  | 모든 사용자에게 표시 |
| `shared`  | 지정된 수혜자에게만 표시 |
| `private` | 소유자에게만 표시 |

## 선택적 공개(Selective Disclosure)

특정 필드를 특정 사용자와 공유합니다:

```bash
curl -X POST http://localhost:3001/api/v1/profiles/PROFILE_ID/disclosure \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "fieldPath": "personality.traits.openness",
    "visibility": "shared",
    "allowedGrantees": ["user-uuid-1", "user-uuid-2"]
  }'
```

## SSO 공급자

| 공급자             | 설명                    |
| -------------------- | ------------------------------ |
| **Okta**             | 엔터프라이즈 신원 공급자   |
| **Auth0**            | 신원 및 접근 관리 |
| **Azure AD**         | Microsoft 클라우드 신원       |
| **Google Workspace** | Google 엔터프라이즈 스위트        |

## 아키텍처

```
packages/api-access-control/
├── src/
│   ├── routes/        # API route handlers
│   ├── services/      # Business logic
│   ├── middleware/     # Auth and RBAC middleware
│   ├── casbin/        # Authorization models and policies
│   ├── database/      # Schema and migrations
│   └── index.ts       # Main server entry
├── test/              # Test suite
└── package.json
```

## 관련 문서

- [Teams](./teams.md) — 팀 협업 SDK
- [Identity](./identity.md) — 암호학적 신원 검증
- [API Reference](./api-reference.md) — Idiomark 핵심 API
