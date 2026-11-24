---
title: バージョニング
sidebar_label: バージョニング
description: 差分・マージ・ロールバックを備えた、Idiomark ファイルの Git ベースのバージョン管理
---

# バージョニング

`@idiomark/versioning` は、Idiomark ファイルのための Git ベースのバージョン管理を提供します — 完全なコミット履歴、ブランチング、差分比較、コンフリクト解決付きの 3 ウェイマージ、スナップショットベースのロールバックを備えています。

## インストール

```bash
pnpm add @idiomark/versioning
```

## クイックスタート

```typescript
import { createVersionControl } from "@idiomark/versioning";

// バージョン管理を初期化
const vc = await createVersionControl("./idiomark-repos");

// 新しいバージョンをコミット
const commit = await vc.commitVersion(
  "file-id",
  idiomarkFileContent,
  "Added new personality traits",
  { name: "John Doe", email: "john@example.com" },
);

// バージョン履歴を取得
const history = await vc.getHistory("file-id", { limit: 10 });

// ブランチを作成
await vc.createBranch("file-id", "experiment-v2");

// ロールバック
const rollbackMgr = vc.createRollbackManager();
await rollbackMgr.rollback("file-id", commit.sha);
```

## コアコンポーネント

### VersionControl

各 Idiomark ファイルは独自の Git リポジトリを持ちます:

```typescript
const vc = await createVersionControl("./idiomark-repos");

// 変更をコミット
const commit = await vc.commitVersion(
  fileId,
  content,
  "Updated voice settings",
  author,
);

// フィルター付きの履歴
const history = await vc.getHistory(fileId, {
  limit: 20,
  order: "desc",
  author: "User",
  branch: "main",
});

// 特定のバージョンを取得
const version = await vc.getVersion(fileId, commit.sha);

// ブランチング
await vc.createBranch(fileId, "feature-branch");
const branches = await vc.listBranches(fileId);
await vc.checkout(fileId, "feature-branch");
```

### DiffGenerator

Idiomark ファイルの 2 つのバージョンを比較します:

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

**差分フォーマット:**

| フォーマット | 説明                  |
| --------- | --------------------- |
| `json`    | JSON Patch(RFC 6902) |
| `unified` | unified diff 形式     |
| `minimal` | 変更のみ              |

### MergeEngine

コンフリクト解決付きの 3 ウェイマージ:

```typescript
import { createMergeEngine } from "@idiomark/versioning";

const mergeEngine = createMergeEngine();

const result = await mergeEngine.merge(
  baseContent, // 共通の祖先
  ourContent, // 自分側の変更
  theirContent, // 相手側の変更
  "auto", // 戦略
);

if (!result.success) {
  for (const conflict of result.conflicts) {
    console.log(`Conflict at ${conflict.path}:`);
    console.log(`  Ours: ${JSON.stringify(conflict.ours)}`);
    console.log(`  Theirs: ${JSON.stringify(conflict.theirs)}`);
  }

  // 残ったコンフリクトを自動解決
  const { resolved, remaining } = await mergeEngine.autoResolve(
    result.conflicts,
    "ours",
  );
}
```

**マージ戦略:**

| 戦略     | 説明                           |
| -------- | ---------------------------- |
| `auto`   | 自動マージ(データが多い方を優先) |
| `manual` | 手動解決を必須とする         |
| `ours`   | 常に自分側の変更を優先       |
| `theirs` | 常に相手側の変更を優先       |
| `union`  | 両方のバージョンを取り込む   |

### RollbackManager

スナップショットベースで任意の過去バージョンへロールバック:

```typescript
import { createRollbackManager } from "@idiomark/versioning";

const rollbackMgr = createRollbackManager("./idiomark-snapshots");

// ロールバックポイントを作成
const snapshot = await rollbackMgr.createRollbackPoint(
  fileId,
  commit,
  "Stable version before major changes",
  "user-id",
);

// ロールバック
const result = await rollbackMgr.rollback(fileId, snapshot.id);

// 古いスナップショットをクリーンアップ
await rollbackMgr.cleanup(fileId, {
  keepRecent: 10,
  maxAge: 30 * 24 * 60 * 60 * 1000, // 30 日
});
```

### SnapshotManager

危険を伴う操作の前に自動スナップショットを作成します:

```typescript
import { createSnapshotManager } from "@idiomark/versioning";

const snapshotMgr = createSnapshotManager();

await snapshotMgr.createAutoSnapshot(fileId, content, "pre-update");
await snapshotMgr.createAutoSnapshot(fileId, content, "pre-merge");
```

## REST API

Web 統合のための組み込みルート:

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

## 関連

- [ストレージ](./storage.md) — マルチプロバイダーの Idiomark ファイルストレージ
- [同期](./sync.md) — リアルタイム同期
- [アイデンティティ](./identity.md) — 暗号学的アイデンティティと署名
