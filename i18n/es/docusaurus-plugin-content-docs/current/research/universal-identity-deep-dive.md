# Idiomark: estrategia de identidad digital universal
## "Un archivo para gobernarlos a todos" - Deep dive y hoja de ruta de implementación

**Fecha:** 2026-02-11
**Visión:** Transformar Idiomark de "formato de personalidad para IA" → "capa universal de identidad digital"

---

## Parte 1: Inventario del estado actual

### Lo que tenemos hoy

| Componente | Estado | Ubicación | Propósito |
|-----------|--------|----------|----------|
| **Esquema núcleo** | ✅ Estable | `packages/core/src/types.ts` | Estructura del archivo Idiomark |
| **Dimensiones V2** | ✅ Beta | `packages/core/src/types-v2.ts` | Big Five, lingüística, patrones cognitivos |
| **Motor de extracción** | ✅ Funcional | `packages/core/src/analyzer.ts` | Extracción de personalidad basada en LLM |
| **Prompts** | ✅ Propietarios | `packages/core/src/prompts.ts` | Ingrediente secreto de la extracción |
| **Generación/Inferencia** | ✅ Funcional | `packages/core/src/generator.ts` + `packages/inference/` | Convertir Idiomark → respuestas de IA |
| **Constructor de prompts** | ✅ Funcional | `packages/core/src/personality-prompt.ts` | Personalidad → System prompts |
| **Framework de adaptadores** | ✅ Completo | `packages/core/src/adapters/` | Integraciones de plataforma |
| **Herramienta CLI** | ✅ Completa | `packages/cli/` | Interfaz de línea de comandos |
| **UI Web** | ✅ Funcional | `web/` | App Next.js con OAuth |
| **Sistema de bounties** | ✅ Listo | `bounties.yaml` | Desarrollo de adaptadores comunitario |
| **SDK** | ✅ Existe | `packages/sdk/` | Acceso programático |

**Paquetes disponibles:**
- `@idiomark/core` - Extracción e inferencia núcleo
- `@idiomark/cli` - Herramientas de línea de comandos
- `@idiomark/sdk` - SDK para desarrolladores
- `@idiomark/inference` - Servidor de inferencia
- `@idiomark/projectors` - Proyectores de gaming

**Adaptadores construidos/en progreso:**
- ✅ GitHub, Twitter - Completos
- 🚧 Discord, YouTube, LinkedIn, TikTok, Reddit, Medium, DEV.to, Hacker News, Twitch, WordPress, Tumblr, Pinterest, Instagram, Facebook, Slack, Telegram, Mastodon, Bluesky, Substack, Vimeo, SoundCloud
- 🚧 GitLab, Bitbucket, CodeWars, LeetCode, Steam, Epic Games, Goodreads, Letterboxd, Spotify, Yelp, TripAdvisor, Quora, Ask.fm, Discourse, phpBB, XenForo, Gmail, Outlook, DEV (plataformas de desarrollo)

---

## Parte 2: La visión - Idiomark como identidad universal

### Posición actual: "Inyección de personalidad para IA"

Hoy, Idiomark resuelve:
```
User uploads tweets/GitHub → Idiomark extracts personality → AI uses personality
```

### Visión expandida: "Fuente de verdad digital"

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                     UNIFIED DIGITAL IDENTITY                         │
│                                                                      │
│   One Idiomark File = The Complete "Who I Am"                        │
│                                                                      │
│   ┌──────────────────────────────────────────────────────────────────────┐      │
│   │                                                          │      │
│   │  IDENTITY CLAIMS (verifiable)                              │      │
│   │  ┌────────────────────────────────────────────────────────────┐      │      │
│   │  🎮 Gaming: Steam ID, Xbox Gamertag, PSN ID,     │      │      │
│   │  Nintendo Switch Code, Fortnite/Epic account        │      │      │
│   │                                                          │      │      │
│   │  💼 Professional: LinkedIn, GitHub, Portfolio,        │      │      │
│   │  Resume data, certifications, work preferences     │      │      │
│   │                                                          │      │      │
│   │  📱 Social: Twitter handle, Reddit, Discord,         │      │      │
│   │  Mastodon, Bluesky, follower counts, verified status   │      │      │
│   │                                                          │      │      │
│   │  🎨 Creative: Behance, Dribbble, ArtStation,          │      │      │
│   │  Medium, Substack, writing portfolio                │      │      │
│   │                                                          │      │      │
│   │  🎵 Music: Spotify, Last.fm, SoundCloud,             │      │      │
│   │  Play history, playlists, favorite genres             │      │      │
│   │                                                          │      │      │
│   │  📚 Reading: Goodreads, Letterboxd,                   │      │      │
│   │  Reading history, reviews, book ratings               │      │      │
│   │                                                          │      │      │
│   │  🎬 Film/TV: Letterboxd, IMDb, Trakt,             │      │      │
│   │  Watch history, ratings, reviews                   │      │      │
│   │                                                          │      │      │
│   │  💬 Communication Style: Email signatures, Slack          │      │      │
│   │  etiquette, emoji usage, formality level           │      │      │
│   │                                                          │      │      │
│   │  🧠 Cognitive: MBTI, Enneagram, Big Five,        │      │      │
│   │  learning style, decision-making patterns           │      │      │
│   │                                                          │      │      │
│   │  💭 Values: Political, religious, philosophical             │      │      │
│   │  stances, causes supported, privacy preferences        │      │      │
│   └──────────────────────────────────────────────────────────────┘      │
│   │                                                          │
│   │  🔐 CRYPTOGRAPHIC PROOF (optional)                          │
│   │  - Sign identity claims with private key                         │      │
│   │  - Platform-verifiable (Steam can confirm via API)                 │      │
│   │  - Selective disclosure (show friends, not full history)          │      │
│   └──────────────────────────────────────────────────────────────┘      │
│                                                                      │
│   Every Platform/App Reads This Profile                                  │
│   - NPC dialogue adapts to your personality                          │
│   - Matchmaking suggests compatible personality types                   │
│   - Professional tools auto-format to your communication style              │
│   - AI apps inject your "voice" automatically                       │
│                                                                      │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## Parte 3: Análisis de huecos - Lo que falta

