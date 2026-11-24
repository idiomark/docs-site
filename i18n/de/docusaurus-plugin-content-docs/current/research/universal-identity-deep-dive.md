# Idiomark: Universal Digital Identity Strategy
## „One File To Rule Them All" - Deep Dive & Implementierungs-Roadmap

**Datum:** 2026-02-11
**Vision:** Idiomark verwandeln von „KI-Persönlichkeitsformat" → „Universelle digitale Identitätsschicht"

---

## Teil 1: Bestandsaufnahme des Ist-Zustands

### Was wir heute haben

| Komponente | Status | Ort | Zweck |
|-----------|--------|----------|----------|
| **Kern-Schema** | ✅ Stabil | `packages/core/src/types.ts` | Idiomark-Dateistruktur |
| **V2-Dimensionen** | ✅ Beta | `packages/core/src/types-v2.ts` | Big Five, Linguistik, kognitive Muster |
| **Extraktions-Engine** | ✅ Funktionierend | `packages/core/src/analyzer.ts` | LLM-basierte Persönlichkeitsextraktion |
| **Prompts** | ✅ Proprietär | `packages/core/src/prompts.ts` | Secret Sauce für die Extraktion |
| **Generierung/Inferenz** | ✅ Funktionierend | `packages/core/src/generator.ts` + `packages/inference/` | Idiomark → KI-Antworten |
| **Prompt-Builder** | ✅ Funktionierend | `packages/core/src/personality-prompt.ts` | Persönlichkeit → System-Prompts |
| **Adapter-Framework** | ✅ Vollständig | `packages/core/src/adapters/` | Plattformintegrationen |
| **CLI-Tool** | ✅ Vollständig | `packages/cli/` | Kommandozeilenschnittstelle |
| **Web-UI** | ✅ Funktionierend | `web/` | Next.js-App mit OAuth |
| **Bounties-System** | ✅ Bereit | `bounties.yaml` | Community-Adapter-Entwicklung |
| **SDK** | ✅ Vorhanden | `packages/sdk/` | Programmatischer Zugriff |

**Verfügbare Pakete:**
- `@idiomark/core` - Kern-Extraktion & Inferenz
- `@idiomark/cli` - Kommandozeilen-Tools
- `@idiomark/sdk` - SDK für Entwickler
- `@idiomark/inference` - Inferenz-Server
- `@idiomark/projectors` - Gaming-Projektoren

**Adapter gebaut/in Arbeit:**
- ✅ GitHub, Twitter - Vollständig
- 🚧 Discord, YouTube, LinkedIn, TikTok, Reddit, Medium, DEV.to, Hacker News, Twitch, WordPress, Tumblr, Pinterest, Instagram, Facebook, Slack, Telegram, Mastodon, Bluesky, Substack, Vimeo, SoundCloud
- 🚧 GitLab, Bitbucket, CodeWars, LeetCode, Steam, Epic Games, Goodreads, Letterboxd, Spotify, Yelp, TripAdvisor, Quora, Ask.fm, Discourse, phpBB, XenForo, Gmail, Outlook, DEV (Entwicklerplattformen)

---

## Teil 2: Die Vision - Idiomark als universelle Identität

### Aktuelle Position: „KI-Persönlichkeitsinjektion"

Heute löst Idiomark:
```
User uploads tweets/GitHub → Idiomark extracts personality → AI uses personality
```

### Erweiterte Vision: „Digitale Source of Truth"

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

## Teil 3: Lückenanalyse - Was fehlt

### Kritische Lücken für das Universal-Identity-Spiel

| Kategorie | Fehlend | Auswirkung | Komplexität |
|----------|---------|--------|--------------|
| **Identitätsverifikation** | Kein Weg nachzuweisen, „das ist mein Steam-Konto" | HOCH |
| **Plattformintegrationen** | 100+ Plattformen, keine Gaming-Plattform integriert | MITTEL |
| **Speicher/Backend** | Kein Cloud-Sync, keine Benutzerkonten | HOCH |
| **Verschlüsselung/Sicherheit** | Keine Verschlüsselung, kein Schlüsselmanagement | HOCH |
| **Echtzeit-Sync** | Keine Push-Updates, keine WebSocket-Schicht | MITTEL |
| **Plattformspezifische Varianten** | Keine optimierten Prompts je Plattform | NIEDRIG |
| **Identitäts-Föderation** | Keine dezentrale Identität, kein DID-Support | MITTEL |
| **Social Graph** | Keine Kontoverknüpfung, keine Eigentumsverifikation | MITTEL |
| **Versionskontrolle** | Keine Historie, kein Rollback, keine Diff-Ansicht | MITTEL |
| **Zugriffskontrolle** | Kein Teilen, keine Teams, keine differenzierten Berechtigungen | HOCH |
| **Widerruf** | Kein Weg, kompromittierte Identität zu invalidieren | HOCH |
| **Backup/Recovery** | Kein Recovery-Mechanismus, falls Identität verloren geht | HOCH |
| **Browser-Erweiterung** | Keine automatische Injektion in Web-Apps | HOCH |
| **Mobile-SDK** | Keine native Mobile-Integration | MITTEL |

