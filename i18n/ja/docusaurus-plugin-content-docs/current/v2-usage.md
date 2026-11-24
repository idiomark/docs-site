# V2 利用ガイド <VersionBadge status="beta" version="2.0" />

## V2 とは？

Idiomark V2 は、心理言語学の研究に基づく**実験的なパーソナリティディメンション**を追加するもので、安定版の V1 と並行して動作します。

### 基本原則: メタスタイル開発

```
V1 Core (Stable) ←→ Guaranteed compatibility, boring but reliable
                        ↓
V2 Beta (Experimental) ←→ Research-backed, data-driven, may graduate to V1
```

**V2 フィールドはオプション** です — 既存の Idiomark ファイルはそのまま動作します。新しいファイルには、拡張されたパーソナリティのための V2 データを含められます。

---

## V2 のパーソナリティディメンション

### 1. Big Five(OCEAN)モデル

最も科学的に検証されたパーソナリティモデルです:

```typescript
big_five?: {
  openness: number           // 0-1: 好奇心、創造性、冒険心
  conscientiousness: number  // 0-1: 規律、組織性
  extraversion: number        // 0-1: 社交エネルギー
  agreeableness: number       // 0-1: 共感、協調性
  neuroticism: number        // 0-1: 情緒的安定性(低い=安定)
}
```

**重要な理由:**

- 単純な「トーン」ラベルよりも行動を予測できる
- 心理学研究で標準とされている
- V1 がカバーしないディメンション(知的好奇心、信頼性)を網羅

**プロンプトの例:**

> **Openness が高い**: 「興味深い視点ですね!それを掘り下げてみましょう...」
> **Openness が低い**: 「これが実績のある標準的なアプローチです。」
> **Conscientiousness が高い**: 「きちんと構造化しましょう。まず X、次に Y です。」
> **Conscientiousness が低い**: 「まあ、どうにかなるでしょう。」

### 2. 言語マーカー

心理言語学研究に基づく、繊細な言語パターンです:

```typescript
linguistic_markers?: {
  pronouns?: {
    first_person_singular: number   // "I" の使用 — 自己への焦点
    first_person_plural: number     // "we" の使用 — 集団アイデンティティ
    second_person: number           // "you" の使用 — 聞き手への焦点
  },
  hedging?: {
    frequency: 'low' | 'medium' | 'high',
    common_hedges: ["maybe", "perhaps", "might be", "sort of"]
  },
  absolutist_language?: {
    frequency: number,
    common_absolutes: ["always", "never", "every", "impossible"]
  }
}
```

**重要な理由:**

- 代名詞の使い方は社会的焦点(自分 vs 集団 vs 聞き手)を表す
- ぼかし表現(hedging)は自信・確信度の水準を示す
- 絶対語は意思決定スタイルを表す

**プロンプトの例:**

> **ぼかしが多い**: 「〜という提案もできるかもしれませんが、検討してみてはどうでしょう...」
> **ぼかしが少ない**: 「やるべきことはこれです。」
> **絶対語が多い**: 「これは常に間違ったアプローチです。」
> **絶対語が少ない**: 「これはうまくいかないことが多いです。」

### 3. コミュニケーションスタイル

```typescript
communication_style?: {
  question_frequency: number        // 0-1: 質問する頻度
  self_disclosure: number          // 0-1: 自己情報を共有する量
  task_vs_social: number          // -1 to 1: タスク志向 vs 社交志向
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant' | 'collaborative'
  explanation_style: 'terse' | 'concise' | 'balanced' | 'detailed'
}
```

**重要な理由:**

- V1 の「トーン」が捉えられない対話上の好みを表す
- AI が不一致や説明をどう扱うかに影響する

**プロンプトの例:**

> **質問頻度が高い**: 明確化の質問をし、やり取りを重ねる
> **質問頻度が低い**: 断定文を中心に、質問は少なめ
> **外交的な対立処理**: 「おっしゃることは分かります。ただ、〜を検討したことはありますか...」
> **直接的な対立処理**: 「それはうまくいきません。なぜなら...」

### 4. 認知パターン

```typescript
cognitive_patterns?: {
  thinking_style: 'analytical' | 'intuitive' | 'creative' | 'pragmatic'
  decision_making: 'quick' | 'deliberate' | 'collaborative' | 'data_driven'
  information_processing: 'detailed' | 'big_picture' | 'synthesizing'
  learning_preference: 'theoretical' | 'hands_on' | 'observational'
}
```

**重要な理由:**

- 人が *どう* 考えるかは、 *何を* 考えるかと同じくらい重要
- 説明スタイルや問題解決のアプローチに影響する

**プロンプトの例:**

> **分析的**: 「これを構成要素に分解して、それぞれ分析しましょう。」
> **直感的**: 「このアプローチは肌に合うと感じます。」
> **全体俯瞰**: 「細部よりも全体的な戦略の方が重要です。」
> **詳細志向**: 「各側面を丁寧に確認しましょう。」

### 5. 感情パターン

