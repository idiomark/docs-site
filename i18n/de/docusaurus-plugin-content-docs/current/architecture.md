# Idiomark – Architekturdokumentation

Ein tiefgehender Blick auf die Idiomark-Systemarchitektur, Datenflüsse und Designentscheidungen.

---

## Inhaltsverzeichnis

1. [Systemarchitektur](#system-architecture)
2. [Komponentendesign](#component-design)
3. [Datenflüsse](#data-flows)
4. [Sicherheitsmodell](#security-model)
5. [Skalierbarkeitsaspekte](#scalability-considerations)
6. [Designentscheidungen](#design-decisions)

---

## Datenfluss-Überblick

Idiomark verarbeitet Nutzerdaten durch eine strukturierte Pipeline und wandelt rohe Inhalte aus verschiedenen Plattformen in KI-taugliche Persönlichkeitsprofile um.

```mermaid
---
title: Idiomark Data Flow
---
flowchart LR
    subgraph Sources["Data Sources"]
        direction TB
        A1["Twitter/X"]
        A2["GitHub"]
        A3["Reddit"]
        A4["Discord"]
        A5["Bluesky"]
    end

    subgraph Adapters["Platform Adapters"]
        direction TB
        B1["Twitter Adapter"]
        B2["GitHub Adapter"]
        B3["Reddit Adapter"]
        B4["Discord Adapter"]
        B5["Bluesky Adapter"]
    end

    subgraph Core["Idiomark Core"]
        direction TB
        C1["Extractor"]
        C2["Analyzer"]
        C3["Generator"]
    end

    subgraph Output["Output"]
        direction TB
        D1["Idiomark File"]
        E1["Inference Engine"]
        F1["AI Response"]
    end

    A1 --> B1
    A2 --> B2
    A3 --> B3
    A4 --> B4
    A5 --> B5

    B1 & B2 & B3 & B4 & B5 --> C1

    C1 --> C2
    C2 --> C3
    C3 --> D1

    D1 --> E1
    E1 --> F1

    style Sources fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    style Adapters fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Core fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style Output fill:#fce4ec,stroke:#880e4f,stroke-width:2px
```

### Zentrale Phasen

| Phase | Beschreibung |
|-------|-------------|
| **Datenquellen** | Nutzerinhalte aus sozialen Plattformen, Code-Repositories, Foren und Messaging-Apps |
| **Adapter** | Plattformspezifische Konnektoren, die Daten in ein gemeinsames Format normalisieren |
| **Extractor** | Verarbeitet rohe Inhalte und extrahiert relevante Persönlichkeitssignale |
| **Analyzer** | Führt NLP-Analyse, Mustererkennung und Trait-Identifikation durch |
| **Generator** | Erstellt strukturierte Idiomark-Dateien mit validierten Persönlichkeitsprofilen |
| **Inference Engine** | Lädt Idiomark-Dateien und generiert kontextbewusste KI-Antworten |

---

## Systemarchitektur {#system-architecture}

### Überblick auf hoher Ebene

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              Applications                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Web App    │  │   iOS App    │  │ Android App  │  │    CLI       │  │
│  │   (Next.js)  │  │   (Swift)    │  │  (Kotlin)    │  │   (Node.js)  │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
└─────────┼─────────────────┼─────────────────┼─────────────────┼────────────┘
          │                 │                 │                 │
          └─────────────────┴─────────────────┴─────────────────┘
                                    │
          ┌───────────────────────────────────────────────────┐
          │              Idiomark Layer (Monorepo)        │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │  Core   │  │Storage  │  │  Sync   │  │ ... │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │Adapters │  │Identity │  │  Teams  │  │ ... │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │ Mobile  │  │Version  │  │ Browser │  │ ... │  │
          │  │  SDKs   │  │ History │  │Extension│  │     │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          └──────────────────────────┬────────────────────────────┘
                                     │
          ┌──────────────────────────┴────────────────────────────┐
          │                   External Services                     │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐   │
          │  │   AWS   │  │Cloudflare│  │  OpenAI  │  │ ... │   │
          │  │   S3    │  │    R2    │  │  Anthropic│ │     │   │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘   │
          └──────────────────────────────────────────────────────┘
```

### Paketabhängigkeiten

```
@idiomark/core
  └── (no internal dependencies)

@idiomark/adapters
  └── @idiomark/core

@idiomark/storage
  ├── @idiomark/core
  ├── @aws-sdk/client-s3
  └── @cloudflare/workers-types

@idiomark/sync
  ├── @idiomark/storage
  └── ws (WebSocket)

@idiomark/identity
  └── @idiomark/core
  ├── tweetnacl (crypto)
  ├── @noble/curves (crypto)
  └── uuid

@idiomark/teams
  ├── @idiomark/core
  ├── @idiomark/storage
  └── zod (validation)

@idiomark/mobile-sdk-ios
  ├── @idiomark/storage
  ├── @idiomark/sync
  └── @idiomark/inference

@idiomark/mobile-sdk-android
  ├── @idiomark/storage
  ├── @idiomark/sync
  ├── @idiomark/inference
  └── okhttp3 (networking)
```

---

## Komponentendesign {#component-design}

### 1. Core (@idiomark/core)

**Zweck**: Extraktion, Validierung und Generierung von Idiomark-Dateien.

**Zentrale Klassen**:

```typescript
IdiomarkExtractor     // Extract personality from content
IdiomarkGenerator     // Generate Idiomark file from personality
IdiomarkValidator     // Validate Idiomark file structure
IdiomarkReader        // Consume personality for inference
```

**Designprinzipien**:
- Rein funktionale Programmierung für Datentransformationen
- Unveränderliche Datenstrukturen
- Zod für Laufzeitvalidierung
- Adapter-Muster für Erweiterbarkeit

### 2. Storage (@idiomark/storage)

**Zweck**: Multi-Provider-Cloud-Storage mit Caching und Verschlüsselung.

**Architektur**:

```
┌──────────────────────────────────────────────┐
│              IdiomarkStorage (Manager)             │
│  ┌─────────────────────────────────────────┐  │
│  │     AbstractStorageAdapter (Base)      │  │
│  │  - Event emission                       │  │
│  │  - Retry logic with exponential backoff  │  │
│  │  - In-memory caching with TTL            │  │
│  │  - Rate limiting                         │  │
│  └─────────────────────────────────────────┘  │
│                     │                        │
│  ┌──────────────┐   ┌──────────────┐        │
│  │ S3Adapter    │   │ R2Adapter    │   ...   │
│  └──────────────┘   └──────────────┘        │
└──────────────────────────────────────────────┘
```

**Designmuster**:
- **Adapter-Muster**: Abstrakte Basis mit providerspezifischen Implementierungen
- **Strategy-Muster**: Verschiedene Storage-Strategien (cache-first, write-through)
- **Observer-Muster**: Event-Emission für Lifecycle-Hooks

### 3. Sync (@idiomark/sync)

**Zweck**: Echtzeit-Synchronisation auf WebSocket-Basis.

**Architektur**:

```
┌─────────────────────────────────────────────────────┐
│                    Sync Server                        │
│  ┌──────────────────────────────────────────────┐  │
│  │     WebSocket Server (ws library)          │  │
│  │  - Connection manager                        │  │
│  │  - JWT authentication                        │  │
│  │  - Broadcast engine                           │  │
│  │  - Heartbeat monitor                         │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐                │
│  │ Channel:     │  │ Channel:     │                │
│  │ idiomark:{fileId}  │  │ user:{userId} │                │
│  └──────────────┘  └──────────────┘                │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                    Sync Client                        │
│  ┌──────────────────────────────────────────────┐  │
│  │     WebSocket Client                         │  │
│  │  - Auto-reconnection                          │  │
│  │  - Offline event queue                       │  │
│  │  - Message routing                            │  │
│  │  - Subscription management                   │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │        Offline Queue                         │   │
│  │  - Stores events when disconnected          │   │
│  │  - Flushes on reconnect                      │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Designmuster**:
- **Publisher-Subscriber**: Kanalbasierte Nachrichten
- **Command-Muster**: Gekapselte Aktionen in Nachrichtentypen
- **State-Muster**: Verwaltung des Verbindungszustands

### 4. Identity (@idiomark/identity)

**Zweck**: Datenschutzwahrende Identitätsverifizierung mit ZK-Proofs.

**Architektur**:

```
┌─────────────────────────────────────────────────────┐
│                 Identity Verification                 │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │   Crypto     │  │    Claims   │  │Verifier │  │
│  │  - Keys      │  │  - Issue     │  │- Verify │  │
│  │  - Sign      │  │  - Revoke    │  │- Score  │  │
│  │  - DID       │  │  - Validate  │  │         │  │
│  └──────────────┘  └──────────────┘  └─────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │     Zero-Knowledge Proof System             │   │
│  │  - Ownership proofs                         │   │
│  │  - Timestamp proofs                         │   │
│  │  - Authorship proofs                         │   │
│  │  - Membership proofs                        │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Designmuster**:
- **Builder-Muster**: Fluent Claim-Konstruktion
- **Strategy-Muster**: Verschiedene Proof-Typen
- **Factory-Muster**: Schlüssel- und Claim-Generierung

### 5. Teams (@idiomark/teams)

**Zweck**: Team-Zusammenarbeit mit RBAC.

**Architektur**:

```
┌─────────────────────────────────────────────────────┐
│                   Team Collaboration                   │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │ TeamManager  │  │MemberManager │  │Resource │  │
│  │ - CRUD       │  │ - Add/Remove  │  │Manager │  │
│  │ - Stats      │  │ - Roles      │  │- Share  │  │
│  └──────────────┘  └──────────────┘  └─────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │         Permission Checker (RBAC)           │   │
│  │  - Role-based access control                │   │
│  │  - Resource ownership checks                │   │
│  │  - Permission conditions                    │   │
│  └─────────────────────────────────────────────┘   │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │         Invitation Manager                   │   │
│  │  - Token-based invites                     │   │
│  │  - Email delivery                          │   │
│  │  - Expiration handling                      │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Designmuster**:
- **ACL-Muster**: Access Control Lists mit Rollenvererbung
- **Specification-Muster**: Berechtigungsbedingungen
- **Repository-Muster**: Datenzugriffsabstraktion

### 6. Mobile SDKs

#### iOS SDK

```
┌─────────────────────────────────────────────┐
│              IdiomarkSDK (Swift)                    │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         State Management               │  │
│  │  - @Published properties                │  │
│  │  - ObservableObject protocol           │  │
│  └─────────────────────────────────────────┘  │
│                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Storage  │  │  Sync    │  │Inference │  │
│  │  Client  │  │  Client  │  │  Client  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         Swift Concurrency               │  │
│  │  - async/await                         │  │
│  │  - Actor pattern                        │  │
│  └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

#### Android SDK

```
┌─────────────────────────────────────────────┐
│             IdiomarkSDK (Kotlin)                    │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         State Management               │  │
│  │  - StateFlow                            │  │
│  │  - Coroutines                           │  │
│  └─────────────────────────────────────────┘  │
│                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │Storage  │  │  Sync    │  │Inference │  │
│  │  Client  │  │  Client  │  │  Client  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         Android Architecture           │  │
│  │  - Singleton object                    │  │
│  │  - Lazy initialization                  │  │
│  │  - OkHttp networking                   │  │
│  └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

---

## Datenflüsse {#data-flows}

### Flow 1: Persönlichkeitsextraktion

```
User Content (Tweets, Posts, Code)
        ↓
┌─────────────────────────────────────────────────┐
│              Platform Adapters                  │
│  - TwitterAdapter                            │
│  - GitHubAdapter                             │
│  - RedditAdapter                             │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│               IdiomarkAnalyzer                     │
│  - NLP processing                            │
│  - Pattern extraction                        │
│  - Domain detection                          │
│  - Value analysis                            │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│              IdiomarkGenerator                     │
│  - Structure validation                      │
│  - File creation                            │
│  - Signature generation                     │
└──────────────┬────────────────────────────────┘
               │
               ↓
        ┌─────┴─────┐
        │ Idiomark File │
        └─────────┘
```

### Flow 2: Cloud Storage

```
┌─────────────────────────────────────────────────┐
│               Application                      │
│  - Web, iOS, Android, CLI                     │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│              IdiomarkStorage                        │
│  - Encryption (AES-256-GCM)                   │
│  - Compression                               │
│  - ETag calculation                          │
└──────────────┬────────────────────────────────┘
               │
               ↓
        ┌───────┴────────┐
        │ Storage Adapter │
        │  (S3, R2, FS)  │
        └────────────────┘
               │
               ↓
        ┌─────────────────┐
        │  Cloud Storage   │
        │  (S3, R2, etc.) │
        └─────────────────┘
```

### Flow 3: Echtzeit-Sync

```
┌──────────────────────┐         ┌──────────────────────┐
│    Client A          │         │    Client B          │
│  ┌────────────────┐  │         │  ┌────────────────┐  │
│  │  Local Storage │  │         │  │  Local Storage │  │
│  └───────┬────────┘  │         │  └───────┬────────┘  │
└────────┼───────────┘         └────────┼───────────┘
         │                             │
         └──────────┬──────────────────┘
                    │ WebSocket
                    ↓
         ┌──────────────────────┐
         │   Sync Server        │
         │  - Broadcast engine  │
         │  - Presence tracker │
         └──────────────────────┘
```

### Flow 4: Identitätsverifizierung

```
┌──────────────────────┐
│      User            │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Generate Keys       │
│  - ed25519 keypair  │
│  - DID generation   │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Issue Claim         │
│  - Platform link     │
│  - ZK proof         │
│  - Signature        │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Verify Claim        │
│  - Proof validation │
│  - Signature check  │
│  - Trust scoring    │
└──────────────────────┘
```

---

## Sicherheitsmodell {#security-model}

### Verschlüsselungsstrategie

1. **Clientseitige Verschlüsselung**
   - Dateien werden vor dem Upload verschlüsselt
   - AES-256-GCM-Verschlüsselung
   - Schlüssel werden sicher gespeichert (Keychain/Keystore)

2. **Zero-Knowledge-Proofs**
   - Besitz nachweisen, ohne private Daten preiszugeben
   - zk-SNARKs für kompakte Proofs
   - Verifier-Contracts on-chain

3. **Authentifizierung**
   - JWT-basierte API-Authentifizierung
   - Token-Rotation und -Refresh
   - Unterstützung für Multi-Faktor-Authentifizierung

### Datenschutz

| Datentyp | Speicherung | Verschlüsselung | Zugriff |
|-----------|---------|------------|--------|
| Idiomark-Dateien | Verschlüsselt at rest | AES-256-GCM | Besitzer + geteilte Nutzer |
| Identity-Keys | Verschlüsselt | Hardwaregestützt | Nur Besitzer |
| Sync-Tokens | Ephemeral | TLS bei Übertragung | Authentifizierte Nutzer |
| Audit-Logs | Verschlüsselt | AES-256 | Team-Admins |

---

## Skalierbarkeitsaspekte {#scalability-considerations}

### Storage-Skalierung

- **S3/R2**: Konzipiert für unbegrenzte horizontale Skalierung
- **CDN-Caching**: Öffentliche Dateien werden am Edge gecacht
- **ETag-Caching**: Reduziert unnötige Übertragungen
- **Pagination**: Alle Listenoperationen unterstützen Pagination

### Sync-Skalierung

- **Connection Pooling**: Der WebSocket-Server skaliert horizontal
- **Channel Sharding**: Broadcast an Kanal-Teilmengen
- **Message Queues**: Offline-Queues für Zuverlässigkeit
- **Heartbeat**: Keep-alive mit Ping-Pong

### API-Rate-Limits

| Tarif | Anfragen/Min | Gleichzeitig | Burst |
|------|-------------|-----------|-------|
| Free | 60 | 5 | 10 |
| Pro | 600 | 50 | 100 |
| Enterprise | 6000 | 500 | 1000 |

---

## Designentscheidungen {#design-decisions}

### Warum ein Monorepo?

- **Gemeinsame Typen**: Konsistente Modelle über alle Pakete hinweg
- **Vereinheitlichtes Testing**: Paketübergreifende Integrationstests
- **Vereinfachte Releases**: Alle Pakete gemeinsam versionieren
- **Code-Sharing**: Gemeinsame Utilities an einem Ort

### Warum TypeScript?

- **Typsicherheit**: Fängt Fehler zur Kompilierzeit ab
- **Großartige IDE-Unterstützung**: Autocomplete, Refactoring
- **Einfache Einführung**: Den meisten Entwicklern vertraut
- **Plattformübergreifend**: Läuft in Node.js, Browsern, Mobile

### Warum separate Pakete?

- **Tree Shaking**: Nur importieren, was du brauchst
- **Unabhängige Releases**: Pakete separat versionieren
- **Klare Grenzen**: Jedes Paket hat eine einzige Verantwortung
- **Flexibilität**: Frei kombinieren nach Bedarf

### Warum Mobile SDKs?

- **Native Leistung**: Besser als Web-Views
- **Offline-Unterstützung**: Lokales Caching und Sync
- **Push-Benachrichtigungen**: Echtzeit-Updates
- **Plattform-Features**: Native UI-Komponenten

---

## Leistungsoptimierung {#performance-optimization}

### Extraktionsoptimierung

- **Chunking**: Große Inhalte werden in Blöcke aufgeteilt
- **Parallele Verarbeitung**: Mehrere Quellen werden gleichzeitig verarbeitet
- **Caching**: Frühere Extraktionen wiederverwenden
- **Inkrementelle Updates**: Nur geänderte Inhalte aktualisieren

### Storage-Optimierung

- **Kompression**: Gzip-Komprimierung vor dem Upload
- **Batch-Operationen**: Mehrere Operationen kombinieren
- **Lazy Loading**: Nur laden, was benötigt wird
- **Indizierung**: Schnelle Suche nach ID, Tags, Metadaten

### Sync-Optimierung

- **Delta-Sync**: Nur geänderte Daten synchronisieren
- **Kompression**: WebSocket-Nachrichtenkomprimierung
- **Connection Pooling**: Verbindungen wiederverwenden
- **Smart Reconnection**: Exponentielles Backoff

---

**Ende der Architekturdokumentation**
