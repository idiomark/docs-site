# Idiomark v2.0 技術仕様

**ステータス**: Vision | **バージョン**: 2.0.0 | **日付**: 2026 年 2 月

---

## 拡張ファイルフォーマット

`.idiomark` ファイル v2.0 は、v1.0 をオプションの v2 ディメンションで拡張します：

```json
{
  "idiomark": "2.0.0",
  "id": "idiomark_universal_abc123",
  "created": "2026-02-13T00:00:00Z",
  "updated": "2026-02-13T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github", "reddit", "linkedin"]
    },
    "extraction": {
      "date": "2026-02-13T00:00:00Z",
      "sample_size": 10000,
      "timeframe": {
        "from": "2025-01-01T00:00:00Z",
        "to": "2026-02-13T00:00:00Z"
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
  "personality_v2": {
    "big_five": { ... },
    "linguistic_markers": { ... },
    "cognitive_patterns": { ... },
    "cultural_dimensions": { ... },
    "temporal_evolution": { ... }
  }
}
```

---

## v2 パーソナリティディメンション

### Big Five（OCEAN）

標準的な心理学的フレームワーク：

| フィールド | 型 | 範囲 | 説明 |
|-------|------|-------|-------------|
| openness | number | 0.0-1.0 | 経験への開放性 |
| conscientiousness | number | 0.0-1.0 | 誠実性、秩序性、頼りになる度合い |
| extraversion | number | 0.0-1.0 | 外向性、社交性、自己主張 |
| agreeableness | number | 0.0-1.0 | 協調性、共感性 |
| neuroticism | number | 0.0-1.0 | 情動不安定性 |

### 言語マーカー

統計的な言語パターン：

| フィールド | 型 | 範囲 | 説明 |
|-------|------|-------|-------------|
| first_person_singular | number | 0.0-1.0 | "I"、"me"、"my" の頻度 |
| first_person_plural | number | 0.0-1.0 | "we"、"us"、"our" の頻度 |
| second_person | number | 0.0-1.0 | "you"、"your" の頻度 |
| third_person | number | 0.0-1.0 | "he"、"she"、"they" の頻度 |
| impersonal_pronouns | number | 0.0-1.0 | "one"、"people"、"it" の頻度 |
| articles | number | 0.0-1.0 | "a"、"an"、"the" の頻度 |
| prepositions | number | 0.0-1.0 | "in"、"on"、"at" の頻度 |
| conjunctions | number | 0.0-1.0 | "and"、"but"、"or" の頻度 |

### 認知パターン

思考と推論のパターン：

| フィールド | 型 | 値 | 説明 |
|-------|------|--------|-------------|
| analytical_thinking | number | 0.0-1.0 | 論理的で体系的な推論 |
| concrete_thinking | number | 0.0-1.0 | 実践的で具体的な焦点 |
| abstract_thinking | number | 0.0-1.0 | 概念的で理論的な焦点 |
| narrative_structure | string | linear, circular, examples | 語りのスタイル |
| reasoning_style | string | evidence_based, intuitive, emotional | 意思決定の基盤 |

### 文化的ディメンション

文化固有のコミュニケーション：

| フィールド | 型 | 値 | 説明 |
|-------|------|--------|-------------|
| target_culture | string | en, jp, de, fr, など | 主文化コード |
| formality_level | string | casual, neutral, formal, high | 登録フォーマリティ |
| context_style | string | low, high | 直接 vs 間接 |
| individualism | number | 0.0-1.0 | 個人 vs 集団の焦点 |

### 時間軸の進化

時間経過に伴うパーソナリティ：

```json
{
  "temporal_evolution": {
    "2024-Q1": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-Q2": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-Q1": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## ユニバーサルアダプター仕様

### アダプターインターフェース

```typescript
interface UniversalAdapter {
  register(): Promise<void>
  fetchContent(user: string): Promise<UniversalContent[]>
  normalizeContent(raw: any): UniversalNormalizedContent
}
```

### 中間フォーマット

すべてのアダプターは Idiomark 中間フォーマットを出力します：

```json
{
  "platform": "platform_name",
  "user": "username_or_id",
  "content": [
    {
      "id": "content_id",
      "text": "Content text",
      "timestamp": "2026-02-13T00:00:00Z",
      "metadata": { ... }
    }
  ]
}
```

### 品質メトリクス

| メトリクス | しきい値 | 説明 |
|--------|-----------|-------------|
| extraction_rate | > 90% | 正常に取得されたコンテンツ |
| parsing_accuracy | > 95% | 正しくパースされた割合 |
| privacy_compliance | 100% | 公開データのみ |

---

## 後方互換性

v2.0 ファイルは v1.0 互換でなければなりません（MUST）：

| 要件 | 仕様 |
|------------|---------------|
| v1 フィールド | すべての v1.0 フィールドが必須 |
| v2 フィールド | オプション、拡張のみ |
| validation | v1.0 スキーマ検証に合格しなければならない |
| migration | v1.0 リーダーは v2.0 フィールドを無視する |

---

## バージョン移行

### v1.0 → v2.0 移行スクリプト

```javascript
function migrateToV2(v1File) {
  return {
    idiomark: "2.0.0",
    id: v1File.id,
    created: v1File.created,
    updated: new Date().toISOString(),
    metadata: v1File.metadata,
    personality: v1File.personality,
    personality_v2: {
      big_five: extractBigFive(v1File),
      linguistc_markers: extractLinguisticMarkers(v1File),
      cognitive_patterns: extractCognitivePatterns(v1File),
      cultural_dimensions: extractCulturalDimensions(v1File),
      temporal_evolution: initializeTemporalTracking()
    }
  };
}
```

---

## 検証ルール

### 必須の v1 フィールド

すべての v2.0 ファイルは有効な v1.0 フィールドを含まなければなりません（MUST）：

- `idiomark` バージョン文字列
- `id` 一意識別子
- `created` ISO 8601 タイムスタンプ
- 最低限 `tone.primary` を含む `personality.voice` オブジェクト

### オプションの v2 フィールド

v2.0 のディメンションは OPTIONAL です：

- `personality_v2.big_five`
- `personality_v2.linguistic_markers`
- `personality_v2.cognitive_patterns`
- `personality_v2.cultural_dimensions`
- `personality_v2.temporal_evolution`

### 実験的フィールドのマーク

十分な信頼度のない v2.0 ディメンションはマークすべきです（SHOULD）：

```json
{
  "personality_v2": {
    "big_five": {
      "_experimental": true,
      "_confidence": 0.42
    }
  }
}
```

---

**Copyright © 2026 Idiomark Contributors**

**ライセンス**: MIT
