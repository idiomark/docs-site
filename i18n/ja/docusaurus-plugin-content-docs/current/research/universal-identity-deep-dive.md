# Idiomark: ユニバーサルデジタル ID 戦略

## 「すべてを統べる 1 つのファイル」 - ディープダイブと実装ロードマップ

**日付:** 2026-02-11  
**ビジョン:** Idiomark を「AI パーソナリティフォーマット」から「ユニバーサルデジタル ID レイヤー」へ変革する

---

## パート 1: 現状の棚卸し

### 今日持っているもの

| コンポーネント | ステータス | 場所 | 目的 |
|-----------|--------|----------|----------|
| **コアスキーマ** | ✅ Stable | `packages/core/src/types.ts` | Idiomark ファイル構造 |
| **V2 ディメンション** | ✅ Beta | `packages/core/src/types-v2.ts` | Big Five、言語学、認知パターン |
| **抽出エンジン** | ✅ Working | `packages/core/src/analyzer.ts` | LLM ベースのパーソナリティ抽出 |
| **プロンプト** | ✅ Proprietary | `packages/core/src/prompts.ts` | 抽出のための秘伝のタレ |
| **生成／推論** | ✅ Working | `packages/core/src/generator.ts` + `packages/inference/` | Idiomark → AI 応答の変換 |
| **プロンプトビルダー** | ✅ Working | `packages/core/src/personality-prompt.ts` | パーソナリティ → System prompt |
| **アダプターフレームワーク** | ✅ Complete | `packages/core/src/adapters/` | プラットフォーム統合 |
| **CLI ツール** | ✅ Complete | `packages/cli/` | コマンドラインインターフェース |
| **Web UI** | ✅ Working | `web/` | OAuth つき Next.js アプリ |
| **バウンティシステム** | ✅ Ready | `bounties.yaml` | コミュニティアダプター開発 |
| **SDK** | ✅ Exists | `packages/sdk/` | プログラム的アクセス |

**利用可能なパッケージ：**

- `@idiomark/core` - コア抽出＆推論
- `@idiomark/cli` - コマンドラインツール
- `@idiomark/sdk` - 開発者向け SDK
- `@idiomark/inference` - 推論サーバー
- `@idiomark/projectors` - ゲーミングプロジェクター

**構築済み／進行中のアダプター：**

- ✅ GitHub、Twitter - 完了
- 🚧 Discord、YouTube、LinkedIn、TikTok、Reddit、Medium、DEV.to、Hacker News、Twitch、WordPress、Tumblr、Pinterest、Instagram、Facebook、Slack、Telegram、Mastodon、Bluesky、Substack、Vimeo、SoundCloud
- 🚧 GitLab、Bitbucket、CodeWars、LeetCode、Steam、Epic Games、Goodreads、Letterboxd、Spotify、Yelp、TripAdvisor、Quora、Ask.fm、Discourse、phpBB、XenForo、Gmail、Outlook、DEV（開発者プラットフォーム）

---

## パート 2: ビジョン - ユニバーサル ID としての Idiomark

### 現在のポジション: 「AI パーソナリティ注入」

今日、Idiomark は次を解決します：
```
User uploads tweets/GitHub → Idiomark extracts personality → AI uses personality
```

### 拡張ビジョン: 「デジタルの正（Source of Truth）」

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

## パート 3: ギャップ分析 - 欠けているもの

### ユニバーサル ID 戦略における重大なギャップ

| カテゴリ | 欠落 | 影響 | 複雑さ |
|----------|---------|--------|--------------|
| **本人確認** | 「これは私の Steam アカウント」を証明する手段がない | HIGH |
| **プラットフォーム統合** | 100 以上のプラットフォーム、ゲーミングプラットフォームは未統合 | MEDIUM |
| **ストレージ／バックエンド** | クラウド同期なし、ユーザーアカウントなし | HIGH |
| **暗号化／セキュリティ** | 暗号化なし、キー管理なし | HIGH |
| **リアルタイム同期** | プッシュ更新なし、WebSocket レイヤーなし | MEDIUM |
| **プラットフォーム別バリアント** | プラットフォームごとの最適化プロンプトなし | LOW |
| **ID フェデレーション** | 分散型 ID なし、DID サポートなし | MEDIUM |
| **ソーシャルグラフ** | アカウントの紐付けなし、所有権の確認なし | MEDIUM |
| **バージョン管理** | 履歴なし、ロールバックなし、差分表示なし | MEDIUM |
| **アクセス制御** | 共有なし、チームなし、粒度の細かい権限なし | HIGH |
| **取り消し** | 侵害された ID を無効化する手段なし | HIGH |
| **バックアップ／リカバリー** | ID を失った場合のリカバリー機構なし | HIGH |
| **ブラウザ拡張** | Web アプリへの自動注入なし | HIGH |
| **モバイル SDK** | ネイティブモバイル統合なし | MEDIUM |

