# Idiomark : stratégie d'identité numérique universelle
## « Un fichier pour tous les gouverner » — plongée approfondie et feuille de route d'implémentation

**Date :** 2026-02-11  
**Vision :** transformer Idiomark de « format de personnalité IA » → « couche d'identité numérique universelle »

---

## Partie 1 : inventaire de l'état actuel

### Ce que nous avons aujourd'hui

| Composant | Statut | Emplacement | Objectif |
|-----------|--------|----------|----------|
| **Schéma du cœur** | ✅ Stable | `packages/core/src/types.ts` | Structure du fichier Idiomark |
| **Dimensions V2** | ✅ Beta | `packages/core/src/types-v2.ts` | Big Five, linguistique, schémas cognitifs |
| **Moteur d'extraction** | ✅ Fonctionnel | `packages/core/src/analyzer.ts` | Extraction de personnalité par LLM |
| **Prompts** | ✅ Propriétaire | `packages/core/src/prompts.ts` | Recette secrète de l'extraction |
| **Génération/inférence** | ✅ Fonctionnel | `packages/core/src/generator.ts` + `packages/inference/` | Convertir Idiomark → réponses IA |
| **Constructeur de prompts** | ✅ Fonctionnel | `packages/core/src/personality-prompt.ts` | Personnalité → system prompts |
| **Framework d'adaptateurs** | ✅ Complet | `packages/core/src/adapters/` | Intégrations de plateformes |
| **Outil CLI** | ✅ Complet | `packages/cli/` | Interface en ligne de commande |
| **UI web** | ✅ Fonctionnel | `web/` | Application Next.js avec OAuth |
| **Système de primes** | ✅ Prêt | `bounties.yaml` | Développement d'adaptateurs communautaires |
| **SDK** | ✅ Existe | `packages/sdk/` | Accès programmatique |

**Paquets disponibles :**
- `@idiomark/core` — extraction et inférence du cœur
- `@idiomark/cli` — outils en ligne de commande
- `@idiomark/sdk` — SDK pour développeurs
- `@idiomark/inference` — serveur d'inférence
- `@idiomark/projectors` — projecteurs gaming

**Adaptateurs construits/en cours :**
- ✅ GitHub, Twitter — complets
- 🚧 Discord, YouTube, LinkedIn, TikTok, Reddit, Medium, DEV.to, Hacker News, Twitch, WordPress, Tumblr, Pinterest, Instagram, Facebook, Slack, Telegram, Mastodon, Bluesky, Substack, Vimeo, SoundCloud
- 🚧 GitLab, Bitbucket, CodeWars, LeetCode, Steam, Epic Games, Goodreads, Letterboxd, Spotify, Yelp, TripAdvisor, Quora, Ask.fm, Discourse, phpBB, XenForo, Gmail, Outlook, DEV (plateformes de développement)

---

## Partie 2 : la vision — Idiomark comme identité universelle

### Position actuelle : « injection de personnalité IA »

Aujourd'hui, Idiomark résout :
```
User uploads tweets/GitHub → Idiomark extracts personality → AI uses personality
```

### Vision élargie : « source de vérité numérique »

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

## Partie 3 : analyse des écarts — ce qui manque

### Écarts critiques pour le pari d'identité universelle

| Catégorie | Manquant | Impact |
|----------|---------|--------|
| **Vérification d'identité** | Aucun moyen de prouver « ceci est mon compte Steam » | ÉLEVÉ |
| **Intégrations de plateformes** | 100+ plateformes, aucune plateforme gaming intégrée | MOYEN |
| **Stockage/backend** | Pas de sync cloud, pas de comptes utilisateurs | ÉLEVÉ |
| **Chiffrement/sécurité** | Pas de chiffrement, pas de gestion de clés | ÉLEVÉ |
| **Sync temps réel** | Pas de mises à jour push, pas de couche WebSocket | MOYEN |
| **Variantes par plateforme** | Pas de prompts optimisés par plateforme | FAIBLE |
| **Fédération d'identité** | Pas d'identité décentralisée, pas de support DID | MOYEN |
| **Graphe social** | Pas de liaison de comptes, pas de vérification de possession | MOYEN |
| **Contrôle de version** | Pas d'historique, pas de rollback, pas de vue de diffs | MOYEN |
| **Contrôle d'accès** | Pas de partage, pas d'équipes, pas de permissions granulaires | ÉLEVÉ |
| **Révocation** | Aucun moyen d'invalider une identité compromise | ÉLEVÉ |
| **Sauvegarde/récupération** | Aucun mécanisme de récupération si l'identité est perdue | ÉLEVÉ |
| **Extension navigateur** | Pas d'injection automatique dans les applications web | ÉLEVÉ |
| **SDK mobile** | Pas d'intégration mobile native | MOYEN |

