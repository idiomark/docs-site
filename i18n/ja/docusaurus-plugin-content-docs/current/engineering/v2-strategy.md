# Idiomark V2 ストラテジー: Meta 流の並行開発

## 哲学

「破壊的変更」やメジャーバージョンの混乱の代わりに、**Meta/Facebook 流のアプローチ**を採用しています:

- **V1 コア(安定版)** - 実戦で鍛えられ、後方互換性があり、地味だが信頼できる
- **V2 Beta(実験版)** - 研究に基づくディメンションを並行して稼働
- **データ駆動の卒業** - 使用状況/フィードバックによって V2 → V1 へ昇格するかを決定

これがリリースのやり方です: **安定したプロダクトとベータ実験を同時に出す**。

---

## アーキテクチャ

### Idiomark ファイル構造

```typescript
interface IdiomarkFile {
  idiomark: string              // "1.0.0" or "2.0.0-beta"
  personality: Personality  // V1 core (always present)
  personality_v2?: PersonalityV2  // V2 experimental (optional)
}
```

### パーソナリティのバージョン

| バージョン | ステータス | フィールド | 使用場面 |
|----------|----------|---------|-------------|
| **V1** | Stable | `voice`、`patterns`、`domains`、`values`、`knowledge` | 本番環境、互換性保証 |
| **V2** | Beta | `big_five`、`linguistic_markers`、`communication_style`、`cognitive_patterns`、`emotional_patterns`、`social_dynamics` | 実験、研究検証 |

### フォールバック動作

```typescript
// リーダー/ジェネレーターは V2 があれば自動的に使用し、なければ V1 にフォールバックする
export function buildResponsePromptFromIdiomarkFile(idiomarkFile, message, options) {
  const personality = idiomarkFile.personality_v2 || idiomarkFile.personality
  return idiomarkFile.personality_v2
    ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
    : buildResponsePrompt(idiomarkFile.personality, message, options)
}
```

---

## V2 実験的ディメンション

### 1. Big Five(OCEAN)モデル

研究に裏打ちされたパーソナリティ心理学の標準:

```typescript
big_five: {
  openness: number           // curiosity, creativity, adventure
  conscientiousness: number  // discipline, organization
  extraversion: number        // social energy
  agreeableness: number       // empathy, cooperation
  neuroticism: number        // emotional stability (low = stable)
}
```

**理由**: 心理学で最も研究されているパーソナリティモデル。独自のトーン属性よりも優れています。

**成功の指標**: パーソナリティがより「一貫した」感じのする LLM 出力

---

### 2. 言語マーカー

心理言語学の研究に由来する繊細な言語パターン:

```typescript
linguistic_markers: {
  pronouns: {
    first_person_singular: number  // "I" = self-focus
    first_person_plural: number    // "we" = group identity
  },
  hedging: {
    frequency: 'low' | 'medium' | 'high'
    common_hedges: ["maybe", "perhaps", "might be"]
  },
  absolutist_language: {
    frequency: number
    common_absolutes: ["always", "never", "every"]
  }
}
```

**理由**: 研究によると、代名詞/ヘッジングのパターンはパーソナリティを強く予測します。

**成功の指標**: 生成された応答がヘッジング/絶対表現のパターンと一致する

---

### 3. コミュニケーションスタイル

```typescript
communication_style: {
  question_frequency: number
  self_disclosure: number
  task_vs_social: number           // -1 (task) to 1 (social)
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant'
}
```

**理由**: 単純な「トーン」では捉えられないインタラクションスタイルを捉えます。

**成功の指標**: チャットがより自然/一貫した感じになる

---

### 4. 認知パターン

```typescript
cognitive_patterns: {
  thinking_style: 'analytical' | 'intuitive' | 'creative'
  decision_making: 'quick' | 'deliberate' | 'data_driven'
  information_processing: 'detailed' | 'big_picture'
}
```

**理由**: 何を考えるか(WHAT)と同じくらい、どう考えるか(HOW)が重要です。

