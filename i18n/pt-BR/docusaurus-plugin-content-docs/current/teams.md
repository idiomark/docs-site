---
title: Teams
sidebar_label: Teams
description: Colaboração em equipe e controle de acesso para arquivos Idiomark
---

# Teams

O `@idiomark/teams` oferece colaboração em equipe de nível empresarial para gerenciar arquivos Idiomark em organizações — papéis, permissões, convites, compartilhamento de recursos e trilhas de auditoria completas.

## Instalação

```bash
pnpm add @idiomark/teams
```

## Início rápido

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

// Cria uma equipe
const teamMgr = new TeamManager(store, audit);
const team = await teamMgr.create("My Team", userId, {
  tier: "pro",
  description: "AI personality team",
});

// Adiciona um membro
const memberMgr = new MemberManager(store, audit);
await memberMgr.addMember(team.id, "user-id", {
  roles: ["admin"],
  email: "user@example.com",
});

// Compartilha um arquivo Idiomark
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

// Verifica permissões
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

## Níveis de equipe

| Nível       | Membros   | Papéis     | Recursos | Preço  |
| ---------- | --------- | --------- | --------- | ------ |
| Free       | 5         | 3         | 10        | Gratuito   |
| Pro        | 50        | 20        | 1.000     | US$ 29/mês |
| Enterprise | Ilimitado | Ilimitado | Ilimitado | Sob consulta |

## Papéis do sistema

| Papel   | Prioridade | Permissões                   |
| ------ | -------- | ----------------------------- |
| Owner  | 100      | Acesso completo, incluindo cobrança |
| Admin  | 80       | Tudo, exceto cobrança            |
| Member | 50       | Acesso de leitura aos arquivos          |
| Viewer | 20       | Somente leitura                     |

### Papéis personalizados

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

## Tipos de permissão

| Recurso        | Ações                           |
| --------------- | --------------------------------- |
| `idiomark:files`     | read, write, delete, share, admin |
| `idiomark:profiles`  | read, write, delete, share, admin |
| `team:members`  | read, write, delete, admin        |
| `team:settings` | read, write, admin                |
| `billing:info`  | read, admin                       |
| `audit:logs`    | read                              |

### Condições de permissão

```typescript
// Apenas o proprietário pode excluir
{ resource: 'idiomark:files', action: 'delete', condition: { type: 'owner', value: true } }

// Apenas quem criou pode editar
{ resource: 'idiomark:files', action: 'write', condition: { type: 'creator', value: true } }
```

## Compartilhamento de recursos

### Compartilhar com toda a equipe

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "team",
});
```

### Compartilhar com papéis específicos

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "roles",
  allowedRoles: ["admin", "editor"],
});
```

### Compartilhar com usuários específicos

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "specific",
  allowedUsers: ["user-id-1", "user-id-2"],
});
```

## Convites

```typescript
import { InvitationManager } from "@idiomark/teams";

const inviteMgr = new InvitationManager(store, audit);

// Cria um convite
const invite = await inviteMgr.create(
  teamId,
  {
    email: "user@example.com",
    roles: ["member"],
    message: "Join our team!",
    expiresInSeconds: 604800, // 7 dias
  },
  actorId,
);

// Aceita o convite
const { team, member } = await inviteMgr.accept(invite.token, userId, {
  displayName: "User Name",
  email: "user@example.com",
});

// Revoga o convite
await inviteMgr.revoke(invitationId, actorId);
```

## Registro de auditoria

Todas as operações são registradas para fins de conformidade:

```typescript
const logs = await audit.query(teamId, {
  eventType: "member:invited",
  startDate: new Date("2024-01-01"),
  limit: 100,
});
```

## Referência da API

### TeamManager

| Método                           | Descrição         |
| -------------------------------- | ------------------- |
| `create(name, owner, options)`   | Cria uma equipe       |
| `get(teamId)`                    | Obtém a equipe por ID      |
| `getBySlug(slug)`                | Obtém a equipe por slug    |
| `update(teamId, updates, actor)` | Atualiza uma equipe       |
| `delete(teamId, actor)`          | Exclui uma equipe       |
| `listByUser(userId, options)`    | Lista as equipes do usuário   |
| `getStats(teamId)`               | Obtém estatísticas da equipe |

### MemberManager

| Método                                              | Descrição   |
| --------------------------------------------------- | ------------- |
| `addMember(teamId, userId, options)`                | Adiciona membro    |
| `removeMember(teamId, memberId, actor)`             | Remove membro |
| `updateMemberRoles(teamId, memberId, roles, actor)` | Atualiza papéis  |
| `listMembers(teamId, options)`                      | Lista membros  |
| `countMembers(teamId)`                              | Conta membros |

### ResourceManager

| Método                                                   | Descrição           |
| -------------------------------------------------------- | --------------------- |
| `shareResource(teamId, type, resourceId, name, options)` | Compartilha recurso        |
| `unshareResource(teamId, sharedResourceId, actor)`       | Deixa de compartilhar recurso      |
| `listResources(teamId, options)`                         | Lista recursos compartilhados |
| `canAccessResource(teamId, userId, resourceId, roles)`   | Verifica acesso          |

### PermissionChecker

| Método                                            | Descrição             |
| ------------------------------------------------- | ----------------------- |
| `check(request, context)`                         | Verifica uma permissão |
| `checkActions(userId, teamId, resource, actions)` | Verifica várias ações  |

## Relacionados

- [Access Control](./access-control.md) — Controle de acesso à API empresarial
- [Identity](./identity.md) — Verificação criptográfica de identidade