---

## パート 4: 必要な技術アーキテクチャ

### 4.1 拡張 Idiomark スキーマ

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

### 4.2 クラウドストレージアーキテクチャ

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

**主要サービス：**

| サービス | 目的 | 技術スタック |
|---------|-----------|-------------|
| **Identity Service** | ID クレームの保存、確認、署名 | Node.js + PostgreSQL |
| **Personality Service** | 拡張プロンプト、V2 抽出 | Node.js + 既存プロンプト |
| **Injection Service** | Idiomark → プラットフォーム別プロンプトの変換 | Node.js + Redis |
| **Sync Service** | デバイス間のリアルタイム更新 | WebSocket + Redis |
| **Verification Service** | プラットフォーム API 確認 | 多言語ワーカー |
| **Storage Service** | 暗号化ファイルストレージ、バージョン履歴 | S3/R2 + CDN |

---

### 4.3 ゲーミングプラットフォーム統合アーキテクチャ

**「キラーフィーチャー」 - ゲーミング ID の統一**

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

**確認戦略：**

| プラットフォーム | API 利用可否 | 確認手法 | 複雑さ |
|-----------|----------------|-------------------|--------------|
| **Steam** | ✅ Web API | OAuth + プロファイルと実績を確認する API 呼び出し | MEDIUM |
| **Xbox** | ✅ Xbox Live API | OAuth + 実績確認 | MEDIUM |
| **PlayStation** | ✅ PSN API | OAuth + トロフィー同期 | HIGH（レート制限あり） |
| **Nintendo** | ⚠️ 限定／公開 API なし | 手動のフレンドコード入力 | LOW |
| **Epic Games** | ✅ Epic Games API | OAuth + 実績確認 | MEDIUM |
| **Fortnite** | ✅ Epic API | Epic 経由（上記） | MEDIUM |
| **VRChat** | ⚠️ 公式 API なし | ログパース + ユーザー名確認 | HIGH |
| **Roblox** | ⚠️ 限定 API | ユーザー名確認 + 基本プロファイル | LOW |

**ゲーミングアダプターの優先順位：**

1. **Steam** - 最大の PC ゲーミングプラットフォーム、良好な API
2. **Xbox** - 強力な API、巨大な市場
3. **PlayStation** - プレミアム機能、トロフィー
4. **Epic Games/Fortnite** - クロスプラットフォーム、巨大なプレイヤーベース
5. **Nintendo Switch** - 現行コンソール、厄介な API
6. **VRChat** - 成長中のメタバース、ソーシャルゲーミング
7. **Roblox** - 巨大な若年層市場

---

### 4.4 ブラウザ拡張アーキテクチャ

**「パーソナリティのための 1Password」 - Web アプリへの自動注入**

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

**注入手法：**

| 対象サイト | 注入手法 | 複雑さ |
|--------------|-------------------|--------------|
| **ChatGPT** | チャット入力への MutationObserver、system メッセージの改変 | MEDIUM |
| **Claude.ai** | API ベース（利用可能な場合）または DOM 注入 | HIGH |
| **Perplexity** | ChatGPT と類似 | MEDIUM |
| **汎用サイト** | ヒューリスティックベースのテキスト展開 | LOW |

---

### 4.5 モバイル SDK アーキテクチャ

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

**プラットフォーム：**

- iOS SDK（Swift + SwiftUI）
- Android SDK（Kotlin + Jetpack Compose）

---

## パート 5: ビジネスモデル分析

### 5.1 収益ストリーム

