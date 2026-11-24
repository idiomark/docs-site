---
title: API de control de acceso
sidebar_label: Control de acceso
description: Permisos granulares, gestión de equipos y SSO empresarial para Idiomark
---

# API de control de acceso

`@idiomark/api-access-control` es un servidor de API basado en Fastify que proporciona permisos granulares, gestión de equipos, ACLs de perfiles, divulgación selectiva e integración de SSO empresarial para Idiomark.

## Stack tecnológico

- **Fastify** — Framework Node.js de alto rendimiento
- **PostgreSQL** — Almacenamiento persistente
- **Casbin** — Autorización RBAC + ABAC
- **JWT** — Autenticación por tokens
- **Swagger** — Documentación de la API autogenerada en `/docs`

## Instalación

```bash
cd packages/api-access-control
pnpm install
```

## Configuración

```bash
# Servidor
PORT=3001
HOST=0.0.0.0
LOG_LEVEL=info

# Base de datos
DATABASE_URL=postgres://postgres:postgres@localhost:5432/idiomark_access_control

# Autenticación
JWT_SECRET=your-secret-key-here

# CORS (orígenes separados por comas)
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

## Ejecución

```bash
# Desarrollo
pnpm dev

# Producción
pnpm build && pnpm start
```

API disponible en `http://localhost:3001` — Documentación Swagger en `http://localhost:3001/docs`

## Endpoints de la API {#api-endpoints}

### Permisos

```
POST   /api/v1/permissions           Crear permiso
GET    /api/v1/permissions           Listar permisos del usuario
GET    /api/v1/permissions/user      Permisos del usuario actual
GET    /api/v1/permissions/:id       Obtener por ID
PUT    /api/v1/permissions/:id       Actualizar
DELETE /api/v1/permissions/:id       Eliminar
POST   /api/v1/permissions/check     Comprobar permiso
```

### Equipos

```
POST   /api/v1/teams                     Crear equipo
GET    /api/v1/teams                     Listar equipos del usuario
GET    /api/v1/teams/:id                 Obtener equipo
PUT    /api/v1/teams/:id                 Actualizar equipo
DELETE /api/v1/teams/:id                 Eliminar equipo
POST   /api/v1/teams/:id/members         Añadir miembro
GET    /api/v1/teams/:id/members         Listar miembros
PUT    /api/v1/teams/:id/members/:userId Actualizar miembro
DELETE /api/v1/teams/:id/members/:userId Quitar miembro
```

### ACLs de perfiles

```
POST   /api/v1/profiles/:id/acl              Establecer ACL
GET    /api/v1/profiles/:id/acl              Obtener ACL
PUT    /api/v1/profiles/acl/:aclId           Actualizar entrada de ACL
DELETE /api/v1/profiles/:id/acl              Vaciar ACL
DELETE /api/v1/profiles/acl/:aclId           Eliminar entrada
GET    /api/v1/profiles/:id/check            Comprobar acceso
POST   /api/v1/profiles/:id/disclosure       Establecer divulgación selectiva
GET    /api/v1/profiles/:id/disclosure       Obtener divulgaciones
DELETE /api/v1/profiles/:id/disclosure      Eliminar divulgación
GET    /api/v1/profiles/:id/fields           Campos visibles
GET    /api/v1/profiles/:id/fields/:path/check  Comprobar visibilidad de un campo
```

### SSO empresarial

```
GET    /api/v1/enterprise/sso/config           Listar configuraciones
POST   /api/v1/enterprise/sso/config           Crear configuración
GET    /api/v1/enterprise/sso/config/:id       Obtener configuración
PUT    /api/v1/enterprise/sso/config/:id       Actualizar configuración
DELETE /api/v1/enterprise/sso/config/:id       Eliminar configuración
GET    /api/v1/enterprise/sso/:id/login        Obtener URL de autenticación
GET    /api/v1/enterprise/sso/:id/callback     Callback de SSO
GET    /api/v1/enterprise/sso/config/:id/users Mapeos de usuarios
GET    /api/v1/enterprise/sso/user             SSO del usuario actual
POST   /api/v1/enterprise/sso/config/:id/disconnect/:externalUserId  Desconectar
```

## Niveles de permiso

| Nivel   | Descripción                              |
| ------- | ---------------------------------------- |
| `read`  | Ver el recurso                           |
| `write` | Modificar el recurso                     |
| `admin` | Gestionar permisos                       |
| `owner` | Control total, incluida la eliminación   |

## Niveles de visibilidad

| Nivel     | Descripción                                  |
| --------- | -------------------------------------------- |
| `public`  | Visible para todos                           |
| `shared`  | Visible para receptores concretos            |
| `private` | Visible solo para el propietario             |

## Divulgación selectiva

Comparte campos concretos con usuarios concretos:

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

## Proveedores de SSO

| Proveedor            | Descripción                                     |
| -------------------- | ----------------------------------------------- |
| **Okta**             | Proveedor de identidades empresarial            |
| **Auth0**            | Gestión de identidades y accesos                |
| **Azure AD**         | Identidad en la nube de Microsoft               |
| **Google Workspace** | Suite empresarial de Google                     |

## Arquitectura {#architecture}

```
packages/api-access-control/
├── src/
│   ├── routes/        # Manejadores de rutas de la API
│   ├── services/      # Lógica de negocio
│   ├── middleware/     # Middleware de autenticación y RBAC
│   ├── casbin/        # Modelos y políticas de autorización
│   ├── database/      # Esquema y migraciones
│   └── index.ts       # Entrada principal del servidor
├── test/              # Suite de pruebas
└── package.json
```

## Relacionados

- [Equipos](./teams.md) — SDK de colaboración en equipo
- [Identidad](./identity.md) — Verificación de identidad criptográfica
- [Referencia de la API](./api-reference.md) — API central de Idiomark
