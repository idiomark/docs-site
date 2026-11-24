# Idiomark V2 测试与验证计划

**版本**: 1.0.0 | **最后更新**: 2026-02-11 | **状态**: 生效中

---

## 执行摘要 {#executive-summary}

本文档定义 Idiomark V2 实验功能的完整测试与验证策略。V2 引入了基于心理语言学的人格维度，需要超越常规单元测试的**科学验证**。

**核心原则**：
1. **单元测试** 确保代码正确性
2. **集成测试** 确保系统行为
3. **A/B 测试** 确保质量提升
4. **人工评估** 确保人格真实性
5. **研究验证** 确保科学依据

---

## 测试金字塔 {#testing-pyramid}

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

## 1. 单元测试策略 {#1-unit-testing-strategy}

### 覆盖率要求 {#coverage-requirements}

| 包 | 目标覆盖率 | 状态 |
|---------|----------------|--------|
| `@idiomark/core`（types-v2.ts） | 100% | ⬜ |
| `@idiomark/core`（analyzers） | 90% | ⬜ |
| `@idiomark/core`（prompts-v2） | 85% | ⬜ |
| `@idiomark/core`（readers-v2） | 90% | ⬜ |
| `@idiomark/cli`（V2 命令） | 80% | ⬜ |

### 测试类别 {#test-categories}

#### 1.1 类型校验测试 {#type-validation-tests}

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

#### 1.2 分析器测试 {#analyzer-tests}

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

#### 1.3 提示词构建器测试 {#prompt-builder-tests}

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

## 2. 集成测试 {#2-integration-testing}

### 2.1 端到端提取流程 {#end-to-end-extraction-flow}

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

### 2.2 CLI 集成测试 {#cli-integration-tests}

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

## 3. A/B 测试框架 {#3-ab-testing-framework}

### 3.1 测试设计 {#test-design}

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

### 3.2 测试场景 {#test-scenarios}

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

### 3.3 运行 A/B 测试 {#running-ab-tests}

```bash
# Run A/B tests locally
pnpm test:ab --scenario high-openness --samples 100

# Run full test suite
pnpm test:ab:all

# Export results for analysis
pnpm test:ab --export results.json
```

---

## 4. 人工评估协议 {#4-human-evaluation-protocol}

### 4.1 评估界面 {#evaluation-interface}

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

### 4.2 评估标准 {#evaluation-criteria}

| 标准 | 描述 | 量表 |
|-----------|-------------|--------|
| **真实性** | 回复是否听起来像真人？ | 1-5 |
| **一致性** | 回复是否匹配人格档案？ | 1-5 |
| **质量** | 回复是否有帮助且连贯？ | 1-5 |
| **偏好** | 哪个回复整体更好？ | A/B/持平 |

### 4.3 目标指标 {#target-metrics}

| 指标 | 最低目标 | 理想目标 |
|--------|----------------|---------------|
| V2 偏好率 | > 55% | > 70% |
| V2 真实性 | > 3.5/5 | > 4.0/5 |
| V2 一致性 | > 3.5/5 | > 4.0/5 |
| 统计显著性 | p < 0.05 | p < 0.01 |
| 样本量 | > 100 次评估 | > 500 次评估 |

---

## 5. 研究验证 {#5-research-validation}

### 5.1 大五人格验证 {#big-five-validation}

**目标**：验证提取出的 OCEAN 分数与经过验证的人格评估结果相关。

**方法**：
1. 从已有大五人格分数的用户提取 Idiomark 档案
2. 将 Idiomark 分数与已验证的评估结果对比
3. 计算相关系数

**成功标准**：
- 每项特质的 Pearson 相关系数 r > 0.7
- 具有统计显著性（p < 0.01）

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

### 5.2 语言标记验证 {#linguistic-markers-validation}

**目标**：对照 LIWC（Linguistic Inquiry and Word Count）研究进行验证。

**方法**：
1. 在 LIWC 验证文本上运行 Idiomark 分析器
2. 与 LIWC 软件输出对比
3. 计算准确率指标

**成功标准**：
- 代词检测准确率 > 95%
- 模糊限制语检测精确率 > 90%
- 绝对化语言检测精确率 > 90%

---

## 6. 持续验证 {#6-continuous-validation}

### 6.1 监控看板 {#monitoring-dashboard}

需要持续追踪的指标：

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

### 6.2 告警阈值 {#alert-thresholds}

| 指标 | 警告 | 严重 |
|--------|---------|----------|
| 提取成功率 | < 95% | < 90% |
| V2 偏好率 | < 50% | < 40% |
| 提取耗时 | > 500ms | > 1000ms |
| 内存开销 | > 50MB | > 100MB |

---

## 7. 测试执行计划 {#7-test-execution-schedule}

### 每周测试（自动化） {#weekly-tests}

```bash
# Run every Monday at 2 AM UTC
0 2 * * 1 pnpm test:unit --coverage
0 3 * * 1 pnpm test:integration
```

### 每月测试（人工 + 自动化） {#monthly-tests}

```bash
# Run first of each month
- Full A/B test suite (100+ scenarios)
- Performance benchmarking
- Research validation against datasets
```

### 季度审查 {#quarterly-reviews}

- 全面评估所有 V2 维度
- 基于指标作出毕业决定
- 优化提示词与算法

---

## 8. 成功标准 {#8-success-criteria}

### 阶段 1（第 1-4 周） {#phase-1}

- [ ] V2 代码单元测试覆盖率 > 80%
- [ ] 所有集成测试通过
- [ ] CLI 可端到端提取 V2 数据

### 阶段 2（第 5-12 周） {#phase-2}

- [ ] 每个 V2 维度都有单元测试
- [ ] A/B 测试框架可用
- [ ] 完成 100+ 次测试提取

### 阶段 3（第 13-20 周） {#phase-3}

- [ ] 收集 > 500 次人工评估
- [ ] ≥ 2 个维度达到统计显著性
- [ ] 给出明确的毕业建议

### 阶段 4（第 21-24 周） {#phase-4}

- [ ] 已毕业维度对照研究完成验证
- [ ] 发布包含已验证功能的 V1.1
- [ ] 持续监控就位

---

**文档负责人**：Idiomark 质量团队
**审查周期**：每周
**最后更新**：2026-02-11
