---
title: 저장소
sidebar_label: 저장소
description: Idiomark 파일을 위한 멀티 프로바이더 클라우드 저장소
---

# 저장소

`@idiomark/storage`는 암호화, 버저닝, 동기화 통합을 갖춘 여러 저장소 백엔드에 걸쳐 Idiomark 파일을 저장하는 통합 인터페이스를 제공합니다.

## 설치

```bash
pnpm add @idiomark/storage
```

## 지원 백엔드

| 백엔드               | 용도                     | 제로 이그레스 |
| -------------------- | ------------------------ | :---------: |
| **AWS S3**           | 프로덕션 클라우드 저장소 |     ❌      |
| **Cloudflare R2**    | S3 호환 저장소           |     ✅      |
| **로컬 파일시스템**  | 개발과 테스트            |     N/A     |
| **인메모리**         | 테스트와 캐싱            |     N/A     |

## 빠른 시작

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

## 저장소 어댑터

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

## StorageAdapter 인터페이스

모든 어댑터는 공통 인터페이스를 구현합니다:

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

`StorageManager` 클래스는 작업을 이름이 붙은 프로바이더로 라우팅합니다:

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

## 암호화

클라이언트 측 AES-256-GCM 암호화가 내장되어 있습니다:

```typescript
import { encryptFile, decryptFile } from "@idiomark/storage";

// Encrypt before storing
const encrypted = await encryptFile(idiomarkFile, "secret-key");
await storage.write(encrypted.id, encrypted);

// Decrypt after reading
const decrypted = await decryptFile(encrypted, "secret-key");
```

## 동기화 통합

저장소는 `@idiomark/sync`와 통합되는 이벤트를 발생시킵니다:

```typescript
storage.on("written", (data) => {
  console.log("File written:", data.file.id);
});

storage.on("deleted", (data) => {
  console.log("File deleted:", data.id);
});
```

## 설정 옵션

```typescript
interface StorageOptions {
  encryption?: boolean; // Client-side encryption (default: false)
  compression?: boolean; // Compress before upload
  versioning?: boolean; // Automatic versioning (default: false)
  maxFileSize?: number; // Max size in bytes (default: 10MB)
  maxFiles?: number; // Max file count (default: 1000)
}
```

## 관련 문서

- [동기화](./sync.md) — 실시간 파일 동기화
- [버저닝](./versioning.md) — Idiomark 파일의 Git 기반 버전 관리
- [SDK](./sdk.md) — 핵심 SDK 레퍼런스