**成功の指標**: 応答に一貫した推論パターンが現れる

---

### 5. 感情パターン

```typescript
emotional_patterns: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic'
  expressiveness: number
  emotional_contagion: number       // picks up others' emotions
}
```

**理由**: 「熱意」だけでは粗すぎます。

**成功の指標**: 感情の幅がより人間らしく感じられる

---

### 6. 社会的ダイナミクス

```typescript
social_dynamics: {
  leadership_style: 'directive' | 'collaborative' | 'supportive'
  status_orientation: number
  humor_targets: {
    self_deprecating: boolean
    targets_others: boolean
  }
}
```

**理由**: 人が階層/集団をどう扱うかを捉えます。

**成功の指標**: 社会的なやり取りが本物に感じられる

---

## 卒業基準

各 V2 ディメンションには明確な**成功指標**があります。データが次を示した場合:

| 指標のしきい値 | アクション |
|-----------------|--------|
| ポジティブなフィードバック 80% 超 | V1 コアへの昇格を検討 |
| 使用 1 万件超でフォールバック 10% 未満 | V1 の標準にする |
| ユーザー満足度との明確な相関 | 次のマイナーバージョンに組み込む |

これが**壊さずにイテレーションする**方法です。

---

## 使用方法

### ユーザー向け

```typescript
import { IdiomarkReader, loadReader } from '@idiomark/core'

// Idiomark ファイルを読み込む - V2 があれば自動的に使用
const reader = await loadReader('./my-personality.idiomark.json')

// V2 データの有無を確認
const summary = reader.getPersonalitySummary()
// personality_v2 が存在すれば、summary に V2 フィールドが含まれる

// 応答を生成 - 利用可能な最良のパーソナリティデータを自動使用
const response = await reader.respond("What's your opinion?")
```

### 開発者向け

```typescript
import { buildResponsePromptFromIdiomarkFile } from '@idiomark/core'

// V2 を自動使用、なければ V1 にフォールバック
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage, {
  userName: 'User',
  task: 'Answer the question'
})

// LLM に送信...
```

---

## バージョニング戦略

### Idiomark のバージョン文字列

- `1.0.0` - V1 コアのみ(安定版)
- `1.1.0` - V1 コア + 昇格した一部の V2 機能
- `2.0.0-beta` - V2 実験版が有効
- `2.0.0` - V2 が安定版に(将来)

### 移行パス

1. **フェーズ 1**(現在): V2 データは任意、並行抽出
2. **フェーズ 2**: V2 ディメンションの指標を追跡
3. **フェーズ 3**: 成功した V2 機能を V1 へ昇格
4. **フェーズ 4**: 実証済み V2 機能をコアに含む V1.1.0

---

## 研究ソース

- [LMLPA: Language Model Linguistic Personality Assessment](https://direct.mit.edu/coli/article/51/2/599/127544/LMLPA-Language-Model-Linguistic-Personality) - MIT
- [Extracting Personality Traits from Online Texts (IJIRSET, 2026)](https://www.ijirset.com/upload/2026/january/62_Extracting%20Personality%20Traits%20from%20Online%20Traits.pdf)
- [Big Five personality model](https://en.wikipedia.org/wiki/Big_Five_personality_traits) - OCEAN
- [Psycholinguistic markers research](https://www.researchgate.net/publication/397105791_Linguistic_feature_selection_for_personality_trait_identification_from_textual_data) - パーソナリティ識別のための特徴選択

---

## まとめ

- ✅ V1 は安定を維持、決して壊さない
- ✅ V2 実験は並行して稼働
- ✅ 後方互換 - 古いファイルもそのまま動く
- ✅ 前方互換 - 新しいコードが V2 を検出して利用
- ✅ データ駆動 - 指標が昇格を導く
- ✅ 研究に基づく - 実際の心理言語学からのディメンション

**これがパーソナリティをリリースするやり方です。**
