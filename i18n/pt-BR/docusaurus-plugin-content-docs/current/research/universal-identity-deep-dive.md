# Idiomark: Estratégia de Identidade Digital Universal
## "Um Arquivo Para Dominá-los Todos" - Deep Dive e Roteiro de Implementação

**Data:** 2026-02-11
**Visão:** Transformar o Idiomark de "formato de personalidade para IA" → "camada universal de identidade digital"

---

## Parte 1: Inventário do Estado Atual

### O Que Temos Hoje

| Componente | Status | Localização | Propósito |
|-----------|--------|----------|----------|
| **Schema Central** | ✅ Stable | `packages/core/src/types.ts` | Estrutura de arquivo Idiomark |
| **Dimensões V2** | ✅ Beta | `packages/core/src/types-v2.ts` | Big Five, linguística, padrões cognitivos |
| **Motor de Extração** | ✅ Working | `packages/core/src/analyzer.ts` | Extração de personalidade baseada em LLM |
| **Prompts** | ✅ Proprietary | `packages/core/src/prompts.ts` | Ingrediente secreto da extração |
| **Geração/Inferência** | ✅ Working | `packages/core/src/generator.ts` + `packages/inference/` | Converter Idiomark → respostas de IA |
| **Construtor de Prompts** | ✅ Working | `packages/core/src/personality-prompt.ts` | Personalidade → System prompts |
| **Framework de Adaptadores** | ✅ Complete | `packages/core/src/adapters/` | Integrações de plataformas |
| **Ferramenta de CLI** | ✅ Complete | `packages/cli/` | Interface de linha de comando |
| **UI Web** | ✅ Working | `web/` | App Next.js com OAuth |
| **Sistema de Bounties** | ✅ Ready | `bounties.yaml` | Desenvolvimento comunitário de adaptadores |
| **SDK** | ✅ Exists | `packages/sdk/` | Acesso programático |

**Pacotes Disponíveis:**
- `@idiomark/core` - Extração e inferência centrais
- `@idiomark/cli` - Ferramentas de linha de comando
- `@idiomark/sdk` - SDK para desenvolvedores
- `@idiomark/inference` - Servidor de inferência
- `@idiomark/projectors` - Projetores de gaming

**Adaptadores Construídos/Em Andamento:**
- ✅ GitHub, Twitter - Completos
- 🚧 Discord, YouTube, LinkedIn, TikTok, Reddit, Medium, DEV.to, Hacker News, Twitch, WordPress, Tumblr, Pinterest, Instagram, Facebook, Slack, Telegram, Mastodon, Bluesky, Substack, Vimeo, SoundCloud
- 🚧 GitLab, Bitbucket, CodeWars, LeetCode, Steam, Epic Games, Goodreads, Letterboxd, Spotify, Yelp, TripAdvisor, Quora, Ask.fm, Discourse, phpBB, XenForo, Gmail, Outlook, DEV (plataformas de desenvolvedores)

---

## Parte 2: A Visão - Idiomark como Identidade Universal

### Posição Atual: "Injeção de Personalidade por IA"

Hoje, o Idiomark resolve:
```
User uploads tweets/GitHub → Idiomark extracts personality → AI uses personality
```

### Visão Expandida: "Fonte da Verdade Digital"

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

## Parte 3: Análise de Lacunas - O Que Está Faltando

### Lacunas Críticas para o Jogo de Identidade Universal

| Categoria | Faltando | Impacto | Complexidade |
|----------|---------|--------|--------------|
| **Verificação de Identidade** | Sem forma de provar "esta é a minha conta da Steam" | HIGH |
| **Integrações de Plataforma** | 100+ plataformas, nenhuma plataforma de gaming integrada | MEDIUM |
| **Armazenamento/Backend** | Sem sync em nuvem, sem contas de usuário | HIGH |
| **Criptografia/Segurança** | Sem criptografia, sem gestão de chaves | HIGH |
| **Sync em Tempo Real** | Sem push de atualizações, sem camada WebSocket | MEDIUM |
| **Variantes Específicas por Plataforma** | Sem prompts otimizados por plataforma | LOW |
| **Federação de Identidade** | Sem identidade descentralizada, sem suporte a DID | MEDIUM |
| **Grafo Social** | Sem vinculação de contas, sem verificação de posse | MEDIUM |
| **Controle de Versões** | Sem histórico, sem rollback, sem visualização de diffs | MEDIUM |
| **Controle de Acesso** | Sem compartilhamento, sem equipes, sem permissões granulares | HIGH |
| **Revogação** | Sem forma de invalidar identidade comprometida | HIGH |
| **Backup/Recuperação** | Sem mecanismo de recuperação se a identidade for perdida | HIGH |
| **Extensão de Navegador** | Sem injeção automática em apps web | HIGH |
| **SDK Mobile** | Sem integração mobile nativa | MEDIUM |