---

## Partie 4 : architecture technique requise

### 4.1 Schéma Idiomark étendu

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

### 4.2 Architecture de stockage cloud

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

**Services clés :**

| Service | Objectif | Stack technique |
|---------|-----------|-------------|
| **Identity Service** | Stocker, vérifier, signer les revendications d'identité | Node.js + PostgreSQL |
| **Personality Service** | Prompts étendus, extraction V2 | Node.js + prompts existants |
| **Injection Service** | Convertir Idiomark → prompts spécifiques aux plateformes | Node.js + Redis |
| **Sync Service** | Mises à jour temps réel entre appareils | WebSocket + Redis |
| **Verification Service** | Vérification par API de plateforme | Worker multilingue |
| **Storage Service** | Stockage de fichiers chiffré, historique de versions | S3/R2 + CDN |

---

### 4.3 Architecture d'intégration des plateformes de jeu

**La « fonctionnalité tueur » — unification de l'identité gaming**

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

**Stratégie de vérification :**

| Plateforme | API disponible | Méthode de vérification | Complexité |
|-----------|----------------|-------------------|--------------|
| **Steam** | ✅ Web API | OAuth + appel API pour vérifier profil + succès | MOYENNE |
| **Xbox** | ✅ Xbox Live API | OAuth + vérification des succès | MOYENNE |
| **PlayStation** | ✅ PSN API | OAuth + synchronisation des trophées | ÉLEVÉE (limitée en débit) |
| **Nintendo** | ⚠️ API publique limitée/absente | Saisie manuelle du code ami | FAIBLE |
| **Epic Games** | ✅ Epic Games API | OAuth + vérification des succès | MOYENNE |
| **Fortnite** | ✅ API Epic | Via Epic (ci-dessus) | MOYENNE |
| **VRChat** | ⚠️ Pas d'API officielle | Parsing de logs + vérification du nom d'utilisateur | ÉLEVÉE |
| **Roblox** | ⚠️ API limitée | Vérification du nom d'utilisateur + profil de base | FAIBLE |

**Priorité des adaptateurs gaming :**
1. **Steam** — plus grande plateforme PC gaming, bonne API
2. **Xbox** — API solide, marché énorme
3. **PlayStation** — fonctionnalités premium, trophées
4. **Epic Games/Fortnite** — multiplateforme, base de joueurs énorme
5. **Nintendo Switch** — console actuelle, API épineuse
6. **VRChat** — métavers en croissance, gaming social
7. **Roblox** — marché youth massif

---

### 4.4 Architecture de l'extension navigateur

**« Le 1Password de la personnalité » — auto-injection dans les applications web**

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

**Méthodes d'injection :**

| Site cible | Méthode d'injection | Complexité |
|--------------|-------------------|--------------|
| **ChatGPT** | MutationObserver sur la saisie du chat, modification du message système | MOYENNE |
| **Claude.ai** | Basée API (si disponible) ou injection DOM | ÉLEVÉE |
| **Perplexity** | Similaire à ChatGPT | MOYENNE |
| **Sites génériques** | Expansion de texte par heuristique | FAIBLE |

---

### 4.5 Architecture du SDK mobile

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

**Plateformes :**
- SDK iOS (Swift + SwiftUI)
- SDK Android (Kotlin + Jetpack Compose)

---

## Partie 5 : analyse du modèle économique

### 5.1 Flux de revenus