---

## Teil 4: Benötigte technische Architektur

### 4.1 Erweitertes Idiomark-Schema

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

### 4.2 Cloud-Speicher-Architektur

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

**Zentrale Dienste:**

| Dienst | Zweck | Tech-Stack |
|---------|-----------|-------------|
| **Identity Service** | Identity-Claims speichern, verifizieren, signieren | Node.js + PostgreSQL |
| **Personality Service** | Erweiterte Prompts, V2-Extraktion | Node.js + bestehende Prompts |
| **Injection Service** | Idiomark → plattformspezifische Prompts konvertieren | Node.js + Redis |
| **Sync Service** | Echtzeit-Updates geräteübergreifend | WebSocket + Redis |
| **Verification Service** | Plattform-API-Verifikation | Multi-Language-Worker |
| **Storage Service** | Verschlüsselter Dateispeicher, Versionshistorie | S3/R2 + CDN |

---

### 4.3 Gaming-Plattform-Integrationsarchitektur

**Das „Killer-Feature" - Gaming-Identitäts-Vereinheitlichung**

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

**Verifikationsstrategie:**

| Plattform | API verfügbar | Verifikationsmethode | Komplexität |
|-----------|----------------|-------------------|--------------|
| **Steam** | ✅ Web API | OAuth + API-Aufruf zur Verifikation von Profil + Achievements | MITTEL |
| **Xbox** | ✅ Xbox Live API | OAuth + Achievement-Verifikation | MITTEL |
| **PlayStation** | ✅ PSN API | OAuth + Trophy-Sync | HOCH (rate limitiert) |
| **Nintendo** | ⚠️ Begrenzte/keine öffentliche API | Manuelle Friend-Code-Eingabe | NIEDRIG |
| **Epic Games** | ✅ Epic Games API | OAuth + Achievement-Verifikation | MITTEL |
| **Fortnite** | ✅ Epic API | Via Epic (oben) | MITTEL |
| **VRChat** | ⚠️ Keine offizielle API | Log-Parsing + Benutzernamen-Verifikation | HOCH |
| **Roblox** | ⚠️ Begrenzte API | Benutzernamen-Verifikation + Basisprofil | NIEDRIG |

**Gaming-Adapter-Priorität:**
1. **Steam** - Größte PC-Gaming-Plattform, gute API
2. **Xbox** - Starke API, riesiger Markt
3. **PlayStation** - Premium-Features, Trophäen
4. **Epic Games/Fortnite** - Plattformübergreifend, riesige Spielerbasis
5. **Nintendo Switch** - Aktuelle Konsole, knifflige API
6. **VRChat** - Wachsendes Metaverse, Social Gaming
7. **Roblox** - Massiver Jugendmarkt

---

### 4.4 Browser-Erweiterungsarchitektur

**„1Password for Personality" - Auto-Injektion in Web-Apps**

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

**Injektionsmethoden:**

| Ziel-Site | Injektionsmethode | Komplexität |
|--------------|-------------------|--------------|
| **ChatGPT** | MutationObserver auf Chat-Eingabe, System-Message modifizieren | MITTEL |
| **Claude.ai** | API-basiert (falls verfügbar) oder DOM-Injektion | HOCH |
| **Perplexity** | Ähnlich wie ChatGPT | MITTEL |
| **Generische Sites** | Heuristik-basierte Texterweiterung | NIEDRIG |

---

### 4.5 Mobile-SDK-Architektur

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

**Plattformen:**
- iOS-SDK (Swift + SwiftUI)
- Android-SDK (Kotlin + Jetpack Compose)

---

## Teil 5: Geschäftsmodell-Analyse

### 5.1 Umsatzströme

