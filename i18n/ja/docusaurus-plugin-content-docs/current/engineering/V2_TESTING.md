# Idiomark V2 テストと検証計画

**バージョン**: 1.0.0 | **最終更新**: 2026-02-11 | **ステータス**: アクティブ

---

## エグゼクティブサマリー

このドキュメントでは、Idiomark V2 実験的機能の包括的なテスト・検証戦略を定義します。V2 は心理言語学ベースのパーソナリティディメンションを導入するため、通常のユニットテストを超えた**科学的検証**が必要です。

**基本原則**:
1. **ユニットテスト**がコードの正しさを保証
2. **統合テスト**がシステムの振る舞いを保証
3. **A/B テスト**が品質の向上を保証
4. **人間による評価**がパーソナリティの信憑性を保証
5. **研究による検証**が科学的根拠を保証

---

## テストピラミッド

```
                    ┌─────────────────────────┐
                    │    人間による評価    │  ← 高価値、低速
                    │  (信憑性チェック) │
                    └──────────┬─────────────┘
                               │
                    ┌──────────▼─────────────┐
                    │      A/B テスト       │  ← ユーザーの選好
                    │  (V1 vs V2 品質)  │
                    └──────────┬─────────────┘
                               │
                    ┌──────────▼─────────────┐
                    │   統合テスト    │  ← システムの振る舞い
                    │  (エンドツーエンドフロー)   │
                    └──────────┬─────────────┘
                               │
                    ┌──────────▼─────────────┐
                    │      ユニットテスト        │  ← 高速、自動化
                    │  (コードの正しさ)    │
                    └────────────────────────┘
```

---

## 1. ユニットテスト戦略

### カバレッジ要件

| パッケージ | 目標カバレッジ | ステータス |
|---------|----------------|--------|
| `@idiomark/core` (types-v2.ts) | 100% | ⬜ |
| `@idiomark/core` (analyzers) | 90% | ⬜ |
| `@idiomark/core` (prompts-v2) | 85% | ⬜ |
| `@idiomark/core` (readers-v2) | 90% | ⬜ |
| `@idiomark/cli` (V2 commands) | 80% | ⬜ |

### テストカテゴリ

#### 1.1 型検証テスト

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

#### 1.2 アナライザーテスト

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

#### 1.3 プロンプトビルダーテスト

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
      // linguistic_markers は存在しない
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

## 2. 統合テスト

### 2.1 エンドツーエンドの抽出フロー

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

    // V1 データがあるはず
    expect(result.personality).toBeDefined()
    expect(result.personality.voice).toBeDefined()

    // V2 データがあるはず
    expect(result.personality_v2).toBeDefined()
    expect(result.personality_v2.big_five).toBeDefined()
  })

  it('should fall back to V1 when V2 fails', async () => {
    // V2 の失敗をモック
    const analyzer = new PersonalityAnalyzer({
      provider: 'anthropic',
      apiKey: 'invalid-key',
      enableV2: true
    })

    const result = await analyzer.analyze(["test"])

    // V1 は依然としてあるはず
    expect(result.personality).toBeDefined()
    // V2 は undefined の可能性
    expect(result.personality_v2).toBeUndefined()
  })

  it('should produce valid Idiomark file', async () => {
    const analyzer = new PersonalityAnalyzer({ enableV2: true, ... })
    const result = await analyzer.analyze(samples)

    const idiomarkFile = toIdiomarkFile(result)

    // スキーマを検証
    const validation = validateIdiomarkFileV2(idiomarkFile)
    expect(validation.valid).toBe(true)
  })
})
```

### 2.2 CLI 統合テスト

```bash
# tests/cli/v2-extraction.test.sh
#!/bin/bash

describe "idiomark extract with V2"
  it "should extract with --experimental flag"
    run idiomark extract --twitter --output test.idiomark.json --experimental
    assert_success
    assert_file_exists test.idiomark.json

    # V2 データの存在を確認
    run jq -e '.personality_v2.big_five' test.idiomark.json
    assert_success
  end

  it "should not extract V2 without flag"
    run idiomark extract --twitter --output test.idiomark.json
    assert_success

    run jq -e '.personality_v2' test.idiomark.json
    assert_failure # V2 は存在しないはず
  end

  it "should show V2 info with idiomark info"
    run idiomark info test-v2.idiomark.json
    assert_output_contains "Big Five Personality"
    assert_output_contains "Linguistic Markers"
  end
