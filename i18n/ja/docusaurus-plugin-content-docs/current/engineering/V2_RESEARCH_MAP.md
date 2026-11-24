# Idiomark V2 研究実装マップ

**バージョン**: 1.0.0 | **最終更新**: 2026-02-11 | **ステータス**: アクティブ

---

## エグゼクティブサマリー

このドキュメントでは、Idiomark V2 のパーソナリティディメンションをその科学的な研究基盤にマッピングし、実装と検証の理論的根拠を示します。

**基本原則**: すべての V2 ディメンションは、公開された心理言語学の研究に基づいているべきです。

---

## 研究ソースの概要

| ディメンション | 主要な研究 | 検証方法 | 実装 |
|-----------|------------------|-------------------|-----------------|
| **Big Five** | Costa & McCrae (1992) | IPIP-NEO との相関 | LLM 抽出 |
| **言語マーカー** | LIWC (Pennebaker) | LIWC ソフトウェアとの比較 | ルールベース解析 |
| **コミュニケーションスタイル** | Norton (1983)、質問に関する研究 | A/B ユーザーテスト | LLM 抽出 |
| **認知パターン** | 認知スタイルの文献 | 専門家評価 | LLM 抽出 |
| **感情パターン** | 感情知能の研究 | ユーザー選好テスト | LLM 抽出 |
| **社会的ダイナミクス** | 社会心理学の研究 | ユーザーフィードバック | LLM 抽出 |

---

## 1. Big Five (OCEAN) パーソナリティモデル

### 研究基盤

**主要ソース**: Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*

**理論**: 五因子モデルは、科学的に最も検証されたパーソナリティフレームワークです:

| 特性 | 説明 | 高スコア | 低スコア |
|-------|-------------|-------------|------------|
| **開放性 (Openness)** | 好奇心、創造性、多様性の好み | 想像力豊か、冒険的 | 実用的、伝統的 |
| **誠実性 (Conscientiousness)** | 組織性、規律、達成欲 | 段取りが良い、信頼できる | 即興的、柔軟 |
| **外向性 (Extraversion)** | 社会的エネルギー、自己主張、ポジティブな感情 | 社交的、エネルギッシュ | 内向的、孤独を好む |
| **協調性 (Agreeableness)** | 共感、協力、信頼 | 友好的、思いやりがある | 挑戦的、競争的 |
| **神経症的傾向 (Neuroticism)** | 情緒の安定性(逆スコア) | 低 = 安定、落ち着いている | 高 = 敏感、不安気味 |

### 実装戦略

**アプローチ**: IPIP-NEO インベントリに対する検証付きの LLM ベース抽出

```typescript
// Prompt Engineering Strategy
const BIG_FIVE_EXTRACTION_PROMPT = `
You are a personality psychologist analyzing text samples.

For each of the Big Five traits, provide:
1. Score (0.0 - 1.0)
2. Confidence (0.0 - 1.0)
3. Evidence (quotes from text)

SCORING GUIDE:
Openness: Look for curiosity, creativity, new experiences
  - High: "I love exploring new ideas", "Let's try something different"
  - Low: "I prefer established methods", "This is how we've always done it"

Conscientiousness: Look for organization, planning, reliability
  - High: "I have a detailed plan", "I always meet deadlines"
  - Low: "I'll figure it out as I go", "I work better spontaneously"

Extraversion: Look for social energy, enthusiasm
  - High: "I love meeting new people", "Let's collaborate on this"
  - Low: "I prefer working alone", "I need quiet to think"

Agreeableness: Look for empathy, cooperation, harmony
  - High: "Let's find a solution that works for everyone", "I understand your perspective"
  - Low: "This approach is wrong", "I disagree strongly"

Neuroticism: Look for emotional expression, stress, worry
  - High (low stability): "I'm worried about this", "This is stressful"
  - Low (high stability): "I'm confident this will work", "No concerns here"

Text to analyze:
{{text_samples}}

