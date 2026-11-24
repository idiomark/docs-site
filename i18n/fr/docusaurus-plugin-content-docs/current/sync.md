---
title: Synchronisation
sidebar_label: Synchronisation
description: Service de synchronisation en temps réel pour les fichiers Idiomark via WebSocket
---

# Synchronisation

`@idiomark/sync` fournit la synchronisation en temps réel des fichiers Idiomark entre appareils via WebSockets, avec prise en charge hors ligne d'abord, détection de différences par arbre de Merkle et gestion de la contre-pression.

## Installation

```bash
pnpm add @idiomark/sync
```

## Fonctionnalités clés

- **Serveur WebSocket** — Diffuse les modifications de fichiers aux clients connectés
- **Client à reconnexion automatique** — Client résilient avec file d'attente hors ligne
- **Synchronisation par arbre de Merkle** — Détection de différences efficace grâce aux racines de Merkle
- **Gestion de la contre-pression** — Évite de submerger les clients lents
- **File d'attente hors ligne** — Met les opérations en file d'attente pendant la déconnexion, les rejoue à la reconnexion
- **Présence** — Suivi en temps réel de la présence des utilisateurs

## Démarrage rapide

### Serveur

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

## Protocole de synchronisation

### Messages client → serveur

| Type de message      | Description                     |
| ----------------- | ------------------------------- |
| `subscribe`       | S'abonner à un canal          |
| `unsubscribe`     | Se désabonner d'un canal      |
| `sync:pull`       | Demander les changements depuis un horodatage |
| `presence:update` | Mettre à jour le statut de présence          |

### Messages serveur → client

| Type de message       | Description            |
| ------------------ | ---------------------- |
| `file:created`     | Un nouveau fichier a été créé   |
| `file:updated`     | Un fichier a été modifié      |
| `file:deleted`     | Un fichier a été supprimé       |
| `sync:started`     | Opération de synchronisation démarrée |
| `sync:completed`   | Synchronisation terminée         |
| `sync:conflict`    | Conflit détecté      |
| `presence:online`  | L'utilisateur est passé en ligne       |
| `presence:offline` | L'utilisateur est passé hors ligne      |

## Canaux

Les clients s'abonnent à des canaux pour des mises à jour ciblées :

| Motif             | Description                  |
| ------------------- | ---------------------------- |
| `idiomark:{fileId}`      | Mises à jour d'un fichier spécifique  |
| `user:{userId}`     | Mises à jour de tous les fichiers de l'utilisateur |
| `presence:{userId}` | Mises à jour de présence de l'utilisateur        |

## Composants avancés

### SyncOrchestrator

Coordonne l'intégralité du cycle de synchronisation :

```typescript
import { SyncOrchestrator } from "@idiomark/sync";

const orchestrator = new SyncOrchestrator(config);
await orchestrator.syncAll();
```

### MerkleTreeBuilder

Détection de différences efficace à l'aide d'arbres de Merkle :

```typescript
import { MerkleTreeBuilder } from "@idiomark/sync";

const merkle = new MerkleTreeBuilder();
const root = merkle.build(fileHashes);
```

### BackpressureHandler

Évite de submerger les clients lents :

```typescript
import { BackpressureHandler } from "@idiomark/sync";

const bp = new BackpressureHandler();
bp.onPressure(() => console.log("Slow down!"));
```

### OfflineQueue

Met les opérations en file d'attente pendant la déconnexion :

```typescript
import { OfflineQueue } from "@idiomark/sync";

const queue = new OfflineQueue();
queue.enqueue({ type: "subscribe", channel: "idiomark:file-id" });

// On reconnect, replay:
const ops = queue.drain();
```

### SyncProtocolValidator

Valide les messages de synchronisation :

```typescript
import { SyncProtocolValidator } from "@idiomark/sync";

const validator = new SyncProtocolValidator();
const isValid = validator.validate(message);
```

## Référence API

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

## Voir aussi

- [Stockage](./storage.md) — Stockage multi-fournisseurs des fichiers Idiomark
- [Gestion des versions](./versioning.md) — Contrôle de version basé sur Git
- [Équipes](./teams.md) — Collaboration en équipe