### Huecos críticos para la jugada de identidad universal

| Categoría | Lo que falta | Impacto | Complejidad |
|----------|---------|--------|--------------|
| **Verificación de identidad** | Sin forma de probar "esta es mi cuenta de Steam" | HIGH | |
| **Integraciones de plataforma** | Más de 100 plataformas, sin plataformas de gaming integradas | MEDIUM | |
| **Almacenamiento/Backend** | Sin sync en la nube, sin cuentas de usuario | HIGH | |
| **Cifrado/Seguridad** | Sin cifrado, sin gestión de claves | HIGH | |
| **Sync en tiempo real** | Sin actualizaciones push, sin capa WebSocket | MEDIUM | |
| **Variantes por plataforma** | Sin prompts optimizados por plataforma | LOW | |
| **Federación de identidad** | Sin identidad descentralizada, sin soporte DID | MEDIUM | |
| **Grafo social** | Sin vinculación de cuentas, sin verificación de propiedad | MEDIUM | |
| **Control de versiones** | Sin historial, sin rollback, sin vista de diffs | MEDIUM | |
| **Control de acceso** | Sin compartición, sin equipos, sin permisos granulares | HIGH | |
| **Revocación** | Sin forma de invalidar una identidad comprometida | HIGH | |
| **Backup/Recuperación** | Sin mecanismo de recuperación si se pierde la identidad | HIGH | |
| **Extensión de navegador** | Sin inyección automática en apps web | HIGH | |
| **SDK móvil** | Sin integración móvil nativa | MEDIUM | |

---

## Parte 4: Arquitectura técnica necesaria

### 4.1 Esquema Idiomark extendido

```typescript
interface ExtendedIdiomarkFile extends IdiomarkFile {
  // ===== EXISTING =====
  idiomark: string
  id: string
  created: string
  updated: string
  metadata: IdiomarkMetadata
  personality: Personality
  personality_v2?: PersonalityV2

  // ===== NEW: IDENTITY CLAIMS =====
  identity_claims: IdentityClaim[]

  // ===== NEW: VERIFICATION =====
  verification?: Verification
  signatures?: CryptographicSignatures

  // ===== NEW: SYNCS =====
  sync_state?: SyncState

  // ===== NEW: ACCESS CONTROL =====
  access_control?: AccessControl

  // ===== NEW: VERSIONING =====
  version_history?: Version[]
}

interface IdentityClaim {
  type: 'gaming' | 'professional' | 'social' | 'creative'
  platform: string        // 'steam', 'xbox', 'playstation', etc.
  identifier: string    // Platform-specific ID
  display_name?: string
  verified?: boolean    // Has this been cryptographically verified?
  proof?: string       // Verifiable proof (signature, API response hash)
  proof_date?: string   // When was this verified?
}

interface Verification {
  // Self-verification: user signs claims with their private key
  self_verified: boolean

  // Third-party verification: platform APIs confirm ownership
  platform_verified: Record<string, {
    verified: boolean
    verified_at: string
    verification_method: 'oauth' | 'api_key' | 'manual_upload'
  }>

  // Reusable verification scores
  trust_score?: number   // 0-100, based on verification strength
}

interface SyncState {
  last_sync: string
  sync_enabled: boolean
  devices: Device[]
  conflicts?: SyncConflict[]
}

interface AccessControl {
  // Sharing
  is_public: boolean
  shared_with?: string[]  // User IDs who can access

  // Teams/Enterprise
  owner?: string
  team_id?: string
  permissions?: Permission[]

  // Granular controls
  selective_disclosure?: {
    include_gaming?: boolean
    include_social?: boolean
    include_professional?: boolean
  }
}

interface CryptographicSignatures {
  file_signature: string    // Signs entire Idiomark file
  claim_signatures?: Record<string, string>  // Sign individual identity claims

  // Key management
  key_rotation_enabled: boolean
  primary_key_id: string
  recovery_keys?: string[]
}
```

---

### 4.2 Arquitectura de almacenamiento en la nube

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                    Idiomark CLOUD INFRASTRUCTURE                       │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │  API LAYER                                                │      │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ Identity      │  │ Personality  │  │ Sync        │  │      │
│  │  │ Service      │  │ Injection    │  │ Service     │  │      │
│  │  │              │  │             │  │             │  │      │
│  │  POST /identity │  │ POST /inject │  │ WS /sync     │  │      │
│  │              │  │             │  │             │  │      │
│  │  Store &     │  │ Convert Idiomark  │  │ Push        │  │      │
│  │  Verify claims │  │ to platform  │  │ updates     │  │      │
│  │              │  │ prompts      │  │             │  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│                        │              │             │             │      │
│  ┌────────────────────────────────────────────────────────────┐       │      │
│  │              STORAGE LAYER                           │       │      │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐ │       │      │
│  │  │ PostgreSQL  │  │ Redis       │  │ S3/R2       │ │       │      │
│  │  │             │  │             │  │             │ │       │      │
│  │  │ Encrypted   │  │ Cache       │  │ File Storage │ │       │      │
│  │  │ Idiomark files   │  │ Hot data    │  │ Assets       │ │       │      │
│  │  └────────────┘  └──────────────┘  └──────────────┘ │       │      │
│                                                           │       │      │
│  ┌────────────────────────────────────────────────────────────┐        │      │
│  │              AUTHENTICATION & AUTHZ                   │        │      │
│  │  ┌────────────┐  ┌──────────────┐  ┌──────────┐ │        │      │
│  │  │ OAuth 2.0   │  │ API Keys     │  │ Web3/DID  │ │        │      │
│  │  │ (GitHub,     │  │ (OpenAI,     │  │ (Ethereum, │ │        │      │
│  │  │ Steam, etc.)  │  │ Anthropic)    │  │ Solana)    │ │        │      │
│  │  └────────────┘  └──────────────┘  └──────────┘ │        │      │
│  └────────────────────────────────────────────────────────────┘        │      │
│                                                                 │
│  Users access via:                                                    │
│ - Web Dashboard (app.idiomark.protocol)                                   │
│ - Browser Extension                                                  │
│ - Mobile SDK                                                        │
│ - CLI tool                                                          │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Servicios clave:**

