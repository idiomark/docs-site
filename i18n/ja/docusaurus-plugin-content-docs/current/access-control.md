---
title: アクセス制御 API
sidebar_label: アクセス制御
description: Idiomark のためのきめ細かな権限、チーム管理、エンタープライズ SSO
---

# アクセス制御 API

`@idiomark/api-access-control` は Fastify ベースの API サーバーで、Idiomark に対するきめ細かな権限、チーム管理、プロファイル ACL、選択的開示、エンタープライズ SSO 連携を提供します。

## 技術スタック

- **Fastify** — 高性能な Node.js フレームワーク
- **PostgreSQL** — 永続ストレージ
- **Casbin** — RBAC + ABAC 認可
- **JWT** — トークン認証
- **Swagger** — `/docs` で自動生成される API ドキュメント

## インストール

```bash
cd packages/api-access-control
pnpm install
```

## 設定

```bash
# サーバー
PORT=3001
HOST=0.0.0.0
LOG_LEVEL=info

# データベース
DATABASE_URL=postgres://postgres:postgres@localhost:5432/idiomark_access_control

# 認証
JWT_SECRET=your-secret-key-here

# CORS（カンマ区切りのオリジン）
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

## 実行

```bash
# 開発
pnpm dev

# 本番
pnpm build && pnpm start
```

API は `http://localhost:3001` で利用可能 — Swagger ドキュメントは `http://localhost:3001/docs` にあります。

## API エンドポイント {#api-endpoints}

### 権限

```
POST   /api/v1/permissions           Create permission
GET    /api/v1/permissions           List user permissions
GET    /api/v1/permissions/user      Current user's permissions
GET    /api/v1/permissions/:id       Get by ID
PUT    /api/v1/permissions/:id       Update
DELETE /api/v1/permissions/:id       Delete
POST   /api/v1/permissions/check     Check permission
```

### チーム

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

### プロファイル ACL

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

### エンタープライズ SSO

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

## 権限レベル

| レベル   | 説明                     |
| ------- | ------------------------------- |
| `read`  | リソースを閲覧               |
| `write` | リソースを変更             |
| `admin` | 権限を管理              |
| `owner` | 削除を含む完全な制御 |

## 可視性レベル

| レベル     | 説明                  |
| --------- | ---------------------------- |
| `public`  | 全員に公開          |
| `shared`  | 特定の許可対象者に公開 |
| `private` | 所有者のみ表示        |

## 選択的開示

特定のフィールドを特定のユーザーと共有します:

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

## SSO プロバイダー

| プロバイダー             | 説明                    |
| -------------------- | ------------------------------ |
| **Okta**             | エンタープライズ ID プロバイダー   |
| **Auth0**            | ID & アクセス管理 |
| **Azure AD**         | Microsoft クラウド ID       |
| **Google Workspace** | Google のエンタープライズスイート        |

## アーキテクチャ {#architecture}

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

## 関連ドキュメント

- [Teams](./teams.md) — チームコラボレーション SDK
- [Identity](./identity.md) — 暗号学的アイデンティティ検証
- [API リファレンス](./api-reference.md) — コア Idiomark API
