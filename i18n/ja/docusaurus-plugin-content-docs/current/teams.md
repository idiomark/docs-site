---
title: チーム
sidebar_label: チーム
description: Idiomark ファイルのチームコラボレーションとアクセス制御
---

# チーム

`@idiomark/teams` は、組織全体での Idiomark ファイル管理のためのエンタープライズチームコラボレーション機能を提供します — ロール、権限、招待、リソース共有、完全な監査証跡を備えています。

## インストール

```bash
pnpm add @idiomark/teams
```

## クイックスタート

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

// チームを作成
const teamMgr = new TeamManager(store, audit);
const team = await teamMgr.create("My Team", userId, {
  tier: "pro",
  description: "AI personality team",
});

// メンバーを追加
const memberMgr = new MemberManager(store, audit);
await memberMgr.addMember(team.id, "user-id", {
  roles: ["admin"],
  email: "user@example.com",
});

// Idiomark ファイルを共有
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

// 権限をチェック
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

## チームティア

| ティア     | メンバー数 | ロール数  | リソース数 | 価格   |
| ---------- | --------- | --------- | --------- | ------ |
| Free       | 5         | 3         | 10        | 無料   |
| Pro        | 50        | 20        | 1,000     | $29/月 |
| Enterprise | 無制限    | 無制限    | 無制限    | 別途相談 |

## システムロール

| ロール | 優先度 | 権限                           |
| ------ | -------- | ----------------------------- |
| Owner  | 100      | 請求を含むすべてのアクセス     |
| Admin  | 80       | 請求以外のすべて               |
| Member | 50       | ファイルへの読み取りアクセス   |
| Viewer | 20       | 読み取り専用                   |

### カスタムロール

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

## 権限の種類

| リソース        | 操作                              |
| --------------- | --------------------------------- |
| `idiomark:files`     | read, write, delete, share, admin |
| `idiomark:profiles`  | read, write, delete, share, admin |
| `team:members`  | read, write, delete, admin        |
| `team:settings` | read, write, admin                |
| `billing:info`  | read, admin                       |
| `audit:logs`    | read                              |

### 権限の条件

```typescript
// オーナーのみ削除できる
{ resource: 'idiomark:files', action: 'delete', condition: { type: 'owner', value: true } }

// 作成者のみ編集できる
{ resource: 'idiomark:files', action: 'write', condition: { type: 'creator', value: true } }
```

## リソース共有

### チーム全体と共有

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "team",
});
```

### 特定のロールと共有

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "roles",
  allowedRoles: ["admin", "editor"],
});
```

### 特定のユーザーと共有

```typescript
await resourceMgr.shareResource(teamId, "idiomark:files", fileId, name, {
  scope: "specific",
  allowedUsers: ["user-id-1", "user-id-2"],
});
```

## 招待

```typescript
import { InvitationManager } from "@idiomark/teams";

const inviteMgr = new InvitationManager(store, audit);

// 招待を作成
const invite = await inviteMgr.create(
  teamId,
  {
    email: "user@example.com",
    roles: ["member"],
    message: "Join our team!",
    expiresInSeconds: 604800, // 7 日間
  },
  actorId,
);

// 招待を承諾
const { team, member } = await inviteMgr.accept(invite.token, userId, {
  displayName: "User Name",
  email: "user@example.com",
});

// 招待を取り消す
await inviteMgr.revoke(invitationId, actorId);
```

## 監査ログ

コンプライアンスのため、すべての操作が記録されます:

```typescript
const logs = await audit.query(teamId, {
  eventType: "member:invited",
  startDate: new Date("2024-01-01"),
  limit: 100,
});
```

## API リファレンス

### TeamManager

| メソッド                         | 説明                |
| -------------------------------- | ------------------- |
| `create(name, owner, options)`   | チームを作成        |
| `get(teamId)`                    | ID でチームを取得   |
| `getBySlug(slug)`                | スラッグでチームを取得 |
| `update(teamId, updates, actor)` | チームを更新        |
| `delete(teamId, actor)`          | チームを削除        |
| `listByUser(userId, options)`    | ユーザーのチーム一覧を取得 |
| `getStats(teamId)`               | チームの統計を取得  |

### MemberManager

| メソッド                                            | 説明          |
| --------------------------------------------------- | ------------- |
| `addMember(teamId, userId, options)`                | メンバーを追加 |
| `removeMember(teamId, memberId, actor)`             | メンバーを削除 |
| `updateMemberRoles(teamId, memberId, roles, actor)` | ロールを更新  |
| `listMembers(teamId, options)`                      | メンバー一覧を取得 |
| `countMembers(teamId)`                              | メンバー数を取得 |

### ResourceManager

| メソッド                                                 | 説明                  |
| -------------------------------------------------------- | --------------------- |
| `shareResource(teamId, type, resourceId, name, options)` | リソースを共有        |
| `unshareResource(teamId, sharedResourceId, actor)`       | リソースの共有を解除  |
| `listResources(teamId, options)`                         | 共有リソースの一覧を取得 |
| `canAccessResource(teamId, userId, resourceId, roles)`   | アクセスをチェック    |

### PermissionChecker

| メソッド                                          | 説明                    |
| ------------------------------------------------- | ----------------------- |
| `check(request, context)`                         | 単一の権限をチェック    |
| `checkActions(userId, teamId, resource, actions)` | 複数の操作をチェック    |

## 関連

- [アクセス制御](./access-control.md) — エンタープライズ API アクセス制御
- [アイデンティティ](./identity.md) — 暗号学的アイデンティティ検証
