---
title: Équipes
sidebar_label: Équipes
description: Collaboration en équipe et contrôle d'accès pour les fichiers Idiomark
---

# Équipes

`@idiomark/teams` fournit une collaboration d'équipe de niveau entreprise pour gérer les fichiers Idiomark au sein des organisations — rôles, permissions, invitations, partage de ressources et pistes d'audit complètes.

## Installation

```bash
pnpm add @idiomark/teams
```

## Démarrage rapide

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

## Paliers d'équipe

| Palier       | Membres   | Rôles     | Ressources | Prix  |
| ---------- | --------- | --------- | --------- | ------ |
| Free       | 5         | 3         | 10        | Gratuit   |
| Pro        | 50        | 20        | 1 000     | 29 $/mois |
| Enterprise | Illimité | Illimité | Illimité | Sur mesure |

## Rôles système

| Rôle   | Priorité | Permissions                   |
| ------ | -------- | ----------------------------- |
| Owner  | 100      | Accès complet, facturation incluse |
| Admin  | 80       | Tout sauf la facturation            |
| Member | 50       | Accès en lecture aux fichiers          |
| Viewer | 20       | Lecture seule                     |

### Rôles personnalisés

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

## Types de permissions

| Ressource        | Actions                           |
| --------------- | --------------------------------- |
| `idiomark:files`     | read, write, delete, share, admin |
| `idiomark:profiles`  | read, write, delete, share, admin |
| `team:members`  | read, write, delete, admin        |
| `team:settings` | read, write, admin                |
| `billing:info`  | read, admin                       |
| `audit:logs`    | read                              |

### Conditions de permission

```typescript
// Only the owner can delete
{ resource: 'idiomark:files', action: 'delete', condition: { type: 'owner', value: true } }

// Only the creator can edit
{ resource: 'idiomark:files', action: 'write', condition: { type: 'creator', value: true } }
```

## Partage de ressources

### Partager avec toute l'équipe

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "team",
});
```

### Partager avec des rôles spécifiques

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "roles",
  allowedRoles: ["admin", "editor"],
});
```

### Partager avec des utilisateurs spécifiques

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "specific",
  allowedUsers: ["user-id-1", "user-id-2"],
});
```

## Invitations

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

## Journalisation d'audit

Toutes les opérations sont consignées à des fins de conformité :

```typescript
const logs = await audit.query(teamId, {
  eventType: "member:invited",
  startDate: new Date("2024-01-01"),
  limit: 100,
});
```

## Référence API

### TeamManager

| Méthode                           | Description         |
| -------------------------------- | ------------------- |
| `create(name, owner, options)`   | Créer une équipe       |
| `get(teamId)`                    | Obtenir une équipe par ID      |
| `getBySlug(slug)`                | Obtenir une équipe par slug    |
| `update(teamId, updates, actor)` | Mettre à jour une équipe       |
| `delete(teamId, actor)`          | Supprimer une équipe       |
| `listByUser(userId, options)`    | Lister les équipes de l'utilisateur   |
| `getStats(teamId)`               | Obtenir les statistiques de l'équipe |

### MemberManager

| Méthode                                              | Description   |
| --------------------------------------------------- | ------------- |
| `addMember(teamId, userId, options)`                | Ajouter un membre    |
| `removeMember(teamId, memberId, actor)`             | Retirer un membre |
| `updateMemberRoles(teamId, memberId, roles, actor)` | Mettre à jour les rôles  |
| `listMembers(teamId, options)`                      | Lister les membres  |
| `countMembers(teamId)`                              | Compter les membres |

### ResourceManager

| Méthode                                                   | Description           |
| -------------------------------------------------------- | --------------------- |
| `shareResource(teamId, type, resourceId, name, options)` | Partager une ressource        |
| `unshareResource(teamId, sharedResourceId, actor)`       | Ne plus partager la ressource      |
| `listResources(teamId, options)`                         | Lister les ressources partagées |
| `canAccessResource(teamId, userId, resourceId, roles)`   | Vérifier l'accès          |

### PermissionChecker

| Méthode                                            | Description             |
| ------------------------------------------------- | ----------------------- |
| `check(request, context)`                         | Vérifier une seule permission |
| `checkActions(userId, teamId, resource, actions)` | Vérifier plusieurs actions  |

## Voir aussi

- [Contrôle d'accès](./access-control.md) — Contrôle d'accès API de niveau entreprise
- [Identité](./identity.md) — Vérification d'identité cryptographique
