---
title: 同期
sidebar_label: 同期
description: WebSocket による Idiomark ファイルのリアルタイム同期サービス
---

# 同期

`@idiomark/sync` は、オフラインファースト対応、Merkle ツリーによる差分検出、バックプレッシャー処理を備え、WebSocket を使用してデバイス間で Idiomark ファイルをリアルタイムに同期します。

## インストール

```bash
pnpm add @idiomark/sync
```

## 主な機能

- **WebSocket サーバー** — 接続中のクライアントにファイルの変更をブロードキャスト
- **自動再接続クライアント** — オフラインキューを備えた耐障害性のあるクライアント
- **Merkle ツリー同期** — Merkle ルートによる効率的な差分検出
- **バックプレッシャー処理** — 低速なクライアントへの過負荷を防止
- **オフラインキュー** — 切断中は操作をキューイングし、再接続時にリプレイ
- **プレゼンス** — リアルタイムのユーザー在席状況のトラッキング

## クイックスタート

### サーバー

```typescript
import { SyncServer } from "@idiomark/sync";

const server = new SyncServer({
  port: 8080,
  auth: async (token) => await verifyToken(token),
});

await server.start();

server.on("connection", (client) => {
  console.log("Client connected:", client.id);
});

server.on("file:created", (data) => {
  console.log("File created:", data.fileId);
});
```

### クライアント

```typescript
import { SyncClient } from "@idiomark/sync";

const client = new SyncClient({
  url: "wss://api.idiomark.org/sync",
  token: userToken,
  autoReconnect: true,
  heartbeatInterval: 30000,
});

await client.connect();

// ファイルの更新を購読
client.subscribe("idiomark:file-id");

// イベントを待ち受ける
client.on("file:updated", (data) => {
  console.log("File updated:", data.file);
});
```

## 同期プロトコル

### クライアント → サーバーのメッセージ

| メッセージタイプ  | 説明                            |
| ----------------- | ------------------------------- |
| `subscribe`       | チャンネルを購読                |
| `unsubscribe`     | チャンネルの購読を解除          |
| `sync:pull`       | タイムスタンプ以降の変更を要求  |
| `presence:update` | プレゼンスステータスを更新      |

### サーバー → クライアントのメッセージ

| メッセージタイプ   | 説明                   |
| ------------------ | ---------------------- |
| `file:created`     | 新しいファイルが作成された |
| `file:updated`     | ファイルが変更された   |
| `file:deleted`     | ファイルが削除された   |
| `sync:started`     | 同期操作が開始された   |
| `sync:completed`   | 同期が完了した         |
| `sync:conflict`    | 競合が検出された       |
| `presence:online`  | ユーザーがオンラインになった |
| `presence:offline` | ユーザーがオフラインになった |

## チャンネル

クライアントはチャンネルを購読して、対象を絞った更新を受け取ります:

| パターン            | 説明                         |
| ------------------- | ---------------------------- |
| `idiomark:{fileId}`      | 特定のファイルの更新         |
| `user:{userId}`     | ユーザーの全ファイルの更新   |
| `presence:{userId}` | ユーザーのプレゼンス更新     |

## 高度なコンポーネント

### SyncOrchestrator

同期のライフサイクル全体を調整します:

```typescript
import { SyncOrchestrator } from "@idiomark/sync";

const orchestrator = new SyncOrchestrator(config);
await orchestrator.syncAll();
```

### MerkleTreeBuilder

Merkle ツリーによる効率的な差分検出:

```typescript
import { MerkleTreeBuilder } from "@idiomark/sync";

const merkle = new MerkleTreeBuilder();
const root = merkle.build(fileHashes);
```

### BackpressureHandler

低速なクライアントへの過負荷を防止します:

```typescript
import { BackpressureHandler } from "@idiomark/sync";

const bp = new BackpressureHandler();
bp.onPressure(() => console.log("Slow down!"));
```

### OfflineQueue

切断中は操作をキューイングします:

```typescript
import { OfflineQueue } from "@idiomark/sync";

const queue = new OfflineQueue();
queue.enqueue({ type: "subscribe", channel: "idiomark:file-id" });

// 再接続時にリプレイ:
const ops = queue.drain();
```

### SyncProtocolValidator

同期メッセージを検証します:

```typescript
import { SyncProtocolValidator } from "@idiomark/sync";

const validator = new SyncProtocolValidator();
const isValid = validator.validate(message);
```

## API リファレンス

### SyncServer

```typescript
class SyncServer {
  constructor(config: SyncServerConfig);
  start(): Promise<void>;
  stop(): Promise<void>;
  broadcast(event: ServerEvent): void;
  send(clientId: string, event: ServerEvent): void;
  getConnectedClients(): ClientInfo[];
  on(event: string, listener: (data: any) => void): void;
}
```

### SyncClient

```typescript
class SyncClient {
  constructor(config: SyncClientConfig);
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  subscribe(channel: string): void;
  unsubscribe(channel: string): void;
  syncPull(since?: number): void;
  updatePresence(status: string, data?: any): void;
  getState(): ClientState;
  on(event: string, listener: (data: any) => void): void;
}
```

## 関連

- [ストレージ](./storage.md) — マルチプロバイダーの Idiomark ファイルストレージ
- [バージョニング](./versioning.md) — Git ベースのバージョン管理
- [チーム](./teams.md) — チームコラボレーション