| ストリーム | モデル | 価格 | 月額推定（ユーザー 1 万） |
|---------|----------|---------|---------------------------|
| **Freemium クラウドストレージ** | Idiomark 1 つ無償、2〜3 デバイス | $0 | $0 |
| **Premium Storage** | 無制限ファイル + デバイス + 暗号化 | $3.99 | $400K |
| **Team Storage** | 最大 10 ユーザー、共有パーソナリティ | $9.99 | $100K |
| **Enterprise Storage** | 無制限 + SSO + カスタム上限 + SLA | $49.99 | $50K |
| **Identity Verification** | プラットフォームごとの確認クレジット | 1 回あたり $0.10-0.50 | $5K |
| **高頻度同期** | リアルタイム WebSocket + 優先処理 | $1.99 | $200K |
| **プラットフォーム統合** | 企業向けホワイトラベルアダプター | プラットフォームごと $49-99 | $50K+ |
| **API アクセス** | ティアに応じて 10K〜1M コール | $9-99-99.99 | $500K |
| **コンプライアンス／セキュリティ** | セキュリティ監査、SOC2、HIPAA オプション | カスタム | $100K+ |

**総アドレス可能市場（フェーズ 1）:** スケール時に約 $2M/月

---

### 5.2 競争的堀（Moat）の分析

| 防衛タイプ | 強さ | 耐久性 |
|--------------|----------|--------------|
| **ネットワーク効果** | ユーザーが増える = プラットフォーム対応が増える = より強くなる | HIGH |
| **データの堀** | 50 以上のプラットフォームのデータをエクスポート = 巨大な切り替えコスト | VERY HIGH |
| **切り替えコスト** | 一度あらゆる場所に統合されると、離脱は痛みを伴う | VERY HIGH |
| **統合の深さ** | ブラウザ拡張 + モバイル + API = 再現が難しい | HIGH |
| **プラットフォーム関係** | Steam/Xbox などとの独占契約 | MEDIUM |
| **ブランドの信頼** | セキュリティファースト、ユーザー所有データ = プライバシーの評判 | MEDIUM |
| **暗号化／カストディ** | ユーザーがキーを管理 = 規制に優しい | HIGH |
| **コンプライアンス** | SOC2、GDPR、プライバシー認証 = エンタープライズセールス | HIGH |

**最弱のリンク:** プロンプトのみのサービス（コピー可能、ロックインなし）

**最強のリンク:** フルスタッククラウド + プラットフォーム統合 + ブラウザ／モバイルクライアント

---

### 5.3 顧客セグメンテーション

| セグメント | 価値提案 | 価格感度 | 機能 |
|----------|-------------------|--------------------|------------|
| **個人** | 自分のアプリをまたぐポータブルパーソナリティ | 低 | Freemium、基本同期 |
| **クリエイター／インフルエンサー** | どこでも一貫したブランドの声 | 中 | Pro 機能、カスタムドメイン |
| **ゲーマー** | クロスプラットフォーム ID + 統計 | 中 | ゲーミング統合、実績 |
| **プロフェッショナル** | ツールをまたぐワークスタイル | 高 | エンタープライズ、セキュリティ、確認 |
| **開発者** | API アクセス + 複数プロファイル | 高 | API ティア、Webhook |
| **エンタープライズ／チーム** | 共有パーソナリティ、管理機能 | 低 | カスタム価格、SLA |

---

## パート 6: 実装ロードマップ

### フェーズ 1: 基盤（1〜3 ヶ月）✅ EXISTING

**目標:** Idiomark を AI パーソナリティの標準として確立する

