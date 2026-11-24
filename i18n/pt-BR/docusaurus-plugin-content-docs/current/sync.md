---
title: Sync
sidebar_label: Sync
description: Serviço de sincronização em tempo real para arquivos Idiomark via WebSocket
---

# Sync

O `@idiomark/sync` oferece sincronização em tempo real de arquivos Idiomark entre dispositivos usando WebSockets, com suporte offline-first, detecção de diferenças por árvores Merkle e tratamento de backpressure.

## Instalação

```bash
pnpm add @idiomark/sync
```

## Principais recursos

- **Servidor WebSocket** — Transmite mudanças de arquivos aos clientes conectados
- **Cliente com reconexão automática** — Cliente resiliente com fila offline
- **Sincronização por árvore Merkle** — Detecção eficiente de diferenças usando raízes Merkle
- **Tratamento de backpressure** — Evita sobrecarregar clientes lentos
- **Fila offline** — Enfileira operações enquanto desconectado, reproduz na reconexão
- **Presence** — Acompanhamento em tempo real da presença de usuários

## Início rápido

### Servidor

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

### Cliente

```typescript
import { SyncClient } from "@idiomark/sync";

const client = new SyncClient({
  url: "wss://api.idiomark.org/sync",
  token: userToken,
  autoReconnect: true,
  heartbeatInterval: 30000,
});

await client.connect();

// Assina atualizações de arquivo
client.subscribe("idiomark:file-id");

// Escuta eventos
client.on("file:updated", (data) => {
  console.log("File updated:", data.file);
});
```

## Protocolo de sincronização

### Mensagens cliente → servidor

| Tipo de mensagem      | Descrição                     |
| ----------------- | ------------------------------- |
| `subscribe`       | Assina um canal          |
| `unsubscribe`     | Cancela a assinatura de um canal      |
| `sync:pull`       | Solicita mudanças desde um timestamp |
| `presence:update` | Atualiza o status de presença          |

### Mensagens servidor → cliente

| Tipo de mensagem       | Descrição            |
| ------------------ | ---------------------- |
| `file:created`     | Novo arquivo criado   |
| `file:updated`     | Arquivo modificado      |
| `file:deleted`     | Arquivo excluído       |
| `sync:started`     | Operação de sincronização iniciada |
| `sync:completed`   | Sincronização concluída         |
| `sync:conflict`    | Conflito detectado      |
| `presence:online`  | Usuário ficou online       |
| `presence:offline` | Usuário ficou offline      |

## Canais

Os clientes assinam canais para receber atualizações direcionadas:

| Padrão             | Descrição                  |
| ------------------- | ---------------------------- |
| `idiomark:{fileId}`      | Atualizações de um arquivo específico  |
| `user:{userId}`     | Atualizações de todos os arquivos do usuário |
| `presence:{userId}` | Atualizações de presença do usuário        |

## Componentes avançados

### SyncOrchestrator

Coordena o ciclo de vida completo da sincronização:

```typescript
import { SyncOrchestrator } from "@idiomark/sync";

const orchestrator = new SyncOrchestrator(config);
await orchestrator.syncAll();
```

### MerkleTreeBuilder

Detecção eficiente de diferenças usando árvores Merkle:

```typescript
import { MerkleTreeBuilder } from "@idiomark/sync";

const merkle = new MerkleTreeBuilder();
const root = merkle.build(fileHashes);
```

### BackpressureHandler

Evita sobrecarregar clientes lentos:

```typescript
import { BackpressureHandler } from "@idiomark/sync";

const bp = new BackpressureHandler();
bp.onPressure(() => console.log("Slow down!"));
```

### OfflineQueue

Enfileira operações enquanto desconectado:

```typescript
import { OfflineQueue } from "@idiomark/sync";

const queue = new OfflineQueue();
queue.enqueue({ type: "subscribe", channel: "idiomark:file-id" });

// Na reconexão, reproduz:
const ops = queue.drain();
```

### SyncProtocolValidator

Valida mensagens de sincronização:

```typescript
import { SyncProtocolValidator } from "@idiomark/sync";

const validator = new SyncProtocolValidator();
const isValid = validator.validate(message);
```

## Referência da API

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

## Relacionados

- [Storage](./storage.md) — Armazenamento multi-provider de arquivos Idiomark
- [Versioning](./versioning.md) — Controle de versão baseado em Git
- [Teams](./teams.md) — Colaboração em equipe