| Servicio | Propósito | Stack tecnológico |
|---------|-----------|-------------|
| **Identity Service** | Almacenar, verificar, firmar claims de identidad | Node.js + PostgreSQL |
| **Personality Service** | Prompts extendidos, extracción V2 | Node.js + prompts existentes |
| **Injection Service** | Convertir Idiomark → prompts específicos de plataforma | Node.js + Redis |
| **Sync Service** | Actualizaciones en tiempo real entre dispositivos | WebSocket + Redis |
| **Verification Service** | Verificación vía APIs de plataforma | Worker multi-lenguaje |
| **Storage Service** | Almacenamiento cifrado de archivos, historial de versiones | S3/R2 + CDN |

---

### 4.3 Arquitectura de integración con plataformas de gaming

**La "killer feature" - Unificación de identidad de gaming**

```typescript
interface GamingIdentity extends IdentityClaim {
  type: 'gaming'

  // Steam
  steam?: {
    steam_id_64: string           // 64-bit Steam ID
    profile_url: string            // steamcommunity.com/id/...
    avatar_url: string            // Custom avatar
    country?: string               // From profile
    state?: string                // From profile
    created_at?: string            // Account creation
    // Verified via Steam Web API key
    verified?: boolean
    // Import achievements/playtime via Steam API
    achievements?: Achievement[]
    playtime_hours?: number
    recent_games?: Game[]
  }

  // Xbox
  xbox?: {
    gamertag: string            // Xbox Live gamertag
    xbox_id?: string              // Internal Xbox ID
    gamerscore?: number           // Achievement score
    tier?: 'gold' | 'game_ultimate' | 'game_pass_core'
    // Verified via Xbox Live API
    verified?: boolean
    // Import via Xbox API
    achievements_unlocked?: number
    reputation?: string          // Player reputation
  }

  // PlayStation
  playstation?: {
    psn_id: string              // Online ID
    account_id?: string           // PSN account ID
    country?: string
    // Verified via PlayStation Network API
    verified?: boolean
    // Import via PlayStation API
    trophies?: {
      platinum: number
      gold: number
      silver: number
      bronze: number
      progress: number
      total: number
    }
    plus_tier?: boolean
    psn_title?: string          // trophy title
  }

  // Nintendo
  nintendo?: {
    switch_friend_code?: string    // Friend code for sharing
    nintendo_id?: string         // Nintendo Network ID
    // Wii, DS, 3DS, etc.
    legacy_consoles?: {
      friend_code?: string
      mii_hash?: string
    }
  }

  // Epic Games
  epic?: {
    display_name: string
    epic_account_id?: string
    // Verified via Epic Games API
    verified?: boolean
    achievements?: Achievement[]
    friends?: string[]
  }

  // Fortnite
  fortnite?: {
    account_id?: string
    display_name: string
    // Verified via Fortnite API (Epic)
    verified?: boolean
    // Season stats, wins, K/D, etc.
    stats?: PlayerStats
    battle_pass_level?: number
  }

  // VRChat
  vrchat?: {
    display_name: string
    unique_id?: string           // VRChat instance ID
    verified?: boolean           // Verified via VRChat API
    // No API for achievements - relies on log parsing
    // avatar info, groups, etc.
  }

  // Roblox
  roblox?: {
    username: string
    user_id?: number            // Internal Roblox ID
    verified?: boolean           // Verified via Roblox API
    // Verified via Roblox API
    followers?: number
    following?: number
    friends?: string[]
    // Roblox has no achievement API - store username/ID
  }

  // General gaming metadata
  gaming_metadata?: {
    primary_platforms: string[]     // ['steam', 'xbox', 'playstation']
    playtime_total_hours?: number    // Aggregated across platforms
    favorite_genres?: string[]       // ['fps', 'rpg', 'strategy']
    competitive_rating?: number        // ELO, MMR, rank
    streaming?: boolean              // Do they stream gameplay?
    content_creation?: boolean        // Do they create gaming content?
  }
}
```

**Estrategia de verificación:**

| Plataforma | API disponible | Método de verificación | Complejidad |
|-----------|----------------|-------------------|--------------|
| **Steam** | ✅ Web API | OAuth + llamada API para verificar perfil + logros | MEDIUM |
| **Xbox** | ✅ Xbox Live API | OAuth + verificación de logros | MEDIUM |
| **PlayStation** | ✅ PSN API | OAuth + sync de trofeos | HIGH (rate limited) |
| **Nintendo** | ⚠️ API pública limitada/sin ella | Entrada manual de friend code | LOW |
| **Epic Games** | ✅ Epic Games API | OAuth + verificación de logros | MEDIUM |
| **Fortnite** | ✅ Epic API | Vía Epic (arriba) | MEDIUM |
| **VRChat** | ⚠️ Sin API oficial | Parseo de logs + verificación de username | HIGH |
| **Roblox** | ⚠️ API limitada | Verificación de username + perfil básico | LOW |

