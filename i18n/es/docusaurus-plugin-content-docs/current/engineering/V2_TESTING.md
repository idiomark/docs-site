# Plan de testing y validación de Idiomark V2

**Versión**: 1.0.0 | **Última actualización**: 2026-02-11 | **Estado**: Activo

---

## Resumen ejecutivo

Este documento define la estrategia integral de testing y validación para las funcionalidades experimentales de Idiomark V2. V2 introduce dimensiones de personalidad basadas en psicolingüística que requieren **validación científica** más allá del testing unitario típico.

**Principios clave**:
1. Los **tests unitarios** garantizan la corrección del código
2. Los **tests de integración** garantizan el comportamiento del sistema
3. Los **tests A/B** garantizan la mejora de calidad
4. La **evaluación humana** garantiza la autenticidad de la personalidad
5. La **validación de investigación** garantiza la base científica

---

## Pirámide de testing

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

## 1. Estrategia de testing unitario

### Requisitos de cobertura

| Paquete | Cobertura objetivo | Estado |
|---------|----------------|--------|
| `@idiomark/core` (types-v2.ts) | 100% | ⬜ |
| `@idiomark/core` (analyzers) | 90% | ⬜ |
| `@idiomark/core` (prompts-v2) | 85% | ⬜ |
| `@idiomark/core` (readers-v2) | 90% | ⬜ |
| `@idiomark/cli` (comandos de V2) | 80% | ⬜ |

### Categorías de tests

#### 1.1 Tests de validación de tipos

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

#### 1.2 Tests de analizadores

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

#### 1.3 Tests del constructor de prompts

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

## 2. Testing de integración

### 2.1 Flujo de extracción de extremo a extremo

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

### 2.2 Tests de integración del CLI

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

## 3. Framework de tests A/B

### 3.1 Diseño de los tests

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

### 3.2 Escenarios de test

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

### 3.3 Ejecutar los tests A/B

```bash
# Run A/B tests locally
pnpm test:ab --scenario high-openness --samples 100

# Run full test suite
pnpm test:ab:all

# Export results for analysis
pnpm test:ab --export results.json
```

---

## 4. Protocolo de evaluación humana

### 4.1 Interfaz de evaluación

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

### 4.2 Criterios de evaluación

| Criterio | Descripción | Escala |
|-----------|-------------|--------|
| **Autenticidad** | ¿La respuesta suena como una persona real? | 1-5 |
| **Consistencia** | ¿La respuesta coincide con el perfil de personalidad? | 1-5 |
| **Calidad** | ¿La respuesta es útil y coherente? | 1-5 |
| **Preferencia** | ¿Qué respuesta es mejor en conjunto? | A/B/Empate |

### 4.3 Métricas objetivo

| Métrica | Objetivo mínimo | Objetivo ideal |
|--------|----------------|---------------|
| Tasa de preferencia de V2 | > 55% | > 70% |
| Autenticidad de V2 | > 3.5/5 | > 4.0/5 |
| Consistencia de V2 | > 3.5/5 | > 4.0/5 |
| Significancia estadística | p < 0.05 | p < 0.01 |
| Tamaño de muestra | > 100 evaluaciones | > 500 evaluaciones |

---

## 5. Validación de investigación

### 5.1 Validación de Big Five

**Objetivo**: verificar que las puntuaciones OCEAN extraídas se correlacionan con evaluaciones de personalidad validadas.

**Método**:
1. Extraer el perfil Idiomark de usuarios con puntuaciones de Big Five conocidas
2. Comparar las puntuaciones de Idiomark con las evaluaciones validadas
3. Calcular los coeficientes de correlación

**Criterios de éxito**:
- Correlación de Pearson r > 0.7 para cada rasgo
- Estadísticamente significativo (p < 0.01)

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

### 5.2 Validación de los marcadores lingüísticos

**Objetivo**: validar contra la investigación de LIWC (Linguistic Inquiry and Word Count).

**Método**:
1. Ejecutar el analizador de Idiomark sobre los textos de validación de LIWC
2. Comparar con la salida del software LIWC
3. Calcular las métricas de precisión

**Criterios de éxito**:
- Precisión de detección de pronombres > 95%
- Precisión de detección de matices > 90%
- Precisión de detección de absolutistas > 90%

---

## 6. Validación continua

### 6.1 Panel de monitoreo

Métricas a registrar de forma continua:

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

### 6.2 Umbrales de alerta

| Métrica | Advertencia | Crítico |
|--------|---------|----------|
| Tasa de éxito de extracción | < 95% | < 90% |
| Tasa de preferencia de V2 | < 50% | < 40% |
| Duración de la extracción | > 500ms | > 1000ms |
| Sobrecoste de memoria | > 50MB | > 100MB |

---

## 7. Calendario de ejecución de tests

### Tests semanales (automatizados)

```bash
# Run every Monday at 2 AM UTC
0 2 * * 1 pnpm test:unit --coverage
0 3 * * 1 pnpm test:integration
```

### Tests mensuales (manuales + automatizados)

```bash
# Run first of each month
- Full A/B test suite (100+ scenarios)
- Performance benchmarking
- Research validation against datasets
```

### Revisiones trimestrales

- Evaluación integral de todas las dimensiones de V2
- Decisiones de graduación basadas en las métricas
- Refinamientos de prompts y algoritmos

---

## 8. Criterios de éxito

### Fase 1 (semanas 1-4)

- [ ] Cobertura de tests unitarios > 80% para el código de V2
- [ ] Todos los tests de integración pasando
- [ ] El CLI puede extraer datos de V2 de extremo a extremo

### Fase 2 (semanas 5-12)

- [ ] Cada dimensión de V2 tiene tests unitarios
- [ ] Framework de tests A/B operativo
- [ ] Más de 100 extracciones de prueba completadas

### Fase 3 (semanas 13-20)

- [ ] Más de 500 evaluaciones humanas recogidas
- [ ] Significancia estadística alcanzada para ≥ 2 dimensiones
- [ ] Recomendaciones de graduación claras

### Fase 4 (semanas 21-24)

- [ ] Dimensiones graduadas validadas contra la investigación
- [ ] Lanzamiento V1.1 con funcionalidades validadas
- [ ] Monitoreo continuo en marcha

---

**Propietario del documento**: Equipo de Calidad de Idiomark
**Cadencia de revisión**: Semanal
**Última actualización**: 2026-02-11
