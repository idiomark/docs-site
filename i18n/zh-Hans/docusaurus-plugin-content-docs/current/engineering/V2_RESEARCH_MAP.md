# Idiomark V2 研究实施图谱

**版本**: 1.0.0 | **最后更新**: 2026-02-11 | **状态**: 生效中

---

## 执行摘要 {#executive-summary}

本文档将 Idiomark V2 的人格维度与其科学研究基础一一对应，为实施与验证提供理论依据。

**核心原则**：每个 V2 维度都应有已发表的心理语言学研究作支撑。

---

## 研究来源总览 {#research-sources-overview}

| 维度 | 主要研究 | 验证方法 | 实现方式 |
|-----------|------------------|-------------------|-----------------|
| **大五人格** | Costa & McCrae (1992) | IPIP-NEO 相关性 | LLM 提取 |
| **语言标记** | LIWC（Pennebaker） | LIWC 软件对比 | 基于规则的分析 |
| **沟通风格** | Norton (1983)、提问相关研究 | A/B 用户测试 | LLM 提取 |
| **认知模式** | 认知风格文献 | 专家评估 | LLM 提取 |
| **情绪模式** | 情绪智力研究 | 用户偏好测试 | LLM 提取 |
| **社交动态** | 社会心理学研究 | 用户反馈 | LLM 提取 |

---

## 1. 大五人格（OCEAN）模型 {#1-big-five-ocean-personality-model}

### 研究基础 {#research-foundation-1}

**主要来源**：Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*

**理论**：五因素模型是科学验证最充分的人格框架：

| 特质 | 描述 | 高分 | 低分 |
|-------|-------------|-------------|------------|
| **开放性（Openness）** | 好奇心、创造力、偏好多样性 | 富想象力、爱冒险 | 务实、传统 |
| **尽责性（Conscientiousness）** | 条理性、自律、追求成就 | 有条理、可靠 | 随性、灵活 |
| **外向性（Extraversion）** | 社交能量、果断、积极情绪 | 外向、精力充沛 | 内敛、独处 |
| **宜人性（Agreeableness）** | 共情、合作、信任 | 友善、有同情心 | 好质疑、好竞争 |
| **神经质（Neuroticism）** | 情绪稳定性（反向计分） | 低分 = 稳定、平静 | 高分 = 敏感、焦虑 |

### 实现策略 {#implementation-strategy-1}

**方案**：基于 LLM 的提取，并对照 IPIP-NEO 量表验证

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

### 验证协议 {#validation-protocol-1}

```typescript
// Validate against IPIP-NEO-120 inventory results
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
    significant: avgCorrelation > 0.7  // Target correlation
  }
}
```

**成功标准**：
- 每项特质的 Pearson 相关系数 r > 0.7
- 具有统计显著性（p < 0.01）
- 在至少 50 份已验证档案上测试

---

## 2. 语言标记 {#2-linguistic-markers}

### 研究基础 {#research-foundation-2}

**主要来源**：Pennebaker, J. W., et al. (2015). *The Development and Psychometric Properties of LIWC2015*

**理论**：语言使用模式揭示心理状态：

| 标记 | 心理学含义 | 研究发现 |
|---------|----------------------|------------------|
| **第一人称单数（I、me、my）** | 自我聚焦、抑郁、不安全感 | 抑郁人群中更高，地位较低者更高 |
| **第一人称复数（we、us、our）** | 群体认同、社会联结 | 团队导向语境中更高 |
| **第二人称（you、your）** | 受众聚焦、参与度 | 说服性沟通中更高 |
| **模糊限制语（maybe、perhaps）** | 不确定性、礼貌 | 学术写作与跨文化语境中更高 |
| **绝对化词汇（always、never）** | 确定性、僵化 | 威权式思维中更高 |

### 实现策略 {#implementation-strategy-2}

**方案**：基于规则的模式匹配（无需 LLM）

```typescript
// LIWC-inspired word lists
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

    // Count pronouns
    const iPronouns = this.countCategory(tokens, LIWC_CATEGORIES.pronoun_i)
    const wePronouns = this.countCategory(tokens, LIWC_CATEGORIES.pronoun_we)
    const youPronouns = this.countCategory(tokens, LIWC_CATEGORIES.pronoun_you)

    // Count hedges
    const hedgeCount = this.countCategory(tokens, LIWC_CATEGORIES.hedges)
    const hedgeFrequency = this.classifyFrequency(hedgeCount / wordCount)

    // Count absolutist words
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

### 验证协议 {#validation-protocol-2}

```typescript
// Compare against LIWC2015 software output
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

**成功标准**：
- 对照 LIWC2015 准确率 > 95%
- 代词计数相关系数 r > 0.95
- 模糊限制语/绝对化语言的误报率 < 5%

