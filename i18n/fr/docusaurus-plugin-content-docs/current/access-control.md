---
title: API de contrôle d'accès
sidebar_label: Access Control
description: Permissions granulaires, gestion des équipes et SSO d'entreprise pour Idiomark
---

# API de contrôle d'accès

`@idiomark/api-access-control` est un serveur d'API basé sur Fastify offrant des permissions granulaires, la gestion des équipes, des ACL de profils, la divulgation sélective et l'intégration SSO d'entreprise pour Idiomark.

## Stack technique

- **Fastify** — Framework Node.js haute performance
- **PostgreSQL** — Stockage persistant
- **Casbin** — Autorisation RBAC + ABAC
- **JWT** — Authentification par jeton
- **Swagger** — Documentation API auto-générée sur `/docs`

## Installation

```bash
cd packages/api-access-control
pnpm install
```

## Configuration

```bash
# Serveur
PORT=3001
HOST=0.0.0.0
LOG_LEVEL=info

# Base de données
DATABASE_URL=postgres://postgres:postgres@localhost:5432/idiomark_access_control

# Authentification
JWT_SECRET=your-secret-key-here

# CORS (origines séparées par des virgules)
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

## Exécution

```bash
# Développement
pnpm dev

# Production
pnpm build && pnpm start
```

API disponible sur `http://localhost:3001` — Documentation Swagger sur `http://localhost:3001/docs`

## Points d'entrée API

### Permissions

```
POST   /api/v1/permissions           Create permission
GET    /api/v1/permissions           List user permissions
GET    /api/v1/permissions/user      Current user's permissions
GET    /api/v1/permissions/:id       Get by ID
PUT    /api/v1/permissions/:id       Update
DELETE /api/v1/permissions/:id       Delete
POST   /api/v1/permissions/check     Check permission
```

### Équipes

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

### ACL de profils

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

### SSO d'entreprise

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

## Niveaux de permission

| Niveau   | Description                     |
| ------- | ------------------------------- |
| `read`  | Consulter la ressource |
| `write` | Modifier la ressource |
| `admin` | Gérer les permissions |
| `owner` | Contrôle total, suppression incluse |

## Niveaux de visibilité

| Niveau     | Description                  |
| --------- | ---------------------------- |
| `public`  | Visible de tous |
| `shared`  | Visible par des bénéficiaires spécifiques |
| `private` | Visible uniquement par le propriétaire |

## Divulgation sélective

Partagez des champs précis avec des utilisateurs précis :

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

## Fournisseurs SSO

| Fournisseur             | Description                    |
| -------------------- | ------------------------------ |
| **Okta**             | Fournisseur d'identité d'entreprise |
| **Auth0**            | Gestion des identités et des accès |
| **Azure AD**         | Identité cloud Microsoft |
| **Google Workspace** | Suite d'entreprise Google |

## Architecture {#architecture}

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

## En rapport

- [Équipes](./teams.md) — SDK de collaboration d'équipe
- [Identité](./identity.md) — Vérification d'identité cryptographique
- [Référence API](./api-reference.md) — API cœur d'Idiomark
