---
title: 团队
sidebar_label: Teams
description: Idiomark 文件的团队协作与访问控制
---

# 团队

`@idiomark/teams` 为跨组织管理 Idiomark 文件提供企业级团队协作 —— 角色、权限、邀请、资源共享和完整审计追踪。

## 安装

```bash
pnpm add @idiomark/teams
```

## 快速上手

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

// 创建团队
const teamMgr = new TeamManager(store, audit);
const team = await teamMgr.create("My Team", userId, {
  tier: "pro",
  description: "AI personality team",
});

// 添加成员
const memberMgr = new MemberManager(store, audit);
await memberMgr.addMember(team.id, "user-id", {
  roles: ["admin"],
  email: "user@example.com",
});

// 共享 Idiomark 文件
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

// 检查权限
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

## 团队套餐

| 套餐       | 成员数    | 角色数    | 资源数    | 价格    |
| ---------- | --------- | --------- | --------- | ------ |
| Free       | 5         | 3         | 10        | 免费   |
| Pro        | 50        | 20        | 1,000     | $29/月 |
| Enterprise | 无限制    | 无限制    | 无限制    | 定制   |

## 系统角色

| 角色   | 优先级 | 权限                           |
| ------ | -------- | ----------------------------- |
| Owner  | 100      | 包含计费在内的全部权限        |
| Admin  | 80       | 除计费外的全部权限            |
| Member | 50       | 文件读取权限                  |
| Viewer | 20       | 只读                          |

### 自定义角色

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

## 权限类型

| 资源             | 操作                              |
| --------------- | --------------------------------- |
| `idiomark:files`     | read, write, delete, share, admin |
| `idiomark:profiles`  | read, write, delete, share, admin |
| `team:members`  | read, write, delete, admin        |
| `team:settings` | read, write, admin                |
| `billing:info`  | read, admin                       |
| `audit:logs`    | read                              |

### 权限条件

```typescript
// 只有所有者可以删除
{ resource: 'idiomark:files', action: 'delete', condition: { type: 'owner', value: true } }

// 只有创建者可以编辑
{ resource: 'idiomark:files', action: 'write', condition: { type: 'creator', value: true } }
```

## 资源共享

### 与整个团队共享

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "team",
});
```

### 与特定角色共享

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "roles",
  allowedRoles: ["admin", "editor"],
});
```

### 与特定用户共享

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "specific",
  allowedUsers: ["user-id-1", "user-id-2"],
});
```

## 邀请

```typescript
import { InvitationManager } from "@idiomark/teams";

const inviteMgr = new InvitationManager(store, audit);

// 创建邀请
const invite = await inviteMgr.create(
  teamId,
  {
    email: "user@example.com",
    roles: ["member"],
    message: "Join our team!",
    expiresInSeconds: 604800, // 7 天
  },
  actorId,
);

// 接受邀请
const { team, member } = await inviteMgr.accept(invite.token, userId, {
  displayName: "User Name",
  email: "user@example.com",
});

// 吊销邀请
await inviteMgr.revoke(invitationId, actorId);
```

## 审计日志

所有操作都会记录，以满足合规要求：

```typescript
const logs = await audit.query(teamId, {
  eventType: "member:invited",
  startDate: new Date("2024-01-01"),
  limit: 100,
});
```

## API 参考

### TeamManager

| 方法                             | 描述         |
| -------------------------------- | ------------------- |
| `create(name, owner, options)`   | 创建团队       |
| `get(teamId)`                    | 按 ID 获取团队      |
| `getBySlug(slug)`                | 按 slug 获取团队    |
| `update(teamId, updates, actor)` | 更新团队       |
| `delete(teamId, actor)`          | 删除团队       |
| `listByUser(userId, options)`    | 列出用户的团队   |
| `getStats(teamId)`               | 获取团队统计信息 |

### MemberManager

| 方法                                                | 描述   |
| --------------------------------------------------- | ------------- |
| `addMember(teamId, userId, options)`                | 添加成员    |
| `removeMember(teamId, memberId, actor)`             | 移除成员 |
| `updateMemberRoles(teamId, memberId, roles, actor)` | 更新角色  |
| `listMembers(teamId, options)`                      | 列出成员  |
| `countMembers(teamId)`                              | 统计成员数量 |

### ResourceManager

| 方法                                                     | 描述           |
| -------------------------------------------------------- | --------------------- |
| `shareResource(teamId, type, resourceId, name, options)` | 共享资源        |
| `unshareResource(teamId, sharedResourceId, actor)`       | 取消共享资源      |
| `listResources(teamId, options)`                         | 列出已共享资源 |
| `canAccessResource(teamId, userId, resourceId, roles)`   | 检查访问权限          |

### PermissionChecker

| 方法                                              | 描述             |
| ------------------------------------------------- | ----------------------- |
| `check(request, context)`                         | 检查单个权限 |
| `checkActions(userId, teamId, resource, actions)` | 检查多个操作  |

## 相关链接

- [访问控制](./access-control.md) —— 企业级 API 访问控制
- [身份](./identity.md) —— 密码学身份验证