Output JSON:
{
  "big_five": {
    "openness": {"score": 0.0-1.0, "confidence": 0.0-1.0, "evidence": ["quote1", "quote2"]},
    ...
  }
}
`
```

### 検証プロトコル

```typescript
// IPIP-NEO-120 インベントリの結果に対して検証する
interface BigFiveValidation {
  idiomarkScores: BigFivePersonality
  ipipScores: BigFivePersonality
  correlation: number  // Pearson r
  significant: boolean  // p < 0.05
}

async function validateBigFive(
  extractedPersonality: BigFivePersonality,
  ipipScores: BigFivePersonality
): Promise<BigFiveValidation> {
  const correlations = {
    openness: pearson(extractedPersonality.openness, ipipScores.openness),
    conscientiousness: pearson(extractedPersonality.conscientiousness, ipipScores.conscientiousness),
    extraversion: pearson(extractedPersonality.extraversion, ipipScores.extraversion),
    agreeableness: pearson(extractedPersonality.agreeableness, ipipScores.agreeableness),
    neuroticism: pearson(extractedPersonality.neuroticism, ipipScores.neuroticism)
  }

  const avgCorrelation = mean(Object.values(correlations))

  return {
    idiomarkScores: extractedPersonality,
    ipipScores,
    correlation: avgCorrelation,
    significant: avgCorrelation > 0.7  // 目標の相関
  }
}
```

**成功基準**:
- 各特性でピアソン相関 r > 0.7
- 統計的に有意 (p < 0.01)
- 検証済みプロフィール最低 50 件でテスト

---

## 2. 言語マーカー

### 研究基盤

**主要ソース**: Pennebaker, J. W., et al. (2015). *The Development and Psychometric Properties of LIWC2015*

**理論**: 言語使用のパターンは心理状態を明らかにします:

| マーカー | 心理的な意味 | 研究の知見 |
|---------|----------------------|------------------|
| **一人称単数 (I, me, my)** | 自己への焦点、抑うつ、不安 | 抑うつ状態で使用が増加、地位が低いほど多い |
| **一人称複数 (we, us, our)** | 集団のアイデンティティ、社会的つながり | チーム志向の文脈で増加 |
| **二人称 (you, your)** | 聴衆への焦点、関与 | 説得的なコミュニケーションで増加 |
| **ヘッジング (maybe, perhaps)** | 不確実性、丁寧さ | 学術執筆、異文化間で増加 |
| **絶対表現 (always, never)** | 確信、硬直性 | 権威主義的な思考で増加 |

### 実装戦略

**アプローチ**: ルールベースのパターンマッチング(LLM 不要)

```typescript
// LIWC に着想を得た語彙リスト
const LIWC_CATEGORIES = {
  // Pronouns
  pronoun_i: ['i', 'me', 'my', 'mine', 'myself'],
  pronoun_we: ['we', 'us', 'our', 'ours', 'ourselves'],
  pronoun_you: ['you', 'your', 'yours', 'yourself', 'yourselves'],

  // Hedges
  hedges: [
    'maybe', 'perhaps', 'possibly', 'might', 'could', 'may',
    'sort of', 'kind of', 'somewhat', 'rather', 'quite',
    'appear', 'seem', 'tend to'
  ],

  // Absolutist words
  absolutist: [
    'always', 'never', 'every', 'all', 'none', 'nothing',
    'absolutely', 'completely', 'totally', 'entirely', 'perfectly',
    'impossible', 'certainly', 'undoubtedly'
  ]
}

export class LinguisticMarkerAnalyzer {
  analyze(text: string): LinguisticMarkers {
    const tokens = text.toLowerCase().split(/\s+/)
    const wordCount = tokens.length

    // 代名詞を数える
    const iPronouns = this.countCategory(tokens, LIWC_CATEGORIES.pronoun_i)
    const wePronouns = this.countCategory(tokens, LIWC_CATEGORIES.pronoun_we)
    const youPronouns = this.countCategory(tokens, LIWC_CATEGORIES.pronoun_you)

    // ヘッジを数える
    const hedgeCount = this.countCategory(tokens, LIWC_CATEGORIES.hedges)
    const hedgeFrequency = this.classifyFrequency(hedgeCount / wordCount)

    // 絶対表現を数える
    const absolutistCount = this.countCategory(tokens, LIWC_CATEGORIES.absolutist)
    const absolutistFrequency = absolutistCount / wordCount

    return {
      pronouns: {
        first_person_singular: iPronouns / wordCount,
        first_person_plural: wePronouns / wordCount,
        second_person: youPronouns / wordCount
      },
      hedging: {
        frequency: hedgeFrequency,
        common_hedges: this.extractTopMatches(text, LIWC_CATEGORIES.hedges, 5)
      },
      absolutist_language: {
        frequency: absolutistFrequency,
        common_absolutes: this.extractTopMatches(text, LIWC_CATEGORIES.absolutist, 5)
      }
    }
  }

  private countCategory(tokens: string[], category: string[]): number {
    const set = new Set(category)
    return tokens.filter(t => set.has(t)).length
  }

  private classifyFrequency(ratio: number): 'low' | 'medium' | 'high' {
    if (ratio < 0.02) return 'low'
    if (ratio < 0.05) return 'medium'
    return 'high'
  }
}
```