| Flux | Modèle | Tarification | Est. mensuel (10 K utilisateurs) |
|---------|----------|---------|---------------------------|
| **Stockage cloud freemium** | 1 Idiomark gratuit, 2-3 appareils à 0 $ | 0 $ |
| **Stockage premium** | Fichiers + appareils illimités + chiffrement | 3,99 $ | 400 K$ |
| **Stockage équipe** | Jusqu'à 10 utilisateurs, personnalités partagées | 9,99 $ | 100 K$ |
| **Stockage entreprise** | Illimité + SSO + limites sur mesure + SLA | 49,99 $ | 50 K$ |
| **Vérification d'identité** | Crédits de vérification par plateforme | 0,10-0,50 $ par | 5 K$ |
| **Sync haute fréquence** | WebSocket temps réel + priorité | 1,99 $ | 200 K$ |
| **Intégrations de plateformes** | Adaptateurs en marque blanche pour entreprises | 49-99 $ par plateforme | 50 K$+ |
| **Accès API** | 10 K-1 M d'appels selon le palier | 9-99-99,99 $ | 500 K$ |
| **Conformité/sécurité** | Audit de sécurité, SOC2, options HIPAA | Sur mesure | 100 K$+ |

**Marché total adressable (phase 1) :** ~2 M$/mois à l'échelle

---

### 5.2 Analyse du fossé concurrentiel

| Type de défense | Force | Durabilité |
|--------------|----------|--------------|
| **Effets de réseau** | Plus d'utilisateurs = plus de support de plateformes = plus fort | ÉLEVÉ |
| **Fossé de données** | Exporter les données de 50+ plateformes = coût de switch massif | TRÈS ÉLEVÉ |
| **Coûts de switch** | Une fois intégré partout, partir = douloureux | TRÈS ÉLEVÉ |
| **Profondeur d'intégration** | Extension navigateur + mobile + API = difficile à répliquer | ÉLEVÉ |
| **Relations plateformes** | Accords exclusifs avec Steam/Xbox/etc. | MOYEN |
| **Confiance de marque** | Sécurité d'abord, données détenues par l'utilisateur = réputation de confidentialité | MOYEN |
| **Chiffrement/garde** | L'utilisateur contrôle les clés = compatible réglementairement | ÉLEVÉ |
| **Conformité** | SOC2, GDPR, certifications de confidentialité = ventes entreprise | ÉLEVÉ |

**Maillon le plus faible :** service de prompts uniquement (copiable, aucun lock-in)

**Maillon le plus fort :** cloud full-stack + intégrations de plateformes + clients navigateur/mobile

---

### 5.3 Segmentation client

| Segment | Proposition de valeur | Sensibilité au prix | Fonctionnalités |
|----------|-------------------|--------------------|------------|
| **Individuel** | Personnalité portable à travers mes applis | Faible | Freemium, sync basique |
| **Créateur/influenceur** | Voix de marque cohérente partout | Moyenne | Fonctionnalités Pro, domaines personnalisés |
| **Joueur** | Identité + stats multiplateformes | Moyenne | Intégrations gaming, succès |
| **Professionnel** | Personnalité de travail à travers les outils | Élevée | Entreprise, sécurité, vérification |
| **Développeur** | Accès API + profils multiples | Élevée | Paliers API, webhooks |
| **Entreprise/équipe** | Personnalités partagées, admin | Faible | Tarification sur mesure, SLA |

---

## Partie 6 : feuille de route d'implémentation

### Phase 1 : fondations (mois 1-3) ✅ EXISTANT

**Objectif :** établir Idiomark comme standard de personnalité IA

