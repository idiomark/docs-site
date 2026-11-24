---
title: 存储
sidebar_label: Storage
description: Idiomark 文件的多供应商云存储
---

# 存储

`@idiomark/storage` 提供统一接口，可在多个存储后端上存放 Idiomark 文件，并内置加密、版本管理与同步集成。

## 安装

```bash
pnpm add @idiomark/storage
```

## 支持的后端

| 后端                 | 适用场景                 | 零出口流量 |
| -------------------- | ------------------------ | :---------: |
| **AWS S3**           | 生产环境云存储           |     ❌      |
| **Cloudflare R2**    | 兼容 S3 的存储           |     ✅      |
| **本地文件系统**     | 开发与测试               |     N/A     |
| **内存存储**         | 测试与缓存               |     N/A     |

## 快速上手

```typescript
import {
  createStorageManager,
  S3Adapter,
  FilesystemAdapter,
} from "@idiomark/storage";

// 创建多供应商存储管理器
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

// 写入 Idiomark 文件
const result = await storage.write(idiomarkFile);

// 读取 Idiomark 文件
const file = await storage.read("file-id");

// 列出文件
const files = await storage.list({ limit: 100 });

// 健康检查
const health = await storage.healthCheck();
```

## 存储适配器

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
  prefix: "idiomark-files/", // 可选的 key 前缀
});
```

### R2Adapter（Cloudflare）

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

const mem = new MemoryAdapter(); // 非常适合测试
```

## StorageAdapter 接口

所有适配器都实现统一接口：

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

  // 同步
  getETag(id: string): Promise<string | null>;
  getVersions(id: string): Promise<StorageVersion[]>;

  // 健康检查
  healthCheck(): Promise<StorageHealth>;
}
```

## StorageManager

`StorageManager` 类将操作路由到具名供应商：

```typescript
const manager = new StorageManager();

// 注册供应商
manager.registerProvider("cloud", s3Adapter);
manager.registerProvider("local", fsAdapter);

// 从指定供应商读取
const file = await manager.read("file-id", "cloud");

// 写入默认供应商
await manager.write(idiomarkFile);
```

## 加密

内置客户端 AES-256-GCM 加密：

```typescript
import { encryptFile, decryptFile } from "@idiomark/storage";

// 存储前加密
const encrypted = await encryptFile(idiomarkFile, "secret-key");
await storage.write(encrypted.id, encrypted);

// 读取后解密
const decrypted = await decryptFile(encrypted, "secret-key");
```

## 同步集成

Storage 会发出事件，与 `@idiomark/sync` 集成：

```typescript
storage.on("written", (data) => {
  console.log("File written:", data.file.id);
});

storage.on("deleted", (data) => {
  console.log("File deleted:", data.id);
});
```

## 配置选项

```typescript
interface StorageOptions {
  encryption?: boolean; // 客户端加密（默认：false）
  compression?: boolean; // 上传前压缩
  versioning?: boolean; // 自动版本管理（默认：false）
  maxFileSize?: number; // 最大文件大小（字节，默认：10MB）
  maxFiles?: number; // 最大文件数（默认：1000）
}
```

## 相关链接

- [同步](./sync.md) —— 实时文件同步
- [版本管理](./versioning.md) —— Idiomark 文件的 Git 版本控制
- [SDK](./sdk.md) —— 核心 SDK 参考
