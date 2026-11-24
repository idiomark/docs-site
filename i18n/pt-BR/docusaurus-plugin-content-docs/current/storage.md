---
title: Storage
sidebar_label: Storage
description: Armazenamento em nuvem multi-provider para arquivos Idiomark
---

# Storage

O `@idiomark/storage` oferece uma interface unificada para armazenar arquivos Idiomark em múltiplos backends de armazenamento, com criptografia, versionamento e integração de sincronização.

## Instalação

```bash
pnpm add @idiomark/storage
```

## Backends suportados

| Backend              | Caso de uso                 | Egress zero |
| -------------------- | ------------------------ | :---------: |
| **AWS S3**           | Armazenamento em nuvem para produção |     ❌      |
| **Cloudflare R2**    | Armazenamento compatível com S3    |     ✅      |
| **Sistema de arquivos local** | Desenvolvimento e testes    |     N/A     |
| **Em memória**        | Testes e caching        |     N/A     |

## Início rápido

```typescript
import {
  createStorageManager,
  S3Adapter,
  FilesystemAdapter,
} from "@idiomark/storage";

// Cria um gerenciador de armazenamento multi-provider
const storage = createStorageManager([
  {
    name: "default",
    adapter: new S3Adapter({ bucket: "idiomark-files", region: "us-east-1" }),
  },
  {
    name: "local",
    adapter: new FilesystemAdapter({ basePath: "./idiomark-files" }),
  },
]);

// Escreve um arquivo Idiomark
const result = await storage.write(idiomarkFile);

// Lê um arquivo Idiomark
const file = await storage.read("file-id");

// Lista arquivos
const files = await storage.list({ limit: 100 });

// Verifica a saúde
const health = await storage.healthCheck();
```

## Adaptadores de armazenamento

### S3Adapter

```typescript
import { S3Adapter } from "@idiomark/storage";

const s3 = new S3Adapter({
  bucket: "my-bucket",
  region: "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
  prefix: "idiomark-files/", // prefixo de chave opcional
});
```

### R2Adapter (Cloudflare)

```typescript
import { R2Adapter } from "@idiomark/storage";

const r2 = new R2Adapter({
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
  bucket: "idiomark-files",
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});
```

### FilesystemAdapter

```typescript
import { FilesystemAdapter } from "@idiomark/storage";

const fs = new FilesystemAdapter({
  basePath: "./idiomark-files",
  createDirectory: true,
});
```

### MemoryAdapter

```typescript
import { MemoryAdapter } from "@idiomark/storage";

const mem = new MemoryAdapter(); // perfeito para testes
```

## Interface StorageAdapter

Todos os adaptadores implementam uma interface comum:

```typescript
interface StorageAdapter {
  readonly name: string;
  readonly type: "local" | "s3" | "cloudflare" | "memory";

  // CRUD
  read(id: string): Promise<IdiomarkFile | null>;
  write(file: IdiomarkFile): Promise<StorageResult>;
  delete(id: string): Promise<boolean>;
  list(options?: ListOptions): Promise<IdiomarkFile[]>;
  exists(id: string): Promise<boolean>;

  // Sincronização
  getETag(id: string): Promise<string | null>;
  getVersions(id: string): Promise<StorageVersion[]>;

  // Saúde
  healthCheck(): Promise<StorageHealth>;
}
```

## StorageManager

A classe `StorageManager` roteia operações para providers nomeados:

```typescript
const manager = new StorageManager();

// Registra providers
manager.registerProvider("cloud", s3Adapter);
manager.registerProvider("local", fsAdapter);

// Lê de um provider específico
const file = await manager.read("file-id", "cloud");

// Escreve no provider padrão
await manager.write(idiomarkFile);
```

## Criptografia

A criptografia AES-256-GCM no lado do cliente é integrada:

```typescript
import { encryptFile, decryptFile } from "@idiomark/storage";

// Criptografa antes de armazenar
const encrypted = await encryptFile(idiomarkFile, "secret-key");
await storage.write(encrypted.id, encrypted);

// Descriptografa após ler
const decrypted = await decryptFile(encrypted, "secret-key");
```

## Integração de sincronização

O storage emite eventos que se integram ao `@idiomark/sync`:

```typescript
storage.on("written", (data) => {
  console.log("File written:", data.file.id);
});

storage.on("deleted", (data) => {
  console.log("File deleted:", data.id);
});
```

## Opções de configuração

```typescript
interface StorageOptions {
  encryption?: boolean; // Criptografia no cliente (padrão: false)
  compression?: boolean; // Comprime antes do upload
  versioning?: boolean; // Versionamento automático (padrão: false)
  maxFileSize?: number; // Tamanho máximo em bytes (padrão: 10MB)
  maxFiles?: number; // Contagem máxima de arquivos (padrão: 1000)
}
```

## Relacionados

- [Sync](./sync.md) — Sincronização de arquivos em tempo real
- [Versioning](./versioning.md) — Controle de versão baseado em Git para arquivos Idiomark
- [SDK](./sdk.md) — Referência do SDK central