### 検証プロトコル

```typescript
// LIWC2015 ソフトウェアの出力と比較する
interface LIWCValidation {
  marker: string
  idiomarkValue: number
  liwcValue: number
  accuracy: number  // Should be > 95%
}

async function validateLinguisticMarkers(
  textSamples: string[]
): Promise<LIWCValidation[]> {
  const results: LIWCValidation[] = []

  for (const text of textSamples) {
    const idiomarkMarkers = new LinguisticMarkerAnalyzer().analyze(text)
    const liwcMarkers = await runLIWC(text)

    results.push({
      marker: 'first_person_singular',
      idiomarkValue: idiomarkMarkers.pronouns.first_person_singular,
      liwcValue: liwcMarkers.pronoun.i,
      accuracy: 1 - Math.abs(idiomarkMarkers.pronouns.first_person_singular - liwcMarkers.pronoun.i)
    })
    // ... other markers
  }

  return results
}
```

**成功基準**:
- LIWC2015 と比較して > 95% の精度
- 代名詞のカウントで相関 r > 0.95
- ヘッジ/絶対表現の偽陽性率 < 5%

---

## 3. コミュニケーションスタイル

### 研究基盤

**主要ソース**:
- Norton, R. (1983). *Communicator Style*
- 会話における質問パターンの研究

**理論**: コミュニケーションスタイルは個人ごとに体系的に異なります:

| ディメンション | 研究の知見 | 行動指標 |
|-----------|------------------|-------------------|
| **質問頻度** | 専門性、性別、文化によって異なる | テキスト中の質問の割合 |
| **自己開示** | 親密さと信頼を高める | 個人的な情報の共有 |
| **タスク対社交の焦点** | パーソナリティや文脈に関連 | タスク/社交コンテンツの比率 |
| **コンフリクトへのアプローチ** | 文化的・個人的な違い | 直接的、外交的、回避的 |
| **説明スタイル** | 認知スタイルの違い | 語数、詳細度 |

### 実装戦略

```typescript
const COMMUNICATION_STYLE_PROMPT = `
Analyze communication style from the following text samples:

For each dimension, provide:
1. Value or classification
2. Confidence (0.0 - 1.0)
3. Evidence (quotes)

DIMENSIONS:

Question Frequency (0.0 - 1.0):
- High (0.7+): Asks many questions, seeks input
- Medium (0.3-0.7): Balanced questions and statements
- Low (<0.3): Makes statements, rarely asks

Self-Disclosure (0.0 - 1.0):
- High: Shares personal feelings, experiences
- Medium: Some personal sharing
- Low: Professional, impersonal

