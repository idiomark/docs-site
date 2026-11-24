# Idiomark V2 테스팅 및 검증 계획

**버전**: 1.0.0 | **마지막 업데이트**: 2026-02-11 | **상태**: 활성

---

## 요약

이 문서는 Idiomark V2 실험적 기능에 대한 포괄적인 테스팅 및 검증 전략을 정의합니다. V2는 일반적인 단위 테스트를 넘어 **과학적 검증**이 필요한 심리언어학 기반 성격 차원을 도입합니다.

**핵심 원칙**:
1. **단위 테스트**는 코드 정확성을 보장
2. **통합 테스트**는 시스템 동작을 보장
3. **A/B 테스트**는 품질 향상을 보장
4. **사람 평가**는 성격의 진정성을 보장
5. **연구 검증**은 과학적 근거를 보장

---

## 테스팅 피라미드

```
                    ┌─────────────────────────┐
                    │    Human Evaluation    │  ← High value, slow
                    │  (Authenticity check) │
                    └──────────┬─────────────┘
                               │
                    ┌──────────▼─────────────┐
                    │      A/B Testing       │  ← User preference
                    │  (V1 vs V2 quality)  │
                    └──────────┬─────────────┘
                               │
                    ┌──────────▼─────────────┐
                    │   Integration Tests    │  ← System behavior
                    │  (End-to-end flows)   │
                    └──────────┬─────────────┘
                               │
                    ┌──────────▼─────────────┐
                    │      Unit Tests        │  ← Fast, automated
                    │  (Code correctness)    │
                    └────────────────────────┘
```

---

## 1. 단위 테스팅 전략

### 커버리지 요구사항

| 패키지 | 목표 커버리지 | 상태 |
|---------|----------------|--------|
| `@idiomark/core` (types-v2.ts) | 100% | ⬜ |
| `@idiomark/core` (analyzers) | 90% | ⬜ |
| `@idiomark/core` (prompts-v2) | 85% | ⬜ |
| `@idiomark/core` (readers-v2) | 90% | ⬜ |
| `@idiomark/cli` (V2 명령어) | 80% | ⬜ |

### 테스트 카테고리

#### 1.1 타입 검증 테스트

```typescript
// packages/core/src/__tests__/types-v2.test.ts
import { validateIdiomarkFileV2, PersonalityV2 } from '../types-v2'

describe('PersonalityV2 Type Validation', () => {
  describe('Big Five Personality', () => {
    it('should accept valid OCEAN scores', () => {
      const valid: BigFivePersonality = {
        openness: 0.75,
        conscientiousness: 0.6,
        extraversion: 0.5,
        agreeableness: 0.8,
        neuroticism: 0.3,
        confidence: 0.85
      }

      expect(() => validateBigFive(valid)).not.toThrow()
    })

    it('should reject scores outside 0-1 range', () => {
      const invalid = { openness: 1.5, conscientiousness: 0.5, ... }
      expect(() => validateBigFive(invalid)).toThrow()
    })

    it('should require all five traits', () => {
      const incomplete = { openness: 0.5, conscientiousness: 0.5 } as any
      expect(() => validateBigFive(incomplete)).toThrow()
    })
  })

  describe('Linguistic Markers', () => {
    it('should accept valid pronoun ratios', () => {
      const valid: LinguisticMarkers = {
        pronouns: {
          first_person_singular: 0.05,
          first_person_plural: 0.02,
          second_person: 0.08
        }
      }
      expect(validateLinguisticMarkers(valid)).toBe(true)
    })

    it('should validate hedge frequency', () => {
      const validFrequencies = ['low', 'medium', 'high'] as const
      validFrequencies.forEach(freq => {
        const markers = { hedging: { frequency: freq, common_hedges: [] } }
        expect(validateLinguisticMarkers(markers)).toBe(true)
      })
    })
  })
})
```

#### 1.2 애널라이저 테스트

