# Idiomark：通用数字身份战略
## "一个文件统御一切" - 深度剖析与实施路线图

**日期：** 2026-02-11
**愿景：** 把 Idiomark 从"AI 个性格式" → 转变为"通用数字身份层"

---

## 第 1 部分：现状盘点

### 我们今天已有什么

| 组件 | 状态 | 位置 | 用途 |
|-----------|--------|----------|----------|
| **核心 Schema** | ✅ Stable | `packages/core/src/types.ts` | Idiomark 文件结构 |
| **V2 维度** | ✅ Beta | `packages/core/src/types-v2.ts` | 大五人格、语言学、认知模式 |
| **提取引擎** | ✅ Working | `packages/core/src/analyzer.ts` | 基于 LLM 的个性提取 |
| **Prompts** | ✅ 专有 | `packages/core/src/prompts.ts` | 提取的秘密武器 |
| **生成/推理** | ✅ Working | `packages/core/src/generator.ts` + `packages/inference/` | Idiomark → AI 回答 |
| **Prompt 构建器** | ✅ Working | `packages/core/src/personality-prompt.ts` | 个性 → System prompt |
| **Adapter 框架** | ✅ Complete | `packages/core/src/adapters/` | 平台集成 |
| **CLI 工具** | ✅ Complete | `packages/cli/` | 命令行界面 |
| **Web UI** | ✅ Working | `web/` | 带 OAuth 的 Next.js 应用 |
| **赏金系统** | ✅ Ready | `bounties.yaml` | 社区 adapter 开发 |
| **SDK** | ✅ 存在 | `packages/sdk/` | 编程访问 |

**可用包：**
- `@idiomark/core` - 核心提取与推理
- `@idiomark/cli` - 命令行工具
- `@idiomark/sdk` - 面向开发者的 SDK
- `@idiomark/inference` - 推理服务器
- `@idiomark/projectors` - 游戏 projector

**已完成/进行中的 Adapter：**
- ✅ GitHub、Twitter - 完成
- 🚧 Discord、YouTube、LinkedIn、TikTok、Reddit、Medium、DEV.to、Hacker News、Twitch、WordPress、Tumblr、Pinterest、Instagram、Facebook、Slack、Telegram、Mastodon、Bluesky、Substack、Vimeo、SoundCloud
- 🚧 GitLab、Bitbucket、CodeWars、LeetCode、Steam、Epic Games、Goodreads、Letterboxd、Spotify、Yelp、TripAdvisor、Quora、Ask.fm、Discourse、phpBB、XenForo、Gmail、Outlook、DEV（开发者平台）

---

## 第 2 部分：愿景 - Idiomark 作为通用身份

### 当前定位："AI 个性注入"

今天，Idiomark 解决的是：
```
User uploads tweets/GitHub → Idiomark extracts personality → AI uses personality
```

### 扩展愿景："数字事实来源"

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

## 第 3 部分：差距分析 - 缺什么

### 通用身份布局的关键缺口

| 类别 | 缺失项 | 影响 | 复杂度 |
|----------|---------|--------|--------------|
| **身份验证** | 无法证明"这是我的 Steam 账号" | 高 |
| **平台集成** | 100+ 平台，无任何游戏平台集成 | 中 |
| **存储/后端** | 无云同步、无用户账号 | 高 |
| **加密/安全** | 无加密、无密钥管理 | 高 |
| **实时同步** | 无推送更新、无 WebSocket 层 | 中 |
| **平台专属变体** | 无按平台优化的 prompt | 低 |
| **身份联邦** | 无去中心化身份、无 DID 支持 | 中 |
| **社交图谱** | 无账号关联、无所有权验证 | 中 |
| **版本控制** | 无历史、无回滚、无 diff 查看 | 中 |
| **访问控制** | 无共享、无团队、无细粒度权限 | 高 |
| **撤销** | 无法让已泄露的身份失效 | 高 |
| **备份/恢复** | 身份丢失后无恢复机制 | 高 |
| **浏览器扩展** | 无法自动注入 Web 应用 | 高 |
| **移动 SDK** | 无原生移动集成 | 中 |