Task vs Social (-1.0 to 1.0):
- Negative (-1.0): Purely task-focused, no social content
- Neutral (0.0): Balanced
- Positive (1.0): Purely social, relationship-focused

Conflict Approach:
- Direct: "This won't work because..."
- Diplomatic: "I see your point, however..."
- Avoidant: Changes subject, uses humor
- Collaborative: "Let's find a solution together"

Explanation Style:
- Terse: Minimal detail, brief responses
- Concise: Essential info only
- Balanced: Appropriate detail
- Detailed: Comprehensive explanations

Text:
{{text_samples}}

Output JSON:
{
  "communication_style": {
    "question_frequency": 0.0-1.0,
    "self_disclosure": 0.0-1.0,
    "task_vs_social": -1.0 to 1.0,
    "conflict_approach": "direct|diplomatic|avoidant|collaborative",
    "explanation_style": "terse|concise|balanced|detailed",
    "confidence": 0.0-1.0,
    "evidence": {...}
  }
}
`
```

### 検証プロトコル

- **専門家評価**: コミュニケーションの専門家に抽出されたスタイルを評価してもらう
- **評価者間信頼性**: Cohen's kappa > 0.7
- **ユーザーフィードバック**: 生成された応答の A/B テスト

---

## 4. 認知パターン

### 研究基盤

**主要ソース**:
- Sternberg, R. J. (1997). *Thinking Styles*
- 認知スタイルの違いに関する研究

**理論**: 人には特徴的な思考パターンがあります:

| パターン | 説明 | 行動指標 |
|----------|-------------|-------------------|
| **分析的** | 問題を分解、体系的 | "Let me analyze this step by step" |
| **直感的** | 直感ベース、パターン認識 | "My instinct tells me..." |
| **創造的** | 想像力豊か、斬新なアプローチ | "What if we tried..." |
| **実用的** | 実践的、結果志向 | "What's the fastest solution?" |

### 実装戦略

```typescript
const COGNITIVE_PATTERNS_PROMPT = `
Analyze cognitive patterns from text samples:

Thinking Style:
- Analytical: Uses logic, breaks down problems, systematic
- Intuitive: Relies on instinct, pattern recognition
- Creative: Imaginative, unconventional approaches
- Pragmatic: Practical, results-focused

Decision Making:
- Quick: Decisive, acts on available info
- Deliberate: Thorough analysis before deciding
- Collaborative: Seeks input before deciding
- Data-driven: Requires evidence/data

Information Processing:
- Detailed: Examines all aspects
- Big Picture: Focuses on overall patterns
- Synthesizing: Integrates multiple sources

Learning Preference:
- Theoretical: Prefers concepts and models
- Hands-on: Learns by doing
- Observational: Learns by watching

Text:
{{text_samples}}

Output JSON:
{
  "cognitive_patterns": {
    "thinking_style": "...",
    "decision_making": "...",
    "information_processing": "...",
    "learning_preference": "...",
    "confidence": 0.0-1.0
  }
}
`
```

---

## 5. 感情パターン

### 研究基盤

**主要ソース**:
- 感情知能の研究(Goleman、Salovey & Mayer)
- 情動理論

**理論**: 感情表現は体系的に異なります:

| パターン | 説明 | 行動指標 |
|----------|-------------|-------------------|
| **基準トーン** | 全般的な感情的な見方 | 楽観的、中立的、悲観的な言語 |
| **表現性** | コミュニケーションにおける感情の幅 | 感情語のバラエティ |
| **感情伝染** | 他人の感情への感受性 | ミラーリング、共感的応答 |
| **感情の多様性** | 表現される感情の幅 | 一意な感情語の数 |

### 実装戦略

```typescript
const EMOTIONAL_PATTERNS_PROMPT = `
Analyze emotional patterns from text samples:

Baseline Tone:
- Optimistic: Generally positive, hopeful language
- Neutral: Balanced positive and negative
- Realistic: Acknowledges both positives and constraints
- Pessimistic: Generally negative, cautious

