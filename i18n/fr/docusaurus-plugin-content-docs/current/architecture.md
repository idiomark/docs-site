# Idiomark — Documentation d'architecture

Plongée en profondeur dans l'architecture du système Idiomark, les flux de données et les décisions de conception.

---

## Table des matières

1. [Architecture du système](#system-architecture)
2. [Conception des composants](#component-design)
3. [Flux de données](#data-flows)
4. [Modèle de sécurité](#security-model)
5. [Considérations de scalabilité](#scalability-considerations)
6. [Décisions de conception](#design-decisions)

---

## Aperçu du flux de données

Idiomark traite les données utilisateur à travers un pipeline structuré, transformant le contenu brut de diverses plateformes en profils de personnalité prêts pour l'IA.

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

### Étapes clés

| Étape | Description |
|-------|-------------|
| **Sources de données** | Contenu utilisateur des plateformes sociales, dépôts de code, forums et applications de messagerie |
| **Adaptateurs** | Connecteurs spécifiques aux plateformes qui normalisent les données dans un format commun |
| **Extractor** | Traite le contenu brut et extrait les signaux de personnalité pertinents |
| **Analyzer** | Réalise l'analyse NLP, la détection de motifs et l'identification de traits |
| **Generator** | Crée des fichiers Idiomark structurés avec des profils de personnalité validés |
| **Moteur d'inférence** | Charge les fichiers Idiomark et génère des réponses d'IA contextuelles |

---

## Architecture du système {#system-architecture}

### Vue d'ensemble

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

### Dépendances entre paquets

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

## Conception des composants {#component-design}

### 1. Core (@idiomark/core)

**Objectif** : extraction, validation et génération des fichiers Idiomark.

**Classes clés** :

```typescript
IdiomarkExtractor     // Extract personality from content
IdiomarkGenerator     // Generate Idiomark file from personality
IdiomarkValidator     // Validate Idiomark file structure
IdiomarkReader        // Consume personality for inference
```

**Principes de conception** :
- Programmation fonctionnelle pure pour les transformations de données
- Structures de données immuables
- Zod pour la validation à l'exécution
- Pattern adaptateur pour l'extensibilité

### 2. Storage (@idiomark/storage)

**Objectif** : stockage cloud multi-fournisseurs avec cache et chiffrement.

**Architecture** :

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

**Patterns de conception** :
- **Adapter Pattern** : classe de base abstraite avec implémentations spécifiques aux fournisseurs
- **Strategy Pattern** : différentes stratégies de stockage (cache-first, write-through)
- **Observer Pattern** : émission d'événements pour les hooks de cycle de vie

### 3. Sync (@idiomark/sync)

**Objectif** : synchronisation en temps réel basée sur WebSocket.

**Architecture** :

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

**Patterns de conception** :
- **Publisher-Subscriber** : messagerie par canaux
- **Command Pattern** : actions encapsulées dans des types de messages
- **State Pattern** : gestion de l'état de connexion

### 4. Identity (@idiomark/identity)

**Objectif** : vérification d'identité préservant la confidentialité avec preuves ZK.

**Architecture** :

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

**Patterns de conception** :
- **Builder Pattern** : construction fluide des claims
- **Strategy Pattern** : différents types de preuves
- **Factory Pattern** : génération de clés et de claims

### 5. Teams (@idiomark/teams)

**Objectif** : collaboration d'équipe avec RBAC.

**Architecture** :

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

**Patterns de conception** :
- **ACL Pattern** : listes de contrôle d'accès avec héritage de rôles
- **Specification Pattern** : conditions de permissions
- **Repository Pattern** : abstraction de l'accès aux données

### 6. SDK mobiles

#### SDK iOS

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

#### SDK Android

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

## Flux de données {#data-flows}

### Flux 1 : extraction de personnalité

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

### Flux 2 : stockage cloud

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

### Flux 3 : synchronisation en temps réel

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

### Flux 4 : vérification d'identité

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

## Modèle de sécurité {#security-model}

### Stratégie de chiffrement

1. **Chiffrement côté client**
   - Fichiers chiffrés avant téléversement
   - Chiffrement AES-256-GCM
   - Clés stockées de manière sécurisée (Keychain/Keystore)

2. **Preuves à divulgation nulle**
   - Prouver la possession sans révéler les données privées
   - zk-SNARKs pour des preuves compactes
   - Contrats vérificateurs on-chain

3. **Authentification**
   - Authentification API basée sur JWT
   - Rotation et rafraîchissement des jetons
   - Support de l'authentification multifacteur

### Confidentialité des données

| Type de données | Stockage | Chiffrement | Accès |
|-----------|---------|------------|--------|
| Fichiers Idiomark | Chiffrés au repos | AES-256-GCM | Propriétaire + utilisateurs partagés |
| Clés d'identité | Chiffrées | Adossé au matériel | Propriétaire uniquement |
| Jetons de synchronisation | Éphémères | TLS en transit | Utilisateurs authentifiés |
| Journaux d'audit | Chiffrés | AES-256 | Administrateurs d'équipe |

---

## Considérations de scalabilité {#scalability-considerations}

### Montée en charge du stockage

- **S3/R2** : conçu pour un scaling horizontal infini
- **Cache CDN** : fichiers publics mis en cache en périphérie
- **Cache ETag** : réduit les transferts inutiles
- **Pagination** : toutes les opérations de liste supportent la pagination

### Montée en charge de la synchronisation

- **Pool de connexions** : le serveur WebSocket scale horizontalement
- **Sharding des canaux** : diffusion vers des sous-ensembles de canaux
- **Files de messages** : files hors ligne pour la fiabilité
- **Heartbeat** : keep-alive avec ping-pong

### Limites de débit des API

| Palier | Requêtes/min | Simultanées | Rafale |
|------|-------------|-----------|-------|
| Free | 60 | 5 | 10 |
| Pro | 600 | 50 | 100 |
| Enterprise | 6000 | 500 | 1000 |

---

## Décisions de conception {#design-decisions}

### Pourquoi un monorepo ?

- **Types partagés** : modèles cohérents dans tous les paquets
- **Tests unifiés** : tests d'intégration inter-paquets
- **Versions simplifiées** : versionner tous les paquets ensemble
- **Partage de code** : utilitaires communs au même endroit

### Pourquoi TypeScript ?

- **Sûreté des types** : détecte les erreurs à la compilation
- **Excellent support IDE** : autocomplétion, refactoring
- **Adoption facile** : familier pour la plupart des développeurs
- **Multiplateforme** : fonctionne dans Node.js, les navigateurs, le mobile

### Pourquoi des paquets séparés ?

- **Tree Shaking** : importer uniquement ce dont vous avez besoin
- **Versions indépendantes** : versionner les paquets séparément
- **Frontières claires** : chaque paquet a une responsabilité unique
- **Flexibilité** : mélanger et associer selon les besoins

### Pourquoi des SDK mobiles ?

- **Performance native** : meilleure que les vues web
- **Support hors ligne** : cache local et synchronisation
- **Notifications push** : mises à jour en temps réel
- **Fonctionnalités de la plateforme** : composants UI natifs

---

## Optimisation des performances {#performance-optimization}

### Optimisation de l'extraction

- **Découpage** : le contenu volumineux est découpé en fragments
- **Traitement parallèle** : plusieurs sources traitées simultanément
- **Cache** : réutilisation des extractions précédentes
- **Mises à jour incrémentales** : ne mettre à jour que le contenu modifié

### Optimisation du stockage

- **Compression** : compression Gzip avant téléversement
- **Opérations par lots** : combiner plusieurs opérations
- **Chargement différé** : ne charger que le nécessaire
- **Indexation** : recherche rapide par ID, tags, métadonnées

### Optimisation de la synchronisation

- **Sync différentiel** : ne synchroniser que les données modifiées
- **Compression** : compression des messages WebSocket
- **Pool de connexions** : réutilisation des connexions
- **Reconnexion intelligente** : backoff exponentiel

---

**Fin de la documentation d'architecture**