```typescript
emotional_patterns?: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic' | 'pessimistic'
  expressiveness: number              // 0-1: 感情をどれだけ自由に表すか
  emotional_contagion: number        // 0-1: 他人の感情に影響されやすいか
  emotion_word_diversity: 'low' | 'medium' | 'high'
}
```

**重要な理由:**

- 「熱意」だけでは粗すぎる
- 感情の幅があると応答がより人間らしくなる
- ベースのトーンが応答全体の色合いに影響する

**プロンプトの例:**

> **楽観的ベースライン**: 全体的に前向きで、機会を探す
> **現実的ベースライン**: 楽観と悲観のバランスが取れ、制約を認める
> **表現力が高い**: 感情的な言葉を使い、感情を見せる
> **表現力が低い**: 控えめで、感情的な言葉が少ない

### 6. 社会的ダイナミクス

```typescript
social_dynamics?: {
  leadership_style: 'directive' | 'collaborative' | 'supportive' | 'situational'
  status_orientation: number           // 0-1: 階層をどれだけ重視するか
  humor_targets?: {
    self_deprecating: boolean
    targets_others: boolean
    targets_situations: boolean
    taboo_topics: string[]
  }
}
```

**重要な理由:**

- 人が集団や階層をどう navigate するかを表す
- ユーモアのターゲットはパーソナリティに大きく依存する

**プロンプトの例:**

> **指示型のリーダーシップ**: 「必要なのはこれです。」
> **協調型のリーダーシップ**: 「このアプローチについてどう思いますか?」
> **地位志向が強い**: フォーマルな言葉遣いをし、権威に言及する
> **自虐的なユーモア**: 自分を笑いのネタにして親しみを築く

---

## V2 での抽出

### CLI 経由

```bash
# V2 ディメンション付きで抽出(実験的)
idiomark extract --twitter --output me.idiomark.json --experimental

# 抽出された V2 フィールドを確認
idiomark info me.idiomark.json
```

### プログラムから

```typescript
import { PersonalityAnalyzer, analyzeText } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  enableV2: true, // 実験的ディメンションを有効化
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const result = await analyzer.analyze(textSamples);

// 有効化されていれば result.personality に V2 フィールドが含まれる
console.log(result.personality.big_five); // V2 データ
console.log(result.personality.voice); // V1 データ(常に存在)
```

---

## V2 での消費

### V2 対応のプロンプト構築

```typescript
import { buildResponsePromptFromIdiomarkFile } from "@idiomark/core";

// 利用可能なら自動的に V2 を使用し、なければ V1 にフォールバック
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage);

// idiomarkFile.personality_v2 が存在する場合:
// → すべての実験的ディメンションを含む拡張 V2 プロンプトを使用
// idiomarkFile.personality のみの場合:
// → V1 プロンプトを使用(後方互換)
```

### V2 パーソナリティプロンプトのセクション

V2 データが存在する場合、システムプロンプトには以下が含まれます:

```markdown
## Big Five Personality Traits (OCEAN)

**Openness:** high (75%) - curiosity/adventure
**Conscientiousness:** moderate (50%) - organization/discipline
...

## Linguistic Markers

**Pronoun Usage:**

- First person singular ("I"): 65%
- First person plural ("we"): 12%
  ...

## Communication Style

**Question Frequency:** high
**Self-Disclosure:** moderate
**Conflict Approach:** diplomatic
...
```

---

## 移行パス

### フェーズ 1: 現在(並行運用)

- ✅ Idiomark ファイルで V2 データはオプション
- ✅ V1 と V2 が共存
- ✅ 消費側での自動検出

### フェーズ 2: データ収集

- 📊 どの V2 ディメンションが使われているかを追跡
- 📊 ユーザー満足度を測定
- 📊 LLM 出力の品質を監視

### フェーズ 3: 昇格

価値が証明されたディメンションは V1 コアに移行します:

| V2 ディメンション    | 成功指標                               | 昇格基準                  |
| ------------------- | -------------------------------------- | ------------------------- |
| Big Five            | >80% の好意的フィードバック            | V1.1.0 で標準化           |
| 言語マーカー        | ユーザー体験との明確な相関             | V1 の voice に追加        |
| コミュニケーションスタイル | >10k の利用                           | コアに組み込み            |
| 認知パターン        | 高いリクエスト率                       | 実験的から昇格            |

### フェーズ 4: V1.1.0 リリース

昇格した V2 機能は安定版 V1 の一部になります:

```json
{
  "idiomark": "1.1.0",
  "personality": {
    // V1 コア + 昇格した V2 機能
    "voice": {
      /* original */
    },
    "big_five": {
      /* was V2, now V1 */
    },
    "linguistic_markers": {
      /* was V2, now V1 */
    }
  }
}
```

---

## 例 {#examples}

### 完全な V2 Idiomark ファイル