```typescript
// packages/core/src/__tests__/analyzers/linguistic-markers.test.ts
import { LinguisticMarkerAnalyzer } from '../analyzers/linguistic-markers'

describe('LinguisticMarkerAnalyzer', () => {
  const analyzer = new LinguisticMarkerAnalyzer()

  describe('Pronoun Detection', () => {
    it('should count first-person singular pronouns', () => {
      const text = "I went to the store. My car broke down."
      const result = analyzer.analyze(text)

      expect(result.pronouns.first_person_singular).toBeCloseTo(2/11, 1)
    })

    it('should distinguish between I and we', () => {
      const text = "I think we should go together."
      const result = analyzer.analyze(text)

      expect(result.pronouns.first_person_singular).toBeGreaterThan(0)
      expect(result.pronouns.first_person_plural).toBeGreaterThan(0)
      expect(result.pronouns.first_person_singular)
        .not.toBe(result.pronouns.first_person_plural)
    })

    it('should be case-insensitive', () => {
      const text1 = "I think"
      const text2 = "i think"

      const result1 = analyzer.analyze(text1)
      const result2 = analyzer.analyze(text2)

      expect(result1.pronouns.first_person_singular)
        .toBe(result2.pronouns.first_person_singular)
    })
  })

  describe('Hedge Detection', () => {
    it('should identify common hedge words', () => {
      const text = "Maybe we could possibly try it."
      const result = analyzer.analyze(text)

      expect(result.hedging.frequency).not.toBe('low')
      expect(result.hedging.common_hedges).toContain('maybe')
    })

    it('should classify hedge frequency correctly', () => {
      const lowText = "I am sure about this."
      const mediumText = "It might be somewhat good."
      const highText = "Maybe perhaps it could be sort of okay."

      const low = analyzer.analyze(lowText)
      const medium = analyzer.analyze(mediumText)
      const high = analyzer.analyze(highText)

      expect(low.hedging.frequency).toBe('low')
      expect(medium.hedging.frequency).toBe('medium')
      expect(high.hedging.frequency).toBe('high')
    })
  })

  describe('Performance', () => {
    it('should analyze 1000 words in under 50ms', () => {
      const longText = generateText(1000)
      const start = performance.now()

      analyzer.analyze(longText)

      const duration = performance.now() - start
      expect(duration).toBeLessThan(50)
    })
  })
})
```

#### 1.3 프롬프트 빌더 테스트

```typescript
// packages/core/src/__tests__/prompts-v2.test.ts
import { buildResponsePromptV2 } from '../prompts-v2'

describe('V2 Prompt Builder', () => {
  it('should include Big Five when present', () => {
    const personality = {
      big_five: { openness: 0.8, ... }
    }

    const prompt = buildResponsePromptV2(personality, "Hello")

    expect(prompt).toContain('Openness')
    expect(prompt).toContain('80%')
  })

  it('should skip missing dimensions', () => {
    const personality = {
      big_five: { openness: 0.8, ... }
      // linguistic_markers not present
    }

    const prompt = buildResponsePromptV2(personality, "Hello")

    expect(prompt).toContain('Openness')
    expect(prompt).not.toContain('Linguistic Markers')
  })

  it('should format scores as percentages', () => {
    const personality = {
      big_five: { openness: 0.75, ... }
    }

    const prompt = buildResponsePromptV2(personality, "Hello")

    expect(prompt).toContain('75%')
    expect(prompt).not.toContain('0.75')
  })
})
```

---

## 2. 통합 테스팅

### 2.1 엔드투엔드 추출 흐름

```typescript
// packages/core/src/__tests__/integration/extraction-v2.test.ts
import { PersonalityAnalyzer } from '../analyzer'
import { loadReader } from '../reader'

describe('V2 Extraction Integration', () => {
  it('should extract V1 and V2 simultaneously', async () => {
    const analyzer = new PersonalityAnalyzer({
      provider: 'anthropic',
      apiKey: process.env.ANTHROPIC_API_KEY,
      enableV2: true
    })

    const samples = [
      "I really enjoy trying new things and exploring ideas.",
      "We should work together to solve this problem.",
      "Perhaps we might consider another approach."
    ]

    const result = await analyzer.analyze(samples)

    // Should have V1 data
    expect(result.personality).toBeDefined()
    expect(result.personality.voice).toBeDefined()

    // Should have V2 data
    expect(result.personality_v2).toBeDefined()
    expect(result.personality_v2.big_five).toBeDefined()
  })

  it('should fall back to V1 when V2 fails', async () => {
    // Mock V2 failure
    const analyzer = new PersonalityAnalyzer({
      provider: 'anthropic',
      apiKey: 'invalid-key',
      enableV2: true
    })

    const result = await analyzer.analyze(["test"])

    // Should still have V1
    expect(result.personality).toBeDefined()
    // V2 might be undefined
    expect(result.personality_v2).toBeUndefined()
  })

  it('should produce valid Idiomark file', async () => {
    const analyzer = new PersonalityAnalyzer({ enableV2: true, ... })
    const result = await analyzer.analyze(samples)

    const idiomarkFile = toIdiomarkFile(result)

    // Validate schema
    const validation = validateIdiomarkFileV2(idiomarkFile)
    expect(validation.valid).toBe(true)
  })
})
```