---

## 第 4 部分：所需的技术架构

### 4.1 扩展的 Idiomark Schema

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

### 4.2 云存储架构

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

**关键服务：**

| 服务 | 用途 | 技术栈 |
|---------|-----------|-------------|
| **Identity Service** | 存储、验证、签名身份声明 | Node.js + PostgreSQL |
| **Personality Service** | 扩展 prompt、V2 提取 | Node.js + 现有 prompts |
| **Injection Service** | Idiomark → 平台专属 prompt | Node.js + Redis |
| **Sync Service** | 跨设备实时更新 | WebSocket + Redis |
| **Verification Service** | 平台 API 验证 | 多语言 worker |
| **Storage Service** | 加密文件存储、版本历史 | S3/R2 + CDN |

---

### 4.3 游戏平台集成架构

**"杀手级功能" - 游戏身份统一**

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

**验证策略：**

| 平台 | API 可用性 | 验证方法 | 复杂度 |
|-----------|----------------|-------------------|--------------|
| **Steam** | ✅ Web API | OAuth + API 调用验证画像 + 成就 | 中 |
| **Xbox** | ✅ Xbox Live API | OAuth + 成就验证 | 中 |
| **PlayStation** | ✅ PSN API | OAuth + 奖杯同步 | 高（限流） |
| **Nintendo** | ⚠️ 有限/无公开 API | 手动输入好友码 | 低 |
| **Epic Games** | ✅ Epic Games API | OAuth + 成就验证 | 中 |
| **Fortnite** | ✅ Epic API | 经由 Epic（同上） | 中 |
| **VRChat** | ⚠️ 无官方 API | 日志解析 + 用户名验证 | 高 |
| **Roblox** | ⚠️ 有限 API | 用户名验证 + 基础画像 | 低 |

**游戏 Adapter 优先级：**
1. **Steam** - 最大的 PC 游戏平台，API 良好
2. **Xbox** - API 强大，市场庞大
3. **PlayStation** - 高级功能、奖杯
4. **Epic Games/Fortnite** - 跨平台、玩家基数巨大
5. **Nintendo Switch** - 当代主机，API 棘手
6. **VRChat** - 元宇宙增长中，社交游戏
7. **Roblox** - 庞大的年轻市场

---

### 4.4 浏览器扩展架构

**"个性的 1Password" - 自动注入 Web 应用**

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

**注入方法：**

| 目标站点 | 注入方法 | 复杂度 |
|--------------|-------------------|--------------|
| **ChatGPT** | 在聊天输入上用 MutationObserver，修改系统消息 | 中 |
| **Claude.ai** | 基于 API（如可用）或 DOM 注入 | 高 |
| **Perplexity** | 与 ChatGPT 类似 | 中 |
| **通用站点** | 基于启发式的文本扩展 | 低 |

---

### 4.5 移动 SDK 架构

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

**平台：**
- iOS SDK（Swift + SwiftUI）
- Android SDK（Kotlin + Jetpack Compose）

---

## 第 5 部分：商业模式分析

### 5.1 营收来源

| 来源 | 模式 | 定价 | 预估月收入（1 万用户） |
|---------|----------|---------|---------------------------|
| **免费增值云存储** | 1 份 Idiomark 免费，2-3 台设备 $0 | $0 |
| **高级存储** | 无限文件 + 设备 + 加密 | $3.99 | $400K |
| **团队存储** | 最多 10 名用户，共享个性 | $9.99 | $100K |
| **企业存储** | 无限 + SSO + 定制限额 + SLA | $49.99 | $50K |
| **身份验证** | 按平台的验证点数 | $0.10-0.50/次 | $5K |
| **高频同步** | 实时 WebSocket + 优先级 | $1.99 | $200K |
| **平台集成** | 面向企业的白标 adapter | $49-99/平台 | $50K+ |
| **API 访问** | 按层级 1 万-100 万次调用 | $9-99-99.99 | $500K |
| **合规/安全** | 安全审计、SOC2、HIPAA 选项 | 定制 | $100K+ |

