---
title: Teams
sidebar_label: Teams
description: Team-Kollaboration und Zugriffskontrolle für Idiomark-Dateien
---

# Teams

`@idiomark/teams` bietet Team-Kollaboration auf Enterprise-Niveau zur Verwaltung von Idiomark-Dateien organisationsübergreifend — Rollen, Berechtigungen, Einladungen, Ressourcenfreigabe und vollständige Audit-Trails.

## Installation

```bash
pnpm add @idiomark/teams
```

## Schnellstart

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

## Team-Tarife

| Tarif      | Mitglieder | Rollen    | Ressourcen | Preis  |
| ---------- | --------- | --------- | --------- | ------ |
| Free       | 5         | 3         | 10        | Kostenlos |
| Pro        | 50        | 20        | 1.000     | $29/Monat |
| Enterprise | Unbegrenzt | Unbegrenzt | Unbegrenzt | Auf Anfrage |

## Systemrollen

| Rolle  | Priorität | Berechtigungen                   |
| ------ | -------- | ----------------------------- |
| Owner  | 100      | Vollzugriff inklusive Abrechnung |
| Admin  | 80       | Alles außer Abrechnung            |
| Member | 50       | Lesezugriff auf Dateien          |
| Viewer | 20       | Nur Lesen                     |

### Benutzerdefinierte Rollen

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

## Berechtigungstypen

| Ressource       | Aktionen                           |
| --------------- | --------------------------------- |
| `idiomark:files`     | read, write, delete, share, admin |
| `idiomark:profiles`  | read, write, delete, share, admin |
| `team:members`  | read, write, delete, admin        |
| `team:settings` | read, write, admin                |
| `billing:info`  | read, admin                       |
| `audit:logs`    | read                              |

### Berechtigungsbedingungen

```typescript
// Only the owner can delete
{ resource: 'idiomark:files', action: 'delete', condition: { type: 'owner', value: true } }

// Only the creator can edit
{ resource: 'idiomark:files', action: 'write', condition: { type: 'creator', value: true } }
```

## Ressourcenfreigabe

### Mit dem gesamten Team teilen

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "team",
});
```

### Mit bestimmten Rollen teilen

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "roles",
  allowedRoles: ["admin", "editor"],
});
```

### Mit bestimmten Nutzern teilen

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "specific",
  allowedUsers: ["user-id-1", "user-id-2"],
});
```

## Einladungen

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

## Audit-Protokollierung

Alle Operationen werden zu Compliance-Zwecken protokolliert:

```typescript
const logs = await audit.query(teamId, {
  eventType: "member:invited",
  startDate: new Date("2024-01-01"),
  limit: 100,
});
```

## API-Referenz

### TeamManager

| Methode                          | Beschreibung         |
| -------------------------------- | ------------------- |
| `create(name, owner, options)`   | Team erstellen       |
| `get(teamId)`                    | Team nach ID abrufen      |
| `getBySlug(slug)`                | Team nach Slug abrufen    |
| `update(teamId, updates, actor)` | Team aktualisieren       |
| `delete(teamId, actor)`          | Team löschen       |
| `listByUser(userId, options)`    | Teams eines Nutzers auflisten   |
| `getStats(teamId)`               | Team-Statistiken abrufen |

### MemberManager

| Methode                                             | Beschreibung   |
| --------------------------------------------------- | ------------- |
| `addMember(teamId, userId, options)`                | Mitglied hinzufügen    |
| `removeMember(teamId, memberId, actor)`             | Mitglied entfernen |
| `updateMemberRoles(teamId, memberId, roles, actor)` | Rollen aktualisieren  |
| `listMembers(teamId, options)`                      | Mitglieder auflisten  |
| `countMembers(teamId)`                              | Mitglieder zählen |

### ResourceManager

| Methode                                                  | Beschreibung           |
| -------------------------------------------------------- | --------------------- |
| `shareResource(teamId, type, resourceId, name, options)` | Ressource teilen        |
| `unshareResource(teamId, sharedResourceId, actor)`       | Freigabe aufheben      |
| `listResources(teamId, options)`                         | Geteilte Ressourcen auflisten |
| `canAccessResource(teamId, userId, resourceId, roles)`   | Zugriff prüfen          |

### PermissionChecker

| Methode                                           | Beschreibung             |
| ------------------------------------------------- | ----------------------- |
| `check(request, context)`                         | Einzelne Berechtigung prüfen |
| `checkActions(userId, teamId, resource, actions)` | Mehrere Aktionen prüfen  |

## Verwandtes

- [Access Control](./access-control.md) — Enterprise-API-Zugriffskontrolle
- [Identity](./identity.md) — Kryptografische Identitätsprüfung