---

## Parte 4: Arquitetura Técnica Necessária

### 4.1 Schema Idiomark Estendido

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

### 4.2 Arquitetura de Armazenamento em Nuvem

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

**Serviços-Chave:**

| Serviço | Propósito | Stack Tecnológica |
|---------|-----------|-------------|
| **Identity Service** | Armazenar, verificar, assinar identity claims | Node.js + PostgreSQL |
| **Personality Service** | Prompts estendidos, extração V2 | Node.js + prompts existentes |
| **Injection Service** | Converter Idiomark → prompts específicos por plataforma | Node.js + Redis |
| **Sync Service** | Atualizações em tempo real entre dispositivos | WebSocket + Redis |
| **Verification Service** | Verificação via API de plataformas | Worker multi-idioma |
| **Storage Service** | Armazenamento de arquivos criptografado, histórico de versões | S3/R2 + CDN |

---

### 4.3 Arquitetura de Integração com Plataformas de Gaming

**O "Recurso Assassino" - Unificação de Identidade de Gaming**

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

**Estratégia de Verificação:**

| Plataforma | API Disponível | Método de Verificação | Complexidade |
|-----------|----------------|-------------------|--------------|
| **Steam** | ✅ Web API | OAuth + chamada de API para verificar perfil + conquistas | MEDIUM |
| **Xbox** | ✅ Xbox Live API | OAuth + verificação de conquistas | MEDIUM |
| **PlayStation** | ✅ PSN API | OAuth + sync de troféus | HIGH (com rate limit) |
| **Nintendo** | ⚠️ API pública limitada/ausente | Entrada manual de friend code | LOW |
| **Epic Games** | ✅ Epic Games API | OAuth + verificação de conquistas | MEDIUM |
| **Fortnite** | ✅ API da Epic | Via Epic (acima) | MEDIUM |
| **VRChat** | ⚠️ Sem API oficial | Parse de logs + verificação de username | HIGH |
| **Roblox** | ⚠️ API limitada | Verificação de username + perfil básico | LOW |

**Prioridade de Adaptadores de Gaming:**
1. **Steam** - Maior plataforma de gaming para PC, boa API
2. **Xbox** - API forte, mercado enorme
3. **PlayStation** - Recursos premium, troféus
4. **Epic Games/Fortnite** - Entre plataformas, base de jogadores enorme
5. **Nintendo Switch** - Console atual, API complicada
6. **VRChat** - Metaverso em crescimento, gaming social
7. **Roblox** - Mercado jovem massivo

---

### 4.4 Arquitetura da Extensão de Navegador

**"1Password para Personalidade" - Auto-injeção em apps web**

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

**Métodos de Injeção:**

| Site Alvo | Método de Injeção | Complexidade |
|--------------|-------------------|--------------|
| **ChatGPT** | MutationObserver no input de chat, modificar mensagem de sistema | MEDIUM |
| **Claude.ai** | Baseado em API (se disponível) ou injeção via DOM | HIGH |
| **Perplexity** | Similar ao ChatGPT | MEDIUM |
| **Sites genéricos** | Expansão de texto baseada em heurísticas | LOW |

---

### 4.5 Arquitetura do SDK Mobile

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

## Parte 5: Análise do Modelo de Negócio

### 5.1 Fontes de Receita

