# Idiomark 仕様 v1.0

**ステータス**: Draft | **バージョン**: 1.0.0-draft | **日付**: 2026-02-10

---

## 概要(アブストラクト)

**Idiomark** は、AI アプリケーション向けに人間のパーソナリティとコミュニケーションスタイルを表現する標準化された形式を定義します。この仕様は以下をカバーします:

1. ソーシャルプラットフォームからのデータ抽出
2. パーソナリティの分析と定量化
3. ファイル形式の仕様(.idiomark)
4. 推論統合パターン
5. セキュリティとプライバシーに関する考慮事項

---

## 目次

1. [概要](#overview)
2. [用語](#terminology)
3. [Idiomark ファイル形式](#the-idiomark-file-format)
4. [抽出プロセス](#extraction-process)
5. [パーソナリティモデル](#personality-model)
6. [推論統合](#inference-integration)
7. [セキュリティに関する考慮事項](#security-considerations)
8. [実装ガイド](#implementation-guide)

---

## 概要 {#overview}

### 設計原則 {#design-principles}

1. **モデル非依存** - Idiomark は任意の AI モデル(GPT、Claude、Llama など)で動作する
2. **プラットフォームユニバーサル** - 公開コンテンツのある任意のプラットフォームから抽出できる
3. **プライバシーファースト** - 生データは決してユーザーの管理外に出ない
4. **拡張可能** - 互換性を壊さずに新しいパーソナリティディメンションを追加できる
5. **人間が読める** - Idiomark ファイルは JSON で、読めばデバッグできる

### システムアーキテクチャ {#system-architecture}

```
┌─────────────────────────────────────────────────────────────┐
│                        USER LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Mastodon │ ...     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                     Idiomark EXTRACTOR                           │
├─────────────────────────────────────────────────────────────┤
│  • OAuth 認証                                               │
│  • データ取得(投稿、コメント、リアクション)                 │
│  • 中間形式への正規化                                       │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   Idiomark ANALYZER                               │
├─────────────────────────────────────────────────────────────┤
│  • NLP 処理(センチメント、トーンパターン)                  │
│  • 統計分析(頻度、分布)                                    │
│  • ドメイン抽出(トピック、専門性)                          │
│  • 価値観の推論(信念、立場)                                │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    .Idiomark FILE OUTPUT                          │
├─────────────────────────────────────────────────────────────┤
│  構造化された JSON のパーソナリティブループリント            │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   INFERENCE LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Idiomark + ユーザーの質問 → 拡張システムプロンプト → AI 応答 │
└─────────────────────────────────────────────────────────────┘
```

---

## 用語 {#terminology}

| 用語 | 定義 |
|------|------------|
| **Entity** | 表現対象となる人物、ブランド、キャラクター |
| **Source** | エンティティがコンテンツを公開しているプラットフォームやサービス(Twitter、GitHub など) |
| **Extraction** | ソースからデータを取得するプロセス |
| **Analysis** | 生データをパーソナリティ指標に変換するプロセス |
| **Blueprint** | Idiomark 形式に構造化されたパーソナリティ出力 |
| **Injection** | AI 推論呼び出しに Idiomark ブループリントを適用すること |

---

## Idiomark ファイル形式 {#the-idiomark-file-format}

### ファイル構造

`.idiomark` ファイルは次の構造を持つ JSON ドキュメントです:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 1250,
      "timeframe": {
        "from": "2023-01-01T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  },
  "personality": {
    "voice": {},
    "patterns": {},
    "domains": [],
    "values": [],
    "knowledge": {}
  },
  "signature": "<hash>"
}
```

### Personality オブジェクト

#### Voice

エンティティのコミュニケーション方法を定義します:

```json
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
```

**値の範囲**: 0.0〜1.0

**トーンの選択肢**: `casual`、`formal`、`professional`、`friendly`、`sarcastic`、`dry`、`enthusiastic`、`technical`、`poetic`、`abrupt`

#### Patterns

コミュニケーションの統計パターンです:

```json
"patterns": {
  "sentence_length": {
    "mean": 12.4,
    "stddev": 5.2,
    "distribution": "normal"
  },
  "paragraph_length": {
    "mean": 2.1,
    "stddev": 1.3
  },
  "emoji_usage": {
    "frequency": "high",
    "top_emojis": ["🚀", "💻", "🔥", "👀"],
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
```

#### Domains

知識と専門性の領域です:

```json
"domains": [
  {
    "name": "javascript",
    "confidence": 0.92,
    "evidence": ["technical_terms", "code_blocks", "project_mentions"]
  },
  {
    "name": "crypto",
    "confidence": 0.78,
    "evidence": ["terminology", "community_engagement"]
  }
]
```

#### Values

推論された信念と立場です:

```json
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
  },
  {
    "name": "centralization",
    "sentiment": "negative",
    "confidence": 0.72
  }
]
```

#### Knowledge

頻繁に参照される固有のエンティティと概念です:

```json
"knowledge": {
  "frequent_terms": ["react", "typescript", "web3", "github"],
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
```

---

## 抽出プロセス {#extraction-process}

### 対応ソース

| プラットフォーム | データの種類 | 認証 | ステータス |
|----------|------------|----------------|--------|
| Twitter | ツイート、リプライ、いいね | OAuth 2.0 | ✅ 予定 |
| GitHub | Issue、PR、コメント、リポジトリ | OAuth/トークン | ✅ 予定 |
| Reddit | 投稿、コメント、アップボート | OAuth | ✅ 予定 |
| LinkedIn | 投稿、コメント | OAuth 2.0 | 🔄 ロードマップ |
| Mastodon | 投稿、ブースト | OAuth 2.0 | 🔄 ロードマップ |
| YouTube | コメント、文字起こし | OAuth 2.0 | 🔄 ロードマップ |
| Discord | メッセージ | Bot トークン | 🔄 ロードマップ |
| 汎用 | RSS、Atom、JSON フィード | N/A | ✅ 予定 |

### 抽出フロー

```mermaid
sequenceDiagram
    participant User
    participant Idiomark_CLI
    participant Source
    participant Analyzer
    participant Output

    User->>Idiomark_CLI: idiomark extract --twitter --github
    Idiomark_CLI->>Source: OAuth authorization
    Source-->>Idiomark_CLI: Access token
    Idiomark_CLI->>Source: Fetch recent content
    Source-->>Idiomark_CLI: Raw data (posts, comments)
    Idiomark_CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### サンプルサイズの要件

| 最低限 | 推奨 | 最適 |
|-----------------|-------------|---------|
| 500 語 | 2,500 語 | 10,000 語以上 |
| 約 50 投稿 | 約 250 投稿 | 約 1,000 投稿以上 |
| 1 か月 | 6 か月 | 12 か月以上 |

---

## パーソナリティモデル {#personality-model}

### ディメンションの定義

#### Formality(0.0 - 1.0)
- **0.0**: かなりカジュアル(スラング、省略形、句読点なし)
- **0.5**: 混在(プロフェッショナルだが親しみやすい)
- **1.0**: かなりフォーマル(完全な文、正しい文法、丁寧)

#### Humor(0.0 - 1.0)
- **0.0**: 真面目/ユーモアなし
- **0.5**: 時々ジョークを言う
- **1.0**: 常にユーモア、ジョーク、ダジャレ

#### Sarcasm(0.0 - 1.0)
- **0.0**: 文字通りの表現、誠実
- **0.5**: 皮肉も多少
- **1.0**: 強い皮肉、アイロニー

#### Enthusiasm(0.0 - 1.0)
- **0.0**: フラット、無表情、控えめ
- **0.5**: 通常のエネルギー
- **1.0**: ハイエネルギー、感嘆符連発、盛り上げ

#### Directness(0.0 - 1.0)
- **0.0**: 遠回し、婉曲的、丁寧
- **0.5**: バランスの取れた率直さ
- **1.0**: 無遠慮、率直、遠慮なし

### 分析アルゴリズム

#### トーン分類
- **手法**: Transformer ベースのセンチメント分析 + パターンマッチング
- **学習**: ラベル付きトーンのソーシャルメディアコーパス
- **信頼度**: モデルの確信度スコア

#### パターン抽出
- **手法**: n-gram、句読点、絵文字の使用に関する統計分析
- **平滑化**: 変化に対応するための時間軸での移動平均

#### ドメイン抽出
- **手法**: TF-IDF + トピックモデル(LDA/BERTopic)
- **検証**: 既知のドメイン語彙とのクロスリファレンス

---

## 推論統合 {#inference-integration}

### プロンプトテンプレート

```python
def generate_idiomark_prompt(user_query: str, idiomark_data: dict) -> str:
    """Idiomark パーソナリティ注入付きのシステムプロンプトを生成する。"""

    voice = idiomark_data['personality']['voice']
    patterns = idiomark_data['personality']['patterns']

    prompt = f"""You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: {voice['tone']['primary']} (confidence: {voice['tone']['confidence']})
- Formality: {voice['formality']} (0.0=casual, 1.0=formal)
- Humor: {voice['humor']} (0.0=serious, 1.0=very humorous)
- Sarcasm: {voice['sarcasm']} (0.0=sincere, 1.0=heavily sarcastic)
- Enthusiasm: {voice['enthusiasm']} (0.0=flat, 1.0=high energy)
- Directness: {voice['directness']} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: {patterns['emoji_usage']['frequency']}
- Typical sentence length: {patterns['sentence_length']['mean']} words
- Exclamation frequency: {patterns['punctuation']['exclamation_frequency']}

DOMAINS: {', '.join([d['name'] for d in idiomark_data['personality']['domains']])}

VALUES: {', '.join([v['name'] for v in idiomark_data['personality']['values']])}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: {user_query}
"""

    return prompt
```

### モデル互換性

| モデル | 統合方法 | テスト済み |
|-------|-------------------|--------|
| GPT-4 | システムプロンプト | ✅ |
| GPT-3.5 | システムプロンプト | ✅ |
| Claude 3 | システムプロンプト | ✅ |
| Llama 2 | プロンプトプレフィックス | 🔄 |
| Mistral | プロンプトプレフィックス | 🔄 |

### 品質指標

```python
def evaluate_response_quality(response: str, idiomark_data: dict) -> dict:
    """応答が Idiomark パーソナリティにどれだけ合っているかを評価する。"""

    return {
        "tone_match": compare_tone(response, idiomark_data),
        "pattern_match": compare_patterns(response, idiomark_data),
        "vocabulary_match": compare_vocabulary(response, idiomark_data),
        "overall_score": 0.0  # 0.0 から 1.0
    }
```

---

## セキュリティに関する考慮事項 {#security-considerations}

### プライバシーの要件

1. **ユーザーの同意**: 抽出には明示的な同意が必要
2. **データ最小化**: 必要なデータのみを収集
3. **削除の権利**: ユーザーは自分の Idiomark ファイルを削除できる
4. **生データの非保存**: プラットフォームの生データを恒久的に保存しない

### ファイルの完全性

```json
"signature": {
  "algorithm": "sha256",
  "hash": "<hash-of-content>",
  "signed_by": "optional-identity"
}
```

### OAuth スコープ

| プラットフォーム | 必要なスコープ |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### レート制限

すべての抽出はプラットフォームのレート制限を尊重する必要があります:

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## 実装ガイド {#implementation-guide}

### リファレンス実装

公式の Idiomark 実装は以下で保守されています:

```
github.com/idiomark
```

### Idiomark エクストラクターの作成

```typescript
import { IdiomarkExtractor, PlatformAdapter } from '@idiomark/sdk'

class TwitterAdapter implements PlatformAdapter {
  async authenticate(credentials: OAuthCredentials): Promise<string> {
    // OAuth フロー
  }

  async fetchData(token: string, options: FetchOptions): Promise<RawContent[]> {
    // ツイートとリプライを取得
  }

  normalize(raw: RawContent): NormalizedContent {
    // Idiomark の中間形式に変換
  }
}

const extractor = new IdiomarkExtractor()
extractor.registerAdapter('twitter', new TwitterAdapter())

const idiomarkFile = await extractor.extract({
  sources: ['twitter', 'github'],
  options: { sampleSize: 1000 }
})

await idiomarkFile.save('me.idiomark')
```

### Idiomark ファイルの検証

```bash
idiomark validate me.idiomark
# ✓ Valid Idiomark file v1.0.0
# ✓ All required fields present
# ✓ Signature valid
```

---

## バージョニング

Idiomark はセマンティックバージョニングを使用します。メジャーバージョンはファイル形式の破壊的変更を示します。

### 移行戦略

```json
{
  "idiomark": "2.0.0",
  "compatibility": {
    "can_read": ["1.0.0"],
    "migration": "automatic"
  }
}
```

---

## コントリビュート

仕様の変更には以下が必要です:
1. RFC による提案
2. コミュニティでの議論
3. リファレンス実装
4. テストスイート

詳細は [contributing.md](./contributing.md) を参照してください。

---

## ライセンス

Idiomark 仕様は MIT ライセンスの下で提供されます。実装は異なるライセンスの場合があります。

---

**Copyright © 2026 Idiomark contributors**