| Strom | Modell | Preis | Geschätzt monatlich (10K Nutzer) |
|---------|----------|---------|---------------------------|
| **Freemium-Cloud-Speicher** | 1 Idiomark gratis, 2-3 Geräte $0 | $0 |
| **Premium-Speicher** | Unbegrenzte Dateien + Geräte + Verschlüsselung | $3.99 | $400K |
| **Team-Speicher** | Bis zu 10 Nutzer, geteilte Persönlichkeiten | $9.99 | $100K |
| **Enterprise-Speicher** | Unbegrenzt + SSO + individuelle Limits + SLA | $49.99 | $50K |
| **Identitätsverifikation** | Verifikations-Credits je Plattform | $0,10-0,50 pro | $5K |
| **High-Frequency-Sync** | Echtzeit-WebSocket + Priorität | $1.99 | $200K |
| **Plattformintegrationen** | White-Label-Adapter für Unternehmen | $49-99 je Plattform | $50K+ |
| **API-Zugang** | 10K-1M Aufrufe je nach Stufe | $9-99-99.99 | $500K |
| **Compliance/Sicherheit** | Security-Audit, SOC2, HIPAA-Optionen | Individuell | $100K+ |

**Total Addressable Market (Phase 1):** ~$2 Mio./Monat bei Skalierung

---

### 5.2 Wettbewerbs-Moat-Analyse

| Verteidigungstyp | Stärke | Dauerhaftigkeit |
|--------------|----------|--------------|
| **Netzwerkeffekte** | Mehr Nutzer = mehr Plattform-Support = stärker | HOCH |
| **Daten-Moat** | Export von 50+ Plattformen = enorme Wechselkosten | SEHR HOCH |
| **Wechselkosten** | Einmal überall integriert, zu gehen = schmerzhaft | SEHR HOCH |
| **Integrationstiefe** | Browser-Erweiterung + Mobile + API = schwer nachzubilden | HOCH |
| **Plattformbeziehungen** | Exklusive Deals mit Steam/Xbox usw. | MITTEL |
| **Markenvertrauen** | Security-First, nutzer-eigene Daten = Privacy-Reputation | MITTEL |
| **Verschlüsselung/Custody** | Nutzer kontrolliert Schlüssel = regulatorfreundlich | HOCH |
| **Compliance** | SOC2, DSGVO, Privacy-Zertifikate = Enterprise-Vertrieb | HOCH |

**Schwächstes Glied:** Nur-Prompt-Dienst (kopierbar, kein Lock-in)

**Stärkstes Glied:** Full-Stack-Cloud + Plattformintegrationen + Browser-/Mobile-Clients

---

### 5.3 Kundensegmentierung

| Segment | Value Proposition | Preissensibilität | Funktionen |
|----------|-------------------|--------------------|------------|
| **Einzelperson** | Portable Persönlichkeit über meine Apps | Niedrig | Freemium, Basis-Sync |
| **Creator/Influencer** | Konsistente Markenstimme überall | Mittel | Pro-Features, individuelle Domänen |
| **Gamer** | Plattformübergreifende Identität + Statistiken | Mittel | Gaming-Integrationen, Achievements |
| **Berufstätige** | Arbeitspersönlichkeit über Tools hinweg | Hoch | Enterprise, Sicherheit, Verifikation |
| **Entwickler** | API-Zugang + mehrere Profile | Hoch | API-Stufen, Webhooks |
| **Enterprise/Team** | Geteilte Persönlichkeiten, Admin | Niedrig | Individuelle Preise, SLA |

---

## Teil 6: Implementierungs-Roadmap

### Phase 1: Fundament (Monate 1-3) ✅ VORHANDEN

**Ziel:** Idiomark als KI-Persönlichkeitsstandard etablieren