**潜在市场总额（第一阶段）：** 规模化后约 $2M/月

---

### 5.2 竞争护城河分析

| 防御类型 | 强度 | 持久性 |
|--------------|----------|--------------|
| **网络效应** | 用户越多 = 平台支持越多 = 越强 | 高 |
| **数据护城河** | 导出 50+ 平台数据 = 巨大的切换成本 | 非常高 |
| **切换成本** | 一旦处处集成，离开 = 痛苦 | 非常高 |
| **集成深度** | 浏览器扩展 + 移动端 + API = 难以复制 | 高 |
| **平台关系** | 与 Steam/Xbox 等的独家合作 | 中 |
| **品牌信任** | 安全优先、用户拥有数据 = 隐私声誉 | 中 |
| **加密/托管** | 用户控制密钥 = 对监管友好 | 高 |
| **合规** | SOC2、GDPR、隐私认证 = 企业销售 | 高 |

**最薄弱环节：** 仅做 prompt 的服务（可被复制，无锁定）

**最牢固环节：** 全栈云 + 平台集成 + 浏览器/移动客户端

---

### 5.3 客户细分

| 细分 | 价值主张 | 定价敏感度 | 功能 |
|----------|-------------------|--------------------|------------|
| **个人** | 跨应用的便携个性 | 低 | 免费增值、基础同步 |
| **创作者/网红** | 处处一致的品牌声音 | 中 | Pro 功能、自定义域名 |
| **玩家** | 跨平台身份 + 数据 | 中 | 游戏集成、成就 |
| **专业人士** | 跨工具的工作个性 | 高 | 企业版、安全、验证 |
| **开发者** | API 访问 + 多画像 | 高 | API 分层、webhook |
| **企业/团队** | 共享个性、管理控制 | 低 | 定制定价、SLA |

---

## 第 6 部分：实施路线图

### 第一阶段：基础（第 1-3 个月）✅ 已存在

**目标：** 把 Idiomark 确立为 AI 个性标准

