---
title: Sync
sidebar_label: Sync
description: Echtzeit-Synchronisationsdienst für Idiomark-Dateien via WebSocket
---

# Sync

`@idiomark/sync` ermöglicht Echtzeit-Synchronisation von Idiomark-Dateien geräteübergreifend über WebSockets – mit Offline-First-Unterstützung, Merkle-Tree-Diffing und Backpressure-Handhabung.

## Installation

```bash
pnpm add @idiomark/sync
```

## Kernfunktionen

- **WebSocket-Server** — Dateiänderungen an verbundene Clients übertragen
- **Auto-Reconnecting-Client** — Robuster Client mit Offline-Warteschlange
- **Merkle-Tree-Sync** — Effiziente Diff-Erkennung über Merkle-Wurzeln
- **Backpressure-Handhabung** — Verhindert die Überlastung langsamer Clients
- **Offline-Warteschlange** — Operationen zwischenspeichern während getrennt, bei Wiederverbindung abspielen
- **Presence** — Echtzeit-Tracking der Nutzerpräsenz

## Schnellstart

### Server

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

### Client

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

## Sync-Protokoll

### Client → Server Nachrichten

| Nachrichtentyp    | Beschreibung                            |
| ----------------- | ------------------------------- |
| `subscribe`       | Kanal abonnieren          |
| `unsubscribe`     | Kanal abbestellen      |
| `sync:pull`       | Änderungen seit Zeitstempel anfordern |
| `presence:update` | Präsenzstatus aktualisieren          |

### Server → Client Nachrichten

| Nachrichtentyp     | Beschreibung            |
| ------------------ | ---------------------- |
| `file:created`     | Neue Datei wurde erstellt   |
| `file:updated`     | Datei wurde geändert      |
| `file:deleted`     | Datei wurde gelöscht       |
| `sync:started`     | Sync-Vorgang gestartet |
| `sync:completed`   | Sync abgeschlossen         |
| `sync:conflict`    | Konflikt erkannt      |
| `presence:online`  | Nutzer ist online gegangen       |
| `presence:offline` | Nutzer ist offline gegangen      |

## Kanäle

Clients abonnieren Kanäle für gezielte Updates:

| Muster             | Beschreibung                  |
| ------------------- | ---------------------------- |
| `idiomark:{fileId}`      | Updates für eine bestimmte Datei  |
| `user:{userId}`     | Updates für alle Dateien eines Nutzers |
| `presence:{userId}` | Präsenz-Updates des Nutzers        |

## Erweiterte Komponenten

### SyncOrchestrator

Koordiniert den gesamten Sync-Lebenszyklus:

```typescript
import { SyncOrchestrator } from "@idiomark/sync";

const orchestrator = new SyncOrchestrator(config);
await orchestrator.syncAll();
```

### MerkleTreeBuilder

Effiziente Diff-Erkennung mittels Merkle-Bäumen:

```typescript
import { MerkleTreeBuilder } from "@idiomark/sync";

const merkle = new MerkleTreeBuilder();
const root = merkle.build(fileHashes);
```

### BackpressureHandler

Verhindert die Überlastung langsamer Clients:

```typescript
import { BackpressureHandler } from "@idiomark/sync";

const bp = new BackpressureHandler();
bp.onPressure(() => console.log("Slow down!"));
```

### OfflineQueue

Puffert Operationen während der Verbindungstrennung:

```typescript
import { OfflineQueue } from "@idiomark/sync";

const queue = new OfflineQueue();
queue.enqueue({ type: "subscribe", channel: "idiomark:file-id" });

// On reconnect, replay:
const ops = queue.drain();
```

### SyncProtocolValidator

Validiert Sync-Nachrichten:

```typescript
import { SyncProtocolValidator } from "@idiomark/sync";

const validator = new SyncProtocolValidator();
const isValid = validator.validate(message);
```

## API-Referenz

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

## Verwandtes

- [Storage](./storage.md) — Multi-Provider-Speicher für Idiomark-Dateien
- [Versioning](./versioning.md) — Git-basierte Versionskontrolle
- [Teams](./teams.md) — Team-Kollaboration
