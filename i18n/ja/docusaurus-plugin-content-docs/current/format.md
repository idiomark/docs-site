# Idiomark ファイルフォーマット

.idiomark ファイル構造の完全なガイドです。

## 概要 {#overview}

`.idiomark` ファイルはパーソナリティ設計図を表す JSON ドキュメントです。[Idiomark 仕様](spec.md) に従います。

## ファイル構造

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": { ... },
  "personality": { ... },
  "signature": "sha256:..."
}
```

## トップレベルのフィールド

| フィールド | 型 | 必須 | 説明 |
|-------|------|----------|-------------|
| `idiomark` | `string` | Yes | プロトコルのバージョン（semver） |
| `id` | `string` | Yes | 一意の識別子（`idiomark_` で始まる必要あり） |
| `created` | `string` | Yes | ISO 8601 形式の作成タイムスタンプ |
| `updated` | `string` | Yes | ISO 8601 形式の最終更新タイムスタンプ |
| `metadata` | `object` | Yes | エンティティと抽出に関するメタデータ |
| `personality` | `object` | Yes | パーソナリティデータ |
| `signature` | `string` | No | 検証用の暗号署名 |

## メタデータオブジェクト

```json
{
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2025-11-10T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  }
}
```

### エンティティのメタデータ

| フィールド | 型 | 必須 | 説明 |
|-------|------|----------|-------------|
| `name` | `string` | No | 人間が読める名前 |
| `type` | `string` | Yes | エンティティの種類 |
| `sources` | `array` | Yes | データの抽出元プラットフォーム |

**エンティティの種類:**
- `human` - 実在の人物
- `brand` - 会社/組織
- `bot` - 自動化アカウント
- `fictional` - 架空のキャラクター

### 抽出のメタデータ

| フィールド | 型 | 必須 | 説明 |
|-------|------|----------|-------------|
| `date` | `string` | Yes | 抽出が行われた日時 |
| `sample_size` | `number` | Yes | 分析した投稿数 |
| `timeframe.from` | `string` | Yes | データ範囲の開始 |
| `timeframe.to` | `string` | Yes | データ範囲の終了 |

## パーソナリティオブジェクト

```json
{
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

### Voice（声）

エンティティのコミュニケーション方法を定義します。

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

| フィールド | 型 | 範囲 | 説明 |
|-------|------|-------|-------------|
| `tone.primary` | `string` | - | 主なコミュニケーションのトーン |
| `tone.secondary` | `string` | - | 副次的なトーン（任意） |
| `tone.confidence` | `number` | 0-1 | トーン分類の信頼度 |
| `formality` | `number` | 0-1 | 0=カジュアル、1=フォーマル |
| `humor` | `number` | 0-1 | 0=シリアス、1=非常にユーモラス |
| `sarcasm` | `number` | 0-1 | 0=誠実、1=強烈に皮肉 |
| `enthusiasm` | `number` | 0-1 | 0=平坦、1=ハイエナジー |
| `directness` | `number` | 0-1 | 0=婉曲的、1=率直 |

**トーンの選択肢:**
- `casual` - インフォーマル、リラックス
- `formal` - プロフェッショナル、正確
- `professional` - 仕事に適したトーン
- `friendly` - 温かく、親しみやすい
- `sarcastic` - 皮肉っぽい、毒気がある
- `dry` - 無表情、文字通り
- `enthusiastic` - 興奮、エネルギッシュ
- `technical` - 正確、詳細
- `poetic` - 芸術的、表現的
- `abrupt` - 簡潔、要点のみ

### Patterns（パターン）

コミュニケーションの統計的パターンです。

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "paragraph_length": {
      "mean": 2.1,
      "stddev": 1.3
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
    },
    "capitalization": {
      "all_caps_frequency": 0.02,
      "random_caps": false
    }
  }
}
```

| フィールド | 型 | 値 | 説明 |
|-------|------|--------|-------------|
| `emoji_usage.frequency` | `string` | `none|low|medium|high` | 絵文字の使用頻度 |
| `emoji_usage.position` | `string` | `start|end|mixed` | 絵文字が出現する位置 |
| `ellipsis_usage` | `string` | `none|low|medium|high` | 「...」の使用 |

### Domains（ドメイン）

知識と専門性の領域です。

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks", "project_mentions"]
    }
  ]
}
```

| フィールド | 型 | 説明 |
|-------|------|-------------|
| `name` | `string` | ドメイン/トピック名 |
| `confidence` | `number` | 0〜1 の信頼度スコア |
| `evidence` | `array` | このドメインが検出された理由（任意） |

### Values（価値観）

推論された信念と立場です。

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

| フィールド | 型 | 値 | 説明 |
|-------|------|--------|-------------|
| `name` | `string` | - | 価値観/信念の名前 |
| `sentiment` | `string` | `positive|negative|neutral` | その価値観への立場 |
| `confidence` | `number` | 0-1 | 分類の信頼度 |

### Knowledge（知識）

言及される具体的なエンティティと概念です。

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov", "@sebastienlorber"],
      "projects": ["react", "nextjs", "tailwindcss"],
      "organizations": ["vercel", "facebook", "openai"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto", "gaming"]
    }
  }
}
```

## 署名（任意）

ファイルの整合性検証のためのものです。

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

## 完全なファイルの例

完全な例は [`examples/demo.idiomark`](https://github.com/idiomark/idiomarkengine/blob/main/examples/demo.idiomark) を参照してください。

## 検証

CLI でファイルを検証できます:

```bash
idiomark validate file.idiomark
idiomark validate file.idiomark --strict
```

またはプログラムから:

```typescript
import { IdiomarkValidator } from '@idiomark/core'

const validator = new IdiomarkValidator({ strict: true })
const result = await validator.validate(data)

if (result.valid) {
  console.log('Valid!')
} else {
  console.log('Errors:', result.errors)
}
```

## ベストプラクティス

1. **必須フィールドのみ** - スキーマ更新なしでカスタムフィールドを追加しない
2. **範囲検証** - すべての 0〜1 スコアは範囲内であること
3. **タイムスタンプ形式** - 常に ISO 8601 を使用
4. **ID 形式** - `idiomark_` で始まる必要あり
5. **バージョニング** - `idiomark` フィールドを仕様のバージョンに合わせる

## 拡張ポイント

将来のバージョンで追加される可能性があるもの:

- カスタムパーソナリティディメンション
- プラットフォーム固有のメタデータ
- 多言語対応
- 時間軸に沿ったパーソナリティの進化

バージョニングポリシーは [spec.md](spec.md) を参照してください。
