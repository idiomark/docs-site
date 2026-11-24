# Idiomark ホワイトペーパー
## Idiomark v1.0

**ステータス**: Living Document | **バージョン**: 1.1.0 | **日付**: 2026 年 2 月

*このホワイトペーパーは Idiomark のビジョンと技術仕様を提示します。現在の実装状況と詳細なマイルストーンについては、[ロードマップ](/roadmap)を参照してください。*

---

## 概要(アブストラクト)

**Intelligent Interoperability** とは、AI システムがプラットフォームのロックインなしに、プラットフォームをまたいでパーソナリティや行動データを交換・解釈・活用できる能力のことです。これはアイデンティティ(自分が誰であるか)とアプリケーション(自分が何をするか)の間に位置し、「Cheers 効果」 — 行く先どこでも、すべてがあなたを知っている状態 — を実現します。ただし、データをウォールドガーデンに差し出すことはありません。

Idiomark は Intelligent Interoperability の **リファレンス実装** です — 人間のパーソナリティとコミュニケーションスタイルを構造化された機械可読形式で表現するためのオープンスタンダードです。Idiomark により、**どんな** デジタルフットプリントからでも抽出でき、**どんな** AI システムにも注入できる、永続的で持ち運べるパーソナリティプロファイルが実現します。

私たちのビジョンは **ユニバーサルパーソナリティキャプチャ** です — あらゆる人のコミュニケーションスタイルを本物そっくりに表現し、AI との対話を本人と話していることと区別できなくする能力です。Idiomark は、**無限の** プラットフォームとアプリケーションにわたってパーソナリティ特性を取得・保存・消費するための標準化されたアプローチを提供することで、AI の能力と人間のコミュニケーション期待の間に広がる断絶に取り組みます。

このドキュメントは、AI システムにおけるパーソナリティ表現の新たなスタンダードとしての Idiomark の技術仕様、アーキテクチャ、実装パターン、そして野心的なビジョンを概説するものです — 人が自己表現する **すべての** プラットフォームをサポートすることを目指しています。

---

## 目次