| Fonte | Modelo | Preço | Est. Mensal (10 mil usuários) |
|---------|----------|---------|---------------------------|
| **Armazenamento em Nuvvem Freemium** | 1 Idiomark grátis, 2-3 dispositivos $0 | $0 |
| **Armazenamento Premium** | Arquivos + dispositivos ilimitados + criptografia | $3,99 | US$ 400 mil |
| **Armazenamento de Equipe** | Até 10 usuários, personalidades compartilhadas | $9,99 | US$ 100 mil |
| **Armazenamento Enterprise** | Ilimitado + SSO + limites personalizados + SLA | $49,99 | US$ 50 mil |
| **Verificação de Identidade** | Créditos de verificação por plataforma | US$ 0,10-0,50 por | US$ 5 mil |
| **Sync de Alta Frequência** | WebSocket em tempo real + prioridade | $1,99 | US$ 200 mil |
| **Integrações de Plataforma** | Adaptadores white-label para empresas | US$ 49-99 por plataforma | US$ 50 mil+ |
| **Acesso à API** | 10 mil-1 mi de chamadas dependendo do tier | US$ 9-99-99,99 | US$ 500 mil |
| **Conformidade/Segurança** | Auditoria de segurança, opções SOC2, HIPAA | Personalizado | US$ 100 mil+ |

**Mercado Total Endereçável (Fase 1):** ~US$ 2 mi/mês em escala

---

### 5.2 Análise de Barreiras Competitivas

| Tipo de Defesa | Força | Durabilidade |
|--------------|----------|--------------|
| **Efeitos de Rede** | Mais usuários = mais suporte a plataformas = mais forte | HIGH |
| **Barreira de Dados** | Exportar dados de 50+ plataformas = enorme custo de troca | VERY HIGH |
| **Custos de Troca** | Uma vez integrado em todos os lugares, sair = doloroso | VERY HIGH |
| **Profundidade de Integração** | Extensão de navegador + mobile + API = difícil de replicar | HIGH |
| **Relações com Plataformas** | Acordos exclusivos com Steam/Xbox/etc. | MEDIUM |
| **Confiança de Marca** | Segurança primeiro, dados do usuário = reputação de privacidade | MEDIUM |
| **Criptografia/Custódia** | Usuário controla as chaves = amigável à regulação | HIGH |
| **Conformidade** | SOC2, GDPR, certificações de privacidade = vendas enterprise | HIGH |

**Elo Mais Fraco:** Serviço apenas de prompts (pode ser copiado, sem lock-in)

**Elo Mais Forte:** Nuvem full-stack + integrações de plataforma + clientes de navegador/mobile

---

### 5.3 Segmentação de Clientes

| Segmento | Proposta de Valor | Sensibilidade a Preços | Recursos |
|----------|-------------------|--------------------|------------|
| **Individual** | Personalidade portátil nos meus apps | Baixa | Freemium, sync básico |
| **Criador/Influenciador** | Voz de marca consistente em todos os lugares | Média | Recursos Pro, domínios personalizados |
| **Gamer** | Identidade entre plataformas + estatísticas | Média | Integrações de gaming, conquistas |
| **Profissional** | Personalidade de trabalho em todas as ferramentas | Alta | Enterprise, segurança, verificação |
| **Desenvolvedor** | Acesso à API + múltiplos perfis | Alta | Tiers de API, webhooks |
| **Enterprise/Equipe** | Personalidades compartilhadas, admin | Baixa | Preços personalizados, SLA |

---

## Parte 6: Roteiro de Implementação

### Fase 1: Fundação (Meses 1-3) ✅ EXISTENTE

**Meta:** Estabelecer o Idiomark como padrão de personalidade para IA