```json
{
  "idiomark": "2.0.0-beta",
  "id": "idiomark_v2_example",
  "personality": {
    // V1 コア(常に存在)
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.85 },
      "formality": 0.3,
      "humor": 0.7
    },
    "patterns": {
      "sentence_length": { "mean": 14.2, "stddev": 4.5 },
      "emoji_usage": { "frequency": "high", "top_emojis": ["🚀", "💻", "🔥"] }
    },
    "domains": [{ "name": "software_development", "confidence": 0.9 }],
    "values": [
      { "name": "open_source", "sentiment": "positive", "confidence": 0.95 }
    ],
    "knowledge": {
      "frequent_terms": ["component", "hook", "state", "interface"],
      "topics": { "primary": ["web_development", "react"] }
    },

    // V2 実験的(オプション)
    "big_five": {
      "openness": 0.82,
      "conscientiousness": 0.71,
      "extraversion": 0.58,
      "agreeableness": 0.64,
      "neuroticism": 0.35,
      "confidence": 0.87
    },

    "linguistic_markers": {
      "hedging": {
        "frequency": "medium",
        "common_hedges": ["maybe", "kind of", "I think"]
      },
      "absolutist_language": {
        "frequency": 0.15,
        "common_absolutes": ["always", "never"]
      }
    },

    "communication_style": {
      "question_frequency": 0.72,
      "self_disclosure": 0.45,
      "conflict_approach": "diplomatic",
      "explanation_style": "detailed"
    },

    "cognitive_patterns": {
      "thinking_style": "analytical",
      "decision_making": "data_driven",
      "information_processing": "detailed",
      "learning_preference": "hands_on"
    },

    "emotional_patterns": {
      "baseline_tone": "optimistic",
      "expressiveness": 0.68,
      "emotional_contagion": 0.72
    },

    "social_dynamics": {
      "leadership_style": "collaborative",
      "status_orientation": 0.32,
      "humor_targets": {
        "self_deprecating": true,
        "targets_others": false
      }
    }
  }
}
```

---

## CLI の使い方

```bash
# V2 強化パーソナリティでチャット
idiomark chat profile-v2.idiomark.json

# CLI は利用可能なら自動的に V2 データを検出して使用

# 単一の応答を生成
idiomark respond profile-v2.idiomark.json "What's your take on this?"

# V2 パーソナリティでサーバーを起動
idiomark serve profile-v2.idiomark.json -p 3000
```

---

## プログラムからの利用

```typescript
import {
  IdiomarkReader,
  loadReader,
  buildResponsePromptFromIdiomarkFile,
} from "@idiomark/core";

// Idiomark ファイルを読み込む — V2 は自動検出される
const reader = await loadReader("./profile.idiomark.json");

// V2 データが存在するか確認
const hasV2 = reader.getPersonalitySummary().big_five !== undefined;

// 応答を生成 — V2 か V1 かを自動的に選択
const response = await reader.respond(
  "Tell me about your decision-making process",
);

// V2 対応のプロンプト構築
const prompt = buildResponsePromptFromIdiomarkFile(
  reader["idiomarkFile"], // 内部の IdiomarkFile にアクセス
  "What's your approach to problem-solving?",
);
```

---

## フォールバック動作

このシステムは **前方および後方互換** です:

1. **古い Idiomark ファイル(V1 のみ)**: V1 プロンプトビルダーを使用
2. **新しい Idiomark ファイル(V1 + V2)**: V2 拡張プロンプトビルダーを使用
3. **V2 のみのファイル**(将来): V2 ディメンションのみを使用

```typescript
// buildResponsePromptFromIdiomarkFile 内の自動フォールバック
const personality = idiomarkFile.personality_v2 || idiomarkFile.personality;

return personality.big_five
  ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
  : buildResponsePrompt(idiomarkFile.personality, message, options);
```

---

## V2 のテスト

```bash
# V2 データを含むテスト用 Idiomark ファイルを作成
cp examples/demo.idiomark.json test-v2.idiomark.json

# V2 ディメンションを追加するように編集
# (big_five, linguistic_markers などを追加)

# chat コマンドでテスト
idiomark chat test-v2.idiomark.json

# V2 が使われているか確認
# システムプロンプトに V2 のセクションが含まれるはず
```

---

## FAQ

**Q: V2 は既存の Idiomark ファイルを壊しますか?**
A: いいえ。V2 は完全にオプションで後方互換です。既存のファイルはそのまま動作します。

**Q: 常に V2 を使うべきですか?**
A: 拡張されたパーソナリティディメンションが必要なときに V2 を使ってください。基本的なパーソナリティには V1 で十分です。

**Q: V2 が動作しているかどうかはどう分かりますか?**
A: 推論サーバーのログでシステムプロンプトを確認するか、verbose モードを有効にしてください。V2 のセクションが表示されます。

**Q: V1 と V2 のデータを混在できますか?**
A: はい。V1 コア + 一部の V2 ディメンションという構成が可能です。システムは存在するものをすべて使用します。

**Q: V2 の機能を V1 に昇格させるには?**
A: 成功指標(ユーザーフィードバック、出力品質)を追跡します。ディメンションの価値が証明されたら、次のマイナーバージョンで昇格させます。

---

## 関連情報

- [V2 戦略](./engineering/v2-strategy.md) - メタスタイル開発の戦略
- `types-v2.ts` - V2 の型定義
- `personality-prompt.ts` - V2 プロンプトビルダー

---

**ステータス**: 実験的 - データとフィードバックに基づいて変更される可能性があります。
