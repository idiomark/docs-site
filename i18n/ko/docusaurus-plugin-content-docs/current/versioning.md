---
title: 버저닝
sidebar_label: 버저닝
description: diff, 병합, 롤백을 갖춘 Idiomark 파일의 Git 기반 버전 관리
---

# 버저닝

`@idiomark/versioning`은 Idiomark 파일을 위한 Git 기반 버전 관리를 제공합니다. 전체 커밋 이력, 브랜칭, 디핑, 충돌 해결이 포함된 3방향 병합, 스냅샷 기반 롤백을 갖추고 있습니다.

## 설치

```bash
pnpm add @idiomark/versioning
```

## 빠른 시작

```typescript
import { createVersionControl } from "@idiomark/versioning";

// Initialize version control
const vc = await createVersionControl("./idiomark-repos");

// Commit a new version
const commit = await vc.commitVersion(
  "file-id",
  idiomarkFileContent,
  "Added new personality traits",
  { name: "John Doe", email: "john@example.com" },
);

// Get version history
const history = await vc.getHistory("file-id", { limit: 10 });

// Create a branch
await vc.createBranch("file-id", "experiment-v2");

// Rollback
const rollbackMgr = vc.createRollbackManager();
await rollbackMgr.rollback("file-id", commit.sha);
```

## 핵심 구성 요소

### VersionControl

각 Idiomark 파일은 자체 git 저장소를 가집니다:

```typescript
const vc = await createVersionControl("./idiomark-repos");

// Commit changes
const commit = await vc.commitVersion(
  fileId,
  content,
  "Updated voice settings",
  author,
);

// History with filters
const history = await vc.getHistory(fileId, {
  limit: 20,
  order: "desc",
  author: "User",
  branch: "main",
});

// Get specific version
const version = await vc.getVersion(fileId, commit.sha);

// Branching
await vc.createBranch(fileId, "feature-branch");
const branches = await vc.listBranches(fileId);
await vc.checkout(fileId, "feature-branch");
```

### DiffGenerator

Idiomark 파일의 두 버전을 비교합니다:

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

**디프 형식:**

| 형식      | 설명                  |
| --------- | --------------------- |
| `json`    | JSON Patch (RFC 6902) |
| `unified` | 유니파이드 디프 형식  |
| `minimal` | 변경 사항만 표시      |

### MergeEngine

충돌 해결이 포함된 3방향 병합입니다:

```typescript
import { createMergeEngine } from "@idiomark/versioning";

const mergeEngine = createMergeEngine();

const result = await mergeEngine.merge(
  baseContent, // common ancestor
  ourContent, // our changes
  theirContent, // their changes
  "auto", // strategy
);

if (!result.success) {
  for (const conflict of result.conflicts) {
    console.log(`Conflict at ${conflict.path}:`);
    console.log(`  Ours: ${JSON.stringify(conflict.ours)}`);
    console.log(`  Theirs: ${JSON.stringify(conflict.theirs)}`);
  }

  // Auto-resolve remaining conflicts
  const { resolved, remaining } = await mergeEngine.autoResolve(
    result.conflicts,
    "ours",
  );
}
```

**병합 전략:**

| 전략     | 설명                         |
| -------- | ---------------------------- |
| `auto`   | 자동 병합, 더 많은 데이터 선호 |
| `manual` | 수동 해결 필요               |
| `ours`   | 항상 우리 쪽 변경 선호       |
| `theirs` | 항상 상대 쪽 변경 선호       |
| `union`  | 양쪽 버전 모두 포함          |

### RollbackManager

이전 버전으로의 스냅샷 기반 롤백입니다:

```typescript
import { createRollbackManager } from "@idiomark/versioning";

const rollbackMgr = createRollbackManager("./idiomark-snapshots");

// Create a rollback point
const snapshot = await rollbackMgr.createRollbackPoint(
  fileId,
  commit,
  "Stable version before major changes",
  "user-id",
);

// Rollback
const result = await rollbackMgr.rollback(fileId, snapshot.id);

// Cleanup old snapshots
await rollbackMgr.cleanup(fileId, {
  keepRecent: 10,
  maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
});
```

### SnapshotManager

위험한 작업 전의 자동 스냅샷입니다:

```typescript
import { createSnapshotManager } from "@idiomark/versioning";

const snapshotMgr = createSnapshotManager();

await snapshotMgr.createAutoSnapshot(fileId, content, "pre-update");
await snapshotMgr.createAutoSnapshot(fileId, content, "pre-merge");
```

## REST API

웹 통합을 위한 내장 라우트입니다:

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

## 관련 문서

- [저장소](./storage.md) — 멀티 프로바이더 Idiomark 파일 저장소
- [동기화](./sync.md) — 실시간 동기화
- [신원(Identity)](./identity.md) — 암호학적 신원과 서명
