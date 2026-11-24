---
title: API de Controle de Acesso
sidebar_label: Controle de Acesso
description: Permissões granulares, gerenciamento de equipes e SSO empresarial para o Idiomark
---

# API de Controle de Acesso

O `@idiomark/api-access-control` é um servidor de API baseado em Fastify que fornece permissões granulares, gerenciamento de equipes, ACLs de perfil, divulgação seletiva e integração com SSO empresarial para o Idiomark.

## Stack Tecnológica

- **Fastify** — Framework Node.js de alto desempenho
- **PostgreSQL** — Armazenamento persistente
- **Casbin** — Autorização RBAC + ABAC
- **JWT** — Autenticação por token
- **Swagger** — Documentação da API gerada automaticamente em `/docs`

## Instalação

```bash
cd packages/api-access-control
pnpm install
```

## Configuração

```bash
# Servidor
PORT=3001
HOST=0.0.0.0
LOG_LEVEL=info

# Banco de dados
DATABASE_URL=postgres://postgres:postgres@localhost:5432/idiomark_access_control

# Autenticação
JWT_SECRET=your-secret-key-here

# CORS (origens separadas por vírgula)
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

## Executando

```bash
# Desenvolvimento
pnpm dev

# Produção
pnpm build && pnpm start
```

API disponível em `http://localhost:3001` — documentação Swagger em `http://localhost:3001/docs`

## Endpoints da API

### Permissões

```
POST   /api/v1/permissions           Create permission
GET    /api/v1/permissions           List user permissions
GET    /api/v1/permissions/user      Current user's permissions
GET    /api/v1/permissions/:id       Get by ID
PUT    /api/v1/permissions/:id       Update
DELETE /api/v1/permissions/:id       Delete
POST   /api/v1/permissions/check     Check permission
```

### Equipes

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

### ACLs de perfil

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

### SSO empresarial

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

## Níveis de permissão

| Nível   | Descrição                        |
| ------- | -------------------------------- |
| `read`  | Visualizar o recurso             |
| `write` | Modificar o recurso              |
| `admin` | Gerenciar permissões             |
| `owner` | Controle total, incluindo exclusão |

## Níveis de visibilidade

| Nível     | Descrição                            |
| --------- | ------------------------------------ |
| `public`  | Visível para todos                   |
| `shared`  | Visível para beneficiários específicos |
| `private` | Visível apenas para o proprietário   |

## Divulgação seletiva

Compartilhe campos específicos com usuários específicos:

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

## Provedores de SSO

| Provedor             | Descrição                                  |
| -------------------- | ------------------------------------------ |
| **Okta**             | Provedor de identidade empresarial          |
| **Auth0**            | Gestão de identidade e acesso               |
| **Azure AD**         | Identidade em nuvem da Microsoft            |
| **Google Workspace** | Suíte empresarial do Google                 |

## Arquitetura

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

## Relacionados

- [Teams](./teams.md) — SDK de colaboração em equipe
- [Identity](./identity.md) — Verificação criptográfica de identidade
- [Referência da API](./api-reference.md) — API principal do Idiomark
