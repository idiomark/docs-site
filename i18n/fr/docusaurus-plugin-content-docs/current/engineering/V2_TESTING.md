# Plan de test et de validation V2 d'Idiomark

**Version** : 1.0.0 | **Dernière mise à jour** : 11/02/2026 | **Statut** : Actif

---

## Résumé exécutif

Ce document définit la stratégie complète de test et de validation des fonctionnalités expérimentales V2 d'Idiomark. V2 introduit des dimensions de personnalité fondées sur la psycholinguistique qui requièrent une **validation scientifique** au-delà des tests unitaires habituels.

**Principes clés** :
1. Les **tests unitaires** garantissent l'exactitude du code
2. Les **tests d'intégration** garantissent le comportement du système
3. Les **tests A/B** garantissent l'amélioration de la qualité
4. **L'évaluation humaine** garantit l'authenticité de la personnalité
5. **La validation de recherche** garantit la base scientifique

---

## Pyramide de tests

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

## 1. Stratégie de tests unitaires

### Exigences de couverture

| Paquet | Couverture cible | Statut |
|---------|----------------|--------|
| `@idiomark/core` (types-v2.ts) | 100 % | ⬜ |
| `@idiomark/core` (analyzers) | 90 % | ⬜ |
| `@idiomark/core` (prompts-v2) | 85 % | ⬜ |
| `@idiomark/core` (readers-v2) | 90 % | ⬜ |
| `@idiomark/cli` (commandes V2) | 80 % | ⬜ |

### Catégories de tests

#### 1.1 Tests de validation des types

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

#### 1.2 Tests des analyseurs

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

#### 1.3 Tests du constructeur de prompts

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

## 2. Tests d'intégration

### 2.1 Flux d'extraction de bout en bout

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

### 2.2 Tests d'intégration du CLI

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

## 3. Cadre de tests A/B

### 3.1 Conception des tests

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

### 3.2 Scénarios de test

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

### 3.3 Exécution des tests A/B

```bash
# Run A/B tests locally
pnpm test:ab --scenario high-openness --samples 100

# Run full test suite
pnpm test:ab:all

# Export results for analysis
pnpm test:ab --export results.json
```

---

## 4. Protocole d'évaluation humaine

### 4.1 Interface d'évaluation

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

### 4.2 Critères d'évaluation

| Critère | Description | Échelle |
|-----------|-------------|--------|
| **Authenticité** | La réponse semble-t-elle venir d'une vraie personne ? | 1-5 |
| **Cohérence** | La réponse correspond-elle au profil de personnalité ? | 1-5 |
| **Qualité** | La réponse est-elle utile et cohérente ? | 1-5 |
| **Préférence** | Quelle réponse est meilleure globalement ? | A/B/Égalité |

### 4.3 Métriques cibles

| Métrique | Cible minimale | Cible idéale |
|--------|----------------|---------------|
| Taux de préférence V2 | &gt; 55 % | &gt; 70 % |
| Authenticité V2 | &gt; 3,5/5 | &gt; 4,0/5 |
| Cohérence V2 | &gt; 3,5/5 | &gt; 4,0/5 |
| Significativité statistique | p &lt; 0,05 | p &lt; 0,01 |
| Taille d'échantillon | &gt; 100 évaluations | &gt; 500 évaluations |

---

## 5. Validation de recherche

### 5.1 Validation Big Five

**Objectif** : vérifier que les scores OCEAN extraits corrèlent avec des évaluations de personnalité validées.

**Méthode** :
1. Extraire le profil Idiomark d'utilisateurs avec des scores Big Five connus
2. Comparer les scores Idiomark aux évaluations validées
3. Calculer les coefficients de corrélation

**Critères de succès** :
- Corrélation de Pearson r &gt; 0,7 pour chaque trait
- Statistiquement significative (p &lt; 0,01)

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

### 5.2 Validation des marqueurs linguistiques

**Objectif** : valider contre la recherche LIWC (Linguistic Inquiry and Word Count).

**Méthode** :
1. Exécuter l'analyseur Idiomark sur les textes de validation LIWC
2. Comparer à la sortie du logiciel LIWC
3. Calculer les métriques de précision

**Critères de succès** :
- Précision de détection des pronoms &gt; 95 %
- Précision de détection des précautions &gt; 90 %
- Précision de détection des absolutistes &gt; 90 %

---

## 6. Validation continue

### 6.1 Tableau de bord de supervision

Métriques à suivre en continu :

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

### 6.2 Seuils d'alerte

| Métrique | Avertissement | Critique |
|--------|---------|----------|
| Taux de succès d'extraction | &lt; 95 % | &lt; 90 % |
| Taux de préférence V2 | &lt; 50 % | &lt; 40 % |
| Durée d'extraction | &gt; 500 ms | &gt; 1000 ms |
| Surcharge mémoire | &gt; 50 Mo | &gt; 100 Mo |

---

## 7. Calendrier d'exécution des tests

### Tests hebdomadaires (automatisés)

```bash
# Run every Monday at 2 AM UTC
0 2 * * 1 pnpm test:unit --coverage
0 3 * * 1 pnpm test:integration
```

### Tests mensuels (manuels + automatisés)

```bash
# Run first of each month
- Full A/B test suite (100+ scenarios)
- Performance benchmarking
- Research validation against datasets
```

### Revues trimestrielles

- Évaluation complète de toutes les dimensions V2
- Décisions de graduation selon les métriques
- Raffinements des prompts et algorithmes

---

## 8. Critères de succès

### Phase 1 (semaines 1-4)

- [ ] Couverture de tests unitaires &gt; 80 % pour le code V2
- [ ] Tous les tests d'intégration passent
- [ ] Le CLI peut extraire les données V2 de bout en bout

### Phase 2 (semaines 5-12)

- [ ] Chaque dimension V2 a des tests unitaires
- [ ] Cadre de tests A/B opérationnel
- [ ] 100+ extractions de test terminées

### Phase 3 (semaines 13-20)

- [ ] &gt; 500 évaluations humaines collectées
- [ ] Significativité statistique atteinte pour ≥ 2 dimensions
- [ ] Recommandations de graduation claires

### Phase 4 (semaines 21-24)

- [ ] Dimensions graduées validées contre la recherche
- [ ] Release V1.1 avec fonctionnalités validées
- [ ] Supervision continue en place

---

**Propriétaire du document** : Idiomark Quality Team
**Cadence de relecture** : hebdomadaire
**Dernière mise à jour** : 11/02/2026