| Fonctionnalité | Statut | Responsable |
|---------|----------|--------|
| Schéma du cœur (V1) | ✅ Complet | @idiomark/core |
| Dimensions expérimentales V2 | ✅ Complet | @idiomark/core |
| Moteur d'extraction | ✅ Complet | @idiomark/core |
| Gabarits de prompts | ✅ Propriétaire | @idiomark/core |
| Framework d'adaptateurs | ✅ Complet | @idiomark/core |
| Outil CLI | ✅ Complet | @idiomark/cli |
| Application web | ✅ MVP | web/ |
| Adaptateurs de base | ✅ 5 complets | adapters/* |
| Système de primes | ✅ Prêt | bounties.yaml |
| Licence BUSL 1.1 | ✅ Appliquée | LICENSE |

**KPIs atteints :**
- fichiers Idiomark créés : N/A
- téléchargements du CLI : N/A
- utilisateurs de l'app web : N/A
- adaptateurs communautaires : N/A

---

### Phase 2 : cloud et synchronisation (mois 4-6) 🚧 SUIVANT

**Objectif :** devenir « le 1Password de la personnalité » — sync cloud + accès partout

| Fonctionnalité | Priorité | Effort | Dépendances |
|---------|----------|----------|----------------|
| **API de stockage cloud** | P0 | 8 semaines | - Conception de base de données |
| | | | - Chiffrement (Libsodium) |
| | | | - Versionnage de fichiers |
| | | | - Intégration S3 |
| **Système de comptes utilisateurs** | P0 | 6 semaines | - OAuth (GitHub, Google) |
| | | | - Auth e-mail/mot de passe |
| | | | - 2FA (TOTP) |
| **Service de sync temps réel** | P0 | 6 semaines | - Serveur WebSocket |
| | | | - Résolution de conflits |
| | | | - Gestion des appareils |
| **Extension navigateur** | P0 | 4 semaines | - Chrome + Firefox |
| | | | - Détection de plateforme |
| | | | - Injection de prompt |
| **SDK mobiles** | P1 | 10 semaines | - iOS (Swift) |
| | | | - Android (Kotlin) |
| **Historique de versions** | P1 | 4 semaines | - Versionnage à la Git |
| | | | - Visionneuse de diffs |
| | | | - Rollback |

**Livrables :**
- les utilisateurs peuvent stocker leurs fichiers Idiomark dans un cloud chiffré
- synchronisation sur tous leurs appareils
- l'extension navigateur injecte automatiquement la personnalité dans ChatGPT, Claude, etc.
- les applis mobiles peuvent accéder aux fichiers Idiomark et les utiliser

**KPIs :**
- utilisateurs actifs : 1 000
- fichiers Idiomark stockés : 5 000
- événements de sync/mois : 100 K
- installations de l'extension navigateur : 10 K

---

### Phase 3 : intégrations de plateformes (mois 7-12) 🚧 PLANIFIÉ

**Objectif :** s'intégrer aux grandes plateformes pour vérifier l'identité et extraire des données

| Catégorie | Plateforme | Priorité | Type d'API | Effort |
|----------|----------|----------|-----------|----------|
| **Gaming — majeur** | Steam | P0 | OAuth + Web API | 4 semaines |
| | Xbox | P0 | Xbox Live API | 4 semaines |
| | PlayStation | P0 | PSN API | 6 semaines (limité en débit) |
| | Epic Games | P1 | Epic Games API | 3 semaines |
| **Gaming — niche** | Nintendo Switch | P2 | Saisie manuelle | 2 semaines |
| | VRChat | P2 | Parsing de logs | 3 semaines |
| | Roblox | P2 | Scraping de profil | 3 semaines |
| **Social** | Reddit | P0 | OAuth + API | 3 semaines |
| | Discord | P0 | OAuth + Bot API | 4 semaines |
| | Mastodon | P2 | OAuth + API | 2 semaines |
| | Bluesky | P2 | AT Protocol | 2 semaines |
| **Professionnel** | LinkedIn | P1 | OAuth + API | 6 semaines |
| | GitLab | P2 | OAuth + API | 3 semaines |

**Livrables :**
- 10+ adaptateurs de plateformes avec vérification d'identité
- flux OAuth pour chaque plateforme
- import de données : succès, amis, posts, etc.
- fonctionnalité « vérifier mon Steam ID »
- fonctionnalité « synchroniser les succès depuis Xbox »

**KPIs :**
- plateformes intégrées : 15
- vérifications d'identité/jour : 5 K
- imports de données : 50 K

---

### Phase 4 : fonctionnalités avancées (mois 13-18) 🚧 FUTUR

**Objectif :** fonctionnalités entreprise et effets de réseau

| Fonctionnalité | Priorité | Effort | Description |
|----------|----------|----------|--------------|
| **Équipes** | P0 | 6 semaines | Personnalités partagées, contrôles admin |
| **Accès granulaire** | P0 | 4 semaines | Divulgation sélective par catégorie |
| **Gestion des clés API** | P0 | 4 semaines | Les utilisateurs apportent leurs propres clés LLM |
| **Intégration Web3/DID** | P1 | 6 semaines | Identité décentralisée, Ethereum/Ethereum |
| **Chiffrement avancé** | P0 | 4 semaines | Chiffrement côté client, rotation de clés |
| **Centre de conformité** | P1 | 8 semaines | Rapports SOC2, export GDPR, journaux d'audit |
| **Place d'identités** | P2 | 8 semaines | Les utilisateurs vendent/achètent des identités vérifiées |
| **Tableau de bord d'analytique** | P1 | 6 semaines | Insights d'usage, A/B testing |
| **A/B testing des personnalités** | P2 | 4 semaines | Tester différentes variantes de prompts |

**KPIs :**
- contrats entreprise : 50
- revenus API : 200 K$/mois
- prêt pour la conformité : OUI
- transactions sur la place : 1 K

---

## Partie 7 : analyse des risques

### Risques techniques

| Risque | Probabilité | Impact | Atténuation |
|-------|--------------|--------|--------------|
| **Limites de débit des API de plateformes** | ÉLEVÉE | Moyen | Respecter les limites, cache, backoff |
| **Changements/casses de plateformes** | MOYENNE | Élevé | Stratégies de repli, plusieurs adaptateurs par plateforme |
| **Qualité des données des LLM** | MOYENNE | Moyen | Validation, boucles de retour utilisateur |
| **Scalabilité de la sync temps réel** | MOYENNE | Élevé | Architecture WebSocket appropriée, files de messages |
| **Perte de clé de chiffrement** | FAIBLE | Critique | Clés de récupération, récupération sociale, clés matérielles |
| **Approbation des stores d'extensions** | MOYENNE | Moyen | Suivre les lignes directrices, être transparent, distribution alternative |
| **Violations des ToS de plateformes** | MOYENNE | Élevé | Respecter les ToS, rate limiting, consentement utilisateur |
| **Usurpation d'identité** | FAIBLE | Moyen | Vérification cryptographique, vérification de plateforme |

---

### Risques métier

| Risque | Probabilité | Impact | Atténuation |
|-------|--------------|--------|--------------|
| **Les grands acteurs entrent sur le marché** | MOYENNE | Élevé | Avancer vite, établir la marque, partenariats |
| **Alternative open source** | MOYENNE | Élevé | UX supérieure, confiance de marque, avantage du premier entrant |
| **« Idiomark » devient le standard sans nous** | FAIBLE | Critique | Innovation rapide, investissement de marque, brevets si possible |
| **Churn utilisateur avant le lock-in** | ÉLEVÉE | Moyen | Valeur du palier gratuit, intégrations rapides |
| **Changements réglementaires** | FAIBLE | Moyen | Veille de conformité, revue juridique |
| **Fuite de données** | FAIBLE | Critique | Chiffrement, journaux d'audit, bug bounty, réponse aux incidents |
| **Retrait de plateforme** | MOYENNE | Moyen | Diversifier les plateformes, fonctionnalité d'export |

---

### Risques concurrentiels

| Concurrent | Niveau de menace | Scénario |
|-------------|--------------|-----------|
| **Google** | ÉLEVÉE | Lance « Google Profile » comme couche de personnalité IA |
| **1Password/Bitwarden** | MOYENNE | Ajoutent une fonctionnalité « profils de personnalité » |
| **OpenAI/Claude** | ÉLEVÉE | Fonctionnalités de personnalité natives dans leurs produits |
| **Startups ciblant l'identité** | MOYENNE | Meilleure UX, produits ciblés |
| **Solutions internes des plateformes** | FAIBLE | Steam/Xbox/etc. construisent leurs propres systèmes d'identité |

---

## Partie 8 : métriques de succès

### KPIs produit

| Métrique | Cible (6 mois) | Cible (12 mois) | Cible (18 mois) |
|---------|----------------|----------------|------------------|
| **Utilisateurs actifs** | 10 000 | 50 000 | 250 000 |
| **Fichiers Idiomark créés** | 50 000 | 250 000 | 1 M+ |
| **Utilisateurs du stockage cloud** | 2 000 | 15 000 | 100 000 |
| **Abonnés premium** | 500 | 5 000 | 50 000 |
| **Contrats entreprise** | 10 | 50 | 200 |
| **Intégrations de plateformes** | 10 | 20 | 50+ |
| **Installations de l'extension navigateur** | 5 000 | 50 000 | 200 000 |
| **Téléchargements de l'app mobile** | 2 000 | 25 000 | 100 000 |
| **Appels API/jour** | 100 K | 1 M | 5 M |
| **ARR mensuel** | 50 K$ | 500 K$ | 2 M$+ |

### KPIs d'engagement

| Métrique | Cible |
|---------|----------|
| **Utilisateurs actifs hebdomadaires** | 40 %+ |
| **Fichiers synchronisés/semaine** | 3+ par utilisateur |
| **Intégrations de plateformes actives** | 80 %+ |
| **Rétention de l'extension navigateur (J7)** | 70 %+ |
| **Score NPS** | 50+ |
| **Temps jusqu'à la première valeur** | &lt; 5 minutes |

---

## Partie 9 : stratégie go-to-market

### Positionnement de lancement

**Message principal :** « Votre identité numérique, portable et privée »

**Messages secondaires :**
- pour les joueurs : « vos succès, vos amis, votre personnalité — partout où vous jouez »
- pour les créateurs : « une voix cohérente sur chaque plateforme où vous créez »
- pour les professionnels : « votre style de travail, dans chaque outil que vous utilisez »

**Anti-positionnement :**
- ❌ PAS un simple outil IA de plus
- ❌ PAS une simple bibliothèque d'ingénierie de prompts
- ❌ PAS un simple SDK de développeur
- ✅ EST « la couche d'identité internet qui manque »

### Canaux de lancement

| Canal | Stratégie | Budget |
|----------|----------|----------|
| **Product Hunt** | Lancement jour 1, démo soignée | 0 $ |
| **Hacker News** | « Show Idiomark : le protocole d'identité qui manque » | 0 $ |
| **Reddit** | r/digitalidentity, forums de développeurs, subreddits gaming | 0 $ |
| **Discord/Twitter** | Croissance organique, communauté de développeurs | Création de contenu |
| **YouTube** | Série de tutoriels, « Idiomark pour le jeu X » | Création de contenu |
| **Forums gaming** | ResetEra, NeoGAF, etc. — promotion croisée | Engagement communautaire |

### Marchés cibles initiaux

| Segment | Point d'entrée | Crochet |
|----------|--------------|------|
| **Power users IA** | « De meilleures réponses ChatGPT avec votre personnalité » | Outil CLI |
| **Joueurs PC** | « Succès multiplateformes + matchmaking par personnalité » | Adaptateurs gaming |
| **Créateurs de contenu** | « Gardez une voix de marque cohérente entre les plateformes » | App web + extension navigateur |
| **Défenseurs de la confidentialité** | « Vos données vous appartiennent, chiffrées au repos » | Positionnement sécurité |
| **Développeurs** | « Ajoutez l'injection de personnalité à votre app en 5 minutes » | SDK + doc |

---

## Partie 10 : décisions techniques critiques à prendre

### Décision 1 : stack cryptographique

| Exigence | Option A | Option B | Recommandation |
|-------------|-----------|-----------|----------------|
| **Signature de fichier** | Ed25519 (Libsodium) | PGP/RSA | **Option A** — plus rapide, moderne |
| **Gestion de clés** | Clés utilisateur uniquement | Récupération sociale | **Option A** — plus simple, plus privé |
| **Chiffrement** | ChaCha20-Poly1305 | AES-256-GCM | **Option A** — meilleure performance |
| **Vérification** | Preuves ZK | Signatures | **Option A** — plus simple, plus rapide |

### Décision 2 : base de données pour les fichiers Idiomark

| Exigence | PostgreSQL | MongoDB | DynamoDB | Recommandation |
|-------------|------------|----------|-----------|----------------|
| **Flexibilité de schéma** | ÉLEVÉE | ÉLEVÉE | ÉLEVÉE | **PostgreSQL** — JSONB, relationnel |
| **Motifs de requêtes** | Structuré | Document | Document | **PostgreSQL** — transactions ACID |
| **Scalabilité** | Verticale | Horizontale | Horizontale | **PostgreSQL** — éprouvé à grande échelle |
| **Versionnage** | Triggers | Manuel | Triggers | **PostgreSQL** — natif |
| **Coût à l'échelle** | $$ | $$$ | $$ | **PostgreSQL** — meilleur rapport qualité-prix |

### Décision 3 : architecture de synchronisation

| Approche | Avantages | Inconvénients | Recommandation |
|-----------|-------|--------|----------------|
| **WebSocket temps réel** | Mises à jour instantanées | Complexe | **Hybride** — WS pour l'actif, polling pour la batterie |
| **Sync basée CRDT** | Pas de conflits | Problèmes de confidentialité | Basée document pour la confidentialité |
| **EKV centralisé** | Simple | Point de défaillance unique | **Distribué** — local-first avec sauvegarde cloud |

### Décision 4 : déclencheur de monétisation

| Modèle | Avantages | Inconvénients | Recommandation |
|---------|-------|--------|----------------|
| **Freemium avec limites dures** | Chemin d'upgrade clair | Douleur utilisateur | **Limites douces** — dégradé mais utilisable |
| **Tarification à l'usage** | Payer pour ce qu'on utilise | Facturation complexe | **Paliers** — paliers simples |
| **Tarification par siège** | Revenus prévisibles | Ne convient pas aux particuliers | **B2B + B2C** — produits séparés |
| **Gratuit + clés API** | Croissance virale | Fuite de revenus | **Freemium + API** — équilibrer croissance et revenus |

---

## Partie 11 : les 90 premiers jours — plan d'exécution

### Mois 1 : fondations

**Semaines 1-2 :**
- [ ] finaliser le schéma Idiomark étendu (revendications d'identité, vérification, contrôle d'accès)
- [ ] concevoir le schéma de base de données pour le stockage d'identité
- [ ] configurer l'environnement de développement (dev, staging, prod)
- [ ] créer le design system (Figma)
- [ ] configurer les outils de gestion de projet (Linear/Jira)
- [ ] définir les politiques de sécurité (standards de chiffrement, rotation de clés)
- [ ] ébaucher la politique de confidentialité et les conditions d'utilisation

**Semaines 3-4 :**
- [ ] implémenter la couche de chiffrement (wrapper Libsodium)
- [ ] construire le système d'authentification utilisateur (OAuth + e-mail/mot de passe)
- [ ] créer l'API de stockage de fichiers Idiomark (CRUD + versionnage)
- [ ] implémenter un service de sync basique (MVP par polling)
- [ ] configurer le pipeline CI/CD
- [ ] créer le monitoring et les alertes (Sentry, Datadog)
- [ ] rédiger la documentation API (OpenAPI/Swagger)

### Mois 2 : services cloud MVP

**Semaines 5-6 :**
- [ ] construire le service de stockage de fichiers avec chiffrement au repos
- [ ] implémenter le versionnage et l'historique des fichiers
- [ ] créer la fonctionnalité de partage (profils publics, liens de partage)
- [ ] construire le service de sync (enregistrement d'appareils, mises à jour push)
- [ ] implémenter WebSocket pour la sync temps réel
- [ ] créer le système de résolution de conflits
- [ ] construire un tableau de bord admin pour la gestion des comptes

**Semaines 7-8 :**
- [ ] implémenter le système de revendications d'identité (gaming, social, professionnel)
- [ ] créer le service de vérification (intégrations API de plateformes)
- [ ] construire les adaptateurs de prompts spécifiques aux plateformes (ChatGPT, Claude, etc.)
- [ ] implémenter le contrôle d'accès (équipes, permissions granulaires)
- [ ] créer le rate limiting et le throttling de l'API
- [ ] configurer l'intégration de facturation (Stripe)
- [ ] construire l'analytique et le suivi d'usage

### Mois 3 : intégrations de plateformes

**Semaines 9-10 :**
- [ ] adaptateur Steam (OAuth + profil + import des succès)
- [ ] adaptateur Xbox (Xbox Live API + vérification du gamertag)
- [ ] adaptateur PlayStation (PSN API + synchronisation des trophées)
- [ ] adaptateur Reddit (OAuth + import de l'historique de posts)
- [ ] adaptateur Discord (OAuth + vérification de compte)

**Semaines 11-12 :**
- [ ] extension navigateur initiale (Chrome + Firefox)
- [ ] SDK mobiles (iOS + Android) — MVP
- [ ] lancement en bêta privée (100 utilisateurs)

### Mois 4-6 : croissance et finitions

**En continu :**
- [ ] intégration des retours de la bêta dans le produit
- [ ] optimisation des performances et tests de charge
- [ ] audit de sécurité (tiers ou interne)
- [ ] revue de conformité (GDPR, CCPA, protection des données)
- [ ] lancement public (Product Hunt, HN, etc.)
- [ ] marketing de contenu (articles de blog, tutoriels, démos)
- [ ] construction de communauté (Discord, forums, événements)
- [ ] prospection de partenariats (plateformes gaming, entreprises IA)
- [ ] adaptateurs de plateformes supplémentaires (priorisés par la demande)
- [ ] fonctionnalités entreprise (SSO, SCIM, tarification sur mesure)

---

## Appendice : décisions architecturales clés

### A. Principes de conception du schéma étendu

1. **Rétrocompatible** : toutes les fonctionnalités V2 sont optionnelles
2. **Agnostique des plateformes** : l'identité gaming fonctionne pour Steam/Xbox/etc. de manière égale
3. **Confidentialité d'abord** : les données utilisateur chiffrées avant le stockage
4. **Contrôlé par l'utilisateur** : l'utilisateur possède les clés de chiffrement
5. **Vérifiable** : les revendications d'identité peuvent être prouvées de manière indépendante
6. **Portable** : exportable, pas enfermé chez un fournisseur

### B. Exigences de sécurité

1. **Chiffrement au repos** : tous les fichiers Idiomark chiffrés avant le stockage
2. **Chiffrement en transit** : TLS 1.3 pour tous les appels API
3. **Gestion de clés** : génération de clés côté client, le serveur ne voit jamais les clés
4. **Authentification** : OAuth 2.0 + TOTP quand c'est possible
5. **Autorisation** : tokens à périmètre, pas de clés API dans le code client
6. **Journalisation d'audit** : tout accès aux données journalisé pour la conformité
7. **Tests d'intrusion** : audits de sécurité annuels, programme de bug bounty

### C. Priorités de la plateforme développeurs

**Niveau 1 (lancement) :**
- tableau de bord web
- API REST
- outil CLI
- SDK basiques (JS/TS)

**Niveau 2 (croissance) :**
- extensions navigateur
- SDK mobiles (natifs)
- webhooks
- SDK avancés

**Niveau 3 (échelle) :**
- sync temps réel
- API GraphQL
- SSO entreprise
- modèles personnalisés
- plateforme d'analytique

---

## Résumé

**La vision :** transformer Idiomark de « format de personnalité IA » en « protocole d'identité numérique universel »

**L'opportunité :** l'identité internet est fragmentée sur 100+ plateformes sans couche d'unification

**La solution :** un seul fichier Idiomark contenant des revendications d'identité vérifiées pour chaque plateforme, un stockage cloud chiffré, une sync temps réel et un accès omniprésent via extensions navigateur/applis mobiles/APIs

**Le fossé :**
- effets de réseau (plus d'utilisateurs = plus de plateformes prennent en charge Idiomark)
- fossé de données (exporter 50+ plateformes = coût de switch élevé)
- profondeur d'intégration (navigateur + mobile + API = difficile à répliquer)
- relations plateformes (accords exclusifs avec Steam/Xbox/etc.)
- conformité réglementaire (les ventes entreprise exigent la sécurité)

**Prochaine étape :** exécuter les phases 1-2 tout en itérant sur la vision, puis s'étendre selon les retours utilisateurs et la réponse du marché.

---

*Document préparé par : Claude (Anthropic)*  
*Date : 2026-02-11*  
*Statut : DRAFT — POUR DISCUSSION INTERNE UNIQUEMENT*
