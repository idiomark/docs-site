---
title: 同步
sidebar_label: Sync
description: 基于 WebSocket 的 Idiomark 文件实时同步服务
---

# 同步

`@idiomark/sync` 使用 WebSocket 在多设备间实时同步 Idiomark 文件，支持离线优先、Merkle 树差异检测和背压处理。

## 安装

```bash
pnpm add @idiomark/sync
```

## 核心特性

- **WebSocket 服务器** —— 将文件变更广播给已连接的客户端
- **自动重连客户端** —— 具备离线队列的高韧性客户端
- **Merkle 树同步** —— 用 Merkle 根进行高效差异检测
- **背压处理** —— 避免压垮慢速客户端
- **离线队列** —— 断线时排入队列，重连后重放
- **在线状态（Presence）** —— 实时用户在线状态跟踪

## 快速上手

### 服务器端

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

### 客户端

```typescript
import { SyncClient } from "@idiomark/sync";

const client = new SyncClient({
  url: "wss://api.idiomark.org/sync",
  token: userToken,
  autoReconnect: true,
  heartbeatInterval: 30000,
});

await client.connect();

// 订阅文件更新
client.subscribe("idiomark:file-id");

// 监听事件
client.on("file:updated", (data) => {
  console.log("File updated:", data.file);
});
```

## 同步协议

### 客户端 → 服务器消息

| 消息类型          | 描述                     |
| ----------------- | ------------------------------- |
| `subscribe`       | 订阅某个频道          |
| `unsubscribe`     | 取消订阅某个频道      |
| `sync:pull`       | 请求某时间戳之后的变更 |
| `presence:update` | 更新在线状态          |

### 服务器 → 客户端消息

| 消息类型           | 描述            |
| ------------------ | ---------------------- |
| `file:created`     | 新文件已创建   |
| `file:updated`     | 文件已被修改      |
| `file:deleted`     | 文件已被删除       |
| `sync:started`     | 同步操作开始 |
| `sync:completed`   | 同步完成         |
| `sync:conflict`    | 检测到冲突      |
| `presence:online`  | 用户上线       |
| `presence:offline` | 用户下线      |

## 频道

客户端订阅频道以获取定向更新：

| 模式                | 描述                  |
| ------------------- | ---------------------------- |
| `idiomark:{fileId}` | 特定文件的更新  |
| `user:{userId}`     | 用户所有文件的更新 |
| `presence:{userId}` | 用户在线状态更新        |

## 高级组件

### SyncOrchestrator

协调整个同步生命周期：

```typescript
import { SyncOrchestrator } from "@idiomark/sync";

const orchestrator = new SyncOrchestrator(config);
await orchestrator.syncAll();
```

### MerkleTreeBuilder

用 Merkle 树进行高效差异检测：

```typescript
import { MerkleTreeBuilder } from "@idiomark/sync";

const merkle = new MerkleTreeBuilder();
const root = merkle.build(fileHashes);
```

### BackpressureHandler

防止压垮慢速客户端：

```typescript
import { BackpressureHandler } from "@idiomark/sync";

const bp = new BackpressureHandler();
bp.onPressure(() => console.log("Slow down!"));
```

### OfflineQueue

断线时将操作排队：

```typescript
import { OfflineQueue } from "@idiomark/sync";

const queue = new OfflineQueue();
queue.enqueue({ type: "subscribe", channel: "idiomark:file-id" });

// 重连后重放：
const ops = queue.drain();
```

### SyncProtocolValidator

校验同步消息：

```typescript
import { SyncProtocolValidator } from "@idiomark/sync";

const validator = new SyncProtocolValidator();
const isValid = validator.validate(message);
```

## API 参考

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

## 相关链接

- [存储](./storage.md) —— 多供应商 Idiomark 文件存储
- [版本管理](./versioning.md) —— Git 版本控制
- [团队](./teams.md) —— 团队协作