| 機能 | ステータス | オーナー |
|---------|----------|--------|
| コアスキーマ（V1） | ✅ Complete | @idiomark/core |
| V2 実験的ディメンション | ✅ Complete | @idiomark/core |
| 抽出エンジン | ✅ Complete | @idiomark/core |
| プロンプトテンプレート | ✅ Proprietary | @idiomark/core |
| アダプターフレームワーク | ✅ Complete | @idiomark/core |
| CLI ツール | ✅ Complete | @idiomark/cli |
| Web アプリ | ✅ MVP | web/ |
| 基本アダプター | ✅ 5 つ完了 | adapters/* |
| バウンティシステム | ✅ Ready | bounties.yaml |
| BUSL 1.1 ライセンス | ✅ Applied | LICENSE |

**達成された KPI：**

- 作成された Idiomark ファイル: N/A
- CLI のダウンロード数: N/A
- Web アプリユーザー: N/A
- コミュニティアダプター: N/A

---

### フェーズ 2: クラウド＆同期（4〜6 ヶ月）🚧 NEXT

**目標:** 「パーソナリティのための 1Password」になる - クラウド同期 + どこからでもアクセス

| 機能 | 優先度 | 工数 | 依存関係 |
|---------|----------|----------|----------------|
| **クラウドストレージ API** | P0 | 8 週間 | - データベース設計 |
| | | | - 暗号化（Libsodium） |
| | | | - ファイルバージョニング |
| | | | - S3 統合 |
| **ユーザーアカウントシステム** | P0 | 6 週間 | - OAuth（GitHub、Google） |
| | | | - メール／パスワード認証 |
| | | | - 2FA（TOTP） |
| **リアルタイム同期サービス** | P0 | 6 週間 | - WebSocket サーバー |
| | | | - 競合解決 |
| | | | - デバイス管理 |
| **ブラウザ拡張** | P0 | 4 週間 | - Chrome + Firefox |
| | | | - プラットフォーム検知 |
| | | | - プロンプト注入 |
| **モバイル SDK** | P1 | 10 週間 | - iOS（Swift） |
| | | | - Android（Kotlin） |
| **バージョン履歴** | P1 | 4 週間 | - Git スタイルのバージョニング |
| | | | - 差分ビューア |
| | | | - ロールバック |

**成果物：**

- ユーザーは Idiomark ファイルを暗号化クラウドに保存できる
- すべてのデバイスをまたいで同期される
- ブラウザ拡張が ChatGPT、Claude などへ自動注入する
- モバイルアプリが Idiomark ファイルにアクセスし利用できる

**KPI：**

- アクティブユーザー: 1,000
- 保存された Idiomark ファイル: 5,000
- 同期イベント／月: 100K
- ブラウザ拡張のインストール: 10K

---

### フェーズ 3: プラットフォーム統合（7〜12 ヶ月）🚧 PLANNED

**目標:** 主要プラットフォームと統合し、ID を確認しデータを取得する

| カテゴリ | プラットフォーム | 優先度 | API タイプ | 工数 |
|----------|----------|----------|-----------|----------|
| **ゲーミング - 主要** | Steam | P0 | OAuth + Web API | 4 週間 |
| | Xbox | P0 | Xbox Live API | 4 週間 |
| | PlayStation | P0 | PSN API | 6 週間（レート制限あり） |
| | Epic Games | P1 | Epic Games API | 3 週間 |
| **ゲーミング - ニッチ** | Nintendo Switch | P2 | 手動入力 | 2 週間 |
| | VRChat | P2 | ログパース | 3 週間 |
| | Roblox | P2 | プロファイルスクレイピング | 3 週間 |
| **ソーシャル** | Reddit | P0 | OAuth + API | 3 週間 |
| | Discord | P0 | OAuth + Bot API | 4 週間 |
| | Mastodon | P2 | OAuth + API | 2 週間 |
| | Bluesky | P2 | AT Protocol | 2 週間 |
| **プロフェッショナル** | LinkedIn | P1 | OAuth + API | 6 週間 |
| | GitLab | P2 | OAuth + API | 3 週間 |

**成果物：**

- 本人確認つき 10 以上のプラットフォームアダプター
- 各プラットフォームの OAuth フロー
- データインポート: 実績、フレンド、投稿など
- 「自分の Steam ID を確認」機能
- 「Xbox から実績を同期」機能

**KPI：**

- 統合されたプラットフォーム: 15
- ID 確認／日: 5K
- データインポート: 50K

---

### フェーズ 4: 高度な機能（13〜18 ヶ月）🚧 FUTURE

**目標:** エンタープライズ機能とネットワーク効果

| 機能 | 優先度 | 工数 | 説明 |
|----------|----------|----------|--------------|
| **Teams** | P0 | 6 週間 | 共有パーソナリティ、管理コントロール |
| **粒度の細かいアクセス** | P0 | 4 週間 | カテゴリ別の選択的開示 |
| **API キー管理** | P0 | 4 週間 | ユーザーが自分の LLM キーを持ち込む |
| **Web3/DID 統合** | P1 | 6 週間 | 分散型 ID、Ethereum/Ethereum |
| **高度な暗号化** | P0 | 4 週間 | クライアントサイド暗号化、キーローテーション |
| **コンプライアンスセンター** | P1 | 8 週間 | SOC2 レポート、GDPR エクスポート、監査ログ |
| **ID マーケットプレイス** | P2 | 8 週間 | ユーザーが検証済み ID を売買 |
| **アナリティクスダッシュボード** | P1 | 6 週間 | 利用インサイト、A/B テスト |
| **パーソナリティの A/B テスト** | P2 | 4 週間 | 異なるプロンプトバリアントのテスト |

**KPI：**

- エンタープライズ契約: 50
- API 収益: $200K/月
- コンプライアンス対応: YES
- マーケットプレイス取引: 1K

---

## パート 7: リスク分析

### 技術リスク

| リスク | 確率 | 影響 | 緩和策 |
|-------|--------------|--------|--------------|
| **プラットフォーム API のレート制限** | HIGH | 中 | 制限の尊重、キャッシング、バックオフ |
| **プラットフォームの変更／破損** | MEDIUM | 高 | フォールバック戦略、プラットフォームごとの複数アダプター |
| **LLM からのデータ品質** | MEDIUM | 中 | 検証、ユーザーフィードバックループ |
| **リアルタイム同期のスケーラビリティ** | MEDIUM | 高 | 適切な WebSocket アーキテクチャ、メッセージキュー |
| **暗号化キーの紛失** | LOW | 重大 | リカバリーキー、ソーシャルリカバリー、ハードウェアキー |
| **ブラウザ拡張ストアの承認** | MEDIUM | 中 | ガイドラインの遵守、透明性、代替配布 |
| **プラットフォーム ToS 違反** | MEDIUM | 高 | ToS の尊重、レート制限、ユーザー同意 |
| **ID スプーフィング** | LOW | 中 | 暗号学的検証、プラットフォーム確認 |

---

### ビジネスリスク

| リスク | 確率 | 影響 | 緩和策 |
|-------|--------------|--------|--------------|
| **大手テックの市場参入** | MEDIUM | 高 | 迅速な動き、ブランド確立、提携 |
| **オープンソースの代替** | MEDIUM | 高 | 優れた UX、ブランドの信頼、先行者利益 |
| **「Idiomark」が私たちなしで標準化される** | LOW | 重大 | 迅速なイノベーション、ブランド投資、可能なら特許 |
| **ロックイン前のユーザー離脱** | HIGH | 中 | 無償ティアの価値、迅速な統合 |
| **規制の変更** | LOW | 中 | コンプライアンス監視、法務レビュー |
| **データ侵害** | LOW | 重大 | 暗号化、監査ロギング、バグバウンティ、インシデント対応 |
| **プラットフォームからの削除** | MEDIUM | 中 | プラットフォームの分散、エクスポート機能 |

---

### 競合リスク

| 競合 | 脅威レベル | シナリオ |
|-------------|--------------|-----------|
| **Google** | HIGH | AI パーソナリティレイヤーとして「Google Profile」をローンチ |
| **1Password/Bitwarden** | MEDIUM | 「パーソナリティプロファイル」機能の追加 |
| **OpenAI/Claude** | HIGH | 自社プロダクト内のネイティブパーソナリティ機能 |
| **ID を狙うスタートアップ** | MEDIUM | より良い UX、焦点の絞られたプロダクト |
| **プラットフォーム内製ソリューション** | LOW | Steam/Xbox などが独自の ID システムを構築 |

---

## パート 8: 成功指標

### プロダクト KPI

| メトリクス | 目標（6 ヶ月） | 目標（12 ヶ月） | 目標（18 ヶ月） |
|---------|----------------|----------------|------------------|
| **アクティブユーザー** | 10,000 | 50,000 | 250,000 |
| **作成された Idiomark ファイル** | 50,000 | 250,000 | 1M+ |
| **クラウドストレージユーザー** | 2,000 | 15,000 | 100,000 |
| **プレミアム購読者** | 500 | 5,000 | 50,000 |
| **エンタープライズ契約** | 10 | 50 | 200 |
| **プラットフォーム統合** | 10 | 20 | 50+ |
| **ブラウザ拡張インストール** | 5,000 | 50,000 | 200,000 |
| **モバイルアプリダウンロード** | 2,000 | 25,000 | 100,000 |
| **API コール／日** | 100K | 1M | 5M |
| **月次 ARR** | $50K | $500K | $2M+ |

### エンゲージメント KPI

| メトリクス | 目標 |
|---------|----------|
| **週次アクティブユーザー** | 40%+ |
| **同期されたファイル／週** | ユーザーあたり 3+ |
| **アクティブなプラットフォーム統合** | 80%+ |
| **ブラウザ拡張リテンション（D7）** | 70%+ |
| **NPS スコア** | 50+ |
| **初回価値までの時間** | 5 分未満 |

---

## パート 9: Go-to-Market 戦略

### ローンチポジショニング

**主要メッセージ:** 「あなたのデジタル ID を、ポータブルに、プライベートに」

**二次メッセージ：**

- ゲーマー向け: 「あなたの実績、フレンド、パーソナリティ - プレイするどこへでも」
- クリエイター向け: 「創作するすべてのプラットフォームで一貫した声」
- プロフェッショナル向け: 「使うすべてのツールで、あなたのワークスタイルを」

**アンチポジショニング：**

- ❌ ただの別の AI ツールではない
- ❌ ただのプロンプトエンジニアリングライブラリではない
- ❌ ただの開発者 SDK ではない
- ✅ 「欠けていたインターネット ID レイヤー」である

### ローンチチャンネル

| チャンネル | 戦略 | 予算 |
|----------|----------|----------|
| **Product Hunt** | 初日ローンチ、磨き上げられたデモ | $0 |
| **Hacker News** | "Show Idiomark: the missing identity protocol" | $0 |
| **Reddit** | r/digitalidentity、開発者フォーラム、ゲーミングサブレディット | $0 |
| **Discord/Twitter** | オーガニック成長、開発者コミュニティ | コンテンツ制作 |
| **YouTube** | チュートリアルシリーズ、「Idiomark for X game」 | コンテンツ制作 |
| **ゲーミングフォーラム** | ResetEra、NeoGAF など - クロスプロモーション | コミュニティエンゲージメント |

### 初期ターゲット市場

| セグメント | 参入ポイント | フック |
|----------|--------------|------|
| **AI パワーユーザー** | 「あなたのパーソナリティで、より良い ChatGPT 応答を」 | CLI ツール |
| **PC ゲーマー** | 「クロスプラットフォーム実績 + パーソナリティベースのマッチメイキング」 | ゲーミングアダプター |
| **コンテンツクリエイター** | 「プラットフォームをまたぐ一貫したブランドの声」 | Web アプリ + ブラウザ拡張 |
| **プライバシー擁護者** | 「あなたがデータを所有、保存時に暗号化」 | セキュリティポジショニング |
| **開発者** | 「5 分でアプリにパーソナリティ注入を追加」 | SDK + ドキュメント |

---

## パート 10: 決定が必要な重要な技術事項

### 決定 1: 暗号スタック

| 要件 | オプション A | オプション B | 推奨 |
|-------------|-----------|-----------|----------------|
| **ファイル署名** | Ed25519（Libsodium） | PGP/RSA | **オプション A** - より高速でモダン |
| **キー管理** | ユーザーキーのみ | ソーシャルリカバリー | **オプション A** - よりシンプルでプライベート |
| **暗号化** | ChaCha20-Poly1305 | AES-256-GCM | **オプション A** - より良いパフォーマンス |
| **検証** | ZK 証明 | 署名 | **オプション A** - よりシンプルで高速 |

### 決定 2: Idiomark ファイルのデータベース

| 要件 | PostgreSQL | MongoDB | DynamoDB | 推奨 |
|-------------|------------|----------|-----------|----------------|
| **スキーマの柔軟性** | HIGH | HIGH | HIGH | **PostgreSQL** - JSONB、リレーショナル |
| **クエリパターン** | 構造化 | ドキュメント | ドキュメント | **PostgreSQL** - ACID トランザクション |
| **スケーリング** | 垂直 | 水平 | 水平 | **PostgreSQL** - スケールで実証済み |
| **バージョニング** | トリガー | 手動 | トリガー | **PostgreSQL** - ネイティブ |
| **スケール時のコスト** | $$ | $$$ | $$ | **PostgreSQL** - より良い費用対効果 |

### 決定 3: 同期アーキテクチャ

| アプローチ | 利点 | 欠点 | 推奨 |
|-----------|-------|--------|----------------|
| **WebSocket リアルタイム** | 即時更新 | 複雑 | **ハイブリッド** - アクティブ時は WS、バッテリー配慮時はポーリング |
| **CRDT ベースの同期** | 競合なし | プライバシーの問題 | プライバシーのためドキュメントベース |
| **中央集権 EKV** | シンプル | 単一障害点 | **分散型** - クラウドバックアップつきローカルファースト |

### 決定 4: 収益化トリガー

| モデル | 利点 | 欠点 | 推奨 |
|---------|-------|--------|----------------|
| **ハードリミットつき Freemium** | 明確なアップグレードパス | ユーザーの苦痛 | **ソフトリミット** - 劣化するが使える |
| **従量課金** | 使った分だけ支払い | 複雑な請求 | **ティア制価格** - シンプルなティア |
| **シート単位課金** | 予測可能な収益 | 個人に合わない | **B2B + B2C** - 別プロダクト |
| **無償 + API キー** | バイラル成長 | 収益漏れ | **Freemium + API** - 成長と収益のバランス |

---

## パート 11: 最初の 90 日 - 実行計画

### 1 ヶ月目: 基盤

**第 1〜2 週：**

- [ ] 拡張 Idiomark スキーマの確定（ID クレーム、確認、アクセス制御）
- [ ] ID ストレージのためのデータベーススキーマ設計
- [ ] 開発環境のセットアップ（dev、staging、prod）
- [ ] デザインシステムの作成（Figma）
- [ ] プロジェクト管理ツールのセットアップ（Linear/Jira）
- [ ] セキュリティポリシーの定義（暗号標準、キーローテーション）
- [ ] プライバシーポリシーと利用規約のドラフト

**第 3〜4 週：**

- [ ] 暗号化レイヤーの実装（Libsodium ラッパー）
- [ ] ユーザー認証システムの構築（OAuth + メール／パスワード）
- [ ] Idiomark ファイルストレージ API の作成（CRUD + バージョニング）
- [ ] 基本同期サービスの実装（ポーリングベースの MVP）
- [ ] CI/CD パイプラインのセットアップ
- [ ] モニタリングとアラートの作成（Sentry、Datadog）
- [ ] API ドキュメントの執筆（OpenAPI/Swagger）

### 2 ヶ月目: MVP クラウドサービス

**第 5〜6 週：**

- [ ] 保存時暗号化つきファイルストレージサービスの構築
- [ ] ファイルバージョニングと履歴の実装
- [ ] 共有機能の作成（公開プロファイル、共有リンク）
- [ ] 同期サービスの構築（デバイス登録、プッシュ更新）
- [ ] リアルタイム同期のための WebSocket 実装
- [ ] 競合解決システムの作成
- [ ] ユーザーアカウント管理用管理ダッシュボードの構築

**第 7〜8 週：**

- [ ] ID クレームシステムの実装（ゲーミング、ソーシャル、プロフェッショナル）
- [ ] 確認サービスの作成（プラットフォーム API 統合）
- [ ] プラットフォーム別プロンプトアダプターの構築（ChatGPT、Claude など）
- [ ] アクセス制御の実装（チーム、粒度の細かい権限）
- [ ] API レート制限とスロットリングの作成
- [ ] 請求統合のセットアップ（Stripe）
- [ ] アナリティクスと利用トラッキングの構築

### 3 ヶ月目: プラットフォーム統合

**第 9〜10 週：**

- [ ] Steam アダプター（OAuth + プロファイル + 実績インポート）
- [ ] Xbox アダプター（Xbox Live API + ゲーマータグ確認）
- [ ] PlayStation アダプター（PSN API + トロフィー同期）
- [ ] Reddit アダプター（OAuth + 投稿履歴インポート）
- [ ] Discord アダプター（OAuth + アカウント確認）

**第 11〜12 週：**

- [ ] 初期ブラウザ拡張（Chrome + Firefox）
- [ ] モバイル SDK（iOS + Android）- MVP
- [ ] プライベートベータでのローンチ（100 ユーザー）

### 4〜6 ヶ月目: 成長と仕上げ

**継続：**

- [ ] ベータフィードバックのプロダクトへの統合
- [ ] パフォーマンス最適化と負荷テスト
- [ ] セキュリティ監査（サードパーティまたは内部）
- [ ] コンプライアンスレビュー（GDPR、CCPA、データ保護）
- [ ] 公開ローンチ（Product Hunt、HN など）
- [ ] コンテンツマーケティング（ブログ記事、チュートリアル、デモ）
- [ ] コミュニティ構築（Discord、フォーラム、イベント）
- [ ] 提携アウトリーチ（ゲーミングプラットフォーム、AI 企業）
- [ ] 追加プラットフォームアダプター（需要による優先順位付け）
- [ ] エンタープライズ機能（SSO、SCIM、カスタム価格）

---

## 付録: 主要なアーキテクチャ決定

### A. 拡張スキーマの設計原則

1. **後方互換**: すべての V2 機能はオプション
2. **プラットフォーム非依存**: ゲーミング ID は Steam/Xbox などに等しく対応
3. **プライバシーファースト**: ユーザーデータは保存前に暗号化
4. **ユーザー管理**: ユーザーが暗号化キーを所有
5. **検証可能**: ID クレームは独立に証明できる
6. **ポータブル**: エクスポート可能、どのベンダーにも固定されない

### B. セキュリティ要件

1. **保存時の暗号化**: すべての Idiomark ファイルは保存前に暗号化
2. **転送時の暗号化**: すべての API 呼び出しに TLS 1.3
3. **キー管理**: クライアントサイドのキー生成、サーバーはキーを一切見ない
4. **認証**: 可能な限り OAuth 2.0 + TOTP
5. **認可**: クライアントコード内の API キーではなく、スコープ化されたトークン
6. **監査ロギング**: すべてのデータアクセスをコンプライアンスのために記録
7. **ペネトレーションテスト**: 年次セキュリティ監査、バグバウンティプログラム

### C. 開発者プラットフォームの優先順位

**ティア 1（ローンチ）：**

- Web ダッシュボード
- REST API
- CLI ツール
- 基本 SDK（JS/TS）

**ティア 2（成長）：**

- ブラウザ拡張
- モバイル SDK（ネイティブ）
- Webhook
- 高度な SDK

**ティア 3（スケール）：**

- リアルタイム同期
- GraphQL API
- エンタープライズ SSO
- カスタムモデル
- アナリティクスプラットフォーム

---

## サマリー

**ビジョン:** Idiomark を「AI パーソナリティフォーマット」から「ユニバーサルデジタル ID プロトコル」へ変革する

**機会:** インターネット ID は 100 以上のプラットフォームに分断されており、統一レイヤーが存在しない

**ソリューション:** すべてのプラットフォームの検証済み ID クレームを含み、暗号化クラウドストレージ、リアルタイム同期、ブラウザ拡張／モバイルアプリ／API による遍歴的アクセスを備えた 1 つの Idiomark ファイル

**堀（Moat）:**

- ネットワーク効果（ユーザーが増える = より多くのプラットフォームが Idiomark をサポート）
- データの堀（50 以上のプラットフォームのエクスポート = 高い切り替えコスト）
- 統合の深さ（ブラウザ + モバイル + API = 再現が難しい）
- プラットフォーム関係（Steam/Xbox などとの独占契約）
- 規制コンプライアンス（エンタープライズセールスにはセキュリティが必要）

**次のステップ:** ビジョンを反復しながらフェーズ 1〜2 を実行し、その後ユーザーフィードバックと市場の反応に基づいて拡張する。

---

*ドキュメント作成: Claude (Anthropic)  
日付: 2026-02-11  
ステータス: DRAFT - 内部議論専用*