### 2.2 CLI 통합 테스트

```bash
# tests/cli/v2-extraction.test.sh
#!/bin/bash

describe "idiomark extract with V2"
  it "should extract with --experimental flag"
    run idiomark extract --twitter --output test.idiomark.json --experimental
    assert_success
    assert_file_exists test.idiomark.json

    # Verify V2 data present
    run jq -e '.personality_v2.big_five' test.idiomark.json
    assert_success
  end

  it "should not extract V2 without flag"
    run idiomark extract --twitter --output test.idiomark.json
    assert_success

    run jq -e '.personality_v2' test.idiomark.json
    assert_failure # V2 should not exist
  end

  it "should show V2 info with idiomark info"
    run idiomark info test-v2.idiomark.json
    assert_output_contains "Big Five Personality"
    assert_output_contains "Linguistic Markers"
  end
end
```

---

## 3. A/B 테스팅 프레임워크

### 3.1 테스트 설계

```typescript
// packages/core/src/testing/ab-test.ts
export interface ABTestScenario {
  id: string
  personality: PersonalityV2
  testMessages: string[]
  evaluationCriteria: EvaluationCriteria
}

export interface EvaluationCriteria {
  authenticity: number  // 1-5: How authentic does response feel?
  consistency: number  // 1-5: Does it match the personality?
  preference: 'v1' | 'v2' | 'tie'  // Which version do you prefer?
  quality_notes?: string
}

export class ABTestRunner {
  async runPersonalityTest(scenario: ABTestScenario): Promise<TestResults> {
    const results = {
      v1Responses: [],
      v2Responses: [],
      evaluations: []
    }

    for (const message of scenario.testMessages) {
      // Generate with V1 prompt
      const v1Response = await this.generateWithV1(
        scenario.personality,
        message
      )
      results.v1Responses.push(v1Response)

      // Generate with V2 prompt
      const v2Response = await this.generateWithV2(
        scenario.personality,
        message
      )
      results.v2Responses.push(v2Response)

      // Collect evaluation
      const evaluation = await this.evaluate(
        message,
        v1Response,
        v2Response,
        scenario.evaluationCriteria
      )
      results.evaluations.push(evaluation)
    }

    return this.calculateStatistics(results)
  }

  private async evaluate(
    question: string,
    v1Response: string,
    v2Response: string,
    criteria: EvaluationCriteria
  ): Promise<Evaluation> {
    // For automated testing: use another LLM
    // For manual testing: present to human evaluators

    return {
      question,
      v1Response,
      v2Response,
      authenticity_v1: await this.rateAuthenticity(v1Response),
      authenticity_v2: await this.rateAuthenticity(v2Response),
      preference: criteria.preference
    }
  }

  private calculateStatistics(results: TestResults): TestStatistics {
    const v2Wins = results.evaluations.filter(e => e.preference === 'v2').length
    const v1Wins = results.evaluations.filter(e => e.preference === 'v1').length
    const ties = results.evaluations.filter(e => e.preference === 'tie').length

    const total = results.evaluations.length
    const v2WinRate = v2Wins / total

    // Calculate statistical significance (chi-square test)
    const pValue = this.chiSquareTest(v2Wins, v1Wins, ties)

    return {
      v2WinRate,
      v1WinRate: v1Wins / total,
      tieRate: ties / total,
      significant: pValue < 0.05,
      pValue,
      sampleSize: total
    }
  }
}
```

### 3.2 테스트 시나리오

