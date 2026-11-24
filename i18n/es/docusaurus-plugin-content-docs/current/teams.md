---
title: Equipos
sidebar_label: Equipos
description: Colaboración en equipo y control de acceso para archivos Idiomark
---

# Equipos

`@idiomark/teams` proporciona colaboración en equipo de nivel empresarial para gestionar archivos Idiomark en organizaciones: roles, permisos, invitaciones, compartición de recursos y auditorías completas.

## Instalación

```bash
pnpm add @idiomark/teams
```

## Inicio rápido

```typescript
import {
  TeamManager,
  MemberManager,
  ResourceManager,
  PermissionChecker,
  InMemoryTeamStore,
  InMemoryAuditLogger,
} from "@idiomark/teams";

const store = new InMemoryTeamStore();
const audit = new InMemoryAuditLogger();

// Create a team
const teamMgr = new TeamManager(store, audit);
const team = await teamMgr.create("My Team", userId, {
  tier: "pro",
  description: "AI personality team",
});

// Add a member
const memberMgr = new MemberManager(store, audit);
await memberMgr.addMember(team.id, "user-id", {
  roles: ["admin"],
  email: "user@example.com",
});

// Share a Idiomark file
const resourceMgr = new ResourceManager(store, audit);
await resourceMgr.shareResource(
  team.id,
  "idiomark:files",
  "file-id",
  "My Personality",
  {
    scope: "roles",
    allowedRoles: ["admin", "member"],
  },
);

// Check permissions
const checker = new PermissionChecker();
const result = await checker.check(
  {
    userId: "user-id",
    teamId: team.id,
    resource: "idiomark:files",
    action: "read",
  },
  context,
);
```

## Niveles de equipo

| Nivel       | Miembros   | Roles     | Recursos | Precio  |
| ---------- | --------- | --------- | --------- | ------ |
| Free       | 5         | 3         | 10        | Gratis   |
| Pro        | 50        | 20        | 1.000     | $29/mes |
| Enterprise | Ilimitados | Ilimitados | Ilimitados | A medida |

## Roles del sistema

| Rol   | Prioridad | Permisos                   |
| ------ | -------- | ----------------------------- |
| Owner  | 100      | Acceso completo incluida la facturación |
| Admin  | 80       | Todo excepto facturación            |
| Member | 50       | Acceso de lectura a archivos          |
| Viewer | 20       | Solo lectura                     |

### Roles personalizados

```typescript
const role: Role = {
  id: "role-id",
  teamId: "team-id",
  name: "Editor",
  description: "Can edit but not delete",
  isSystemRole: false,
  permissions: [
    { resource: "idiomark:files", action: "read", condition: null },
    { resource: "idiomark:files", action: "write", condition: null },
  ],
  priority: 60,
};
```

## Tipos de permisos

| Recurso        | Acciones                           |
| --------------- | --------------------------------- |
| `idiomark:files`     | read, write, delete, share, admin |
| `idiomark:profiles`  | read, write, delete, share, admin |
| `team:members`  | read, write, delete, admin        |
| `team:settings` | read, write, admin                |
| `billing:info`  | read, admin                       |
| `audit:logs`    | read                              |

### Condiciones de permisos

```typescript
// Only the owner can delete
{ resource: 'idiomark:files', action: 'delete', condition: { type: 'owner', value: true } }

// Only the creator can edit
{ resource: 'idiomark:files', action: 'write', condition: { type: 'creator', value: true } }
```

## Compartición de recursos

### Compartir con todo el equipo

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "team",
});
```

### Compartir con roles específicos

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "roles",
  allowedRoles: ["admin", "editor"],
});
```

### Compartir con usuarios específicos

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "specific",
  allowedUsers: ["user-id-1", "user-id-2"],
});
```

## Invitaciones

```typescript
import { InvitationManager } from "@idiomark/teams";

const inviteMgr = new InvitationManager(store, audit);

// Create invitation
const invite = await inviteMgr.create(
  teamId,
  {
    email: "user@example.com",
    roles: ["member"],
    message: "Join our team!",
    expiresInSeconds: 604800, // 7 days
  },
  actorId,
);

// Accept invitation
const { team, member } = await inviteMgr.accept(invite.token, userId, {
  displayName: "User Name",
  email: "user@example.com",
});

// Revoke invitation
await inviteMgr.revoke(invitationId, actorId);
```

## Registro de auditoría

Todas las operaciones se registran para cumplir normativas:

```typescript
const logs = await audit.query(teamId, {
  eventType: "member:invited",
  startDate: new Date("2024-01-01"),
  limit: 100,
});
```

## Referencia de la API

### TeamManager

| Método                           | Descripción         |
| -------------------------------- | ------------------- |
| `create(name, owner, options)`   | Crear un equipo       |
| `get(teamId)`                    | Obtener equipo por ID      |
| `getBySlug(slug)`                | Obtener equipo por slug    |
| `update(teamId, updates, actor)` | Actualizar un equipo       |
| `delete(teamId, actor)`          | Eliminar un equipo       |
| `listByUser(userId, options)`    | Listar los equipos del usuario   |
| `getStats(teamId)`               | Obtener estadísticas del equipo |

### MemberManager

| Método                                              | Descripción   |
| --------------------------------------------------- | ------------- |
| `addMember(teamId, userId, options)`                | Añadir miembro    |
| `removeMember(teamId, memberId, actor)`             | Eliminar miembro |
| `updateMemberRoles(teamId, memberId, roles, actor)` | Actualizar roles  |
| `listMembers(teamId, options)`                      | Listar miembros  |
| `countMembers(teamId)`                              | Contar miembros |

### ResourceManager

| Método                                                   | Descripción           |
| -------------------------------------------------------- | --------------------- |
| `shareResource(teamId, type, resourceId, name, options)` | Compartir recurso        |
| `unshareResource(teamId, sharedResourceId, actor)`       | Dejar de compartir recurso      |
| `listResources(teamId, options)`                         | Listar recursos compartidos |
| `canAccessResource(teamId, userId, resourceId, roles)`   | Comprobar acceso          |

### PermissionChecker

| Método                                            | Descripción             |
| ------------------------------------------------- | ----------------------- |
| `check(request, context)`                         | Comprobar un permiso |
| `checkActions(userId, teamId, resource, actions)` | Comprobar varias acciones  |

## Relacionados

- [Control de acceso](./access-control.md) — Control de acceso a la API empresarial
- [Identidad](./identity.md) — Verificación de identidad criptográfica