| Recurso | Status | Responsável |
|---------|----------|--------|
| Schema central (V1) | ✅ Complete | @idiomark/core |
| Dimensões experimentais V2 | ✅ Complete | @idiomark/core |
| Motor de extração | ✅ Complete | @idiomark/core |
| Templates de prompts | ✅ Proprietary | @idiomark/core |
| Framework de adaptadores | ✅ Complete | @idiomark/core |
| Ferramenta de CLI | ✅ Complete | @idiomark/cli |
| App web | ✅ MVP | web/ |
| Adaptadores básicos | ✅ 5 completos | adapters/* |
| Sistema de bounties | ✅ Ready | bounties.yaml |
| Licença BUSL 1.1 | ✅ Aplicada | LICENSE |

**KPIs Atingidos:**
- Arquivos Idiomark criados: N/A
- Downloads da CLI: N/A
- Usuários do app web: N/A
- Adaptadores comunitários: N/A

---

### Fase 2: Nuvem e Sync (Meses 4-6) 🚧 PRÓXIMO

**Meta:** Tornar-se "1Password para personalidade" - sync em nuvem + acesso em todos os lugares

| Recurso | Prioridade | Esforço | Dependências |
|---------|----------|----------|----------------|
| **API de armazenamento em nuvem** | P0 | 8 semanas | - Design de banco de dados |
| | | | - Criptografia (Libsodium) |
| | | | - Versionamento de arquivos |
| | | | - Integração S3 |
| **Sistema de contas de usuário** | P0 | 6 semanas | - OAuth (GitHub, Google) |
| | | | - Autenticação e-mail/senha |
| | | | - 2FA (TOTP) |
| **Serviço de sync em tempo real** | P0 | 6 semanas | - Servidor WebSocket |
| | | | - Resolução de conflitos |
| | | | - Gerenciamento de dispositivos |
| **Extensão de navegador** | P0 | 4 semanas | - Chrome + Firefox |
| | | | - Detecção de plataformas |
| | | | - Injeção de prompts |
| **SDKs mobile** | P1 | 10 semanas | - iOS (Swift) |
| | | | - Android (Kotlin) |
| **Histórico de versões** | P1 | 4 semanas | - Versionamento estilo Git |
| | | | - Visualizador de diffs |
| | | | - Rollback |

**Entregáveis:**
- Usuários podem armazenar arquivos Idiomark em nuvem criptografada
- Sincronização entre todos os dispositivos deles
- Extensão de navegador auto-injeta personalidade no ChatGPT, Claude, etc.
- Apps mobile podem acessar e usar arquivos Idiomark

**KPIs:**
- Usuários ativos: 1.000
- Arquivos Idiomark armazenados: 5.000
- Eventos de sync/mês: 100 mil
- Instalações da extensão de navegador: 10 mil

---

### Fase 3: Integrações de Plataforma (Meses 7-12) 🚧 PLANEJADO

**Meta:** Integrar com as principais plataformas para verificar identidade e puxar dados

| Categoria | Plataforma | Prioridade | Tipo de API | Esforço |
|----------|----------|----------|-----------|----------|
| **Gaming - Grandes** | Steam | P0 | OAuth + Web API | 4 semanas |
| | Xbox | P0 | Xbox Live API | 4 semanas |
| | PlayStation | P0 | PSN API | 6 semanas (com rate limit) |
| | Epic Games | P1 | Epic Games API | 3 semanas |
| **Gaming - Nicho** | Nintendo Switch | P2 | Entrada manual | 2 semanas |
| | VRChat | P2 | Parse de logs | 3 semanas |
| | Roblox | P2 | Scraping de perfil | 3 semanas |
| **Social** | Reddit | P0 | OAuth + API | 3 semanas |
| | Discord | P0 | OAuth + Bot API | 4 semanas |
| | Mastodon | P2 | OAuth + API | 2 semanas |
| | Bluesky | P2 | AT Protocol | 2 semanas |
| **Profissional** | LinkedIn | P1 | OAuth + API | 6 semanas |
| | GitLab | P2 | OAuth + API | 3 semanas |

**Entregáveis:**
- Mais de 10 adaptadores de plataforma com verificação de identidade
- Fluxos OAuth para cada plataforma
- Importação de dados: conquistas, amigos, posts, etc.
- Recurso "Verifique meu ID da Steam"
- Recurso "Sincronize conquistas do Xbox"

**KPIs:**
- Plataformas integradas: 15
- Verificações de identidade/dia: 5 mil
- Importações de dados: 50 mil

---

### Fase 4: Recursos Avançados (Meses 13-18) 🚧 FUTURO

**Meta:** Recursos enterprise e efeitos de rede

| Recurso | Prioridade | Esforço | Descrição |
|----------|----------|----------|--------------|
| **Equipes** | P0 | 6 semanas | Personalidades compartilhadas, controles de admin |
| **Acesso granular** | P0 | 4 semanas | Divulgação seletiva por categoria |
| **Gestão de chaves de API** | P0 | 4 semanas | Usuários trazem suas próprias chaves de LLM |
| **Integração Web3/DID** | P1 | 6 semanas | Identidade descentralizada, Ethereum/Ethereum |
| **Criptografia avançada** | P0 | 4 semanas | Criptografia no cliente, rotação de chaves |
| **Central de conformidade** | P1 | 8 semanas | Relatórios SOC2, exportação GDPR, logs de auditoria |
| **Marketplace de identidades** | P2 | 8 semanas | Usuários vendem/compram identidades verificadas |
| **Dashboard de analytics** | P1 | 6 semanas | Insights de uso, testes A/B |
| **Testes A/B para personalidades** | P2 | 4 semanas | Testar variantes diferentes de prompts |

**KPIs:**
- Contratos enterprise: 50
- Receita de API: US$ 200 mil/mês
- Pronto para conformidade: SIM
- Transações no marketplace: 1 mil

---

## Parte 7: Análise de Riscos

### Riscos Técnicos

| Risco | Probabilidade | Impacto | Mitigação |
|-------|--------------|--------|--------------|
| **Rate limits de APIs de plataforma** | HIGH | Médio | Respeitar limites, cache, backoff |
| **Mudanças/quebras de plataformas** | MEDIUM | Alto | Estratégias de fallback, múltiplos adaptadores por plataforma |
| **Qualidade de dados de LLMs** | MEDIUM | Médio | Validação, loops de feedback dos usuários |
| **Escalabilidade do sync em tempo real** | MEDIUM | Alto | Arquitetura WebSocket adequada, filas de mensagens |
| **Perda de chave de criptografia** | LOW | Crítico | Chaves de recuperação, recuperação social, chaves de hardware |
| **Aprovação nas lojas de extensões** | MEDIUM | Médio | Seguir diretrizes, ser transparente, distribuição alternativa |
| **Violações de ToS de plataformas** | MEDIUM | Alto | Respeitar ToS, rate limiting, consentimento do usuário |
| **Falsificação de identidade** | LOW | Médio | Verificação criptográfica, verificação por plataforma |

---

### Riscos de Negócio

| Risco | Probabilidade | Impacto | Mitigação |
|-------|--------------|--------|--------------|
| **Big tech entra no mercado** | MEDIUM | Alto | Agir rápido, estabelecer marca, parcerias |
| **Alternativa open source** | MEDIUM | Alto | UX superior, confiança de marca, vantagem de primeiro movimento |
| **"Idiomark" se torna padrão sem nós** | LOW | Crítico | Inovação rápida, investimento em marca, patentes se possível |
| **Churn antes do lock-in** | HIGH | Médio | Valor no tier gratuito, integrações rápidas |
| **Mudanças regulatórias** | LOW | Médio | Monitoramento de conformidade, revisão jurídica |
| **Vazamento de dados** | LOW | Crítico | Criptografia, logs de auditoria, bug bounty, resposta a incidentes |
| **Deslistagem de plataformas** | MEDIUM | Médio | Diversificar plataformas, funcionalidade de exportação |

---

### Riscos Competitivos

| Concorrente | Nível de Ameaça | Cenário |
|-------------|--------------|-----------|
| **Google** | HIGH | Lança "Google Profile" como camada de personalidade para IA |
| **1Password/Bitwarden** | MEDIUM | Adicionam recurso de "perfis de personalidade" |
| **OpenAI/Claude** | HIGH | Recursos nativos de personalidade em seus produtos |
| **Startups focadas em identidade** | MEDIUM | Melhor UX, produtos focados |
| **Soluções internas das plataformas** | LOW | Steam/Xbox/etc. constroem seus próprios sistemas de identidade |

---

## Parte 8: Métricas de Sucesso

### KPIs de Produto

| Métrica | Meta (6 meses) | Meta (12 meses) | Meta (18 meses) |
|---------|----------------|----------------|------------------|
| **Usuários Ativos** | 10.000 | 50.000 | 250.000 |
| **Arquivos Idiomark Criados** | 50.000 | 250.000 | 1 mi+ |
| **Usuários de Armazenamento em Nuvvem** | 2.000 | 15.000 | 100.000 |
| **Assinantes Premium** | 500 | 5.000 | 50.000 |
| **Contratos Enterprise** | 10 | 50 | 200 |
| **Integrações de Plataforma** | 10 | 20 | 50+ |
| **Instalações da Extensão de Navegador** | 5.000 | 50.000 | 200.000 |
| **Downloads do App Mobile** | 2.000 | 25.000 | 100.000 |
| **Chamadas de API/Dia** | 100 mil | 1 mi | 5 mi |
| **ARR Mensal** | US$ 50 mil | US$ 500 mil | US$ 2 mi+ |

### KPIs de Engajamento

| Métrica | Meta |
|---------|----------|
| **Usuários Ativos Semanais** | 40%+ |
| **Arquivos Sincronizados/Semana** | 3+ por usuário |
| **Integrações de Plataforma Ativas** | 80%+ |
| **Retenção da Extensão de Navegador (D7)** | 70%+ |
| **Pontuação NPS** | 50+ |
| **Tempo até o Primeiro Valor** | &lt; 5 minutos |

---

## Parte 9: Estratégia de Go-to-Market

### Posicionamento de Lançamento

**Mensagem Primária:** "Sua Identidade Digital, Portátil e Privada"

**Mensagens Secundárias:**
- Para gamers: "Suas conquistas, seus amigos, sua personalidade - em todos os lugares onde você joga"
- Para criadores: "Voz consistente em toda plataforma onde você cria"
- Para profissionais: "Seu estilo de trabalho, em cada ferramenta que você usa"

**Anti-Posicionamento:**
- ❌ NÃO é mais uma ferramenta de IA
- ❌ NÃO é apenas uma biblioteca de engenharia de prompts
- ❌ NÃO é apenas um SDK de desenvolvedor
- ✅ É "a camada de identidade da internet que está faltando"

### Canais de Lançamento

| Canal | Estratégia | Orçamento |
|----------|----------|----------|
| **Product Hunt** | Lançamento no dia 1, demo polida | $0 |
| **Hacker News** | "Show Idiomark: the missing identity protocol" | $0 |
| **Reddit** | r/digitalidentity, fóruns de desenvolvedores, subreddits de gaming | $0 |
| **Discord/Twitter** | Crescimento orgânico, comunidade de desenvolvedores | Criação de conteúdo |
| **YouTube** | Série de tutoriais, "Idiomark para o jogo X" | Criação de conteúdo |
| **Fóruns de gaming** | ResetEra, NeoGAF, etc. - promoção cruzada | Engajamento comunitário |

### Mercados-Alvo Iniciais

| Segmento | Ponto de Entrada | Gancho |
|----------|--------------|------|
| **Power users de IA** | "Melhores respostas do ChatGPT com sua personalidade" | Ferramenta de CLI |
| **Gamers de PC** | "Conquistas entre plataformas + matchmaking baseado em personalidade" | Adaptadores de gaming |
| **Criadores de conteúdo** | "Mantenha a voz de marca consistente entre plataformas" | App web + extensão de navegador |
| **Defensores de privacidade** | "Você é dono dos seus dados, criptografados em repouso" | Posicionamento de segurança |
| **Desenvolvedores** | "Adicione injeção de personalidade ao seu app em 5 minutos" | SDK + docs |

---

## Parte 10: Decisões Técnicas Críticas Necessárias

### Decisão 1: Stack de Criptografia

| Requisito | Opção A | Opção B | Recomendação |
|-------------|-----------|-----------|----------------|
| **Assinatura de arquivos** | Ed25519 (Libsodium) | PGP/RSA | **Opção A** - Mais rápida, moderna |
| **Gestão de chaves** | Apenas chaves do usuário | Recuperação social | **Opção A** - Mais simples, mais privada |
| **Criptografia** | ChaCha20-Poly1305 | AES-256-GCM | **Opção A** - Melhor performance |
| **Verificação** | Provas ZK | Assinaturas | **Opção A** - Mais simples, mais rápida |

### Decisão 2: Banco de Dados para Arquivos Idiomark

| Requisito | PostgreSQL | MongoDB | DynamoDB | Recomendação |
|-------------|------------|----------|-----------|----------------|
| **Flexibilidade de schema** | HIGH | HIGH | HIGH | **PostgreSQL** - JSONB, relacional |
| **Padrões de consulta** | Estruturado | Documento | Documento | **PostgreSQL** - Transações ACID |
| **Escalabilidade** | Vertical | Horizontal | Horizontal | **PostgreSQL** - Comprovado em escala |
| **Versionamento** | Triggers | Manual | Triggers | **PostgreSQL** - Nativo |
| **Custo em escala** | $$ | $$$ | $$ | **PostgreSQL** - Melhor custo-benefício |

### Decisão 3: Arquitetura de Sync

| Abordagem | Prós | Contras | Recomendação |
|-----------|-------|--------|----------------|
| **WebSocket em tempo real** | Atualizações instantâneas | Complexo | **Híbrida** - WS para ativos, polling para bateria |
| **Sync baseado em CRDT** | Sem conflitos | Problemas de privacidade | Baseado em documento por privacidade |
| **EKV centralizado** | Simples | Ponto único de falha | **Distribuída** - Local-first com backup em nuvem |

### Decisão 4: Gatilho de Monetização

| Modelo | Prós | Contras | Recomendação |
|---------|-------|--------|----------------|
| **Freemium com limites rígidos** | Caminho de upgrade claro | Dor para o usuário | **Limites suaves** - Degradado mas utilizável |
| **Preço por uso** | Paga pelo que usa | Faturamento complexo | **Preços em tiers** - Tiers simples |
| **Preço por assento** | Receita previsível | Não serve indivíduos | **B2B + B2C** - Produtos separados |
| **Gratuito + chaves de API** | Crescimento viral | Vazamento de receita | **Freemium + API** - Equilibrar crescimento com receita |

---

## Parte 11: Primeiros 90 Dias - Plano de Execução

### Mês 1: Fundação

**Semanas 1-2:**
- [ ] Finalizar o schema Idiomark estendido (identity claims, verificação, controle de acesso)
- [ ] Projetar o schema do banco de dados para armazenamento de identidade
- [ ] Configurar o ambiente de desenvolvimento (dev, staging, prod)
- [ ] Criar design system (Figma)
- [ ] Configurar ferramentas de gestão de projetos (Linear/Jira)
- [ ] Definir políticas de segurança (padrões de criptografia, rotação de chaves)
- [ ] Rascunhar política de privacidade e termos de serviço

**Semanas 3-4:**
- [ ] Implementar camada de criptografia (wrapper Libsodium)
- [ ] Construir sistema de autenticação de usuários (OAuth + e-mail/senha)
- [ ] Criar API de armazenamento de arquivos Idiomark (CRUD + versionamento)
- [ ] Implementar serviço básico de sync (MVP baseado em polling)
- [ ] Configurar pipeline de CI/CD
- [ ] Criar monitoramento e alertas (Sentry, Datadog)
- [ ] Escrever documentação da API (OpenAPI/Swagger)

### Mês 2: Serviços em Nuvvem do MVP

**Semanas 5-6:**
- [ ] Construir serviço de armazenamento de arquivos com criptografia em repouso
- [ ] Implementar versionamento e histórico de arquivos
- [ ] Criar funcionalidade de compartilhamento (perfis públicos, links de compartilhamento)
- [ ] Construir serviço de sync (registro de dispositivos, push de atualizações)
- [ ] Implementar WebSocket para sync em tempo real
- [ ] Criar sistema de resolução de conflitos
- [ ] Construir dashboard de admin para gestão de contas de usuários

**Semanas 7-8:**
- [ ] Implementar sistema de identity claims (gaming, social, profissional)
- [ ] Criar serviço de verificação (integrações com APIs de plataformas)
- [ ] Construir adaptadores de prompts específicos por plataforma (ChatGPT, Claude, etc.)
- [ ] Implementar controle de acesso (equipes, permissões granulares)
- [ ] Criar rate limiting e throttling de API
- [ ] Configurar integração de cobrança (Stripe)
- [ ] Construir analytics e rastreamento de uso

### Mês 3: Integrações de Plataforma

**Semanas 9-10:**
- [ ] Adaptador da Steam (OAuth + perfil + importação de conquistas)
- [ ] Adaptador do Xbox (Xbox Live API + verificação de gamertag)
- [ ] Adaptador da PlayStation (PSN API + sync de troféus)
- [ ] Adaptador do Reddit (OAuth + importação de histórico de posts)
- [ ] Adaptador do Discord (OAuth + verificação de conta)

**Semanas 11-12:**
- [ ] Extensão de navegador inicial (Chrome + Firefox)
- [ ] SDKs mobile (iOS + Android) - MVP
- [ ] Lançamento em beta privado (100 usuários)

### Meses 4-6: Crescimento e Polimento

**Contínuo:**
- [ ] Integração do feedback do beta no produto
- [ ] Otimização de performance e testes de carga
- [ ] Auditoria de segurança (terceira parte ou interna)
- [ ] Revisão de conformidade (GDPR, CCPA, proteção de dados)
- [ ] Lançamento público (Product Hunt, HN, etc.)
- [ ] Marketing de conteúdo (posts de blog, tutoriais, demos)
- [ ] Construção de comunidade (Discord, fóruns, eventos)
- [ ] Prospecção de parcerias (plataformas de gaming, empresas de IA)
- [ ] Adaptadores adicionais de plataforma (priorizados por demanda)
- [ ] Recursos enterprise (SSO, SCIM, preços personalizados)

---

## Apêndice: Decisões Arquiteturais-Chave

### A. Princípios de Design do Schema Estendido

1. **Compatível com Versões Anteriores**: Todos os recursos V2 são opcionais
2. **Agnóstico de Plataforma**: Identidade de gaming funciona igualmente para Steam/Xbox/etc
3. **Privacidade Primeiro**: Dados do usuário criptografados antes do armazenamento
4. **Controlado pelo Usuário**: Usuário é dono das chaves de criptografia
5. **Verificável**: Identity claims podem ser provadas de forma independente
6. **Portátil**: Exportável, não travado a nenhum fornecedor

### B. Requisitos de Segurança

1. **Criptografia em Repouso**: Todos os arquivos Idiomark criptografados antes do armazenamento
2. **Criptografia em Trânsito**: TLS 1.3 para todas as chamadas de API
3. **Gestão de Chaves**: Geração de chaves no cliente, o servidor nunca vê as chaves
4. **Autenticação**: OAuth 2.0 + TOTP onde possível
5. **Autorização**: Tokens com escopo, não chaves de API no código do cliente
6. **Logs de Auditoria**: Todo acesso a dados registrado para conformidade
7. **Testes de Penetração**: Auditorias de segurança anuais, programa de bug bounty

### C. Prioridades da Plataforma de Desenvolvedores

**Tier 1 (Lançamento):**
- Dashboard web
- REST API
- Ferramenta de CLI
- SDKs básicos (JS/TS)

**Tier 2 (Crescimento):**
- Extensões de navegador
- SDKs mobile (nativos)
- Webhooks
- SDKs avançados

**Tier 3 (Escala):**
- Sync em tempo real
- GraphQL API
- SSO enterprise
- Modelos personalizados
- Plataforma de analytics

---

## Resumo

**A Visão:** Transformar o Idiomark de "formato de personalidade para IA" em "protocolo universal de identidade digital"

**A Oportunidade:** A identidade na internet está fragmentada em mais de 100 plataformas sem camada de unificação

**A Solução:** Um único arquivo Idiomark que contém identity claims verificadas para cada plataforma, armazenamento em nuvem criptografado, sync em tempo real e acesso onipresente via extensões de navegador/apps mobile/APIs

**A Barreira:**
- Efeitos de rede (mais usuários = mais plataformas suportam o Idiomark)
- Barreira de dados (exportar 50+ plataformas = alto custo de troca)
- Profundidade de integração (navegador + mobile + API = difícil de replicar)
- Relações com plataformas (acordos exclusivos com Steam/Xbox/etc.)
- Conformidade regulatória (vendas enterprise exigem segurança)

**Próximo Passo:** Executar as Fases 1-2 enquanto itera sobre a visão, depois expandir com base no feedback dos usuários e na resposta do mercado.

---

*Documento preparado por: Claude (Anthropic)*
*Data: 2026-02-11*
*Status: DRAFT - APENAS PARA DISCUSSÃO INTERNA*