**Prioridad de adaptadores de gaming:**
1. **Steam** - La mayor plataforma de gaming de PC, buena API
2. **Xbox** - API sólida, mercado enorme
3. **PlayStation** - Funciones premium, trofeos
4. **Epic Games/Fortnite** - Multiplataforma, base de jugadores enorme
5. **Nintendo Switch** - Consola actual, API complicada
6. **VRChat** - Metaverso en crecimiento, gaming social
7. **Roblox** - Enorme mercado juvenil

---

### 4.4 Arquitectura de la extensión de navegador

**"1Password para la personalidad" - Auto-inyección en apps web**

```typescript
// Background service that detects platforms and injects personality
class IdiomarkBrowserExtension {
  // === DETECTION ===
  detectPlatform(url: string): 'chatgpt' | 'claude' | 'perplexity' | 'other'

  // === INJECTION ===
  injectPersonality(idiomarkFile: ExtendedIdiomarkFile): void

  // === PLATFORM-SPECIFIC PROMPTS ===
  // Convert Idiomark personality to ChatGPT-optimal prompt
  buildChatGPTPrompt(personality: Personality): string
  buildClaudePrompt(personality: Personality): string
  buildPerplexityPrompt(personality: Personality): string
  buildGenericPrompt(personality: Personality): string

  // === CONTEXT SWITCHING ===
  // User can have multiple Idiomark files (work vs casual)
  switchProfile(profileId: string): void

  // === VISUALIZATION ===
  showIndicator(): void  // Show when personality is active
  showConflicts(userPersonality: any, sitePersonality: any): void
}
```

**Métodos de inyección:**

| Sitio objetivo | Método de inyección | Complejidad |
|--------------|-------------------|--------------|
| **ChatGPT** | MutationObserver en la entrada de chat, modificar el mensaje de sistema | MEDIUM |
| **Claude.ai** | Basado en API (si está disponible) o inyección en el DOM | HIGH |
| **Perplexity** | Similar a ChatGPT | MEDIUM |
| **Sitios genéricos** | Expansión de texto basada en heurísticas | LOW |

---

### 4.5 Arquitectura del SDK móvil

```typescript
// Native mobile integration
class IdiomarkMobileSDK {
  // === CORE ===
  loadProfile(profileId: string): Promise<ExtendedIdiomarkFile>
  getActiveProfile(): ExtendedIdiomarkFile | null

  // === SYNC ===
  sync(): Promise<void>
  syncProgress(): SyncProgress

  // === KEYBOARD/AUTOCOMPLETE ===
  // When user types in any app, expand with their personality
  expandWithPersonality(text: string): Promise<string>

  // === CLIPBOARD ===
  copyPersonalityAsText(): string
  copyPersonalityAsJSON(): string

  // === SHARING ===
  shareProfile(destination: 'user' | 'link' | 'qrcode'): void

  // === CROSS-APP INTEGRATION ===
  openInApp(packageName: string, profileId: string): boolean

  // === NOTIFICATION ===
  notifyProfileUpdated(profile: ExtendedIdiomarkFile): void
  notifySyncConflict(conflict: SyncConflict): void
}
```

**Plataformas:**
- SDK iOS (Swift + SwiftUI)
- SDK Android (Kotlin + Jetpack Compose)

---

## Parte 5: Análisis del modelo de negocio

### 5.1 Fuentes de ingresos

| Fuente | Modelo | Precio | Ingresos mensuales est. (10K usuarios) |
|---------|----------|---------|---------------------------|
| **Almacenamiento en la nube freemium** | 1 Idiomark gratis, 2-3 dispositivos $0 | $0 | |
| **Almacenamiento premium** | Archivos + dispositivos + cifrado ilimitados | $3.99 | $400K |
| **Almacenamiento de equipo** | Hasta 10 usuarios, personalidades compartidas | $9.99 | $100K |
| **Almacenamiento empresarial** | Ilimitado + SSO + límites personalizados + SLA | $49.99 | $50K |
| **Verificación de identidad** | Créditos de verificación por plataforma | $0.10-0.50 cada uno | $5K |
| **Sync de alta frecuencia** | WebSocket en tiempo real + prioridad | $1.99 | $200K |
| **Integraciones de plataforma** | Adaptadores white-label para empresas | $49-99 por plataforma | $50K+ |
| **Acceso API** | 10K-1M llamadas según el tier | $9-99-99.99 | $500K |
| **Cumplimiento/Seguridad** | Auditoría de seguridad, opciones SOC2, HIPAA | Personalizado | $100K+ |

**Mercado total direccionable (Fase 1):** ~$2M/mes a escala

---

### 5.2 Análisis del foso competitivo

| Tipo de defensa | Fortaleza | Durabilidad |
|--------------|----------|--------------|
| **Efectos de red** | Más usuarios = más soporte de plataformas = más fuerte | HIGH |
| **Foso de datos** | Exportar datos de más de 50 plataformas = enorme coste de cambio | VERY HIGH |
| **Costes de cambio** | Una vez integrado en todas partes, irse = doloroso | VERY HIGH |
| **Profundidad de integración** | Extensión de navegador + móvil + API = difícil de replicar | HIGH |
| **Relaciones con plataformas** | Acuerdos exclusivos con Steam/Xbox/etc. | MEDIUM |
| **Confianza de marca** | Seguridad primero, datos propiedad del usuario = reputación de privacidad | MEDIUM |
| **Cifrado/Custodia** | El usuario controla las claves = amigable con la regulación | HIGH |
| **Cumplimiento** | SOC2, GDPR, certificaciones de privacidad = ventas empresariales | HIGH |

