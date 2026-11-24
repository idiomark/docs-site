---
title: Sync
sidebar_label: Sync
description: Servicio de sincronización en tiempo real para archivos Idiomark vía WebSocket
---

# Sync

`@idiomark/sync` proporciona sincronización en tiempo real de archivos Idiomark entre dispositivos usando WebSockets, con soporte offline-first, diffing con árboles de Merkle y gestión de contrapresión.

## Instalación

```bash
pnpm add @idiomark/sync
```

## Características clave

- **Servidor WebSocket**: difunde cambios de archivos a los clientes conectados
- **Cliente con reconexión automática**: cliente resiliente con cola offline
- **Sync con árboles de Merkle**: detección eficiente de diferencias usando raíces de Merkle
- **Gestión de contrapresión**: evita saturar a los clientes lentos
- **Cola offline**: pone en cola operaciones mientras está desconectado y las reproduce al reconectar
- **Presencia**: seguimiento de presencia de usuarios en tiempo real

## Inicio rápido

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

// Subscribe to file updates
client.subscribe("idiomark:file-id");

// Listen for events
client.on("file:updated", (data) => {
  console.log("File updated:", data.file);
});
```

## Protocolo de sincronización

### Mensajes cliente → servidor

| Tipo de mensaje      | Descripción                     |
| ----------------- | ------------------------------- |
| `subscribe`       | Suscribirse a un canal          |
| `unsubscribe`     | Cancelar la suscripción a un canal      |
| `sync:pull`       | Solicitar cambios desde una marca de tiempo |
| `presence:update` | Actualizar el estado de presencia          |

### Mensajes servidor → cliente

| Tipo de mensaje       | Descripción            |
| ------------------ | ---------------------- |
| `file:created`     | Se creó un nuevo archivo   |
| `file:updated`     | Se modificó un archivo      |
| `file:deleted`     | Se eliminó un archivo       |
| `sync:started`     | Comenzó la operación de sync |
| `sync:completed`   | Sync completado         |
| `sync:conflict`    | Conflicto detectado      |
| `presence:online`  | Un usuario se conectó       |
| `presence:offline` | Un usuario se desconectó      |

## Canales

Los clientes se suscriben a canales para recibir actualizaciones dirigidas:

| Patrón             | Descripción                  |
| ------------------- | ---------------------------- |
| `idiomark:{fileId}`      | Actualizaciones de un archivo específico  |
| `user:{userId}`     | Actualizaciones de todos los archivos del usuario |
| `presence:{userId}` | Actualizaciones de presencia del usuario        |

## Componentes avanzados

### SyncOrchestrator

Coordina el ciclo de vida completo de la sincronización:

```typescript
import { SyncOrchestrator } from "@idiomark/sync";

const orchestrator = new SyncOrchestrator(config);
await orchestrator.syncAll();
```

### MerkleTreeBuilder

Detección eficiente de diferencias usando árboles de Merkle:

```typescript
import { MerkleTreeBuilder } from "@idiomark/sync";

const merkle = new MerkleTreeBuilder();
const root = merkle.build(fileHashes);
```

### BackpressureHandler

Evita saturar a los clientes lentos:

```typescript
import { BackpressureHandler } from "@idiomark/sync";

const bp = new BackpressureHandler();
bp.onPressure(() => console.log("Slow down!"));
```

### OfflineQueue

Pone en cola operaciones mientras está desconectado:

```typescript
import { OfflineQueue } from "@idiomark/sync";

const queue = new OfflineQueue();
queue.enqueue({ type: "subscribe", channel: "idiomark:file-id" });

// On reconnect, replay:
const ops = queue.drain();
```

### SyncProtocolValidator

Valida los mensajes de sincronización:

```typescript
import { SyncProtocolValidator } from "@idiomark/sync";

const validator = new SyncProtocolValidator();
const isValid = validator.validate(message);
```

## Referencia de la API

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

- [Almacenamiento](./storage.md) — Almacenamiento multi-proveedor de archivos Idiomark
- [Versionado](./versioning.md) — Control de versiones basado en Git
- [Equipos](./teams.md) — Colaboración en equipo
