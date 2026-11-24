---
title: 版本管理
sidebar_label: Versioning
description: 基于 Git 的 Idiomark 文件版本控制，支持 diff、合并与回滚
---

# 版本管理

`@idiomark/versioning` 为 Idiomark 文件提供基于 Git 的版本控制 —— 完整提交历史、分支、diff、带冲突解决的三方合并，以及基于快照的回滚。

## 安装

```bash
pnpm add @idiomark/versioning
```

## 快速上手

```typescript
import { createVersionControl } from "@idiomark/versioning";

// 初始化版本控制
const vc = await createVersionControl("./idiomark-repos");

// 提交一个新版本
const commit = await vc.commitVersion(
  "file-id",
  idiomarkFileContent,
  "Added new personality traits",
  { name: "John Doe", email: "john@example.com" },
);

// 获取版本历史
const history = await vc.getHistory("file-id", { limit: 10 });

// 创建分支
await vc.createBranch("file-id", "experiment-v2");

// 回滚
const rollbackMgr = vc.createRollbackManager();
await rollbackMgr.rollback("file-id", commit.sha);
```

## 核心组件

### VersionControl

每个 Idiomark 文件拥有独立的 Git 仓库：

```typescript
const vc = await createVersionControl("./idiomark-repos");

// 提交变更
const commit = await vc.commitVersion(
  fileId,
  content,
  "Updated voice settings",
  author,
);

// 带过滤条件的历史查询
const history = await vc.getHistory(fileId, {
  limit: 20,
  order: "desc",
  author: "User",
  branch: "main",
});

// 获取指定版本
const version = await vc.getVersion(fileId, commit.sha);

// 分支操作
await vc.createBranch(fileId, "feature-branch");
const branches = await vc.listBranches(fileId);
await vc.checkout(fileId, "feature-branch");
```

### DiffGenerator

比较 Idiomark 文件的两个版本：

```typescript
import { createDiffGenerator } from "@idiomark/versioning";

const diffGen = createDiffGenerator();
const diff = await diffGen.generateDiff(fromContent, toContent, {
  format: "json", // 'json' | 'unified' | 'minimal'
  fromSha: "abc123",
  toSha: "def456",
});

console.log(
  `${diff.summary.additions} additions, ${diff.summary.deletions} deletions`,
);
```

**Diff 格式：**

| 格式      | 描述                  |
| --------- | --------------------- |
| `json`    | JSON Patch（RFC 6902）|
| `unified` | unified diff 格式     |
| `minimal` | 仅变更内容            |

### MergeEngine

带冲突解决的三方合并：

```typescript
import { createMergeEngine } from "@idiomark/versioning";

const mergeEngine = createMergeEngine();

const result = await mergeEngine.merge(
  baseContent, // 共同祖先
  ourContent, // 我方的变更
  theirContent, // 对方的变更
  "auto", // 合并策略
);

if (!result.success) {
  for (const conflict of result.conflicts) {
    console.log(`Conflict at ${conflict.path}:`);
    console.log(`  Ours: ${JSON.stringify(conflict.ours)}`);
    console.log(`  Theirs: ${JSON.stringify(conflict.theirs)}`);
  }

  // 自动解决剩余冲突
  const { resolved, remaining } = await mergeEngine.autoResolve(
    result.conflicts,
    "ours",
  );
}
```

**合并策略：**

| 策略     | 描述                         |
| -------- | ---------------------------- |
| `auto`   | 自动合并，优先保留更多数据   |
| `manual` | 需要手动解决                 |
| `ours`   | 始终优先我方的变更           |
| `theirs` | 始终优先对方的变更           |
| `union`  | 同时保留两个版本             |

### RollbackManager

基于快照回滚到任意历史版本：

```typescript
import { createRollbackManager } from "@idiomark/versioning";

const rollbackMgr = createRollbackManager("./idiomark-snapshots");

// 创建回滚点
const snapshot = await rollbackMgr.createRollbackPoint(
  fileId,
  commit,
  "Stable version before major changes",
  "user-id",
);

// 回滚
const result = await rollbackMgr.rollback(fileId, snapshot.id);

// 清理旧快照
await rollbackMgr.cleanup(fileId, {
  keepRecent: 10,
  maxAge: 30 * 24 * 60 * 60 * 1000, // 30 天
});
```

### SnapshotManager

在高风险操作前自动创建快照：

```typescript
import { createSnapshotManager } from "@idiomark/versioning";

const snapshotMgr = createSnapshotManager();

await snapshotMgr.createAutoSnapshot(fileId, content, "pre-update");
await snapshotMgr.createAutoSnapshot(fileId, content, "pre-merge");
```

## REST API

为 Web 集成提供的内置路由：

```
GET    /api/versions/:fileId              - Version history
GET    /api/versions/:fileId/:sha         - Get specific version
GET    /api/versions/:fileId/diff         - Diff between versions
GET    /api/versions/:fileId/branches     - List branches
GET    /api/versions/:fileId/status       - Repository status
GET    /api/versions/:fileId/rollback     - List rollback points
POST   /api/versions/:fileId/branch       - Create branch
POST   /api/versions/:fileId/merge        - Merge branches
POST   /api/versions/:fileId/rollback     - Rollback to version
POST   /api/versions/:fileId/snapshot     - Create snapshot
DELETE /api/snapshots/:snapshotId         - Delete snapshot
```

```typescript
import { versionRoutes } from "@idiomark/versioning";
import express from "express";

const app = express();
for (const [route, handler] of Object.entries(versionRoutes)) {
  const [method, path] = route.split(" ");
  app[method.toLowerCase()](path, handler);
}
```

## 相关链接

- [存储](./storage.md) —— 多供应商 Idiomark 文件存储
- [同步](./sync.md) —— 实时同步
- [身份](./identity.md) —— 密码学身份与签名