```typescript
// packages/core/src/testing/scenarios.ts
export const AB_TEST_SCENARIOS: ABTestScenario[] = [
  {
    id: 'high-openness',
    name: 'High Openness Personality',
    personality: {
      big_five: {
        openness: 0.9,
        conscientiousness: 0.5,
        extraversion: 0.6,
        agreeableness: 0.7,
        neuroticism: 0.4
      },
      communication_style: {
        question_frequency: 0.7,
        self_disclosure: 0.6,
        explanation_style: 'detailed'
      }
    },
    testMessages: [
      "What's your opinion on trying a new programming language?",
      "How do you approach unfamiliar problems?",
      "Tell me about a time you tried something new."
    ]
  },
  {
    id: 'low-openness',
    name: 'Low Openness Personality',
    personality: {
      big_five: {
        openness: 0.2,
        conscientiousness: 0.8,
        extraversion: 0.4,
        agreeableness: 0.6,
        neuroticism: 0.3
      },
      communication_style: {
        question_frequency: 0.2,
        self_disclosure: 0.3,
        explanation_style: 'concise'
      }
    },
    testMessages: [
      "What's your opinion on trying a new programming language?",
      "How do you approach unfamiliar problems?",
      "Do you prefer established methods or new approaches?"
    ]
  },
  {
    id: 'high-hedging',
    name: 'High Hedging Communication Style',
    personality: {
      linguistic_markers: {
        hedging: {
          frequency: 'high',
          common_hedges: ['maybe', 'perhaps', 'might', 'could']
        }
      }
    },
    testMessages: [
      "Is this the right approach?",
      "What should we do next?",
      "Can you give me a definite answer?"
    ]
  }
]
```

### 3.3 A/B 테스트 실행

```bash
# Run A/B tests locally
pnpm test:ab --scenario high-openness --samples 100

# Run full test suite
pnpm test:ab:all

# Export results for analysis
pnpm test:ab --export results.json
```

---

## 4. 사람 평가 프로토콜

### 4.1 평가 인터페이스

```typescript
// web/app/evaluate/page.tsx
'use client'

export default function ABEvaluationPage() {
  const [currentTest, setCurrentTest] = useState<TestPair>()

  return (
    <div className="evaluation-container">
      <h2>Personality Response Evaluation</h2>

      <div className="test-prompt">
        <strong>Question:</strong> {currentTest.question}
      </div>

      <div className="responses-grid">
        <div className="response-a">
          <h3>Response A</h3>
          <p>{currentTest.responseA}</p>

          <div className="evaluation-form">
            <label>Authenticity (1-5):</label>
            <input type="range" min={1} max={5} />

            <label>Consistency with personality (1-5):</label>
            <input type="range" min={1} max={5} />
          </div>
        </div>

        <div className="response-b">
          <h3>Response B</h3>
          <p>{currentTest.responseB}</p>

          <div className="evaluation-form">
            <label>Authenticity (1-5):</label>
            <input type="range" min={1} max={5} />

            <label>Consistency with personality (1-5):</label>
            <input type="range" min={1} max={5} />
          </div>
        </div>
      </div>

      <div className="preference">
        <h3>Which response do you prefer?</h3>
        <button>Response A</button>
        <button>Response B</button>
        <button>No preference</button>
      </div>

      <button onClick={submitEvaluation}>Submit & Next</button>
    </div>
  )
}
```

### 4.2 평가 기준

| 기준 | 설명 | 척도 |
|-----------|-------------|--------|
| **진정성** | 응답이 실제 사람처럼 들리는가? | 1-5 |
| **일관성** | 응답이 성격 프로필과 일치하는가? | 1-5 |
| **품질** | 응답이 유용하고 일관된가? | 1-5 |
| **선호** | 전체적으로 어느 응답이 더 나은가? | A/B/무승부 |

### 4.3 목표 지표

| 지표 | 최소 목표 | 이상적 목표 |
|--------|----------------|---------------|
| V2 선호율 | 55% 초과 | 70% 초과 |
| V2 진정성 | 5점 만점 3.5 초과 | 5점 만점 4.0 초과 |
| V2 일관성 | 5점 만점 3.5 초과 | 5점 만점 4.0 초과 |
| 통계적 유의성 | p < 0.05 | p < 0.01 |
| 표본 크기 | 평가 100회 이상 | 평가 500회 이상 |

---

## 5. 연구 검증

### 5.1 Big Five 검증

**목표**: 추출된 OCEAN 점수가 검증된 성격 평가와 상관관계를 갖는지 확인.

**방법**:
1. 알려진 Big Five 점수를 가진 사용자로부터 Idiomark 프로필 추출
2. Idiomark 점수를 검증된 평가와 비교
3. 상관계수 계산