**El eslabón más débil:** Servicio solo de prompts (copiable, sin lock-in)

**El eslabón más fuerte:** Nube full-stack + integraciones de plataforma + clientes de navegador/móvil

---

### 5.3 Segmentación de clientes

| Segmento | Propuesta de valor | Sensibilidad al precio | Características |
|----------|-------------------|--------------------|------------|
| **Individuo** | Personalidad portable en mis apps | Baja | Freemium, sync básico |
| **Creador/Influencer** | Voz de marca consistente en todas partes | Media | Funciones Pro, dominios personalizados |
| **Gamer** | Identidad multiplataforma + estadísticas | Media | Integraciones de gaming, logros |
| **Profesional** | Personalidad de trabajo en todas las herramientas | Alta | Enterprise, seguridad, verificación |
| **Desarrollador** | Acceso API + múltiples perfiles | Alta | Tiers de API, webhooks |
| **Empresa/Equipo** | Personalidades compartidas, administración | Baja | Precios personalizados, SLA |

---

## Parte 6: Hoja de ruta de implementación

### Fase 1: Fundación (meses 1-3) ✅ EXISTENTE

**Objetivo:** Establecer Idiomark como estándar de personalidad para IA

| Característica | Estado | Propietario |
|---------|----------|--------|
| Esquema núcleo (V1) | ✅ Completo | @idiomark/core |
| Dimensiones experimentales V2 | ✅ Completo | @idiomark/core |
| Motor de extracción | ✅ Completo | @idiomark/core |
| Plantillas de prompts | ✅ Propietario | @idiomark/core |
| Framework de adaptadores | ✅ Completo | @idiomark/core |
| Herramienta CLI | ✅ Completa | @idiomark/cli |
| App web | ✅ MVP | web/ |
| Adaptadores básicos | ✅ 5 completos | adapters/* |
| Sistema de bounties | ✅ Listo | bounties.yaml |
| Licencia BUSL 1.1 | ✅ Aplicada | LICENSE |

**KPIs alcanzados:**
- Archivos Idiomark creados: N/A
- Descargas de la CLI: N/A
- Usuarios de la app web: N/A
- Adaptadores comunitarios: N/A

---

### Fase 2: Nube y sync (meses 4-6) 🚧 SIGUIENTE

**Objetivo:** Convertirnos en "1Password para la personalidad" - sync en la nube + acceso desde cualquier lugar

| Característica | Prioridad | Esfuerzo | Dependencias |
|---------|----------|----------|----------------|
| **API de almacenamiento en la nube** | P0 | 8 semanas | - Diseño de base de datos |
| | | | - Cifrado (Libsodium) |
| | | | - Versionado de archivos |
| | | | - Integración S3 |
| **Sistema de cuentas de usuario** | P0 | 6 semanas | - OAuth (GitHub, Google) |
| | | | - Autenticación email/contraseña |
| | | | - 2FA (TOTP) |
| **Servicio de sync en tiempo real** | P0 | 6 semanas | - Servidor WebSocket |
| | | | - Resolución de conflictos |
| | | | - Gestión de dispositivos |
| **Extensión de navegador** | P0 | 4 semanas | - Chrome + Firefox |
| | | | - Detección de plataformas |
| | | | - Inyección de prompts |
| **SDKs móviles** | P1 | 10 semanas | - iOS (Swift) |
| | | | - Android (Kotlin) |
| **Historial de versiones** | P1 | 4 semanas | - Versionado estilo Git |
| | | | - Visor de diffs |
| | | | - Rollback |

**Entregables:**
- Los usuarios pueden almacenar archivos Idiomark en una nube cifrada
- Se sincronizan entre todos sus dispositivos
- La extensión de navegador auto-inyecta la personalidad en ChatGPT, Claude, etc.
- Las apps móviles pueden acceder y usar los archivos Idiomark

**KPIs:**
- Usuarios activos: 1,000
- Archivos Idiomark almacenados: 5,000
- Eventos de sync/mes: 100K
- Instalaciones de la extensión de navegador: 10K

---

### Fase 3: Integraciones de plataforma (meses 7-12) 🚧 PLANIFICADO

**Objetivo:** Integrar con plataformas principales para verificar identidad y extraer datos

| Categoría | Plataforma | Prioridad | Tipo de API | Esfuerzo |
|----------|----------|----------|-----------|----------|
| **Gaming - Mayor** | Steam | P0 | OAuth + Web API | 4 semanas |
| | Xbox | P0 | Xbox Live API | 4 semanas |
| | PlayStation | P0 | PSN API | 6 semanas (rate-limited) |
| | Epic Games | P1 | Epic Games API | 3 semanas |
| **Gaming - Nicho** | Nintendo Switch | P2 | Entrada manual | 2 semanas |
| | VRChat | P2 | Parseo de logs | 3 semanas |
| | Roblox | P2 | Scraping de perfil | 3 semanas |
| **Social** | Reddit | P0 | OAuth + API | 3 semanas |
| | Discord | P0 | OAuth + Bot API | 4 semanas |
| | Mastodon | P2 | OAuth + API | 2 semanas |
| | Bluesky | P2 | AT Protocol | 2 semanas |
| **Profesional** | LinkedIn | P1 | OAuth + API | 6 semanas |
| | GitLab | P2 | OAuth + API | 3 semanas |

**Entregables:**
- Más de 10 adaptadores de plataforma con verificación de identidad
- Flujos OAuth para cada plataforma
- Importación de datos: logros, amigos, posts, etc.
- Función "Verifica mi Steam ID"
- Función "Sincroniza logros desde Xbox"

**KPIs:**
- Plataformas integradas: 15
- Verificaciones de identidad/día: 5K
- Importaciones de datos: 50K

---

### Fase 4: Funciones avanzadas (meses 13-18) 🚧 FUTURO

**Objetivo:** Funciones empresariales y efectos de red

| Característica | Prioridad | Esfuerzo | Descripción |
|----------|----------|----------|--------------|
| **Equipos** | P0 | 6 semanas | Personalidades compartidas, controles de administración |
| **Acceso granular** | P0 | 4 semanas | Divulgación selectiva por categoría |
| **Gestión de claves API** | P0 | 4 semanas | Los usuarios traen sus propias claves LLM |
| **Integración Web3/DID** | P1 | 6 semanas | Identidad descentralizada, Ethereum |
| **Cifrado avanzado** | P0 | 4 semanas | Cifrado en el cliente, rotación de claves |
| **Centro de cumplimiento** | P1 | 8 semanas | Informes SOC2, exportación GDPR, logs de auditoría |
| **Marketplace de identidades** | P2 | 8 semanas | Los usuarios venden/compran identidades verificadas |
| **Dashboard de analítica** | P1 | 6 semanas | Insights de uso, test A/B |
| **Test A/B de personalidades** | P2 | 4 semanas | Probar variantes de prompt distintas |

**KPIs:**
- Contratos empresariales: 50
- Ingresos de API: $200K/mes
- Listo para cumplimiento: SÍ
- Transacciones en el marketplace: 1K

---

## Parte 7: Análisis de riesgos

### Riesgos técnicos

| Riesgo | Probabilidad | Impacto | Mitigación |
|-------|--------------|--------|--------------|
| **Rate limits de las APIs de plataforma** | HIGH | Medio | Respetar límites, caché, backoff |
| **Cambios/roturas de plataformas** | MEDIUM | Alto | Estrategias de fallback, múltiples adaptadores por plataforma |
| **Calidad de datos de los LLMs** | MEDIUM | Medio | Validación, bucles de feedback del usuario |
| **Escalabilidad del sync en tiempo real** | MEDIUM | Alto | Arquitectura WebSocket adecuada, colas de mensajes |
| **Pérdida de claves de cifrado** | LOW | Crítico | Claves de recuperación, recuperación social, claves hardware |
| **Aprobación en tiendas de extensiones** | MEDIUM | Medio | Seguir las directrices, ser transparentes, distribución alternativa |
| **Violaciones de los ToS de plataformas** | MEDIUM | Alto | Respetar los ToS, rate limiting, consentimiento del usuario |
| **Suplantación de identidad** | LOW | Medio | Verificación criptográfica, verificación por plataforma |

---

### Riesgos de negocio

| Riesgo | Probabilidad | Impacto | Mitigación |
|-------|--------------|--------|--------------|
| **La gran tecnología entra en el mercado** | MEDIUM | Alto | Moverse rápido, establecer marca, partnerships |
| **Alternativa open source** | MEDIUM | Alto | UX superior, confianza de marca, ventaja del first-mover |
| **"Idiomark" se vuelve estándar sin nosotros** | LOW | Crítico | Innovación rápida, inversión en marca, patentes si es posible |
| **Churn de usuarios antes del lock-in** | HIGH | Medio | Valor del tier gratuito, integraciones rápidas |
| **Cambios regulatorios** | LOW | Medio | Monitoreo de cumplimiento, revisión legal |
| **Brecha de datos** | LOW | Crítico | Cifrado, logs de auditoría, bug bounty, respuesta a incidentes |
| **Deslistado de plataformas** | MEDIUM | Medio | Diversificar plataformas, funcionalidad de exportación |

---

### Riesgos competitivos

| Competidor | Nivel de amenaza | Escenario |
|-------------|--------------|-----------|
| **Google** | HIGH | Lanza "Google Profile" como capa de personalidad para IA |
| **1Password/Bitwarden** | MEDIUM | Añaden función de "perfiles de personalidad" |
| **OpenAI/Claude** | HIGH | Funciones de personalidad nativas en sus productos |
| **Startups enfocadas en identidad** | MEDIUM | Mejor UX, productos enfocados |
| **Soluciones internas de plataformas** | LOW | Steam/Xbox/etc. construyen sus propios sistemas de identidad |

---

## Parte 8: Métricas de éxito

### KPIs de producto

| Métrica | Objetivo (6 meses) | Objetivo (12 meses) | Objetivo (18 meses) |
|---------|----------------|----------------|------------------|
| **Usuarios activos** | 10,000 | 50,000 | 250,000 |
| **Archivos Idiomark creados** | 50,000 | 250,000 | 1M+ |
| **Usuarios del almacenamiento en la nube** | 2,000 | 15,000 | 100,000 |
| **Suscriptores premium** | 500 | 5,000 | 50,000 |
| **Contratos empresariales** | 10 | 50 | 200 |
| **Integraciones de plataforma** | 10 | 20 | 50+ |
| **Instalaciones de la extensión de navegador** | 5,000 | 50,000 | 200,000 |
| **Descargas de la app móvil** | 2,000 | 25,000 | 100,000 |
| **Llamadas API/día** | 100K | 1M | 5M |
| **ARR mensual** | $50K | $500K | $2M+ |

### KPIs de engagement

| Métrica | Objetivo |
|---------|----------|
| **Usuarios activos semanales** | 40 %+ |
| **Archivos sincronizados/semana** | 3+ por usuario |
| **Integraciones de plataforma activas** | 80 %+ |
| **Retención de la extensión de navegador (D7)** | 70 %+ |
| **Puntuación NPS** | 50+ |
| **Tiempo hasta el primer valor** | &lt; 5 minutos |

---

## Parte 9: Estrategia de go-to-market

### Posicionamiento de lanzamiento

**Mensaje principal:** "Tu identidad digital, portable y privada"

**Mensajes secundarios:**
- Para gamers: "Tus logros, tus amigos, tu personalidad - dondequiera que juegues"
- Para creadores: "Voz consistente en cada plataforma donde creas contenido"
- Para profesionales: "Tu estilo de trabajo, en cada herramienta que usas"

**Anti-posicionamiento:**
- ❌ NO es solo otra herramienta de IA
- ❌ NO es solo una librería de ingeniería de prompts
- ❌ NO es solo un SDK para desarrolladores
- ✅ ES "la capa de identidad que falta en internet"

### Canales de lanzamiento

| Canal | Estrategia | Presupuesto |
|----------|----------|----------|
| **Product Hunt** | Lanzamiento el día 1, demo pulida | $0 |
| **Hacker News** | "Show Idiomark: el protocolo de identidad que faltaba" | $0 |
| **Reddit** | r/digitalidentity, foros de desarrolladores, subreddits de gaming | $0 |
| **Discord/Twitter** | Crecimiento orgánico, comunidad de desarrolladores | Creación de contenido |
| **YouTube** | Serie de tutoriales, "Idiomark para el juego X" | Creación de contenido |
| **Foros de gaming** | ResetEra, NeoGAF, etc. - promoción cruzada | Engagement comunitario |

### Mercados objetivo iniciales

| Segmento | Punto de entrada | Gancho |
|----------|--------------|------|
| **Power users de IA** | "Mejores respuestas de ChatGPT con tu personalidad" | Herramienta CLI |
| **Gamers de PC** | "Logros multiplataforma + matchmaking por personalidad" | Adaptadores de gaming |
| **Creadores de contenido** | "Mantén una voz de marca consistente entre plataformas" | App web + extensión de navegador |
| **Defensores de la privacidad** | "Tus datos son tuyos, cifrados en reposo" | Posicionamiento de seguridad |
| **Desarrolladores** | "Añade inyección de personalidad a tu app en 5 minutos" | SDK + docs |

---

## Parte 10: Decisiones técnicas críticas pendientes

### Decisión 1: Stack criptográfico

| Requisito | Opción A | Opción B | Recomendación |
|-------------|-----------|-----------|----------------|
| **Firma de archivos** | Ed25519 (Libsodium) | PGP/RSA | **Opción A** - Más rápido, moderno |
| **Gestión de claves** | Solo claves del usuario | Recuperación social | **Opción A** - Más simple, más privado |
| **Cifrado** | ChaCha20-Poly1305 | AES-256-GCM | **Opción A** - Mejor rendimiento |
| **Verificación** | ZK proofs | Firmas | **Opción A** - Más simple, más rápido |

### Decisión 2: Base de datos para los archivos Idiomark

| Requisito | PostgreSQL | MongoDB | DynamoDB | Recomendación |
|-------------|------------|----------|-----------|----------------|
| **Flexibilidad de esquema** | HIGH | HIGH | HIGH | **PostgreSQL** - JSONB, relacional |
| **Patrones de consulta** | Estructurado | Documento | Documento | **PostgreSQL** - Transacciones ACID |
| **Escalado** | Vertical | Horizontal | Horizontal | **PostgreSQL** - Probado a escala |
| **Versionado** | Triggers | Manual | Triggers | **PostgreSQL** - Nativo |
| **Coste a escala** | $$ | $$$ | $$ | **PostgreSQL** - Mejor valor |

### Decisión 3: Arquitectura de sync

| Enfoque | Pros | Contras | Recomendación |
|-----------|-------|--------|----------------|
| **WebSocket en tiempo real** | Actualizaciones instantáneas | Complejo | **Híbrido** - WS para activos, polling para batería |
| **Sync basado en CRDT** | Sin conflictos | Problemas de privacidad | Basado en documentos por privacidad |
| **EKV centralizado** | Simple | Punto único de fallo | **Distribuido** - Local-first con backup en la nube |

### Decisión 4: Gatillo de monetización

| Modelo | Pros | Contras | Recomendación |
|---------|-------|--------|----------------|
| **Freemium con límites duros** | Camino de upgrade claro | Dolor para el usuario | **Límites suaves** - Degradado pero utilizable |
| **Precios por uso** | Pagas por lo que usas | Facturación compleja | **Precios por tiers** - Tiers simples |
| **Precios por asiento** | Ingresos predecibles | No encaja con individuos | **B2B + B2C** - Productos separados |
| **Gratis + claves API** | Crecimiento viral | Fuga de ingresos | **Freemium + API** - Equilibrar crecimiento e ingresos |

---

## Parte 11: Los primeros 90 días - Plan de ejecución

### Mes 1: Fundación

**Semanas 1-2:**
- [ ] Finalizar el esquema Idiomark extendido (claims de identidad, verificación, control de acceso)
- [ ] Diseñar el esquema de base de datos para el almacenamiento de identidad
- [ ] Configurar el entorno de desarrollo (dev, staging, prod)
- [ ] Crear el sistema de diseño (Figma)
- [ ] Configurar las herramientas de gestión de proyectos (Linear/Jira)
- [ ] Definir las políticas de seguridad (estándares de cifrado, rotación de claves)
- [ ] Redactar la política de privacidad y los términos de servicio

**Semanas 3-4:**
- [ ] Implementar la capa de cifrado (wrapper de Libsodium)
- [ ] Construir el sistema de autenticación de usuarios (OAuth + email/contraseña)
- [ ] Crear la API de almacenamiento de archivos Idiomark (CRUD + versionado)
- [ ] Implementar el servicio básico de sync (MVP basado en polling)
- [ ] Configurar el pipeline de CI/CD
- [ ] Crear monitoreo y alertas (Sentry, Datadog)
- [ ] Escribir la documentación de la API (OpenAPI/Swagger)

### Mes 2: Servicios en la nube MVP

**Semanas 5-6:**
- [ ] Construir el servicio de almacenamiento de archivos con cifrado en reposo
- [ ] Implementar el versionado e historial de archivos
- [ ] Crear la funcionalidad de compartición (perfiles públicos, enlaces de compartición)
- [ ] Construir el servicio de sync (registro de dispositivos, push de actualizaciones)
- [ ] Implementar WebSocket para sync en tiempo real
- [ ] Crear el sistema de resolución de conflictos
- [ ] Construir el dashboard de administración para la gestión de cuentas

**Semanas 7-8:**
- [ ] Implementar el sistema de claims de identidad (gaming, social, profesional)
- [ ] Crear el servicio de verificación (integraciones con APIs de plataforma)
- [ ] Construir adaptadores de prompts específicos por plataforma (ChatGPT, Claude, etc.)
- [ ] Implementar control de acceso (equipos, permisos granulares)
- [ ] Crear rate limiting y throttling de la API
- [ ] Configurar la integración de facturación (Stripe)
- [ ] Construir analítica y tracking de uso

### Mes 3: Integraciones de plataforma

**Semanas 9-10:**
- [ ] Adaptador de Steam (OAuth + perfil + importación de logros)
- [ ] Adaptador de Xbox (Xbox Live API + verificación de gamertag)
- [ ] Adaptador de PlayStation (PSN API + sync de trofeos)
- [ ] Adaptador de Reddit (OAuth + importación de historial de posts)
- [ ] Adaptador de Discord (OAuth + verificación de cuenta)

**Semanas 11-12:**
- [ ] Extensión de navegador inicial (Chrome + Firefox)
- [ ] SDKs móviles (iOS + Android) - MVP
- [ ] Lanzamiento en beta privada (100 usuarios)

### Meses 4-6: Crecimiento y pulido

**Continuo:**
- [ ] Integración del feedback de la beta en el producto
- [ ] Optimización de rendimiento y tests de carga
- [ ] Auditoría de seguridad (terceros o interna)
- [ ] Revisión de cumplimiento (GDPR, CCPA, protección de datos)
- [ ] Lanzamiento público (Product Hunt, HN, etc.)
- [ ] Marketing de contenidos (posts de blog, tutoriales, demos)
- [ ] Construcción de comunidad (Discord, foros, eventos)
- [ ] Búsqueda de partnerships (plataformas de gaming, empresas de IA)
- [ ] Adaptadores de plataforma adicionales (priorizados por demanda)
- [ ] Funciones empresariales (SSO, SCIM, precios personalizados)

---

## Apéndice: Decisiones arquitectónicas clave

### A. Principios de diseño del esquema extendido

1. **Compatible hacia atrás**: Todas las características V2 son opcionales
2. **Agnóstico de plataforma**: La identidad de gaming funciona igual para Steam/Xbox/etc.
3. **Privacidad primero**: Los datos del usuario se cifran antes del almacenamiento
4. **Controlado por el usuario**: El usuario es dueño de las claves de cifrado
5. **Verificable**: Los claims de identidad pueden probarse de forma independiente
6. **Portable**: Exportable, no encerrado en ningún proveedor

### B. Requisitos de seguridad

1. **Cifrado en reposo**: Todos los archivos Idiomark cifrados antes del almacenamiento
2. **Cifrado en tránsito**: TLS 1.3 para todas las llamadas API
3. **Gestión de claves**: Generación de claves en el cliente, el servidor nunca ve las claves
4. **Autenticación**: OAuth 2.0 + TOTP donde sea posible
5. **Autorización**: Tokens con ámbito, no claves API en código cliente
6. **Logs de auditoría**: Todo acceso a datos registrado por cumplimiento
7. **Tests de penetración**: Auditorías de seguridad anuales, programa de bug bounty

### C. Prioridades de la plataforma de desarrolladores

**Tier 1 (lanzamiento):**
- Dashboard web
- API REST
- Herramienta CLI
- SDKs básicos (JS/TS)

**Tier 2 (crecimiento):**
- Extensiones de navegador
- SDKs móviles (nativos)
- Webhooks
- SDKs avanzados

**Tier 3 (escala):**
- Sync en tiempo real
- API GraphQL
- SSO empresarial
- Modelos personalizados
- Plataforma de analítica

---

## Resumen

**La visión:** Transformar Idiomark de "formato de personalidad para IA" en "protocolo universal de identidad digital"

**La oportunidad:** La identidad en internet está fragmentada entre más de 100 plataformas sin una capa de unificación

**La solución:** Un único archivo Idiomark que contiene claims de identidad verificados para cada plataforma, almacenamiento cifrado en la nube, sync en tiempo real y acceso ubicuo vía extensiones de navegador/apps móviles/APIs

**El foso:**
- Efectos de red (más usuarios = más plataformas soportan Idiomark)
- Foso de datos (exportar más de 50 plataformas = alto coste de cambio)
- Profundidad de integración (navegador + móvil + API = difícil de replicar)
- Relaciones con plataformas (acuerdos exclusivos con Steam/Xbox/etc.)
- Cumplimiento normativo (las ventas empresariales requieren seguridad)

**Siguiente paso:** Ejecutar las Fases 1-2 mientras se itera sobre la visión, y luego expandir según el feedback de los usuarios y la respuesta del mercado.

---

*Documento preparado por: Claude (Anthropic)*
*Fecha: 2026-02-11*
*Estado: BORRADOR - SOLO PARA DISCUSIÓN INTERNA*