end
```

---

## 3. A/B テストフレームワーク

### 3.1 テスト設計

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
      // V1 プロンプトで生成
      const v1Response = await this.generateWithV1(
        scenario.personality,
        message
      )
      results.v1Responses.push(v1Response)

      // V2 プロンプトで生成
      const v2Response = await this.generateWithV2(
        scenario.personality,
        message
      )
      results.v2Responses.push(v2Response)

      // 評価を収集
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
    // 自動テストの場合: 別の LLM を使用
    // 手動テストの場合: 人間の評価者に提示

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

    // 統計的有意性を計算(カイ二乗検定)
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

### 3.2 テストシナリオ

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

### 3.3 A/B テストの実行

```bash
# ローカルで A/B テストを実行
pnpm test:ab --scenario high-openness --samples 100

# フルテストスイートを実行
pnpm test:ab:all

# 解析用に結果をエクスポート
pnpm test:ab --export results.json
```

---

## 4. 人間による評価プロトコル

### 4.1 評価インターフェース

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

### 4.2 評価基準

| 基準 | 説明 | スケール |
|-----------|-------------|--------|
| **信憑性** | 応答は実在の人物のように聞こえるか? | 1-5 |
| **一貫性** | 応答はパーソナリティプロフィールと一致するか? | 1-5 |
| **品質** | 応答は有用で首尾一貫しているか? | 1-5 |
| **選好** | 全体的にどちらの応答が良いか? | A/B/Tie |

### 4.3 目標指標

| 指標 | 最小目標 | 理想目標 |
|--------|----------------|---------------|
| V2 選好率 | > 55% | > 70% |
| V2 信憑性 | > 3.5/5 | > 4.0/5 |
| V2 一貫性 | > 3.5/5 | > 4.0/5 |
| 統計的有意性 | p < 0.05 | p < 0.01 |
| サンプルサイズ | > 100 評価 | > 500 評価 |

---

## 5. 研究による検証

### 5.1 Big Five の検証

**目標**: 抽出された OCEAN スコアが、検証済みのパーソナリティ評価と相関することを確認する。

**方法**:
1. 既知の Big Five スコアを持つユーザーから Idiomark プロフィールを抽出
2. Idiomark スコアを検証済みの評価と比較
3. 相関係数を計算

**成功基準**:
- 各特性でピアソン相関 r > 0.7
- 統計的に有意 (p < 0.01)

```typescript
// IPIP-NEO インベントリの結果に対して検証する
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

### 5.2 言語マーカーの検証

**目標**: LIWC(Linguistic Inquiry and Word Count)の研究に対して検証する。

**方法**:
1. LIWC 検証テキストに対して Idiomark アナライザーを実行
2. LIWC ソフトウェアの出力と比較
3. 精度メトリクスを計算

**成功基準**:
- 代名詞検出の精度 > 95%
- ヘッジ検出の精度 > 90%
- 絶対表現検出の精度 > 90%

---

## 6. 継続的な検証

### 6.1 監視ダッシュボード

継続的に追跡すべき指標:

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

### 6.2 アラートのしきい値

| 指標 | 警告 | 重大 |
|--------|---------|----------|
| 抽出成功率 | < 95% | < 90% |
| V2 選好率 | < 50% | < 40% |
| 抽出時間 | > 500ms | > 1000ms |
| メモリオーバーヘッド | > 50MB | > 100MB |

---

## 7. テスト実行スケジュール

### 週次テスト(自動)

```bash
# 毎週月曜日の UTC 午前 2 時に実行
0 2 * * 1 pnpm test:unit --coverage
0 3 * * 1 pnpm test:integration
```

### 月次テスト(手動 + 自動)

```bash
# 毎月 1 日に実行
- フル A/B テストスイート(100 件以上のシナリオ)
- パフォーマンスベンチマーク
- データセットに対する研究検証
```

### 四半期レビュー

- すべての V2 ディメンションの包括的な評価
- 指標に基づく昇格の判断
- プロンプトとアルゴリズムの改良

---

## 8. 成功基準

### フェーズ 1(1〜4 週目)

- [ ] V2 コードのユニットテストカバレッジ > 80%
- [ ] すべての統合テストが合格
- [ ] CLI が V2 データをエンドツーエンドで抽出できる

### フェーズ 2(5〜12 週目)

- [ ] 各 V2 ディメンションにユニットテストがある
- [ ] A/B テストフレームワークが運用可能
- [ ] 100 件以上のテスト抽出が完了

### フェーズ 3(13〜20 週目)

- [ ] > 500 件の人間による評価を収集
- [ ] ≥ 2 ディメンションで統計的有意性を達成
- [ ] 明確な昇格推奨

### フェーズ 4(21〜24 週目)

- [ ] 昇格したディメンションが研究に対して検証済み
- [ ] 検証済み機能を含む V1.1 リリース
- [ ] 継続的な監視の整備

---

**ドキュメントオーナー**: Idiomark 品質チーム
**レビュー頻度**: 週次
**最終更新**: 2026-02-11
