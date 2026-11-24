---
title: 팀
sidebar_label: 팀
description: Idiomark 파일을 위한 팀 협업과 접근 제어
---

# 팀

`@idiomark/teams`는 조직 전반에 걸쳐 Idiomark 파일을 관리하기 위한 엔터프라이즈 팀 협업 기능을 제공합니다. 역할, 권한, 초대, 리소스 공유, 완전한 감사 추적을 갖추고 있습니다.

## 설치

```bash
pnpm add @idiomark/teams
```

## 빠른 시작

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

## 팀 티어

| 티어       | 멤버 수   | 역할 수   | 리소스 수 | 가격   |
| ---------- | --------- | --------- | --------- | ------ |
| Free       | 5         | 3         | 10        | 무료   |
| Pro        | 50        | 20        | 1,000     | $29/월 |
| Enterprise | 무제한    | 무제한    | 무제한    | 협의   |

## 시스템 역할

| 역할   | 우선순위 | 권한                          |
| ------ | -------- | ----------------------------- |
| Owner  | 100      | 결제를 포함한 전체 접근       |
| Admin  | 80       | 결제를 제외한 모든 권한       |
| Member | 50       | 파일 읽기 접근                |
| Viewer | 20       | 읽기 전용                     |

### 커스텀 역할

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

## 권한 유형

| 리소스          | 작업                              |
| --------------- | --------------------------------- |
| `idiomark:files`     | read, write, delete, share, admin |
| `idiomark:profiles`  | read, write, delete, share, admin |
| `team:members`  | read, write, delete, admin        |
| `team:settings` | read, write, admin                |
| `billing:info`  | read, admin                       |
| `audit:logs`    | read                              |

### 권한 조건

```typescript
// Only the owner can delete
{ resource: 'idiomark:files', action: 'delete', condition: { type: 'owner', value: true } }

// Only the creator can edit
{ resource: 'idiomark:files', action: 'write', condition: { type: 'creator', value: true } }
```

## 리소스 공유

### 팀 전체와 공유

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "team",
});
```

### 특정 역할과 공유

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "roles",
  allowedRoles: ["admin", "editor"],
});
```

### 특정 사용자와 공유

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "specific",
  allowedUsers: ["user-id-1", "user-id-2"],
});
```

## 초대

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

## 감사 로깅

컴플라이언스를 위해 모든 작업이 기록됩니다:

```typescript
const logs = await audit.query(teamId, {
  eventType: "member:invited",
  startDate: new Date("2024-01-01"),
  limit: 100,
});
```

## API 레퍼런스

### TeamManager

| 메서드                           | 설명                |
| -------------------------------- | ------------------- |
| `create(name, owner, options)`   | 팀 생성             |
| `get(teamId)`                    | ID로 팀 조회        |
| `getBySlug(slug)`                | 슬러그로 팀 조회    |
| `update(teamId, updates, actor)` | 팀 업데이트         |
| `delete(teamId, actor)`          | 팀 삭제             |
| `listByUser(userId, options)`    | 사용자의 팀 나열    |
| `getStats(teamId)`               | 팀 통계 조회        |

### MemberManager

| 메서드                                              | 설명          |
| --------------------------------------------------- | ------------- |
| `addMember(teamId, userId, options)`                | 멤버 추가     |
| `removeMember(teamId, memberId, actor)`             | 멤버 제거     |
| `updateMemberRoles(teamId, memberId, roles, actor)` | 역할 업데이트 |
| `listMembers(teamId, options)`                      | 멤버 나열     |
| `countMembers(teamId)`                              | 멤버 수 세기  |

### ResourceManager

| 메서드                                                   | 설명                  |
| -------------------------------------------------------- | --------------------- |
| `shareResource(teamId, type, resourceId, name, options)` | 리소스 공유           |
| `unshareResource(teamId, sharedResourceId, actor)`       | 리소스 공유 해제      |
| `listResources(teamId, options)`                         | 공유된 리소스 나열    |
| `canAccessResource(teamId, userId, resourceId, roles)`   | 접근 권한 확인        |

### PermissionChecker

| 메서드                                            | 설명                    |
| ------------------------------------------------- | ----------------------- |
| `check(request, context)`                         | 단일 권한 확인          |
| `checkActions(userId, teamId, resource, actions)` | 여러 작업 확인          |

## 관련 문서

- [접근 제어](./access-control.md) — 엔터프라이즈 API 접근 제어
- [신원(Identity)](./identity.md) — 암호학적 신원 검증