1. [はじめに](#1-introduction)
2. [問題提起](#2-problem-statement)
3. [ソリューションの概要](#3-solution-overview)
4. [技術仕様](#4-technical-specification)
5. [システムアーキテクチャ](#5-system-architecture)
6. [パーソナリティモデル](#6-personality-model)
7. [実装パターン](#7-implementation-patterns)
8. [セキュリティとプライバシー](#8-security-and-privacy)
9. [ユースケース](#9-use-cases)
10. [ロードマップ](#10-roadmap-toward-universal-personality-capture)
11. [結論](#11-conclusion)

---

## 1. はじめに {#1-introduction}

### 1.1 欠けているスタンダード

AI の世界には、人間とコンピュータの相互作用の多くの側面について標準が確立されています:

| ドメイン | 標準 | 目的 |
|---------|-----------|---------|
| 認証 | OAuth 2.0、OpenID Connect | アイデンティティ検証 |
| データ交換 | JSON:API、GraphQL | 構造化データ転送 |
| メッセージング | ActivityPub、Matrix | 連邦型コミュニケーション |
| 決済 | ISO 8583、EMV | 金融取引 |

**パーソナリティ表現には、それに相当する標準が存在しません。**

### 1.2 なぜパーソナリティが重要なのか

AI システムが以下に組み込まれるにつれ:
- **カスタマーサービス**: 自動サポートをまたいだブランドの一貫性
- **コンテンツ制作**: 生成物の中の本物の声
- **パーソナルアシスタント**: 親しみやすく信頼できる対話
- **ソーシャルプラットフォーム**: 没入感のあるパーソナライズされた体験

パーソナリティを表現し注入する能力は、機能ではなく基本的な要件になります。

### 1.3 Idiomark のビジョン

> **「Intelligent Interoperability のリファレンス実装」** — どんな AI システムでも本物らしくパーソナライズされた声でコミュニケーションできるようにするユニバーサルスタンダード。

AI アイデンティティのためのプロトコルスタック:

| レイヤー | プロトコル | 目的 |
|-------|----------|---------|
| **自分が誰であるか** | OAuth | アイデンティティ検証 |
| **自分が何をできるか** | MCP | ツール/アクションへのアクセス |
| **自分がどんな人であるか** | Idiomark | パーソナリティ/行動データ |

Idiomark は以下にわたるパーソナリティ注入の事実上の標準を目指します:
- AI モデルプロバイダー(OpenAI、Anthropic、Meta など)
- アプリケーションプラットフォーム(カスタマーサービス、コンテンツツール、ソーシャルアプリ)
- 開発者フレームワーク(SDK、API、ミドルウェア)

---

## 2. 問題提起 {#2-problem-statement}

### 2.1 画一的 AI の問題

現在の AI システムは、次のような特徴を持つ画一的でコーポレート的なペルソナをデフォルトとします:
- 過剰な丁寧さとぼかし表現
- 意見や立場の欠如
- セッションをまたいだ応答の一貫性のなさ
- ユーザーの好みやコンテキストへの無配慮

**結果**: 対話が取引的で、無機質で、機械的になります。

### 2.2 既存ソリューションの限界

| アプローチ | 限界 |
|-----------|-------------|
| **手動プロンプティング** | スケールしない、一貫性がない、専門知識が必要 |
| **ファインチューニング** | 高価、プラットフォーム固有、反復が遅い |
| **プロプライエタリシステム** | ベンダーロックイン、移植性なし、閉じたエコシステム |
| **テンプレートライブラリ** | 静的で硬直的、本物のパーソナリティを捉えられない |

### 2.3 市場のギャップ

**次のための標準化された持ち運べる形式が存在しません:**
1. 既存のデジタルコンテンツからのパーソナリティ抽出
2. 構造化された形式でのパーソナリティプロファイル保存
3. 任意の AI システムへのパーソナリティ注入
4. プラットフォームをまたいだパーソナリティの一貫性維持

Idiomark は、オープンで拡張可能なプロトコルでこのギャップを埋めます。

---

## 3. ソリューションの概要 {#3-solution-overview}

### 3.1 Idiomark の設計原則

| 原則 | 説明 |
|-----------|-------------|
| **モデル非依存** | 任意の AI プロバイダー(OpenAI、Anthropic、オープンソース)で動作 |
| **プラットフォームユニバーサル** | 公開コンテンツのある任意のプラットフォームから抽出 |
| **プライバシーファースト** | 生データは決してユーザーの管理外に出ない。Idiomark ファイルは所有者が管理 |
| **拡張可能** | 互換性を壊さずに新しいパーソナリティディメンションを追加 |
| **人間が読める** | JSON 形式。デバッグと検査が可能 |

### 3.2 ハイレベルなアーキテクチャ

```
┌─────────────────────────────────────────────────────────────┐
│                   SOURCES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  Idiomark EXTRACTOR                        │
│  • OAuth 認証                                          │
│  • コンテンツ取得                                      │
│  • 中間形式への正規化                                    │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                   Idiomark ANALYZER                         │
│  • NLP 処理(センチメント、トーン)                    │
│  • 統計分析(頻度、パターン)                            │
│  • ドメイン抽出(トピック、専門性)                      │
│  • 価値観の推論(信念、立場)                          │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  .Idiomark FILE OUTPUT                      │
│  {                                                 │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                             │
│  }                                                  │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                INFERENCE INJECTION                     │
│  Idiomark + User Query → Enhanced System Prompt → AI        │
└─────────────────────────────────────────────────────────────┘
```

### 3.3 キーイノベーション: 持ち運べるパーソナリティ

Idiomark は **パーソナリティの移植性** を実現します:

```typescript
// Extract once
const idiomark = await IdiomarkExtractor.extract({
  sources: ['twitter', 'github'],
  user: '@developer'
})

// Consume anywhere
await openai.generate('Write a blog post', { personality: idiomark })
await anthropic.generate('Review this PR', { personality: idiomark })
await llama.generate('Explain this concept', { personality: idiomark })
```

---

## 4. 技術仕様 {#4-technical-specification}

### 4.1 ファイル形式

`.idiomark` ファイルは次の構造を持つ JSON ドキュメントです:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-02-12T00:00:00Z",
  "updated": "2025-02-12T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-02-12T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-11-12T00:00:00Z",
        "to": "2025-02-12T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  },
  "signature": "sha256:..."
}
```

### 4.2 パーソナリティディメンション

#### Voice

エンティティが *どう* コミュニケーションするかを定義します:

```json
{
  "voice": {
    "tone": {
      "primary": "casual",
      "secondary": "humorous",
      "confidence": 0.87
    },
    "formality": 0.3,      // 0.0 = casual, 1.0 = formal
    "humor": 0.8,         // 0.0 = serious, 1.0 = very humorous
    "sarcasm": 0.6,        // 0.0 = sincere, 1.0 = heavily sarcastic
    "enthusiasm": 0.7,     // 0.0 = flat, 1.0 = high energy
    "directness": 0.5       // 0.0 = euphemistic, 1.0 = blunt
  }
}
```

#### Patterns

統計的なコミュニケーションパターンです:

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "emoji_usage": {
      "frequency": "high",
      "top_emojis": ["🚀", "💻", "🔥"],
      "position": "end"
    },
    "punctuation": {
      "exclamation_frequency": 0.12,
      "question_frequency": 0.08,
      "ellipsis_usage": "low"
    }
  }
}
```

#### Domains

専門性の領域です:

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    },
    {
      "name": "web3",
      "confidence": 0.78
    }
  ]
}
```

#### Values

推論された信念と立場です:

```json
{
  "values": [
    {
      "name": "open_source",
      "sentiment": "positive",
      "confidence": 0.89
    },
    {
      "name": "privacy",
      "sentiment": "positive",
      "confidence": 0.85
    }
  ]
}
```

#### Knowledge

固有のエンティティと概念です:

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov", "@sebastienlorber"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel", "facebook"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 4.3 バージョニング戦略

Idiomark は **メタスタイルの並行開発** に従います:

| バージョン | ステータス | 機能 |
|----------|----------|-----------|
| `1.x.x` | Stable | コアのパーソナリティディメンション(voice、patterns、domains、values、knowledge) |
| `2.x.x-beta` | Beta | 実験的ディメンション(Big Five、言語マーカー、認知パターン) |
| `1.1.x` | Graduated | 実証済みの V2 機能を stable に昇格 |

**基本原則**: 互換性を決して壊さない。新機能はオプションの拡張です。

---

## 5. システムアーキテクチャ {#5-system-architecture}

### 5.1 コンポーネントの概要

```
Idiomark (Monorepo)
│
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations (Twitter, GitHub, etc.)
├── @idiomark/storage        # Multi-provider cloud storage
├── @idiomark/sync          # Real-time WebSocket synchronization
├── @idiomark/identity       # Privacy-preserving identity verification
├── @idiomark/teams         # Team collaboration with RBAC
├── @idiomark/cli            # Command-line interface
├── @idiomark/mobile-sdk-ios # Native iOS SDK
├── @idiomark/mobile-sdk-android # Native Android SDK
└── @idiomark/web           # Web application
```

### 5.2 抽出パイプライン

```mermaid
sequenceDiagram
    participant User
    participant CLI
    participant Adapter
    participant Analyzer
    participant Output

    User->>CLI: idiomark extract --twitter --github
    CLI->>Adapter: OAuth authorization
    Adapter-->>CLI: Access token
    CLI->>Adapter: Fetch recent content
    Adapter-->>CLI: Raw data (posts, comments)
    CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### 5.3 ユニバーサルプラットフォームカバレッジ

**私たちのビジョン**: **人が自己表現するすべてのプラットフォーム** のサポート。

Idiomark はプラグ可能なアダプターアーキテクチャで設計されており、無制限のプラットフォームカバレッジを可能にします。私たちの目標は固定されたプラットフォーム群をサポートすることではなく、ユーザー生成コンテンツを持つどんなプラットフォームにも Idiomark アダプターを作れるフレームワークを提供することです。

#### 現在のカバレッジ

2026 年 2 月時点で、Idiomark は 10 カテゴリにわたる **60 以上のアダプター** をサポートしています:

| カテゴリ | アダプター数 | 例 |
|----------|----------|----------|
| **ソーシャルメディア** | 12+ | Twitter, Reddit, Mastodon, Bluesky, Threads, TikTok, Snapchat, Facebook |
| **開発** | 7+ | GitHub, GitLab, Bitbucket, Codeberg, Stack Overflow, DEV.to |
| **チャット & メッセージング** | 5+ | Discord, Slack, Telegram, WhatsApp, Signal |
| **コンテンツプラットフォーム** | 12+ | YouTube, Twitch, Spotify, Medium, WordPress, Substack |
| **プロフェッショナル** | 3+ | LinkedIn, Behance, Yelp |
| **ゲーミング** | 7+ | Steam, Xbox, PlayStation, Roblox, Minecraft, VRChat |
| **健康 & フィットネス** | 4+ | Strava, Oura, Whoop, Fitbit |
| **メール** | 2+ | Gmail, Outlook |
| **フォーラム** | 6+ | Hacker News, Discourse, phpBB, XenForo, Quora |
| **プロダクティビティ** | 1+ | Notion |

#### アダプターフレームワーク

どんな開発者でも、どんなプラットフォーム用の Idiomark アダプターでも作れます:

```typescript
// @idiomark/adapter-yourplatform
import { PlatformAdapter } from '@idiomark/adapters'

export default class YourPlatformAdapter extends PlatformAdapter {
  async fetchContent(user: string): Promise<Content[]> {
    // どんな API からでも取得し、どんなサイトでもスクレイピングし、どんなエクスポートでも解析できる
  }

  normalizeContent(raw: any): NormalizedContent {
    // Idiomark の中間形式に変換
  }
}
```

**→ ユニバーサルアクセスはユニバーサルパーソナリティキャプチャを意味します。**

---

## 6. パーソナリティモデル {#6-personality-model}

### 6.1 理論的基盤

Idiomark のパーソナリティモデルは、確立された心理学のフレームワークに基づいています:

| フレームワーク | 統合方法 |
|-----------|-------------|
| **Big Five(OCEAN)** | オプションの V2 ディメンション |
| **LIWC カテゴリ** | 言語マーカー分析 |
| **コミュニケーション理論** | トーン、フォーマリティ、率直さ |
| **ドメイン専門性** | TF-IDF + トピックモデル |

### 6.2 ディメンションの範囲

すべての数値ディメンションは **0.0〜1.0** の範囲を使います:

| ディメンション | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **Formality** | かなりカジュアル(スラング、句読点なし) | 混在(プロフェッショナルだが親しみやすい) | かなりフォーマル(完全な文、正しい文法) |
| **Humor** | 真面目/ユーモアなし | 時々ジョーク | 常にユーモア、ジョーク、ダジャレ |
| **Sarcasm** | 文字通り、誠実 | 皮肉も多少 | 強い皮肉、アイロニー |
| **Enthusiasm** | フラット、無表情 | 通常のエネルギー | ハイエネルギー、感嘆符連発 |
| **Directness** | 遠回し、婉曲的 | バランス | 無遠慮、率直 |

### 6.3 分析アルゴリズム

| コンポーネント | 手法 | 検証 |
|-----------|---------|-------------|
| **トーン分類** | Transformer ベースのセンチメント + パターンマッチング | ラベル付きトーンのソーシャルメディアコーパス |
| **パターン抽出** | n-gram、句読点、絵文字の統計分析 | 時間軸での移動平均 |
| **ドメイン抽出** | TF-IDF + トピックモデル(LDA/BERTopic) | 既知の語彙とのクロスリファレンス |

---

## 7. 実装パターン {#7-implementation-patterns}

### 7.1 パーソナリティ注入

コアとなるイノベーションは、Idiomark データを拡張されたシステムプロンプトに変換することです:

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality} (0.0=casual, 1.0=formal)
- Humor: ${voice.humor} (0.0=serious, 1.0=very humorous)
- Directness: ${voice.directness} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: ${patterns.emoji_usage.frequency}
- Sentence length: ~${patterns.sentence_length.mean} words
- Exclamation frequency: ${patterns.punctuation.exclamation_frequency}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: ${userQuery}`
}
```

### 7.2 モデル互換性

| モデル | 統合方法 | ステータス |
|-------|-------------------|--------|
| GPT-4/GPT-4o | システムプロンプト | ✅ 対応済み |
| GPT-3.5 | システムプロンプト | ✅ 対応済み |
| Claude 3/3.5/3.6 | システムプロンプト | ✅ 対応済み |
| Llama 2/3 | プロンプトプレフィックス | ✅ 対応済み |
| Mistral | プロンプトプレフィックス | ✅ 対応済み |
| Gemini | システムインストラクション | ✅ 対応済み |

### 7.3 品質指標

```typescript
interface QualityMetrics {
  tone_match: number          // 0.0 - 1.0
  pattern_match: number       // 0.0 - 1.0
  vocabulary_match: number    // 0.0 - 1.0
  overall_score: number       // 0.0 - 1.0
}
```

---

## 8. セキュリティとプライバシー {#8-security-and-privacy}

### 8.1 プライバシーの要件

| 要件 | 実装 |
|-------------|----------------|
| **ユーザーの同意** | 抽出には明示的な同意が必要 |
| **データ最小化** | 必要なデータのみを収集 |
| **削除の権利** | ユーザーは Idiomark ファイルを削除できる |
| **生データの非保存** | プラットフォームの生データを恒久的に保存しない |
| **クライアントサイド暗号化** | アップロード前に AES-256-GCM |

### 8.2 ファイルの完全性

Idiomark ファイルはオプションの暗号学的署名をサポートします:

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

### 8.3 OAuth スコープ

| プラットフォーム | 必要なスコープ |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### 8.4 レート制限

すべての抽出はプラットフォームのレート制限を尊重します:

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## 9. ユースケース {#9-use-cases}

### 9.1 カスタマーサービス

**問題**: 画一的なサポート応答はブランドの印象を損なう。

**ソリューション**: 既存のコンテンツからブランドのパーソナリティを抽出し、AI サポートエージェントに注入する。

**結果**: すべての自動対話をまたいで一貫したブランドの声。

### 9.2 コンテンツ制作

**問題**: AI 生成コンテンツには本物の声がない。

**ソリューション**: 著者が自分のパーソナリティを抽出し、自分の声で初稿を生成するのに使う。

**結果**: 編集時間の短縮。一貫したパーソナルブランド。

### 9.3 ソーシャルメディア運用

**問題**: スケールを保ちながらプラットフォームをまたいで一貫した声を維持する。

**ソリューション**: 単一の Idiomark ファイルをすべてのプラットフォームのコンテンツ生成に注入する。

**結果**: どこでも一貫したパーソナル/ブランドの存在感。

### 9.4 デジタルレガシー

**問題**: クリエイターが亡くなったとき、その声が失われる。

**ソリューション**: Idiomark ファイルがコミュニケーションスタイルを後世のために保存する。

**結果**: 失われた声の本物そっくりの表現。

### 9.5 ゲーミングと仮想世界

**問題**: 画一的な NPC の会話は没入感を壊す。

**ソリューション**: Idiomark ファイルがキャラクターごとに個別のパーソナリティを定義する。

**結果**: ゲーム世界での豊かで多様な対話。

---

## 10. ロードマップ: ユニバーサルパーソナリティキャプチャに向けて {#10-roadmap-toward-universal-personality-capture}

**注記**: 詳細で最新のマイルストーンと進捗トラッキングについては、[メインのロードマップ](/roadmap)を参照してください。

### 10.1 漸近的なビジョン

Idiomark の究極の目標は **ユニバーサルパーソナリティキャプチャ** です — 人間のコミュニケーションのあらゆるソースからパーソナリティを抽出できることです。

```
                    Platform Coverage
                            │
                            │
              ┌─────────────┴─────────────┐
              │                           │
         Current                  Our Vision
         (60+ adapters)          (∞ adapters)
              │                           │
              ▼                           ▼
    ┌─────────────────┐         ┌─────────────────┐
    │  Major Platforms │  →  │  Every Platform  │
    │  Social, Dev,   │         │  with Human     │
    │  Content, Chat  │         │  Expression     │
    └─────────────────┘         └─────────────────┘
```

### 10.2 バージョン戦略

| バージョン | 焦点 | ターゲット |
|---------|-------|--------|
| **1.0** | 基盤 | プロトコル、CLI、初期アダプター ✅ |
| **1.1** | 拡張 | OAuth、追加 SDK、ホスティング |
| **1.2** | インテリジェンス | 高度な分析、時間軸追跡 |
| **2.0** | エコシステム | レジストリ、マーケットプレイス、エンタープライズ |
| **3.0** | 標準化 | RFC、ISO、ユニバーサル採用 |

### 10.3 無限の適応性

アダプターフレームワークは **コミュニティ主導の無限拡張** のために設計されています:

```bash
# Anyone can build an adapter
idiomark adapter create my-platform

# Contribute to the registry
# Automatic discovery and usage
```

**目標**: 公開 API やエクスポート形式を持つすべてのプラットフォームに Idiomark アダプターが存在すること。

### 10.4 成功指標

ユニバーサルパーソナリティキャプチャに向けた私たちの進捗:

| 指標 | v1.0 | v1.1 | v2.0 | 長期 |
|--------|------|------|------|-----------|
| プラットフォームアダプター | 60 | 100+ | 500+ | ∞ |
| 言語 SDK | 1 | 5 | 15+ | 主要すべて |
| AI モデル対応 | 5+ | 主要すべて | ユニバーサル | ネイティブ |
| 月間ユーザー | - | 1K+ | 100K+ | 数百万 |

**上限は存在しません。**

---

## 11. 結論 {#11-conclusion}

### 11.1 まとめ

Idiomark は、AI の世界における根本的なギャップ — パーソナリティ表現の標準化された形式の欠如 — に取り組みます。以下を提供することで:

1. **オープン仕様** - 誰でも自由に実装できる
2. **モデル非依存** - どんな AI システムでも動作する
3. **プライバシー保護** - ユーザーがデータを管理する
4. **拡張可能** - コミュニティのニーズとともに成長する

Idiomark は、AI との対話が本物らしく、パーソナライズされ、人間らしいと感じられる未来を可能にします。

### 11.2 行動の呼びかけ

AI パーソナリティの未来の構築にご参加ください:

| 役割 | コントリビューション |
|-------|-------------|
| **開発者** | アダプター、SDK、統合を構築する |
| **研究者** | パーソナリティモデルを検証し、知見を公開する |
| **組織** | 顧客向け AI に Idiomark を採用する |
| **個人** | 自分の Idiomark ファイルを作成し共有する |

### 11.3 成功指標: 無限への道

| 指標 | v1.0(現在) | v1.1 | v2.0 | 長期 |
|--------|----------------|------|------|-----------|
| プラットフォームアダプター | 60 | 100+ | 500+ | **∞** |
| 言語 SDK | 1 | 5 | 15+ | 主要すべて |
| 月間アクティブユーザー | - | 1K+ | 100K+ | 数百万 |
| モデル統合 | 5+ | 主要すべて | ユニバーサル | ネイティブ標準 |
| ドキュメント言語 | 8 | 15+ | 30+ | ユニバーサル |

**目指すのは数字ではなく、遍在性です。** すべてのプラットフォーム、すべての言語、すべての AI システム。

---

## 参考文献

- **GitHub リポジトリ**: [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)
- **npm パッケージ**: [@idiomark/core](https://www.npmjs.com/package/@idiomark/core)
- **ドキュメント**: [docs.idiomark.org](https://docs.idiomark.org)

---

## 付録 A: クイックスタート

### インストール

```bash
npm install -g @idiomark/cli
```

### パーソナリティの抽出

```bash
idiomark extract --twitter --github -o my-personality.idiomark.json
```

### 検証

```bash
idiomark validate my-personality.idiomark.json
```

### パーソナリティとチャット

```bash
idiomark chat my-personality.idiomark.json
```

### プログラムからの利用

```typescript
import { IdiomarkReader, loadIdiomarkFile } from '@idiomark/core'

const reader = await IdiomarkReader.fromFile('./profile.idiomark.json', {
  provider: 'anthropic',
  apiKey: process.env.ANTHROPIC_API_KEY
})

const response = await reader.respond("What's your opinion on React?")
console.log(response.content)
```

---

**Copyright © 2025 Idiomark Contributors**

**License**: MIT
