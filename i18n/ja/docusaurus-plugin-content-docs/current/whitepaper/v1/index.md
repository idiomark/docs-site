# Idiomark v1.0

## AI-ヒューマンコンテキストのためのオープンスタンダード

**ステータス**: Stable | **バージョン**: 1.1.0 | **日付**: 2026 年 2 月

*これは Idiomark の**安定版仕様** — 今日実装され動作しているもの — です。*

---

## 概要

Idiomark は、人間のパーソナリティを AI システムへ捕捉、保存、伝送するためのオープンスタンダードです。

Idiomark は、あらゆるデジタルフットプリントから抽出でき、あらゆる AI システムに注入できる、耐久性のあるポータブルなパーソナリティプロファイルを実現します。60 以上のプラットフォームアダプター、多言語ドキュメント、成長を続けるエコシステムを備え、Idiomark は本物の人間らしさを感じさせる AI インタラクションの基盤です。

---

## 目次

1. [はじめに](#1-introduction)
2. [Idiomark スタンダード](#2-the-idiomark-standard)
3. [技術仕様](#3-technical-specification)
4. [パーソナリティモデル](#4-personality-model)
5. [システムアーキテクチャ](#5-system-architecture)
6. [実装パターン](#6-implementation-patterns)
7. [セキュリティとプライバシー](#7-security-and-privacy)
8. [ユースケース](#8-use-cases)
9. [クイックスタート](#9-quick-start)

---

## 1. はじめに {#1-introduction}

### 1.1 Idiomark とは

Idiomark は、AI システムにおけるパーソナリティ表現のためのオープンスタンダードです。

OAuth が認証を標準化し、JSON がデータ交換を標準化したのと同じように、Idiomark は人間のパーソナリティとコミュニケーションスタイルを AI へ捕捉、保存、伝送する方法を標準化します。

### 1.2 なぜパーソナリティが重要なのか

AI システムはどこにでもあります：

- **カスタマーサービス** — 自動化されたサポートをまたぐブランドの一貫性
- **コンテンツ制作** — 生成物の中の本物の声
- **パーソナルアシスタント** — 親しみやすく信頼できるインタラクション
- **ソーシャルプラットフォーム** — エンゲージングでパーソナライズされた体験
- **ゲームと仮想世界** — 個性的なパーソナリティを持つ NPC
- **エージェントチーム** — 一貫したコミュニケーションを持つ連携 AI ワーカー

これらすべての文脈において、パーソナリティを表現し注入する能力は機能ではなく**根本的な要件**です。

### 1.3 Idiomark のビジョン

> **「パーソナリティのための OAuth」** — あらゆる AI システムが本物のパーソナライズされた声でコミュニケーションできるようにするユニバーサルスタンダード。

Idiomark は次の領域でパーソナリティ注入のデファクトスタンダードです：

- AI モデルプロバイダー（OpenAI、Anthropic、Google、Meta）
- アプリケーションプラットフォーム（カスタマーサービス、コンテンツツール、ソーシャルアプリ）
- 開発者フレームワーク（SDK、API、ミドルウェア）

---

## 2. Idiomark スタンダード {#2-the-idiomark-standard}

### 2.1 設計原則

| 原則 | 説明 |
|-----------|-------------|
| **モデル非依存** | あらゆる AI プロバイダーで動作する |
| **プラットフォーム普遍性** | 公開コンテンツを持つあらゆるプラットフォームから抽出できる |
| **プライバシー最優先** | ファイルはユーザー管理。生データは一切保存しない |
| **拡張可能** | 新しいディメンションを互換性を壊さずに追加できる |
| **人間が読める** | JSON フォーマット。デバッグ可能で検査可能 |
| **オープンソース** | MIT ライセンス。あらゆる用途で無償 |

### 2.2 ハイレベルアーキテクチャ

```
┌─────────────────────────────────────────────────────────┐
│                   SOURCES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark EXTRACTOR                      │
│  • OAuth authentication                               │
│  • Content fetching                                  │
│  • Normalization to intermediate format         │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark ANALYZER                         │
│  • NLP processing (sentiment, tone)             │
│  • Statistical analysis (frequencies, patterns)    │
│  • Domain extraction (topics, expertise)           │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  .Idiomark FILE                      │
│ {                                                  │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                           │
│ }                                                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                INFERENCE INJECTION                     │
│  Idiomark + User Query → Enhanced System Prompt → AI    │
└─────────────────────────────────────────────────────┘
```

### 2.3 パーソナリティのポータビリティ

一度抽出すれば、どこでも使える：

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

## 3. 技術仕様 {#3-technical-specification}

### 3.1 ファイルフォーマット

`.idiomark` ファイルは JSON ドキュメントです：

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-01-15T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-10-15T00:00:00Z",
        "to": "2025-01-15T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

### 3.2 パーソナリティディメンション

#### Voice

エンティティがどうコミュニケーションするか：

```json
{
  "voice": {
    "tone": {
      "primary": "casual",
      "secondary": "humorous",
      "confidence": 0.87
    },
    "formality": 0.3,
    "humor": 0.8,
    "sarcasm": 0.6,
    "enthusiasm": 0.7,
    "directness": 0.5
  }
}
```

#### Patterns

統計的なコミュニケーションパターン：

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
      "question_frequency": 0.08
    }
  }
}
```

#### Domains

専門領域：

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    }
  ]
}
```

#### Values

推論された信条と立場：

```json
{
  "values": [
    {
      "name": "open_source",
      "sentiment": "positive",
      "confidence": 0.89
    }
  ]
}
```

#### Knowledge

特定のエンティティと概念：

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 3.3 バージョニング

| バージョン | ステータス | 機能 |
|---------|--------|-----------|
| `1.x.x` | **Stable** | コアのパーソナリティディメンション |
| `2.x.x-beta` | **Beta** | 拡張ディメンション（Big Five、言語マーカー） |

**原則**: 互換性を決して壊さない。新機能はオプションの拡張。

---

## 4. パーソナリティモデル {#4-personality-model}

### 4.1 理論的基盤

Idiomark のパーソナリティモデルは、確立された心理学的フレームワークに由来します：

| フレームワーク | 統合方法 |
|-----------|-------------|
| **Big Five（OCEAN）** | オプションの v2 ディメンション |
| **LIWC カテゴリ** | 言語マーカー分析 |
| **コミュニケーション理論** | トーン、フォーマリティ、直接性 |
| **ドメイン専門性** | TF-IDF + トピックモデル |

### 4.2 ディメンションの範囲

すべての数値ディメンションは **0.0 〜 1.0** を使用します：

| ディメンション | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **Formality** | 非常にカジュアル | 混在 | 非常にフォーマル |
| **Humor** | 真面目 | 時々ジョーク | 常にユーモア |
| **Sarcasm** | 文字通りの表現 | いくらかの皮肉 | 強い皮肉 |
| **Enthusiasm** | 平坦 | 通常のエネルギー | 高いエネルギー |
| **Directness** | 婉曲的 | バランス型 | 率直 |

---

## 5. システムアーキテクチャ {#5-system-architecture}

### 5.1 コンポーネント概要

```
Idiomark (Monorepo)
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations
├── @idiomark/cli            # Command-line interface
├── @idiomark/web            # Web application
├── @idiomark/mobile-sdk-*   # Native mobile SDKs
```

### 5.2 サポートプラットフォーム

10 カテゴリにわたる **60 以上のアダプター**：

| カテゴリ | 数 | 例 |
|----------|-------|----------|
| ソーシャルメディア | 12+ | Twitter、Reddit、Mastodon、Bluesky |
| 開発 | 7+ | GitHub、GitLab、DEV.to、LeetCode |
| フォーラム | 6+ | Stack Exchange、Hacker News、Quora |
| チャット | 5+ | Discord、Slack、Telegram |
| コンテンツ | 12+ | YouTube、Medium、Twitch、Spotify |
| プロフェッショナル | 3+ | LinkedIn、Behance |
| ゲーミング | 7+ | Steam、Xbox、PlayStation |
| ヘルス | 4+ | Strava、Oura、Fitbit |
| メール | 2+ | Gmail、Outlook |
| プロダクティビティ | 1+ | Notion |

---

## 6. 実装パターン {#6-implementation-patterns}

### 6.1 パーソナリティ注入

Idiomark データを拡張された system prompt に変換します：

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality}
- Humor: ${voice.humor}
- Sarcasm: ${voice.sarcasm}
- Enthusiasm: ${voice.enthusiasm}
- Directness: ${voice.directness}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond following these personality characteristics. Stay in character.`
}
```

### 6.2 モデル互換性

| モデル | 統合方法 | ステータス |
|-------|-------------|--------|
| GPT-4/GPT-4o | System prompt | ✅ |
| Claude 3/3.5/3.6 | System prompt | ✅ |
| Llama 2/3 | プロンプト接頭辞 | ✅ |
| Mistral | プロンプト接頭辞 | ✅ |
| Gemini | システム指示 | ✅ |

---

## 7. セキュリティとプライバシー {#7-security-and-privacy}

### 7.1 設計段階からのプライバシー

| 要件 | 実装 |
|-------------|----------------|
| **ユーザーの同意** | 抽出には明示的な同意が必要 |
| **データ最小化** | 必要なデータのみ収集 |
| **削除の権利** | ユーザーはいつでも Idiomark ファイルを削除できる |
| **生データ非保存** | 生のプラットフォームデータは永続保存しない |
| **ユーザーのコントロール** | ファイルはポータブルでユーザー所有 |

### 7.2 OAuth スコープ

| プラットフォーム | 必要なスコープ |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read` |

---

## 8. ユースケース {#8-use-cases}

### 8.1 カスタマーサービス

既存コンテンツからブランドのパーソナリティを抽出し、AI サポートエージェントに注入します。結果：すべての自動化されたインタラクションをまたぐ一貫したブランドの声。

### 8.2 コンテンツ制作

著者が自身のパーソナリティを抽出し、自身の声で初稿を生成するのに使います。結果：編集時間の短縮、一貫したパーソナルブランド。

### 8.3 ソーシャルメディア運用

単一の Idiomark ファイルを全プラットフォームのコンテンツ生成に注入します。結果：どこでも一貫したプレゼンス。

### 8.4 デジタルレガシー

Idiomark ファイルは、将来の世代に向けてコミュニケーションスタイルを保存します。結果：子孫のための、声の本物の記録。

### 8.5 ゲームと仮想世界

Idiomark ファイルがキャラクターごとの個性的なパーソナリティを定義します。結果：豊かで多彩な NPC インタラクション。

### 8.6 エージェントチーム

連携し一貫したコミュニケーションを持つ複数の AI ワーカー。結果：シームレスなチーム体験。

---

## 9. クイックスタート {#9-quick-start}

### インストール

```bash
npm install -g @idiomark/cli
```

### パーソナリティの抽出

```bash
# Extract from Twitter and GitHub
idiomark extract --twitter --github -o my-personality.idiomark.json

# Validate
idiomark validate my-personality.idiomark.json
```

### パーソナリティとのチャット

```bash
idiomark chat my-personality.idiomark.json
```

### プログラム的な利用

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

## 結論

Idiomark は AI-ヒューマンコンテキストのためのオープンスタンダードです：

- **オープン仕様** — MIT ライセンス、あらゆる用途で無償
- **モデル非依存** — あらゆる AI システムで動作
- **プライバシー最優先** — ファイルはユーザー管理
- **拡張可能** — 新しいディメンションを互換性を壊さずに追加できる
- **本番環境対応** — 60 以上のアダプター、安定した API、成長するエコシステム

**エコシステムに参加：**

| 役割 | 貢献 |
|-------|-------------|
| **開発者** | アダプター、SDK、統合を構築する |
| **研究者** | パーソナリティモデルを検証し、知見を公開する |
| **組織** | 顧客対応 AI に Idiomark を採用する |
| **個人** | 自分の Idiomark ファイルを作り共有する |

---

**Copyright © 2026 Idiomark Contributors**

**ライセンス**: MIT
