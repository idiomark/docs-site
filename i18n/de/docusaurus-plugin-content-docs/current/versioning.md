---
title: Versioning
sidebar_label: Versioning
description: Git-basierte Versionskontrolle für Idiomark-Dateien mit Diff, Merge und Rollback
---

# Versioning

`@idiomark/versioning` bietet Git-basierte Versionskontrolle für Idiomark-Dateien — vollständiger Commit-Verlauf, Branching, Diffing, Three-Way-Merge mit Konfliktauflösung und Snapshot-basiertes Rollback.

## Installation

```bash
pnpm add @idiomark/versioning
```

## Schnellstart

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

## Kernkomponenten

### VersionControl

Jede Idiomark-Datei erhält ihr eigenes Git-Repository:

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

Zwei Versionen einer Idiomark-Datei vergleichen:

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

**Diff-Formate:**

| Format    | Beschreibung           |
| --------- | --------------------- |
| `json`    | JSON Patch (RFC 6902) |
| `unified` | Unified-Diff-Format   |
| `minimal` | Nur Änderungen          |

### MergeEngine

Three-Way-Merge mit Konfliktauflösung:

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

**Merge-Strategien:**

| Strategie | Beschreibung                  |
| -------- | ---------------------------- |
| `auto`   | Auto-Merge, mehr Daten bevorzugen |
| `manual` | Manuelle Auflösung erforderlich    |
| `ours`   | Immer eigene Änderungen bevorzugen    |
| `theirs` | Immer fremde Änderungen bevorzugen  |
| `union`  | Beide Versionen einbeziehen        |

### RollbackManager

Snapshot-basiertes Rollback auf jede frühere Version:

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

Automatische Snapshots vor riskanten Operationen:

```typescript
import { createSnapshotManager } from "@idiomark/versioning";

const snapshotMgr = createSnapshotManager();

await snapshotMgr.createAutoSnapshot(fileId, content, "pre-update");
await snapshotMgr.createAutoSnapshot(fileId, content, "pre-merge");
```

## REST-API

Eingebaute Routen für die Web-Integration:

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

## Verwandtes

- [Storage](./storage.md) — Multi-Provider-Speicher für Idiomark-Dateien
- [Sync](./sync.md) — Echtzeit-Synchronisation
- [Identity](./identity.md) — Kryptografische Identität und Signierung
