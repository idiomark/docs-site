# Idiomark - Documentación de arquitectura

Análisis en profundidad de la arquitectura del sistema Idiomark, los flujos de datos y las decisiones de diseño.

---

## Tabla de contenidos

1. [Arquitectura del sistema](#system-architecture)
2. [Diseño de componentes](#component-design)
3. [Flujos de datos](#data-flows)
4. [Modelo de seguridad](#security-model)
5. [Consideraciones de escalabilidad](#scalability-considerations)
6. [Decisiones de diseño](#design-decisions)

---

## Visión general del flujo de datos

Idiomark procesa los datos del usuario a través de un pipeline estructurado, transformando el contenido en crudo de diversas plataformas en perfiles de personalidad listos para IA.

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

### Etapas clave

| Etapa | Descripción |
|-------|-------------|
| **Fuentes de datos** | Contenido del usuario de plataformas sociales, repositorios de código, foros y apps de mensajería |
| **Adaptadores** | Conectores específicos por plataforma que normalizan los datos a un formato común |
| **Extractor** | Procesa el contenido en crudo y extrae las señales de personalidad relevantes |
| **Analizador** | Realiza análisis NLP, detección de patrones e identificación de rasgos |
| **Generador** | Crea archivos Idiomark estructurados con perfiles de personalidad validados |
| **Motor de inferencia** | Carga archivos Idiomark y genera respuestas de IA conscientes del contexto |

---

## Arquitectura del sistema {#system-architecture}

### Visión general de alto nivel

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

### Dependencias de paquetes

```
@idiomark/core
  └── (sin dependencias internas)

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

## Diseño de componentes {#component-design}

### 1. Core (@idiomark/core)

**Propósito**: Extracción, validación y generación de archivos Idiomark.

**Clases clave**:

```typescript
IdiomarkExtractor     // Extraer personalidad del contenido
IdiomarkGenerator     // Generar archivo Idiomark a partir de la personalidad
IdiomarkValidator     // Validar la estructura del archivo Idiomark
IdiomarkReader        // Consumir la personalidad para inferencia
```

**Principios de diseño**:
- Programación funcional pura para las transformaciones de datos
- Estructuras de datos inmutables
- Zod para validación en tiempo de ejecución
- Patrón adapter para extensibilidad

### 2. Storage (@idiomark/storage)

**Propósito**: Almacenamiento en la nube multi-proveedor con caché y cifrado.

**Arquitectura**:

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

**Patrones de diseño**:
- **Patrón Adapter**: Clase base abstracta con implementaciones específicas por proveedor
- **Patrón Strategy**: Diferentes estrategias de almacenamiento (cache-first, write-through)
- **Patrón Observer**: Emisión de eventos para hooks del ciclo de vida

### 3. Sync (@idiomark/sync)

**Propósito**: Sincronización en tiempo real basada en WebSocket.

**Arquitectura**:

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

**Patrones de diseño**:
- **Publisher-Subscriber**: Mensajería basada en canales
- **Patrón Command**: Acciones encapsuladas en tipos de mensaje
- **Patrón State**: Gestión del estado de conexión

### 4. Identity (@idiomark/identity)

**Propósito**: Verificación de identidad que preserva la privacidad con pruebas ZK.

**Arquitectura**:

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

**Patrones de diseño**:
- **Patrón Builder**: Construcción fluida de claims
- **Patrón Strategy**: Diferentes tipos de pruebas
- **Patrón Factory**: Generación de claves y claims

### 5. Teams (@idiomark/teams)

**Propósito**: Colaboración en equipo con RBAC.

**Arquitectura**:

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

**Patrones de diseño**:
- **Patrón ACL**: Listas de control de acceso con herencia de roles
- **Patrón Specification**: Condiciones de permisos
- **Patrón Repository**: Abstracción del acceso a datos

### 6. SDKs móviles

#### SDK de iOS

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

#### SDK de Android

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

## Flujos de datos {#data-flows}

### Flujo 1: Extracción de personalidad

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

### Flujo 2: Almacenamiento en la nube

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

### Flujo 3: Sincronización en tiempo real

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

### Flujo 4: Verificación de identidad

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

## Modelo de seguridad {#security-model}

### Estrategia de cifrado

1. **Cifrado en el cliente**
   - Los archivos se cifran antes de subirlos
   - Cifrado AES-256-GCM
   - Claves almacenadas de forma segura (Keychain/Keystore)

2. **Pruebas de conocimiento cero**
   - Demuestran la propiedad sin revelar datos privados
   - zk-SNARKs para pruebas compactas
   - Contratos verificador on-chain

3. **Autenticación**
   - Autenticación de API basada en JWT
   - Rotación y refresco de tokens
   - Soporte de autenticación multifactor

### Privacidad de los datos {#data-privacy}

| Tipo de dato | Almacenamiento | Cifrado | Acceso |
|-----------|---------|------------|--------|
| Archivos Idiomark | Cifrados en reposo | AES-256-GCM | Propietario + usuarios compartidos |
| Claves de identidad | Cifradas | Respaldadas por hardware | Solo el propietario |
| Tokens de sync | Efímeros | TLS en tránsito | Usuarios autenticados |
| Logs de auditoría | Cifrados | AES-256 | Admins del equipo |

---

## Consideraciones de escalabilidad {#scalability-considerations}

### Escalado del almacenamiento

- **S3/R2**: Diseñado para escalado horizontal infinito
- **Caché en CDN**: Los archivos públicos se cachean en el edge
- **Caché por ETag**: Reduce transferencias innecesarias
- **Paginación**: Todas las operaciones de listado soportan paginación

### Escalado de sync

- **Pooling de conexiones**: El servidor WebSocket escala horizontalmente
- **Sharding de canales**: Broadcast a subconjuntos de canales
- **Colas de mensajes**: Colas offline para fiabilidad
- **Heartbeat**: Keep-alive con ping-pong

### Límites de peticiones de la API

| Tier | Peticiones/Min | Concurrentes | Ráfaga |
|------|-------------|-----------|-------|
| Free | 60 | 5 | 10 |
| Pro | 600 | 50 | 100 |
| Enterprise | 6000 | 500 | 1000 |

---

## Decisiones de diseño {#design-decisions}

### ¿Por qué un monorepo?

- **Tipos compartidos**: Modelos consistentes en todos los paquetes
- **Pruebas unificadas**: Tests de integración entre paquetes
- **Releases simplificados**: Versionar todos los paquetes juntos
- **Compartición de código**: Utilidades comunes en un solo lugar

### ¿Por qué TypeScript?

- **Seguridad de tipos**: Detecta errores en tiempo de compilación
- **Gran soporte de IDE**: Autocompletado, refactorización
- **Adopción sencilla**: Familiar para la mayoría de los desarrolladores
- **Multiplataforma**: Funciona en Node.js, navegadores y móviles

### ¿Por qué paquetes separados?

- **Tree shaking**: Importa solo lo que necesitas
- **Releases independientes**: Versionar los paquetes por separado
- **Límites claros**: Cada paquete tiene una única responsabilidad
- **Flexibilidad**: Combínalos según lo necesites

### ¿Por qué SDKs móviles?

- **Rendimiento nativo**: Mejor que las web views
- **Soporte offline**: Caché local y sincronización
- **Notificaciones push**: Actualizaciones en tiempo real
- **Características de plataforma**: Componentes de UI nativos

---

## Optimización de rendimiento {#performance-optimization}

### Optimización de la extracción

- **Chunking**: El contenido grande se divide en trozos
- **Procesamiento paralelo**: Múltiples fuentes procesadas concurrentemente
- **Caché**: Reutiliza extracciones anteriores
- **Actualizaciones incrementales**: Actualiza solo el contenido modificado

### Optimización del almacenamiento

- **Compresión**: Compresión Gzip antes de subir
- **Operaciones en lote**: Combina múltiples operaciones
- **Carga perezosa**: Carga solo lo necesario
- **Indexado**: Búsqueda rápida por ID, etiquetas, metadatos

### Optimización de sync

- **Sync delta**: Solo sincroniza los datos modificados
- **Compresión**: Compresión de los mensajes WebSocket
- **Pooling de conexiones**: Reutiliza conexiones
- **Reconexión inteligente**: Backoff exponencial

---

**Fin de la documentación de arquitectura**
