---
title: Versioning
sidebar_label: Versioning
description: Controle de versão baseado em Git para arquivos Idiomark, com diff, merge e rollback
---

# Versioning

O `@idiomark/versioning` oferece controle de versão baseado em Git para arquivos Idiomark — histórico completo de commits, branches, diffs, merge de três vias com resolução de conflitos e rollback baseado em snapshots.

## Instalação

```bash
pnpm add @idiomark/versioning
```

## Início rápido

```typescript
import { createVersionControl } from "@idiomark/versioning";

// Inicializa o controle de versão
const vc = await createVersionControl("./idiomark-repos");

// Comita uma nova versão
const commit = await vc.commitVersion(
  "file-id",
  idiomarkFileContent,
  "Added new personality traits",
  { name: "John Doe", email: "john@example.com" },
);

// Obtém o histórico de versões
const history = await vc.getHistory("file-id", { limit: 10 });

// Cria um branch
await vc.createBranch("file-id", "experiment-v2");

// Rollback
const rollbackMgr = vc.createRollbackManager();
await rollbackMgr.rollback("file-id", commit.sha);
```

## Componentes principais

### VersionControl

Cada arquivo Idiomark recebe seu próprio repositório git:

```typescript
const vc = await createVersionControl("./idiomark-repos");

// Comita mudanças
const commit = await vc.commitVersion(
  fileId,
  content,
  "Updated voice settings",
  author,
);

// Histórico com filtros
const history = await vc.getHistory(fileId, {
  limit: 20,
  order: "desc",
  author: "User",
  branch: "main",
});

// Obtém uma versão específica
const version = await vc.getVersion(fileId, commit.sha);

// Branches
await vc.createBranch(fileId, "feature-branch");
const branches = await vc.listBranches(fileId);
await vc.checkout(fileId, "feature-branch");
```

### DiffGenerator

Compara duas versões de um arquivo Idiomark:

```typescript
import { createDiffGenerator } from "@idiomark/versioning";

const diffGen = createDiffGenerator();
const diff = await diffGen.generateDiff(fromContent, toContent, {
  format: "json", // 'json' | 'unified' | 'minimal'
  fromSha: "abc123",
  toSha: "def456",
});

console.log(
  `${diff.summary.additions} adições, ${diff.summary.deletions} exclusões`,
);
```

**Formatos de diff:**

| Formato    | Descrição           |
| --------- | --------------------- |
| `json`    | JSON Patch (RFC 6902) |
| `unified` | Formato de diff unificado   |
| `minimal` | Apenas as mudanças          |

### MergeEngine

Merge de três vias com resolução de conflitos:

```typescript
import { createMergeEngine } from "@idiomark/versioning";

const mergeEngine = createMergeEngine();

const result = await mergeEngine.merge(
  baseContent, // ancestral comum
  ourContent, // nossas mudanças
  theirContent, // mudanças deles
  "auto", // estratégia
);

if (!result.success) {
  for (const conflict of result.conflicts) {
    console.log(`Conflito em ${conflict.path}:`);
    console.log(`  Nosso: ${JSON.stringify(conflict.ours)}`);
    console.log(`  Deles: ${JSON.stringify(conflict.theirs)}`);
  }

  // Resolve automaticamente os conflitos restantes
  const { resolved, remaining } = await mergeEngine.autoResolve(
    result.conflicts,
    "ours",
  );
}
```

**Estratégias de merge:**

| Estratégia | Descrição                  |
| -------- | ---------------------------- |
| `auto`   | Merge automático, prefere mais dados |
| `manual` | Exige resolução manual    |
| `ours`   | Sempre prefere nossas mudanças    |
| `theirs` | Sempre prefere as mudanças deles  |
| `union`  | Inclui as duas versões        |

### RollbackManager

Rollback baseado em snapshots para qualquer versão anterior:

```typescript
import { createRollbackManager } from "@idiomark/versioning";

const rollbackMgr = createRollbackManager("./idiomark-snapshots");

// Cria um ponto de rollback
const snapshot = await rollbackMgr.createRollbackPoint(
  fileId,
  commit,
  "Stable version before major changes",
  "user-id",
);

// Rollback
const result = await rollbackMgr.rollback(fileId, snapshot.id);

// Limpeza de snapshots antigos
await rollbackMgr.cleanup(fileId, {
  keepRecent: 10,
  maxAge: 30 * 24 * 60 * 60 * 1000, // 30 dias
});
```

### SnapshotManager

Snapshots automáticos antes de operações arriscadas:

```typescript
import { createSnapshotManager } from "@idiomark/versioning";

const snapshotMgr = createSnapshotManager();

await snapshotMgr.createAutoSnapshot(fileId, content, "pre-update");
await snapshotMgr.createAutoSnapshot(fileId, content, "pre-merge");
```

## API REST

Rotas integradas para integração web:

```
GET    /api/versions/:fileId              - Histórico de versões
GET    /api/versions/:fileId/:sha         - Obtém uma versão específica
GET    /api/versions/:fileId/diff         - Diff entre versões
GET    /api/versions/:fileId/branches     - Lista branches
GET    /api/versions/:fileId/status       - Status do repositório
GET    /api/versions/:fileId/rollback     - Lista pontos de rollback
POST   /api/versions/:fileId/branch       - Cria branch
POST   /api/versions/:fileId/merge        - Faz merge de branches
POST   /api/versions/:fileId/rollback     - Rollback para uma versão
POST   /api/versions/:fileId/snapshot     - Cria snapshot
DELETE /api/snapshots/:snapshotId         - Exclui snapshot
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

## Relacionados

- [Storage](./storage.md) — Armazenamento multi-provider de arquivos Idiomark
- [Sync](./sync.md) — Sincronização em tempo real
- [Identity](./identity.md) — Identidade criptográfica e assinatura
