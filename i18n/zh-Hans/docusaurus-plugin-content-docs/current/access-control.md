---
title: 访问控制 API
sidebar_label: Access Control
description: Idiomark 的细粒度权限、团队管理与 企业 SSO
---

# 访问控制 API

`@idiomark/api-access-control` 是一个基于 Fastify 的 API 服务器，为 Idiomark 提供细粒度权限、团队管理、档案 ACL、选择性披露以及企业 SSO 集成。

## 技术栈

- **Fastify** — 高性能 Node.js 框架
- **PostgreSQL** — 持久化存储
- **Casbin** — RBAC + ABAC 授权
- **JWT** — 令牌认证
- **Swagger** — 自动生成的 API 文档，位于 `/docs`

## 安装

```bash
cd packages/api-access-control
pnpm install
```

## 配置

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

## 运行

```bash
# 开发
pnpm dev

# 生产
pnpm build && pnpm start
```

API 可通过 `http://localhost:3001` 访问 — Swagger 文档位于 `http://localhost:3001/docs`

## API 端点

### 权限

```
POST   /api/v1/permissions           Create permission
GET    /api/v1/permissions           List user permissions
GET    /api/v1/permissions/user      Current user's permissions
GET    /api/v1/permissions/:id       Get by ID
PUT    /api/v1/permissions/:id       Update
DELETE /api/v1/permissions/:id       Delete
POST   /api/v1/permissions/check     Check permission
```

### 团队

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

### 档案 ACL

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

### 企业 SSO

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

## 权限级别

| 级别    | 说明                        |
| ------- | --------------------------- |
| `read`  | 查看资源                    |
| `write` | 修改资源                    |
| `admin` | 管理权限                    |
| `owner` | 完全控制，包括删除          |

## 可见性级别

| 级别      | 说明                    |
| --------- | ----------------------- |
| `public`  | 所有人可见              |
| `shared`  | 特定被授权者可见        |
| `private` | 仅所有者可见            |

## 选择性披露

与特定用户共享特定字段：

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

## SSO 提供商

| 提供商               | 说明                    |
| -------------------- | ----------------------- |
| **Okta**             | 企业身份提供商          |
| **Auth0**            | 身份与访问管理          |
| **Azure AD**         | 微软云身份              |
| **Google Workspace** | 谷歌企业套件            |

## 架构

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

## 相关文档

- [Teams](./teams.md) — 团队协作 SDK
- [Identity](./identity.md) — 加密身份验证
- [API 参考](./api-reference.md) — Idiomark 核心 API