---

## 3. 沟通风格 {#3-communication-style}

### 研究基础 {#research-foundation-3}

**主要来源**：
- Norton, R. (1983). *Communicator Style*
- 关于会话中提问模式的研究

**理论**：沟通风格在个体间存在系统性差异：

| 维度 | 研究发现 | 行为指标 |
|-----------|------------------|-------------------|
| **提问频率** | 因专业、性别、文化而异 | 文本中问题占比 |
| **自我暴露** | 增进亲密与信任 | 个人信息分享 |
| **任务 vs 社交聚焦** | 与人格、情境相关 | 任务/社交内容之比 |
| **冲突处理方式** | 存在文化与个体差异 | 直接、委婉、回避 |
| **解释风格** | 认知风格差异 | 字数、详略程度 |

### 实现策略 {#implementation-strategy-3}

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

### 验证协议 {#validation-protocol-3}

- **专家评分**：请沟通领域专家评估提取出的风格
- **评分者间信度**：Cohen's kappa > 0.7
- **用户反馈**：对生成回复做 A/B 测试

---

## 4. 认知模式 {#4-cognitive-patterns}

### 研究基础 {#research-foundation-4}

**主要来源**：
- Sternberg, R. J. (1997). *Thinking Styles*
- 关于认知风格差异的研究

**理论**：人们具有特征性的思维模式：

| 模式 | 描述 | 行为标记 |
|----------|-------------|-------------------|
| **分析型** | 拆解问题、系统化 | "让我一步步分析" |
| **直觉型** | 凭直觉、模式识别 | "我的直觉告诉我……" |
| **创造型** | 富想象力、新颖思路 | "如果我们试试……会怎样" |
| **务实型** | 重实际、结果导向 | "最快的解决方案是什么？" |

### 实现策略 {#implementation-strategy-4}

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

## 5. 情绪模式 {#5-emotional-patterns}

### 研究基础 {#research-foundation-5}

**主要来源**：
- 情绪智力研究（Goleman、Salovey & Mayer）
- 情感理论

**理论**：情绪表达存在系统性差异：

| 模式 | 描述 | 行为标记 |
|----------|-------------|-------------------|
| **基线语气** | 总体情绪倾向 | 乐观、中性、悲观的语言 |
| **表达性** | 沟通中的情绪跨度 | 情绪词汇的多样性 |
| **情绪感染** | 对他人情绪的敏感度 | 镜像反应、共情回应 |
| **情绪多样性** | 表达出的情绪范围 | 独特情绪词的数量 |

### 实现策略 {#implementation-strategy-5}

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

## 6. 社交动态 {#6-social-dynamics}

### 研究基础 {#research-foundation-6}

**主要来源**：
- 领导风格研究（Lewin、Lippitt、White）
- 权力动态研究

**理论**：社交行为模式揭示人格：

| 模式 | 描述 | 行为标记 |
|----------|-------------|-------------------|
| **领导风格** | 领导群体的方式 | 指令型、协作型、支持型 |
| **地位取向** | 对层级的重视程度 | 正式用语、引用权威 |
| **幽默对象** | 这个人拿什么开玩笑 | 自己、他人、情境、禁忌 |

### 实现策略 {#implementation-strategy-6}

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

## 研究验证时间线 {#research-validation-timeline}

| 阶段 | 时长 | 活动 | 成功标准 |
|-------|----------|-------------|------------------|
| **文献综述** | 2 周 | 汇编研究论文、定义维度 | 所有维度都有来源 |
| **原型** | 4 周 | 实现提取方法 | 所有维度均可提取 |
| **验证** | 8 周 | 对照已验证的量表对比 | 相关系数 > 0.7 |
| **优化** | 4 周 | 基于验证结果改进提示词 | 达到质量目标 |
| **文档** | 2 周 | 记录研究依据 | 公开的研究文档 |

---

## 参考文献 {#references}

1. Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*. Psychological Assessment Resources.

2. Pennebaker, J. W., Boyd, R. L., Jordan, K., & Blackburn, K. (2015). *The Development and Psychometric Properties of LIWC2015*. UT Austin.

3. Goldberg, L. R. (1990). *An alternative "description of personality": The Big-Five factor structure*. Journal of Personality and Social Psychology.

4. Norton, R. (1983). *Communicator style: The construction of a taxonomic scale*. Communication Yearbook.

5. Sternberg, R. J. (1997). *Thinking Styles*. Cambridge University Press.

6. Goleman, D. (1995). *Emotional Intelligence*. Bantam Books.

---

**文档负责人**：Idiomark 研究团队
**最后更新**：2026-02-11
**下次审查**：2026-03-11
