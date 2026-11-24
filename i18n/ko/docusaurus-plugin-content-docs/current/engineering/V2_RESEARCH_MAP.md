# Idiomark V2 연구 구현 맵

**버전**: 1.0.0 | **마지막 업데이트**: 2026-02-11 | **상태**: 활성

---

## 요약

이 문서는 Idiomark V2 성격 차원을 과학적 연구 기반에 매핑하여 구현과 검증의 이론적 근거를 제공합니다.

**핵심 원칙**: 모든 V2 차원은 발표된 심리언어학 연구에 근거해야 합니다.

---

## 연구 출처 개요

| 차원 | 주요 연구 | 검증 방법 | 구현 |
|-----------|------------------|-------------------|-----------------|
| **Big Five** | Costa & McCrae (1992) | IPIP-NEO 상관관계 | LLM 추출 |
| **언어 마커** | LIWC (Pennebaker) | LIWC 소프트웨어 비교 | 룰 기반 분석 |
| **커뮤니케이션 스타일** | Norton (1983), 질문에 관한 연구 | A/B 사용자 테스트 | LLM 추출 |
| **인지 패턴** | 인지 스타일 문헌 | 전문가 평가 | LLM 추출 |
| **감정 패턴** | 감성 지능 연구 | 사용자 선호 테스트 | LLM 추출 |
| **사회적 역학** | 사회심리학 연구 | 사용자 피드백 | LLM 추출 |

---

## 1. Big Five (OCEAN) 성격 모델

### 연구 기반

**주요 출처**: Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*

**이론**: 5요인 모델은 과학적으로 가장 많이 검증된 성격 프레임워크입니다:

| 트레이트 | 설명 | 높은 점수 | 낮은 점수 |
|-------|-------------|-------------|------------|
| **Openness** | 호기심, 창의성, 다양성 선호 | 상상력 풍부함, 모험적 | 실용적, 전통적 |
| **Conscientiousness** | 조직성, 규율, 성취 지향 | 정리된, 신뢰할 수 있음 | 즉흥적, 유연함 |
| **Extraversion** | 사회적 에너지, 자기주장성, 긍정 정서 | 외향적, 에너지 넘침 | 내성적, 단독 지향 |
| **Agreeableness** | 공감, 협력, 신뢰 | 친절한, 동정적 | 도전적, 경쟁적 |
| **Neuroticism** | 정서적 안정성 (역코딩) | 낮음 = 안정적, 차분함 | 높음 = 민감한, 불안한 |

### 구현 전략

**접근법**: IPIP-NEO 인벤토리 대비 검증을 갖춘 LLM 기반 추출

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

### 검증 프로토콜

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

**성공 기준**:
- 트레이트별 피어슨 상관계수 r > 0.7
- 통계적으로 유의함 (p < 0.01)
- 최소 50개의 검증된 프로필에서 테스트

---

## 2. 언어 마커

### 연구 기반

**주요 출처**: Pennebaker, J. W., et al. (2015). *The Development and Psychometric Properties of LIWC2015*

**이론**: 언어 사용 패턴은 심리 상태를 드러냅니다:

| 마커 | 심리적 의미 | 연구 결과 |
|---------|----------------------|------------------|
| **1인칭 단수 (I, me, my)** | 자기 초점, 우울, 불안감 | 우울에서 더 높은 사용, 낮은 지위 |
| **1인칭 복수 (we, us, our)** | 집단 정체성, 사회적 연결 | 팀 지향 맥락에서 더 높음 |
| **2인칭 (you, your)** | 청중 초점, 몰입 | 설득 커뮤니케이션에서 더 높음 |
| **완화 표현 (maybe, perhaps)** | 불확실성, 정중함 | 학술 저작, 문화 간에서 더 높음 |
| **절대주의 단어 (always, never)** | 확신, 경직성 | 권위주의적 사고에서 더 높음 |

### 구현 전략

**접근법**: 룰 기반 패턴 매칭 (LLM 불필요)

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

### 검증 프로토콜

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

**성공 기준**:
- LIWC2015 대비 95% 초과 정확도
- 대명사 카운트에 대한 상관계수 r > 0.95
- 완화/절대주의 표현의 오탐률 5% 미만

---

## 3. 커뮤니케이션 스타일

### 연구 기반

**주요 출처**:
- Norton, R. (1983). *Communicator Style*
- 대화에서의 질문 패턴에 관한 연구

**이론**: 커뮤니케이션 스타일은 개인 간에 체계적으로 다릅니다:

| 차원 | 연구 결과 | 행동 지표 |
|-----------|------------------|-------------------|
| **질문 빈도** | 전문성, 성별, 문화에 따라 다름 | 텍스트에서 질문의 비율 |
| **자기 개방** | 친밀감과 신뢰 증가 | 개인 정보 공유 |
| **과제 대 사회 초점** | 성격, 맥락과 관련 | 과제/사회 콘텐츠의 비율 |
| **갈등 접근법** | 문화적, 개인적 차이 | 직접적, 외교적, 회피적 |
| **설명 스타일** | 인지 스타일 차이 | 단어 수, 상세 수준 |

### 구현 전략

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

### 검증 프로토콜

- **전문가 평점**: 커뮤니케이션 전문가가 추출된 스타일을 평가
- **평가자 간 신뢰도**: Cohen's kappa > 0.7
- **사용자 피드백**: 생성된 응답의 A/B 테스트

---

## 4. 인지 패턴

### 연구 기반

**주요 출처**:
- Sternberg, R. J. (1997). *Thinking Styles*
- 인지 스타일 차이에 관한 연구

**이론**: 사람들은 특유의 사고 패턴을 가집니다:

| 패턴 | 설명 | 행동 마커 |
|----------|-------------|-------------------|
| **분석적** | 문제 분해, 체계적 | "단계별로 분석해 보자" |
| **직관적** | 직감 기반, 패턴 인식 | "내 직감은 말해줘..." |
| **창의적** | 상상력, 새로운 접근 | "우리가 시도하면 어때..." |
| **실용적** | 실용적, 결과 지향 | "가장 빠른 해결책은 뭐지?" |

### 구현 전략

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

## 5. 감정 패턴

### 연구 기반

**주요 출처**:
- 감성 지능 연구 (Goleman, Salovey & Mayer)
- 정동 이론

**이론**: 감정 표현은 체계적으로 다릅니다:

| 패턴 | 설명 | 행동 마커 |
|----------|-------------|-------------------|
| **기준 톤** | 전반적인 정서적 전망 | 낙관적, 중립적, 비관적 언어 |
| **표현력** | 커뮤니케이션에서의 감정 범위 | 다양한 감정 단어 |
| **감정 전이** | 타인의 감정에 대한 민감도 | 미러링, 공감 응답 |
| **감정 다양성** | 표현된 감정의 범위 | 고유 감정 단어의 수 |

### 구현 전략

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

## 6. 사회적 역학

### 연구 기반

**주요 출처**:
- 리더십 스타일 연구 (Lewin, Lippitt, White)
- 권력 역학 연구

**이론**: 사회적 행동 패턴은 성격을 드러냅니다:

| 패턴 | 설명 | 행동 마커 |
|----------|-------------|-------------------|
| **리더십 스타일** | 집단을 이끄는 방식 | 지시적, 협력적, 지원적 |
| **지위 지향** | 위계에 두는 중요도 | 격식 있는 언어, 권위 참조 |
| **유머 대상** | 무엇에 대해 농담하는지 | 자기, 타인, 상황, 금기 |

### 구현 전략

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

## 연구 검증 타임라인

| 단계 | 기간 | 활동 | 성공 기준 |
|-------|----------|-------------|------------------|
| **문헌 검토** | 2주 | 연구 논문 정리, 차원 정의 | 모든 차원에 출처 존재 |
| **프로토타입** | 4주 | 추출 방법 구현 | 모든 차원 추출 가능 |
| **검증** | 8주 | 검증된 도구와 비교 | 상관계수 0.7 초과 |
| **정교화** | 4주 | 검증 기반 프롬프트 개선 | 품질 목표 달성 |
| **문서화** | 2주 | 연구 기반 문서화 | 공개 연구 문서 |

---

## 참고 문헌

1. Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*. Psychological Assessment Resources.

2. Pennebaker, J. W., Boyd, R. L., Jordan, K., & Blackburn, K. (2015). *The Development and Psychometric Properties of LIWC2015*. UT Austin.

3. Goldberg, L. R. (1990). *An alternative "description of personality": The Big-Five factor structure*. Journal of Personality and Social Psychology.

4. Norton, R. (1983). *Communicator style: The construction of a taxonomic scale*. Communication Yearbook.

5. Sternberg, R. J. (1997). *Thinking Styles*. Cambridge University Press.

6. Goleman, D. (1995). *Emotional Intelligence*. Bantam Books.

---

**문서 소유자**: Idiomark 연구 팀
**마지막 업데이트**: 2026-02-11
**다음 리뷰**: 2026-03-11
