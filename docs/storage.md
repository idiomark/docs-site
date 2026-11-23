---
title: Storage
sidebar_label: Storage
description: Multi-provider cloud storage for Idiomark files
---

# Storage

`@idiomark/storage` provides a unified interface for storing Idiomark files across multiple storage backends with encryption, versioning, and sync integration.

## Installation

```bash
pnpm add @idiomark/storage
```

## Supported Backends

| Backend              | Use Case                 | Zero Egress |
| -------------------- | ------------------------ | :---------: |
| **AWS S3**           | Production cloud storage |     ❌      |
| **Cloudflare R2**    | S3-compatible storage    |     ✅      |
| **Local Filesystem** | Development & testing    |     N/A     |
| **In-Memory**        | Testing & caching        |     N/A     |

## Quick Start

```typescript
import {
  createStorageManager,
  S3Adapter,
  FilesystemAdapter,
} from "@idiomark/storage";

// Create a multi-provider storage manager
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

// Write a Idiomark file
const result = await storage.write(idiomarkFile);

// Read a Idiomark file
const file = await storage.read("file-id");

// List files
const files = await storage.list({ limit: 100 });

// Check health
const health = await storage.healthCheck();
```

## Storage Adapters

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
  prefix: "idiomark-files/", // optional key prefix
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

const mem = new MemoryAdapter(); // perfect for tests
```

## StorageAdapter Interface

All adapters implement a common interface:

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

  // Sync
  getETag(id: string): Promise<string | null>;
  getVersions(id: string): Promise<StorageVersion[]>;

  // Health
  healthCheck(): Promise<StorageHealth>;
}
```

## StorageManager

The `StorageManager` class routes operations to named providers:

```typescript
const manager = new StorageManager();

// Register providers
manager.registerProvider("cloud", s3Adapter);
manager.registerProvider("local", fsAdapter);

// Read from a specific provider
const file = await manager.read("file-id", "cloud");

// Write to default provider
await manager.write(idiomarkFile);
```

## Encryption

Client-side AES-256-GCM encryption is built-in:

```typescript
import { encryptFile, decryptFile } from "@idiomark/storage";

// Encrypt before storing
const encrypted = await encryptFile(idiomarkFile, "secret-key");
await storage.write(encrypted.id, encrypted);

// Decrypt after reading
const decrypted = await decryptFile(encrypted, "secret-key");
```

## Sync Integration

Storage emits events that integrate with `@idiomark/sync`:

```typescript
storage.on("written", (data) => {
  console.log("File written:", data.file.id);
});

storage.on("deleted", (data) => {
  console.log("File deleted:", data.id);
});
```

## Configuration Options

```typescript
interface StorageOptions {
  encryption?: boolean; // Client-side encryption (default: false)
  compression?: boolean; // Compress before upload
  versioning?: boolean; // Automatic versioning (default: false)
  maxFileSize?: number; // Max size in bytes (default: 10MB)
  maxFiles?: number; // Max file count (default: 1000)
}
```

## Related

- [Sync](./sync.md) — Real-time file synchronization
- [Versioning](./versioning.md) — Git-based version control for Idiomark files
- [SDK](./sdk.md) — Core SDK reference