| 功能 | 状态 | 负责方 |
|---------|----------|--------|
| 核心 schema（V1） | ✅ 完成 | @idiomark/core |
| V2 实验维度 | ✅ 完成 | @idiomark/core |
| 提取引擎 | ✅ 完成 | @idiomark/core |
| Prompt 模板 | ✅ 专有 | @idiomark/core |
| Adapter 框架 | ✅ 完成 | @idiomark/core |
| CLI 工具 | ✅ 完成 | @idiomark/cli |
| Web 应用 | ✅ MVP | web/ |
| 基础 adapter | ✅ 完成 5 个 | adapters/* |
| 赏金系统 | ✅ 就绪 | bounties.yaml |
| BUSL 1.1 许可 | ✅ 已应用 | LICENSE |

**已达成 KPI：**
- 创建的 Idiomark 文件：N/A
- CLI 下载量：N/A
- Web 应用用户：N/A
- 社区 adapter：N/A

---

### 第二阶段：云与同步（第 4-6 个月）🚧 下一步

**目标：** 成为"个性的 1Password" - 云同步 + 处处可用

| 功能 | 优先级 | 工作量 | 依赖 |
|---------|----------|----------|----------------|
| **云存储 API** | P0 | 8 周 | - 数据库设计 |
| | | | - 加密（Libsodium） |
| | | | - 文件版本管理 |
| | | | - S3 集成 |
| **用户账号系统** | P0 | 6 周 | - OAuth（GitHub、Google） |
| | | | - 邮箱/密码认证 |
| | | | - 2FA（TOTP） |
| **实时同步服务** | P0 | 6 周 | - WebSocket 服务器 |
| | | | - 冲突解决 |
| | | | - 设备管理 |
| **浏览器扩展** | P0 | 4 周 | - Chrome + Firefox |
| | | | - 平台检测 |
| | | | - Prompt 注入 |
| **移动 SDK** | P1 | 10 周 | - iOS（Swift） |
| | | | - Android（Kotlin） |
| **版本历史** | P1 | 4 周 | - Git 式版本管理 |
| | | | - Diff 查看器 |
| | | | - 回滚 |

**交付物：**
- 用户可以把 Idiomark 文件存储在加密云端
- 跨所有设备同步
- 浏览器扩展自动向 ChatGPT、Claude 等注入个性
- 移动应用可以访问并使用 Idiomark 文件

**KPI：**
- 活跃用户：1,000
- 存储的 Idiomark 文件：5,000
- 每月同步事件：100K
- 浏览器扩展安装量：10K

---

### 第三阶段：平台集成（第 7-12 个月）🚧 计划中

**目标：** 与主要平台集成以验证身份并拉取数据

| 类别 | 平台 | 优先级 | API 类型 | 工作量 |
|----------|----------|----------|-----------|----------|
| **游戏 - 主流** | Steam | P0 | OAuth + Web API | 4 周 |
| | Xbox | P0 | Xbox Live API | 4 周 |
| | PlayStation | P0 | PSN API | 6 周（限流） |
| | Epic Games | P1 | Epic Games API | 3 周 |
| **游戏 - 小众** | Nintendo Switch | P2 | 手动输入 | 2 周 |
| | VRChat | P2 | 日志解析 | 3 周 |
| | Roblox | P2 | 画像抓取 | 3 周 |
| **社交** | Reddit | P0 | OAuth + API | 3 周 |
| | Discord | P0 | OAuth + Bot API | 4 周 |
| | Mastodon | P2 | OAuth + API | 2 周 |
| | Bluesky | P2 | AT Protocol | 2 周 |
| **职业** | LinkedIn | P1 | OAuth + API | 6 周 |
| | GitLab | P2 | OAuth + API | 3 周 |

**交付物：**
- 10+ 个带身份验证的平台 adapter
- 每个平台的 OAuth 流程
- 数据导入：成就、好友、帖子等
- "验证我的 Steam ID"功能
- "从 Xbox 同步成就"功能

**KPI：**
- 已集成平台：15
- 每日身份验证：5K
- 数据导入：50K

---

### 第四阶段：高级功能（第 13-18 个月）🚧 未来

**目标：** 企业功能与网络效应

| 功能 | 优先级 | 工作量 | 描述 |
|----------|----------|----------|--------------|
| **团队** | P0 | 6 周 | 共享个性、管理控制 |
| **细粒度访问** | P0 | 4 周 | 按类别的选择性披露 |
| **API 密钥管理** | P0 | 4 周 | 用户自带 LLM 密钥 |
| **Web3/DID 集成** | P1 | 6 周 | 去中心化身份、Ethereum |
| **高级加密** | P0 | 4 周 | 客户端加密、密钥轮换 |
| **合规中心** | P1 | 8 周 | SOC2 报告、GDPR 导出、审计日志 |
| **身份市场** | P2 | 8 周 | 用户出售/购买已验证身份 |
| **分析仪表盘** | P1 | 6 周 | 使用洞察、A/B 测试 |
| **个性 A/B 测试** | P2 | 4 周 | 测试不同的 prompt 变体 |

**KPI：**
- 企业合同：50
- API 营收：$200K/月
- 合规就绪：是
- 市场交易：1K

---

## 第 7 部分：风险分析

### 技术风险

| 风险 | 概率 | 影响 | 缓解措施 |
|-------|--------------|--------|--------------|
| **平台 API 速率限制** | 高 | 中 | 遵守限制、缓存、退避 |
| **平台变更/破坏** | 中 | 高 | 降级策略、每平台多个 adapter |
| **LLM 数据质量** | 中 | 中 | 校验、用户反馈闭环 |
| **实时同步的可扩展性** | 中 | 高 | 正确的 WebSocket 架构、消息队列 |
| **加密密钥丢失** | 低 | 严重 | 恢复密钥、社交恢复、硬件密钥 |
| **浏览器扩展商店审核** | 中 | 中 | 遵循准则、保持透明、备选分发渠道 |
| **平台 ToS 违规** | 中 | 高 | 尊重 ToS、限流、用户同意 |
| **身份伪造** | 低 | 中 | 密码学验证、平台验证 |

---

### 商业风险

| 风险 | 概率 | 影响 | 缓解措施 |
|-------|--------------|--------|--------------|
| **大厂入场** | 中 | 高 | 快速行动、确立品牌、建立合作 |
| **开源替代品** | 中 | 高 | 更优 UX、品牌信任、先发优势 |
| **"Idiomark"在无我们参与下成为标准** | 低 | 严重 | 快速创新、品牌投入、可能的专利 |
| **锁定前的用户流失** | 高 | 中 | 免费层价值、快速集成 |
| **监管变化** | 低 | 中 | 合规监测、法律评审 |
| **数据泄露** | 低 | 严重 | 加密、审计日志、漏洞赏金、事件响应 |
| **平台下架** | 中 | 中 | 平台多样化、导出功能 |

---

### 竞争风险

| 竞争对手 | 威胁级别 | 场景 |
|-------------|--------------|-----------|
| **Google** | 高 | 推出"Google Profile"作为 AI 个性层 |
| **1Password/Bitwarden** | 中 | 增加"个性画像"功能 |
| **OpenAI/Claude** | 高 | 产品内置原生个性功能 |
| **瞄准身份的初创公司** | 中 | 更好的 UX、更聚焦的产品 |
| **平台自研方案** | 低 | Steam/Xbox 等自建身份体系 |

---

## 第 8 部分：成功指标

### 产品 KPI

| 指标 | 目标（6 个月） | 目标（12 个月） | 目标（18 个月） |
|---------|----------------|----------------|------------------|
| **活跃用户** | 10,000 | 50,000 | 250,000 |
| **创建的 Idiomark 文件** | 50,000 | 250,000 | 1M+ |
| **云存储用户** | 2,000 | 15,000 | 100,000 |
| **高级订阅者** | 500 | 5,000 | 50,000 |
| **企业合同** | 10 | 50 | 200 |
| **平台集成** | 10 | 20 | 50+ |
| **浏览器扩展安装量** | 5,000 | 50,000 | 200,000 |
| **移动应用下载量** | 2,000 | 25,000 | 100,000 |
| **API 调用/日** | 100K | 1M | 5M |
| **月度 ARR** | $50K | $500K | $2M+ |

### 互动 KPI

| 指标 | 目标 |
|---------|----------|
| **周活跃用户** | 40%+ |
| **每周同步文件** | 每用户 3+ |
| **活跃的平台集成** | 80%+ |
| **浏览器扩展留存（D7）** | 70%+ |
| **NPS 分数** | 50+ |
| **首次价值时间** | < 5 分钟 |

---

## 第 9 部分：上市策略

### 发布定位

**主信息：** "你的数字身份，可移植且私密"

**次级信息：**
- 对玩家："你的成就、你的好友、你的个性 - 处处随行"
- 对创作者："在你创作的每个平台上保持一致的声音"
- 对专业人士："你的工作风格，在你使用的每个工具里"

**反向定位：**
- ❌ 不是又一个 AI 工具
- ❌ 不只是 prompt 工程库
- ❌ 不只是开发者 SDK
- ✅ 而是"缺失的互联网身份层"

### 发布渠道

| 渠道 | 策略 | 预算 |
|----------|----------|----------|
| **Product Hunt** | 首日发布，精致演示 | $0 |
| **Hacker News** | "Show Idiomark: the missing identity protocol" | $0 |
| **Reddit** | r/digitalidentity、开发者论坛、游戏版块 | $0 |
| **Discord/Twitter** | 自然增长、开发者社区 | 内容创作 |
| **YouTube** | 教程系列、"Idiomark for X game" | 内容创作 |
| **游戏论坛** | ResetEra、NeoGAF 等 - 交叉推广 | 社区互动 |

### 初期目标市场

| 细分 | 切入点 | 钩子 |
|----------|--------------|------|
| **AI 重度用户** | "用你的个性获得更好的 ChatGPT 回答" | CLI 工具 |
| **PC 玩家** | "跨平台成就 + 基于个性的匹配" | 游戏 adapter |
| **内容创作者** | "跨平台保持一致的品牌声音" | Web 应用 + 浏览器扩展 |
| **隐私倡导者** | "你拥有自己的数据，静态加密" | 安全定位 |
| **开发者** | "5 分钟为你的应用加入个性注入" | SDK + 文档 |

---

## 第 10 部分：待定的关键技术决策

### 决策 1：密码学技术栈

| 要求 | 选项 A | 选项 B | 建议 |
|-------------|-----------|-----------|----------------|
| **文件签名** | Ed25519（Libsodium） | PGP/RSA | **选项 A** - 更快、更现代 |
| **密钥管理** | 仅用户密钥 | 社交恢复 | **选项 A** - 更简单、更私密 |
| **加密** | ChaCha20-Poly1305 | AES-256-GCM | **选项 A** - 性能更好 |
| **验证** | ZK 证明 | 签名 | **选项 A** - 更简单、更快 |

### 决策 2：Idiomark 文件的数据库

| 要求 | PostgreSQL | MongoDB | DynamoDB | 建议 |
|-------------|------------|----------|-----------|----------------|
| **Schema 灵活性** | 高 | 高 | 高 | **PostgreSQL** - JSONB、关系型 |
| **查询模式** | 结构化 | 文档 | 文档 | **PostgreSQL** - ACID 事务 |
| **扩展性** | 垂直 | 水平 | 水平 | **PostgreSQL** - 大规模验证过 |
| **版本管理** | 触发器 | 手动 | 触发器 | **PostgreSQL** - 原生支持 |
| **规模化成本** | $$ | $$$ | $$ | **PostgreSQL** - 性价比更好 |

### 决策 3：同步架构

| 路线 | 优点 | 缺点 | 建议 |
|-----------|-------|--------|----------------|
| **WebSocket 实时** | 即时更新 | 复杂 | **混合** - 活跃时用 WS，省电时轮询 |
| **基于 CRDT 的同步** | 无冲突 | 隐私问题 | 基于文档以保隐私 |
| **中心化 EKV** | 简单 | 单点故障 | **分布式** - 本地优先 + 云备份 |

### 决策 4：变现触发点

| 模式 | 优点 | 缺点 | 建议 |
|---------|-------|--------|----------------|
| **带硬限额的免费增值** | 清晰的升级路径 | 用户痛苦 | **软限额** - 降级但仍可用 |
| **按用量计费** | 用多少付多少 | 计费复杂 | **分层定价** - 简单的层级 |
| **按席位计费** | 营收可预测 | 不适合个人 | **B2B + B2C** - 独立产品 |
| **免费 + API 密钥** | 病毒式增长 | 营收流失 | **免费增值 + API** - 平衡增长与营收 |

---

## 第 11 部分：前 90 天 - 执行计划

### 第 1 个月：基础

**第 1-2 周：**
- [ ] 定稿扩展的 Idiomark schema（身份声明、验证、访问控制）
- [ ] 设计身份存储的数据库 schema
- [ ] 搭建开发环境（dev、staging、prod）
- [ ] 创建设计系统（Figma）
- [ ] 搭建项目管理工具（Linear/Jira）
- [ ] 定义安全策略（加密标准、密钥轮换）
- [ ] 起草隐私政策与服务条款

**第 3-4 周：**
- [ ] 实现加密层（Libsodium 封装）
- [ ] 构建用户认证系统（OAuth + 邮箱/密码）
- [ ] 创建 Idiomark 文件存储 API（CRUD + 版本管理）
- [ ] 实现基础同步服务（基于轮询的 MVP）
- [ ] 搭建 CI/CD 流水线
- [ ] 创建监控与告警（Sentry、Datadog）
- [ ] 编写 API 文档（OpenAPI/Swagger）

### 第 2 个月：MVP 云服务

**第 5-6 周：**
- [ ] 构建带静态加密的文件存储服务
- [ ] 实现文件版本管理与历史
- [ ] 创建共享功能（公开画像、分享链接）
- [ ] 构建同步服务（设备注册、推送更新）
- [ ] 实现实时同步的 WebSocket
- [ ] 创建冲突解决系统
- [ ] 构建用户账号管理的管理后台

**第 7-8 周：**
- [ ] 实现身份声明系统（游戏、社交、职业）
- [ ] 创建验证服务（平台 API 集成）
- [ ] 构建平台专属的 prompt adapter（ChatGPT、Claude 等）
- [ ] 实现访问控制（团队、细粒度权限）
- [ ] 创建 API 限流与节流
- [ ] 搭建计费集成（Stripe）
- [ ] 构建分析与使用追踪

### 第 3 个月：平台集成

**第 9-10 周：**
- [ ] Steam adapter（OAuth + 画像 + 成就导入）
- [ ] Xbox adapter（Xbox Live API + gamertag 验证）
- [ ] PlayStation adapter（PSN API + 奖杯同步）
- [ ] Reddit adapter（OAuth + 帖子历史导入）
- [ ] Discord adapter（OAuth + 账号验证）

**第 11-12 周：**
- [ ] 初版浏览器扩展（Chrome + Firefox）
- [ ] 移动 SDK（iOS + Android）- MVP
- [ ] 私测发布（100 名用户）

### 第 4-6 个月：增长与打磨

**持续进行：**
- [ ] 把 beta 反馈融入产品
- [ ] 性能优化与负载测试
- [ ] 安全审计（第三方或内部）
- [ ] 合规评审（GDPR、CCPA、数据保护）
- [ ] 公开发布（Product Hunt、HN 等）
- [ ] 内容营销（博客、教程、演示）
- [ ] 社区建设（Discord、论坛、活动）
- [ ] 合作拓展（游戏平台、AI 公司）
- [ ] 更多平台 adapter（按需求排优先级）
- [ ] 企业功能（SSO、SCIM、定制定价）

---

## 附录：关键架构决策

### A. 扩展 Schema 的设计原则

1. **向后兼容**：所有 V2 功能均为可选
2. **平台无关**：游戏身份对 Steam/Xbox 等一视同仁
3. **隐私优先**：用户数据在存储前加密
4. **用户控制**：加密密钥归用户所有
5. **可验证**：身份声明可被独立证明
6. **可移植**：可导出，不被任何厂商锁定

### B. 安全要求

1. **静态加密**：所有 Idiomark 文件在存储前加密
2. **传输加密**：所有 API 调用使用 TLS 1.3
3. **密钥管理**：客户端生成密钥，服务器永远接触不到
4. **身份验证**：尽可能使用 OAuth 2.0 + TOTP
5. **授权**：使用范围受限的令牌，而非把 API 密钥写进客户端代码
6. **审计日志**：所有数据访问均记录以供合规
7. **渗透测试**：年度安全审计、漏洞赏金计划

### C. 开发者平台优先级

**第一梯队（发布）：**
- Web 仪表盘
- REST API
- CLI 工具
- 基础 SDK（JS/TS）

**第二梯队（增长）：**
- 浏览器扩展
- 移动 SDK（原生）
- Webhook
- 高级 SDK

**第三梯队（规模化）：**
- 实时同步
- GraphQL API
- 企业 SSO
- 自定义模型
- 分析平台

---

## 总结

**愿景：** 把 Idiomark 从"AI 个性格式"转变为"通用数字身份协议"

**机遇：** 互联网身份割裂在 100+ 平台之间，没有任何统一层

**解决方案：** 一份 Idiomark 文件，包含每个平台经验证的身份声明，配以加密云存储、实时同步，以及通过浏览器扩展/移动应用/API 的无处不在的访问

**护城河：**
- 网络效应（用户越多 = 支持 Idiomark 的平台越多）
- 数据护城河（导出 50+ 平台 = 高切换成本）
- 集成深度（浏览器 + 移动 + API = 难以复制）
- 平台关系（与 Steam/Xbox 等的独家合作）
- 监管合规（企业销售需要安全性）

**下一步：** 在迭代愿景的同时执行第一至第二阶段，然后根据用户反馈与市场反应进行扩展。

---

*文档编制：Claude (Anthropic)*
*日期：2026-02-11*
*状态：草稿 - 仅供内部讨论*