| Feature | Status | Owner |
|---------|----------|--------|
| Kern-Schema (V1) | ✅ Vollständig | @idiomark/core |
| V2 experimentelle Dimensionen | ✅ Vollständig | @idiomark/core |
| Extraktions-Engine | ✅ Vollständig | @idiomark/core |
| Prompt-Templates | ✅ Proprietär | @idiomark/core |
| Adapter-Framework | ✅ Vollständig | @idiomark/core |
| CLI-Tool | ✅ Vollständig | @idiomark/cli |
| Web-App | ✅ MVP | web/ |
| Basis-Adapter | ✅ 5 vollständig | adapters/* |
| Bounties-System | ✅ Bereit | bounties.yaml |
| BUSL 1.1 Lizenz | ✅ Angewendet | LICENSE |

**Erreichte KPIs:**
- Idiomark-Dateien erstellt: N/A
- CLI-Downloads: N/A
- Web-App-Nutzer: N/A
- Community-Adapter: N/A

---

### Phase 2: Cloud & Sync (Monate 4-6) 🚧 NÄCHSTE

**Ziel:** „1Password for personality" werden - Cloud-Sync + Zugang überall

| Feature | Priorität | Aufwand | Abhängigkeiten |
|---------|----------|----------|----------------|
| **Cloud-Speicher-API** | P0 | 8 Wochen | - Datenbankdesign |
| | | | - Verschlüsselung (Libsodium) |
| | | | - Datei-Versionierung |
| | | | - S3-Integration |
| **Benutzerkonten-System** | P0 | 6 Wochen | - OAuth (GitHub, Google) |
| | | | - E-Mail-/Passwort-Auth |
| | | | - 2FA (TOTP) |
| **Echtzeit-Sync-Dienst** | P0 | 6 Wochen | - WebSocket-Server |
| | | | - Konfliktlösung |
| | | | - Geräteverwaltung |
| **Browser-Erweiterung** | P0 | 4 Wochen | - Chrome + Firefox |
| | | | - Plattformerkennung |
| | | | - Prompt-Injektion |
| **Mobile-SDKs** | P1 | 10 Wochen | - iOS (Swift) |
| | | | - Android (Kotlin) |
| **Versionshistorie** | P1 | 4 Wochen | - Git-artige Versionierung |
| | | | - Diff-Viewer |
| | | | - Rollback |

**Deliverables:**
- Nutzer können Idiomark-Dateien in verschlüsselter Cloud speichern
- Synchronisation über alle ihre Geräte hinweg
- Browser-Erweiterung injiziert Persönlichkeit automatisch in ChatGPT, Claude usw.
- Mobile Apps können auf Idiomark-Dateien zugreifen und sie nutzen

**KPIs:**
- Aktive Nutzer: 1.000
- Gespeicherte Idiomark-Dateien: 5.000
- Sync-Events/Monat: 100K
- Browser-Erweiterungs-Installationen: 10K

---

### Phase 3: Plattformintegrationen (Monate 7-12) 🚧 GEPLANT

**Ziel:** Integration mit großen Plattformen zur Identitätsverifikation und Datenabfrage

| Kategorie | Plattform | Priorität | API-Typ | Aufwand |
|----------|----------|----------|-----------|----------|
| **Gaming - Major** | Steam | P0 | OAuth + Web API | 4 Wochen |
| | Xbox | P0 | Xbox Live API | 4 Wochen |
| | PlayStation | P0 | PSN API | 6 Wochen (rate limitiert) |
| | Epic Games | P1 | Epic Games API | 3 Wochen |
| **Gaming - Nische** | Nintendo Switch | P2 | Manuelle Eingabe | 2 Wochen |
| | VRChat | P2 | Log-Parsing | 3 Wochen |
| | Roblox | P2 | Profil-Scraping | 3 Wochen |
| **Social** | Reddit | P0 | OAuth + API | 3 Wochen |
| | Discord | P0 | OAuth + Bot API | 4 Wochen |
| | Mastodon | P2 | OAuth + API | 2 Wochen |
| | Bluesky | P2 | AT Protocol | 2 Wochen |
| **Beruf** | LinkedIn | P1 | OAuth + API | 6 Wochen |
| | GitLab | P2 | OAuth + API | 3 Wochen |

**Deliverables:**
- 10+ Plattform-Adapter mit Identitätsverifikation
- OAuth-Flows für jede Plattform
- Datenimport: Achievements, Freunde, Posts usw.
- „Meine Steam-ID verifizieren"-Feature
- „Achievements von Xbox synchronisieren"-Feature

**KPIs:**
- Integrierte Plattformen: 15
- Identitätsverifikationen/Tag: 5K
- Datenimporte: 50K

---

### Phase 4: Erweiterte Features (Monate 13-18) 🚧 ZUKUNFT

**Ziel:** Enterprise-Features und Netzwerkeffekte

| Feature | Priorität | Aufwand | Beschreibung |
|----------|----------|----------|--------------|
| **Teams** | P0 | 6 Wochen | Geteilte Persönlichkeiten, Admin-Kontrollen |
| **Differenzierter Zugriff** | P0 | 4 Wochen | Selektive Offenlegung nach Kategorie |
| **API-Keys-Management** | P0 | 4 Wochen | Nutzer bringen eigene LLM-Keys mit |
| **Web3/DID-Integration** | P1 | 6 Wochen | Dezentrale Identität, Ethereum/Ethereum |
| **Erweiterte Verschlüsselung** | P0 | 4 Wochen | Client-seitige Verschlüsselung, Key-Rotation |
| **Compliance-Center** | P1 | 8 Wochen | SOC2-Reports, DSGVO-Export, Audit-Logs |
| **Identity-Marketplace** | P2 | 8 Wochen | Nutzer verkaufen/kaufen verifizierte Identitäten |
| **Analytics-Dashboard** | P1 | 6 Wochen | Nutzungs-Insights, A/B-Testing |
| **A/B-Testing für Persönlichkeiten** | P2 | 4 Wochen | Verschiedene Prompt-Varianten testen |

**KPIs:**
- Enterprise-Verträge: 50
- API-Umsatz: $200K/Monat
- Compliance-bereit: JA
- Marketplace-Transaktionen: 1K

---

## Teil 7: Risikoanalyse

### Technische Risiken

| Risiko | Wahrscheinlichkeit | Auswirkung | Gegenmaßnahme |
|-------|--------------|--------|--------------|
| **Plattform-API-Rate-Limits** | HOCH | Mittel | Limits respektieren, Caching, Backoff |
| **Plattform-Änderungen/Brüche** | MITTEL | Hoch | Fallback-Strategien, mehrere Adapter je Plattform |
| **Datenqualität von LLMs** | MITTEL | Mittel | Validierung, Nutzer-Feedback-Schleifen |
| **Skalierbarkeit des Echtzeit-Sync** | MITTEL | Hoch | Korrekte WebSocket-Architektur, Message Queues |
| **Verschlüsselungsschlüssel-Verlust** | NIEDRIG | Kritisch | Recovery-Keys, Social Recovery, Hardware-Keys |
| **Approval im Browser-Erweiterungs-Store** | MITTEL | Mittel | Richtlinien befolgen, transparent sein, alternative Distribution |
| **Plattform-ToS-Verstöße** | MITTEL | Hoch | ToS respektieren, Rate Limiting, Nutzer-Einwilligung |
| **Identitäts-Fälschung** | NIEDRIG | Mittel | Kryptografische Verifikation, Plattformverifikation |

---

### Geschäftsrisiken

| Risiko | Wahrscheinlichkeit | Auswirkung | Gegenmaßnahme |
|-------|--------------|--------|--------------|
| **Big Tech betritt den Markt** | MITTEL | Hoch | Schnell bewegen, Marke etablieren, Partnerschaften |
| **Open-Source-Alternative** | MITTEL | Hoch | Überlegene UX, Markenvertrauen, First-Mover-Vorteil |
| **„Idiomark" wird Standard ohne uns** | NIEDRIG | Kritisch | Schnelle Innovation, Markeninvestition, Patente falls möglich |
| **Nutzer-Churn vor Lock-in** | HOCH | Mittel | Free-Tier-Wert, schnelle Integrationen |
| **Regulatorische Änderungen** | NIEDRIG | Mittel | Compliance-Monitoring, Legal-Review |
| **Datenpanne** | NIEDRIG | Kritisch | Verschlüsselung, Audit-Logging, Bug-Bounty, Incident Response |
| **Plattform-Delisting** | MITTEL | Mittel | Plattformen diversifizieren, Export-Funktionalität |

---

### Wettbewerbsrisiken

| Wettbewerber | Bedrohungslevel | Szenario |
|-------------|--------------|-----------|
| **Google** | HOCH | Lanchet „Google Profile" als KI-Persönlichkeitsschicht |
| **1Password/Bitwarden** | MITTEL | Fügen „Personality Profiles"-Feature hinzu |
| **OpenAI/Claude** | HOCH | Native Persönlichkeitsfeatures in ihren Produkten |
| **Startups mit Identitätsfokus** | MITTEL | Bessere UX, fokussierte Produkte |
| **Plattform-Eigenlösungen** | NIEDRIG | Steam/Xbox usw. bauen eigene Identitätssysteme |

---

## Teil 8: Erfolgsmetriken

### Produkt-KPIs

| Metrik | Ziel (6 Monate) | Ziel (12 Monate) | Ziel (18 Monate) |
|---------|----------------|----------------|------------------|
| **Aktive Nutzer** | 10.000 | 50.000 | 250.000 |
| **Erstellte Idiomark-Dateien** | 50.000 | 250.000 | 1 Mio.+ |
| **Cloud-Speicher-Nutzer** | 2.000 | 15.000 | 100.000 |
| **Premium-Abonnenten** | 500 | 5.000 | 50.000 |
| **Enterprise-Verträge** | 10 | 50 | 200 |
| **Plattformintegrationen** | 10 | 20 | 50+ |
| **Browser-Erweiterungs-Installationen** | 5.000 | 50.000 | 200.000 |
| **Mobile-App-Downloads** | 2.000 | 25.000 | 100.000 |
| **API-Aufrufe/Tag** | 100K | 1 Mio. | 5 Mio. |
| **Monatliches ARR** | $50K | $500K | $2 Mio.+ |

### Engagement-KPIs

| Metrik | Ziel |
|---------|----------|
| **Wöchentlich aktive Nutzer** | 40 %+ |
| **Synchronisierte Dateien/Woche** | 3+ pro Nutzer |
| **Aktive Plattformintegrationen** | 80 %+ |
| **Browser-Erweiterungs-Retention (D7)** | 70 %+ |
| **NPS-Score** | 50+ |
| **Zeit bis zum ersten Wert** | &lt; 5 Minuten |

---

## Teil 9: Go-to-Market-Strategie

### Launch-Positionierung

**Primäre Botschaft:** „Deine digitale Identität, portabel und privat"

**Sekundäre Botschaften:**
- Für Gamer: „Deine Achievements, deine Freunde, deine Persönlichkeit - überall, wo du spielst"
- Für Creator: „Konsistente Stimme auf jeder Plattform, auf der du erstellst"
- Für Berufstätige: „Dein Arbeitsstil, in jedem Tool, das du nutzt"

**Anti-Positionierung:**
- ❌ NICHT nur ein weiteres KI-Tool
- ❌ NICHT nur eine Prompt-Engineering-Bibliothek
- ❌ NICHT nur ein Entwickler-SDK
- ✅ IST „die fehlende Internet-Identitätsschicht"

### Launch-Kanäle

| Kanal | Strategie | Budget |
|----------|----------|----------|
| **Product Hunt** | Day-1-Launch, polierte Demo | $0 |
| **Hacker News** | „Show Idiomark: the missing identity protocol" | $0 |
| **Reddit** | r/digitalidentity, Entwickler-Foren, Gaming-Subreddits | $0 |
| **Discord/Twitter** | Organisches Wachstum, Entwickler-Community | Content-Erstellung |
| **YouTube** | Tutorial-Serie, „Idiomark für Spiel X" | Content-Erstellung |
| **Gaming-Foren** | ResetEra, NeoGAF usw. - Cross-Promotion | Community-Engagement |

### Initiale Zielmärkte

| Segment | Einstiegspunkt | Hook |
|----------|--------------|------|
| **KI-Power-User** | „Bessere ChatGPT-Antworten mit deiner Persönlichkeit" | CLI-Tool |
| **PC-Gamer** | „Plattformübergreifende Achievements + persönlichkeitsbasiertes Matchmaking" | Gaming-Adapter |
| **Content-Creator** | „Konsistente Markenstimme plattformübergreifend bewahren" | Web-App + Browser-Erweiterung |
| **Privacy-Advocates** | „Du besitzt deine Daten, verschlüsselt at rest" | Security-Positionierung |
| **Entwickler** | „Persönlichkeitsinjektion in 5 Minuten zu deiner App hinzufügen" | SDK + Docs |

---

## Teil 10: Kritische technische Entscheidungen ausstehend

### Entscheidung 1: Kryptografie-Stack

| Anforderung | Option A | Option B | Empfehlung |
|-------------|-----------|-----------|----------------|
| **Datei-Signierung** | Ed25519 (Libsodium) | PGP/RSA | **Option A** - Schneller, modern |
| **Schlüsselmanagement** | Nur Nutzer-Keys | Social Recovery | **Option A** - Einfacher, privater |
| **Verschlüsselung** | ChaCha20-Poly1305 | AES-256-GCM | **Option A** - Bessere Performance |
| **Verifikation** | ZK-Proofs | Signaturen | **Option A** - Einfacher, schneller |

### Entscheidung 2: Datenbank für Idiomark-Dateien

| Anforderung | PostgreSQL | MongoDB | DynamoDB | Empfehlung |
|-------------|------------|----------|-----------|----------------|
| **Schema-Flexibilität** | HOCH | HOCH | HOCH | **PostgreSQL** - JSONB, relational |
| **Query-Muster** | Strukturiert | Dokument | Dokument | **PostgreSQL** - ACID-Transaktionen |
| **Skalierung** | Vertikal | Horizontal | Horizontal | **PostgreSQL** - Bewährt bei Skalierung |
| **Versionierung** | Trigger | Manuell | Trigger | **PostgreSQL** - Nativ |
| **Kosten bei Skalierung** | $$ | $$$ | $$ | **PostgreSQL** - Besserer Wert |

### Entscheidung 3: Sync-Architektur

| Ansatz | Vorteile | Nachteile | Empfehlung |
|-----------|-------|--------|----------------|
| **WebSocket-Echtzeit** | Sofortige Updates | Komplex | **Hybrid** - WS für aktiv, Polling für Akku |
| **CRDT-basierter Sync** | Keine Konflikte | Datenschutzprobleme | Dokumentbasiert für Datenschutz |
| **Zentralisiertes EKV** | Einfach | Single Point of Failure | **Verteilt** - Local-First mit Cloud-Backup |

### Entscheidung 4: Monetarisierungs-Trigger

| Modell | Vorteile | Nachteile | Empfehlung |
|---------|-------|--------|----------------|
| **Freemium mit harten Limits** | Klarer Upgrade-Pfad | Nutzerschmerz | **Weiche Limits** - Eingeschränkt, aber nutzbar |
| **Usage-basierte Preise** | Bezahle, was du nutzt | Komplexe Abrechnung | **Gestaffelte Preise** - Einfache Stufen |
| **Per-Seat-Preise** | Planbarer Umsatz | Passt nicht zu Einzelpersonen | **B2B + B2C** - Getrennte Produkte |
| **Free + API-Keys** | Virales Wachstum | Umsatzverlust | **Freemium + API** - Wachstum und Umsatz ausbalancieren |

---

## Teil 11: Erste 90 Tage - Umsetzungsplan

### Monat 1: Fundament

**Woche 1-2:**
- [ ] Erweitertes Idiomark-Schema finalisieren (Identity-Claims, Verifikation, Zugriffskontrolle)
- [ ] Datenbankschema für Identitätsspeicherung entwerfen
- [ ] Entwicklungsumgebung einrichten (Dev, Staging, Prod)
- [ ] Design-System erstellen (Figma)
- [ ] Projektmanagement-Tools einrichten (Linear/Jira)
- [ ] Sicherheitsrichtlinien definieren (Verschlüsselungsstandards, Key-Rotation)
- [ ] Datenschutzrichtlinie und Nutzungsbedingungen entwerfen

**Woche 3-4:**
- [ ] Verschlüsselungsschicht implementieren (Libsodium-Wrapper)
- [ ] Benutzer-Authentifizierungssystem bauen (OAuth + E-Mail/Passwort)
- [ ] Idiomark-Dateispeicher-API erstellen (CRUD + Versionierung)
- [ ] Basis-Sync-Dienst implementieren (Polling-basiertes MVP)
- [ ] CI/CD-Pipeline einrichten
- [ ] Monitoring und Alerting einrichten (Sentry, Datadog)
- [ ] API-Dokumentation schreiben (OpenAPI/Swagger)

### Monat 2: MVP-Cloud-Dienste

**Woche 5-6:**
- [ ] Dateispeicher-Dienst mit Verschlüsselung at rest bauen
- [ ] Datei-Versionierung und -Historie implementieren
- [ ] Sharing-Funktionalität erstellen (öffentliche Profile, Share-Links)
- [ ] Sync-Dienst bauen (Geräteregistrierung, Push-Updates)
- [ ] WebSocket für Echtzeit-Sync implementieren
- [ ] Konfliktlösungssystem erstellen
- [ ] Admin-Dashboard für Benutzerkontenverwaltung bauen

**Woche 7-8:**
- [ ] Identity-Claim-System implementieren (Gaming, Social, Beruf)
- [ ] Verifikationsdienst erstellen (Plattform-API-Integrationen)
- [ ] Plattformspezifische Prompt-Adapter bauen (ChatGPT, Claude usw.)
- [ ] Zugriffskontrolle implementieren (Teams, differenzierte Berechtigungen)
- [ ] API-Rate-Limiting und -Throttling erstellen
- [ ] Billing-Integration einrichten (Stripe)
- [ ] Analytics und Usage-Tracking aufbauen

### Monat 3: Plattformintegrationen

**Woche 9-10:**
- [ ] Steam-Adapter (OAuth + Profil + Achievements-Import)
- [ ] Xbox-Adapter (Xbox Live API + Gamertag-Verifikation)
- [ ] PlayStation-Adapter (PSN API + Trophy-Sync)
- [ ] Reddit-Adapter (OAuth + Post-Historie-Import)
- [ ] Discord-Adapter (OAuth + Kontoverifikation)

**Woche 11-12:**
- [ ] Initiale Browser-Erweiterung (Chrome + Firefox)
- [ ] Mobile-SDKs (iOS + Android) - MVP
- [ ] Launch in privater Beta (100 Nutzer)

### Monat 4-6: Wachstum & Feinschliff

**Laufend:**
- [ ] Beta-Feedback ins Produkt integrieren
- [ ] Performance-Optimierung und Lasttests
- [ ] Security-Audit (durch Dritte oder intern)
- [ ] Compliance-Review (DSGVO, CCPA, Datenschutz)
- [ ] Öffentlicher Launch (Product Hunt, HN usw.)
- [ ] Content-Marketing (Blogposts, Tutorials, Demos)
- [ ] Community-Aufbau (Discord, Foren, Events)
- [ ] Partnerschafts-Outreach (Gaming-Plattformen, KI-Unternehmen)
- [ ] Weitere Plattform-Adapter (nach Nachfrage priorisiert)
- [ ] Enterprise-Features (SSO, SCIM, individuelle Preise)

---

## Anhang: Zentrale Architekturentscheidungen

### A. Design-Prinzipien des erweiterten Schemas

1. **Abwärtskompatibel**: Alle V2-Features sind optional
2. **Plattformagnostisch**: Gaming-Identität funktioniert für Steam/Xbox usw. gleichermaßen
3. **Privacy First**: Nutzerdaten werden vor der Speicherung verschlüsselt
4. **Nutzerkontrolliert**: Nutzer besitzt die Verschlüsselungsschlüssel
5. **Verifizierbar**: Identity-Claims lassen sich unabhängig nachweisen
6. **Portabel**: Exportierbar, nicht an einen Anbieter gebunden

### B. Sicherheitsanforderungen

1. **Verschlüsselung at Rest**: Alle Idiomark-Dateien vor der Speicherung verschlüsselt
2. **Transit-Verschlüsselung**: TLS 1.3 für alle API-Aufrufe
3. **Schlüsselmanagement**: Client-seitige Schlüsselgenerierung, Server sieht Keys nie
4. **Authentifizierung**: OAuth 2.0 + TOTP wo möglich
5. **Autorisierung**: Scoped Tokens, keine API-Keys im Client-Code
6. **Audit-Logging**: Jeder Datenzugriff wird für Compliance geloggt
7. **Penetrationstests**: Jährliche Security-Audits, Bug-Bounty-Programm

### C. Developer-Plattform-Prioritäten

**Tier 1 (Launch):**
- Web-Dashboard
- REST-API
- CLI-Tool
- Basis-SDKs (JS/TS)

**Tier 2 (Wachstum):**
- Browser-Erweiterungen
- Mobile-SDKs (nativ)
- Webhooks
- Erweiterte SDKs

**Tier 3 (Skalierung):**
- Echtzeit-Sync
- GraphQL-API
- Enterprise-SSO
- Custom-Modelle
- Analytics-Plattform

---

## Zusammenfassung

**Die Vision:** Idiomark verwandeln von „KI-Persönlichkeitsformat" zu „universelles digitales Identitätsprotokoll"

**Die Gelegenheit:** Internet-Identität ist über 100+ Plattformen fragmentiert, ohne Vereinheitlichungsschicht

**Die Lösung:** Eine Idiomark-Datei, die verifizierte Identity-Claims für jede Plattform enthält, verschlüsselter Cloud-Speicher, Echtzeit-Sync und allgegenwärtiger Zugang via Browser-Erweiterungen/Mobile-Apps/APIs

**Der Moat:**
- Netzwerkeffekte (mehr Nutzer = mehr Plattformen unterstützen Idiomark)
- Daten-Moat (Export von 50+ Plattformen = hohe Wechselkosten)
- Integrationstiefe (Browser + Mobile + API = schwer nachzubilden)
- Plattformbeziehungen (exklusive Deals mit Steam/Xbox usw.)
- Regulatorische Compliance (Enterprise-Vertrieb erfordert Sicherheit)

**Nächster Schritt:** Phase 1-2 ausführen, während an der Vision iteriert wird, dann auf Basis von Nutzerfeedback und Marktreaktion ausbauen.

---

*Dokument erstellt von: Claude (Anthropic)*
*Datum: 2026-02-11*
*Status: DRAFT - NUR FÜR INTERNE DISKUSSION*