Expressiveness (0.0 - 1.0):
- High: Wide range of emotions, expressive
- Medium: Some emotional variety
- Low: Reserved, limited emotional range

Emotional Contagion (0.0 - 1.0):
- High: Picks up and mirrors others' emotions
- Medium: Some emotional sensitivity
- Low: Emotionally independent

Text:
{{text_samples}}

Output JSON:
{
  "emotional_patterns": {
    "baseline_tone": "optimistic|neutral|realistic|pessimistic",
    "expressiveness": 0.0-1.0,
    "emotional_contagion": 0.0-1.0,
    "emotion_word_diversity": "low|medium|high",
    "confidence": 0.0-1.0
  }
}
`
```

---

## 6. 社会的ダイナミクス

### 研究基盤

**主要ソース**:
- リーダーシップスタイルの研究(Lewin、Lippitt、White)
- 権力ダイナミクスの研究

**理論**: 社会行動のパターンはパーソナリティを明らかにします:

| パターン | 説明 | 行動指標 |
|----------|-------------|-------------------|
| **リーダーシップスタイル** | 集団を率いる際のアプローチ | 指令型、協調型、支援型 |
| **地位志向** | 階層に置く重要性 | フォーマルな言語、権威への言及 |
| **ユーモアの標的** | 何について冗談を言うか | 自分、他人、状況、タブー |

### 実装戦略

```typescript
const SOCIAL_DYNAMICS_PROMPT = `
Analyze social dynamics from text samples:

Leadership Style:
- Directive: "Here's what we need to do", "I'll handle this"
- Collaborative: "What do you think?", "Let's work together"
- Supportive: "How can I help?", "What do you need?"
- Situational: Adapts based on context

Status Orientation (0.0 - 1.0):
- High: Formal titles, respect for hierarchy
- Low: Informal, egalitarian

Humor Targets:
- Self-deprecating: Makes self the butt of jokes
- Targets others: Jokes about other people
- Targets situations: Finds humor in circumstances
- Taboo topics: Topics joked about

Text:
{{text_samples}}

Output JSON:
{
  "social_dynamics": {
    "leadership_style": "directive|collaborative|supportive|situational",
    "status_orientation": 0.0-1.0,
    "humor_targets": {
      "self_deprecating": true/false,
      "targets_others": true/false,
      "targets_situations": true/false,
      "taboo_topics": ["topic1", "topic2"]
    },
    "confidence": 0.0-1.0
  }
}
`
```

---

## 研究検証のタイムライン

| フェーズ | 期間 | アクティビティ | 成功基準 |
|-------|----------|-------------|------------------|
| **文献レビュー** | 2 週間 | 研究論文の収集、ディメンションの定義 | すべてのディメンションにソースがある |
| **プロトタイプ** | 4 週間 | 抽出手法の実装 | すべてのディメンションが抽出可能 |
| **検証** | 8 週間 | 検証済みの測定器具との比較 | 相関 > 0.7 |
| **改良** | 4 週間 | 検証結果に基づくプロンプトの改善 | 品質目標の達成 |
| **ドキュメント化** | 2 週間 | 研究根拠のドキュメント化 | 公開研究ドキュメント |

---

## 参考文献

1. Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*. Psychological Assessment Resources.

2. Pennebaker, J. W., Boyd, R. L., Jordan, K., & Blackburn, K. (2015). *The Development and Psychometric Properties of LIWC2015*. UT Austin.

3. Goldberg, L. R. (1990). *An alternative "description of personality": The Big-Five factor structure*. Journal of Personality and Social Psychology.

4. Norton, R. (1983). *Communicator style: The construction of a taxonomic scale*. Communication Yearbook.

5. Sternberg, R. J. (1997). *Thinking Styles*. Cambridge University Press.

6. Goleman, D. (1995). *Emotional Intelligence*. Bantam Books.

---

**ドキュメントオーナー**: Idiomark リサーチチーム
**最終更新**: 2026-02-11
**次回レビュー**: 2026-03-11
