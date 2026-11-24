---
title: ストレージ
sidebar_label: ストレージ
description: Idiomark ファイルのためのマルチプロバイダークラウドストレージ
---

# ストレージ

`@idiomark/storage` は、暗号化・バージョニング・同期統合を備えた、複数のストレージバックエンドに Idiomark ファイルを保存するための統一インターフェースを提供します。

## インストール

```bash
pnpm add @idiomark/storage
```

## 対応バックエンド

| バックエンド         | ユースケース             | Zero Egress |
| -------------------- | ------------------------ | :---------: |
| **AWS S3**           | 本番用クラウドストレージ |     ❌      |
| **Cloudflare R2**    | S3 互換ストレージ        |     ✅      |
| **ローカルファイルシステム** | 開発とテスト             |     N/A     |
| **インメモリ**       | テストとキャッシュ       |     N/A     |

## クイックスタート

```typescript
import {
  createStorageManager,
  S3Adapter,
  FilesystemAdapter,
} from "@idiomark/storage";

// マルチプロバイダーのストレージマネージャーを作成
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

// Idiomark ファイルを書き込む
const result = await storage.write(idiomarkFile);

// Idiomark ファイルを読み込む
const file = await storage.read("file-id");

// ファイル一覧を取得
const files = await storage.list({ limit: 100 });

// ヘルスチェック
const health = await storage.healthCheck();
```

## ストレージアダプター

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
  prefix: "idiomark-files/", // 任意のキープレフィックス
});
```

### R2Adapter(Cloudflare)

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

const mem = new MemoryAdapter(); // テストに最適
```

## StorageAdapter インターフェース

すべてのアダプターは共通のインターフェースを実装します:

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

  // 同期
  getETag(id: string): Promise<string | null>;
  getVersions(id: string): Promise<StorageVersion[]>;

  // ヘルス
  healthCheck(): Promise<StorageHealth>;
}
```

## StorageManager

`StorageManager` クラスは操作を名前付きプロバイダーにルーティングします:

```typescript
const manager = new StorageManager();

// プロバイダーを登録
manager.registerProvider("cloud", s3Adapter);
manager.registerProvider("local", fsAdapter);

// 特定のプロバイダーから読み込む
const file = await manager.read("file-id", "cloud");

// デフォルトのプロバイダーに書き込む
await manager.write(idiomarkFile);
```

## 暗号化

クライアントサイドの AES-256-GCM 暗号化が組み込まれています:

```typescript
import { encryptFile, decryptFile } from "@idiomark/storage";

// 保存前に暗号化
const encrypted = await encryptFile(idiomarkFile, "secret-key");
await storage.write(encrypted.id, encrypted);

// 読み込み後に復号
const decrypted = await decryptFile(encrypted, "secret-key");
```

## 同期との統合

ストレージは `@idiomark/sync` と統合できるイベントを発行します:

```typescript
storage.on("written", (data) => {
  console.log("File written:", data.file.id);
});

storage.on("deleted", (data) => {
  console.log("File deleted:", data.id);
});
```

## 設定オプション

```typescript
interface StorageOptions {
  encryption?: boolean; // クライアントサイド暗号化(デフォルト: false)
  compression?: boolean; // アップロード前に圧縮
  versioning?: boolean; // 自動バージョニング(デフォルト: false)
  maxFileSize?: number; // 最大サイズ(バイト、デフォルト: 10MB)
  maxFiles?: number; // 最大ファイル数(デフォルト: 1000)
}
```

## 関連

- [同期](./sync.md) — リアルタイムファイル同期
- [バージョニング](./versioning.md) — Idiomark ファイルの Git ベースのバージョン管理
- [SDK](./sdk.md) — コア SDK リファレンス
