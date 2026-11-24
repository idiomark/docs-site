---
title: 동기화
sidebar_label: 동기화
description: WebSocket을 통한 Idiomark 파일의 실시간 동기화 서비스
---

# 동기화

`@idiomark/sync`는 WebSocket을 사용해 여러 기기에 걸쳐 Idiomark 파일의 실시간 동기화를 제공하며, 오프라인 우선 지원, 머클 트리 디핑, 백프레셔 처리를 갖추고 있습니다.

## 설치

```bash
pnpm add @idiomark/sync
```

## 주요 기능

- **WebSocket 서버** — 연결된 클라이언트에 파일 변경 브로드캐스트
- **자동 재연결 클라이언트** — 오프라인 큐를 갖춘 탄력적인 클라이언트
- **머클 트리 동기화** — 머클 루트를 사용한 효율적인 디프 감지
- **백프레셔 처리** — 느린 클라이언트가 압도되지 않도록 방지
- **오프라인 큐** — 연결이 끊긴 동안 작업을 큐에 넣고 재연결 시 재생
- **프레즌스(Presence)** — 실시간 사용자 접속 상태 추적

## 빠른 시작

### 서버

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

### 클라이언트

```typescript
import { SyncClient } from "@idiomark/sync";

const client = new SyncClient({
  url: "wss://api.idiomark.org/sync",
  token: userToken,
  autoReconnect: true,
  heartbeatInterval: 30000,
});

await client.connect();

// Subscribe to file updates
client.subscribe("idiomark:file-id");

// Listen for events
client.on("file:updated", (data) => {
  console.log("File updated:", data.file);
});
```

## 동기화 프로토콜

### 클라이언트 → 서버 메시지

| 메시지 유형      | 설명                            |
| ----------------- | ------------------------------- |
| `subscribe`       | 채널 구독                       |
| `unsubscribe`     | 채널 구독 해제                  |
| `sync:pull`       | 타임스탬프 이후의 변경 요청     |
| `presence:update` | 접속 상태 업데이트              |

### 서버 → 클라이언트 메시지

| 메시지 유형        | 설명                   |
| ------------------ | ---------------------- |
| `file:created`     | 새 파일이 생성됨       |
| `file:updated`     | 파일이 수정됨          |
| `file:deleted`     | 파일이 삭제됨          |
| `sync:started`     | 동기화 작업 시작       |
| `sync:completed`   | 동기화 완료            |
| `sync:conflict`    | 충돌 감지              |
| `presence:online`  | 사용자 접속            |
| `presence:offline` | 사용자 접속 해제       |

## 채널

클라이언트는 타깃된 업데이트를 위해 채널을 구독합니다:

| 패턴                | 설명                         |
| ------------------- | ---------------------------- |
| `idiomark:{fileId}`      | 특정 파일의 업데이트         |
| `user:{userId}`     | 사용자의 모든 파일 업데이트  |
| `presence:{userId}` | 사용자 접속 상태 업데이트    |

## 고급 구성 요소

### SyncOrchestrator

전체 동기화 생애 주기를 조율합니다:

```typescript
import { SyncOrchestrator } from "@idiomark/sync";

const orchestrator = new SyncOrchestrator(config);
await orchestrator.syncAll();
```

### MerkleTreeBuilder

머클 트리를 사용한 효율적인 디프 감지:

```typescript
import { MerkleTreeBuilder } from "@idiomark/sync";

const merkle = new MerkleTreeBuilder();
const root = merkle.build(fileHashes);
```

### BackpressureHandler

느린 클라이언트가 압도되지 않도록 방지합니다:

```typescript
import { BackpressureHandler } from "@idiomark/sync";

const bp = new BackpressureHandler();
bp.onPressure(() => console.log("Slow down!"));
```

### OfflineQueue

연결이 끊긴 동안 작업을 큐에 넣습니다:

```typescript
import { OfflineQueue } from "@idiomark/sync";

const queue = new OfflineQueue();
queue.enqueue({ type: "subscribe", channel: "idiomark:file-id" });

// On reconnect, replay:
const ops = queue.drain();
```

### SyncProtocolValidator

동기화 메시지를 검증합니다:

```typescript
import { SyncProtocolValidator } from "@idiomark/sync";

const validator = new SyncProtocolValidator();
const isValid = validator.validate(message);
```

## API 레퍼런스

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

## 관련 문서

- [저장소](./storage.md) — 멀티 프로바이더 Idiomark 파일 저장소
- [버저닝](./versioning.md) — Git 기반 버전 관리
- [팀](./teams.md) — 팀 협업
