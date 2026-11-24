# Idiomark v1.0 技術仕様

**現行**: Production | **バージョン**: 1.0.0 | **ステータス**: Stable

---

## ファイルフォーマット

`.idiomark` ファイルは次の構造に従います：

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

---

## パーソナリティディメンション

### Voice

エンティティがどうコミュニケーションするかを定義します：

| フィールド | 型 | 範囲 | 説明 |
|-------|------|-------|-------------|
| tone.primary | string | - | 主トーンの記述子 |
| tone.secondary | string | - | 副トーンの記述子 |
| tone.confidence | number | 0.0-1.0 | トーン分類の信頼度 |
| formality | number | 0.0-1.0 | 0.0=カジュアル、1.0=フォーマル |
| humor | number | 0.0-1.0 | 0.0=真面目、1.0=非常にユーモラス |
| sarcasm | number | 0.0-1.0 | 0.0=誠実、1.0=強い皮肉 |
| enthusiasm | number | 0.0-1.0 | 0.0=平坦、1.0=高エネルギー |
| directness | number | 0.0-1.0 | 0.0=婉曲的、1.0=率直 |

### Patterns

統計的なコミュニケーションパターン：

| フィールド | 型 | 説明 |
|-------|------|-------------|
| sentence_length.mean | number | 平均文長（語数） |
| sentence_length.stddev | number | 平均からの標準偏差 |
| emoji_usage.frequency | string | "low"、"medium"、"high" |
| emoji_usage.top_emojis | array[] | 最も頻繁に使用される絵文字 |
| emoji_usage.position | string | "start"、"end"、"mixed" |
| punctuation.exclamation_frequency | number | 文あたりの感嘆符の割合 |
| punctuation.question_frequency | number | 文あたりの疑問符の割合 |
| punctuation.ellipsis_usage | string | "low"、"medium"、"high" |

### Domains

専門領域：

| フィールド | 型 | 説明 |
|-------|------|-------------|
| name | string | ドメイン名（例："javascript"） |
| confidence | number | 0.0-1.0 の信頼度スコア |
| evidence | array[] | 裏付けとなる証拠のタイプ |

### Values

推論された信条と立場：

| フィールド | 型 | 説明 |
|-------|------|-------------|
| name | string | 値の名前（例："open_source"） |
| sentiment | string | "positive"、"negative"、"neutral" |
| confidence | number | 0.0-1.0 の信頼度スコア |

### Knowledge

特定のエンティティと概念：

| フィールド | 型 | 説明 |
|-------|------|-------------|
| frequent_terms | array[] | 最も一般的な技術用語 |
| mentions.people | array[] | 頻繁に言及される人物 |
| mentions.projects | array[] | 頻繁に言及されるプロジェクト |
| mentions.organizations | array[] | 頻繁に言及される組織 |
| topics.primary | array[] | 主要な議論トピック |
| topics.secondary | array[] | 副次的な議論トピック |

---

## 検証ルール

### 必須フィールド

すべての Idiomark ファイルは次を含まなければなりません（MUST）：

- `idiomark` バージョン文字列
- `id` 一意識別子
- `created` ISO 8601 タイムスタンプ
- 最低限 `tone.primary` を含む `personality.voice` オブジェクト

### スキーマ検証

```typescript
import { Validator } from '@idiomark/core'

const result = Validator.validate(idiomarkFile)

if (!result.valid) {
  console.error('Validation failed:', result.errors)
}
```

### 最小信頼度しきい値

信頼度が 0.5 未満のパーソナリティディメンションは、除外するか実験的としてマークすべきです（SHOULD）：

```json
{
  "domains": [
    {
      "name": "rust",
      "confidence": 0.42,
      "_experimental": true
    }
  ]
}
```

---

## バージョン互換性

| バージョン | 変更内容 |
|---------|---------|
| 1.0.0 | 初回の安定リリース |
| 1.1.0 | `metadata.entity.sources` 配列の追加 |
| 1.2.0 | `personality.knowledge.mentions.organizations` の追加 |

---

**Copyright © 2026 Idiomark Contributors**

**ライセンス**: MIT