**성공 기준**:
- 트레이트별 피어슨 상관계수 r > 0.7
- 통계적으로 유의함 (p < 0.01)

```typescript
// Validate against IPIP-NEO inventory results
const validateBigFive = async (idiomarkScores: BigFive, ipipScores: BigFive) => {
  const correlations = {
    openness: pearson(idiomarkScores.openness, ipipScores.openness),
    conscientiousness: pearson(idiomarkScores.conscientiousness, ipipScores.conscientiousness),
    extraversion: pearson(idiomarkScores.extraversion, ipipScores.extraversion),
    agreeableness: pearson(idiomarkScores.agreeableness, ipipScores.agreeableness),
    neuroticism: pearson(idiomarkScores.neuroticism, ipipScores.neuroticism)
  }

  const valid = Object.values(correlations).every(r => r > 0.7)
  return { correlations, valid }
}
```

### 5.2 언어 마커 검증

**목표**: LIWC(Linguistic Inquiry and Word Count) 연구 대비 검증.

**방법**:
1. LIWC 검증 텍스트에 Idiomark 애널라이저 실행
2. LIWC 소프트웨어 출력과 비교
3. 정확도 메트릭 계산

**성공 기준**:
- 대명사 감지 정확도 95% 초과
- 완화 표현 감지 정밀도 90% 초과
- 절대주의 표현 감지 정밀도 90% 초과

---

## 6. 지속적 검증

### 6.1 모니터링 대시보드

지속적으로 추적할 메트릭:

```typescript
// packages/core/src/monitoring/metrics.ts
export interface V2QualityMetrics {
  extraction: {
    successRate: number        // % of successful V2 extractions
    avgDuration: number        // Average extraction time (ms)
    failureReasons: Record<string, number>  // Why do extractions fail?
  }

  quality: {
    v2PreferenceRate: number  // % of users preferring V2
    avgAuthenticity: number   // Average authenticity rating
    avgConsistency: number    // Average consistency rating
  }

  coverage: {
    bigFiveRate: number       // % with Big Five data
    linguisticRate: number     // % with linguistic markers
    communicationRate: number  // % with communication style
  }

  performance: {
    v2Overhead: number       // Additional time for V2 (ms)
    v2MemoryIncrease: number  // Additional memory usage (MB)
  }
}
```

### 6.2 알림 임계값

| 메트릭 | 경고 | 크리티컬 |
|--------|---------|----------|
| 추출 성공률 | 95% 미만 | 90% 미만 |
| V2 선호율 | 50% 미만 | 40% 미만 |
| 추출 소요 시간 | 500ms 초과 | 1000ms 초과 |
| 메모리 오버헤드 | 50MB 초과 | 100MB 초과 |

---

## 7. 테스트 실행 일정

### 주간 테스트 (자동화)

```bash
# Run every Monday at 2 AM UTC
0 2 * * 1 pnpm test:unit --coverage
0 3 * * 1 pnpm test:integration
```

### 월간 테스트 (수동 + 자동화)

```bash
# Run first of each month
- Full A/B test suite (100+ scenarios)
- Performance benchmarking
- Research validation against datasets
```

### 분기별 리뷰

- 모든 V2 차원에 대한 포괄적 평가
- 메트릭 기반 졸업 결정
- 프롬프트 및 알고리즘 정교화

---

## 8. 성공 기준

### 1단계 (1-4주차)

- [ ] V2 코드에 대한 단위 테스트 커버리지 80% 초과
- [ ] 모든 통합 테스트 통과
- [ ] CLI가 엔드투엔드로 V2 데이터 추출 가능

### 2단계 (5-12주차)

- [ ] 각 V2 차원에 단위 테스트 존재
- [ ] A/B 테스팅 프레임워크 운영 중
- [ ] 테스트 추출 100회 이상 완료

### 3단계 (13-20주차)

- [ ] 사람 평가 500회 이상 수집
- [ ] 2개 이상 차원의 통계적 유의성 달성
- [ ] 명확한 졸업 권고

### 4단계 (21-24주차)

- [ ] 졸업된 차원이 연구 대비 검증됨
- [ ] 검증된 기능을 갖춘 V1.1 릴리스
- [ ] 지속적 모니터링 구축

---

**문서 소유자**: Idiomark 품질 팀
**리뷰 주기**: 주간
**마지막 업데이트**: 2026-02-11
