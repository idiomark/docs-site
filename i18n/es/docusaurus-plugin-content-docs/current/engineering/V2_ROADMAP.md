# Hoja de ruta de implementación de Idiomark V2

**Versión**: 1.0.0 | **Última actualización**: 2026-02-11 | **Estado**: Planificación activa

---

## Resumen ejecutivo

Este documento describe la hoja de ruta de implementación concreta para las funcionalidades experimentales de Idiomark V2. A diferencia de la hoja de ruta de producto de alto nivel, este documento se centra en los **hitos técnicos**, la **entrega de funcionalidades** y la **recogida de datos** para validar las dimensiones de personalidad de V2.

**Principio clave**: las funcionalidades de V2 se ejecutan en paralelo con la V1 estable. El éxito se mide por los datos, no por la entrega.

---

## Visión general del cronograma

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         V2 IMPLEMENTATION TIMELINE                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Q1 2026                    Q2 2026                    Q3 2026           │
│  │                            │                            │              │
│  ▼                            ▼                            ▼              │
│  ┌─────────┐    ┌─────────────┐    ┌───────────────┐    ┌─────────┐   │
│  │  Phase  │───▶│   Phase 2  │───▶│   Phase 3    │───▶│ Phase 4 │   │
│  │    1    │    │ (Data &    │    │ (Validation & │    │(Graduate│   │
│  │          │    │  Collect)  │    │  Refinement)  │    │   V1.1) │   │
│  └─────────┘    └─────────────┘    └───────────────┘    └─────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Fase 1: Fundamentos (semanas 1-4) | 2026-02

**Objetivo**: establecer la infraestructura de V2 y habilitar la extracción paralela

### 1.1 Sistema de tipos central (semana 1)

**Responsable**: Equipo Central | **Prioridad**: P0

```typescript
// packages/core/src/types-v2.ts
export interface PersonalityV2 {
  big_five?: BigFivePersonality
  linguistic_markers?: LinguisticMarkers
  communication_style?: CommunicationStyle
  cognitive_patterns?: CognitivePatterns
  emotional_patterns?: EmotionalPatterns
  social_dynamics?: SocialDynamics
}

export interface IdiomarkFileV2 extends IdiomarkFile {
  personality_v2?: PersonalityV2
}
```

**Entregables**:
- [ ] `types-v2.ts` con todas las interfaces de V2
- [ ] Compatibilidad con el modo estricto de TypeScript
- [ ] Documentación JSDoc para todos los campos
- [ ] Tests unitarios para la validación de tipos

**Criterios de éxito**:
- Las definiciones de tipos compilan sin errores
- Todos los campos de V2 tienen documentación adecuada
- Compatibilidad hacia atrás con IdiomarkFile de V1

---

### 1.2 Pipeline de extracción V2 (semanas 2-3)

**Responsable**: Equipo Central | **Prioridad**: P0

**Arquitectura**:

```
                          ┌──────────────────────┐
                          │   PersonalityAnalyzer  │
                          │   (V1 + V2 Mode)     │
                          └──────────┬───────────┘
                                     │
                    ┌────────────────┴────────────────┐
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Analyzer     │             │  V2 Analyzer    │
           │  (Stable)        │             │  (Experimental) │
           └────────┬─────────┘�             └────────┬────────┘
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Prompt       │             │  V2 Prompt      │
           │  Builder         │             │  Builder         │
           └──────────────────┘             └─────────────────┘
```

**Entregables**:
- [ ] Clase de análisis de V2 con activación opcional
- [ ] `analyzeText()` soporta el flag `enableV2: boolean`
- [ ] Constructor de prompts de V2 (`buildResponsePromptV2`)
- [ ] Lógica de fallback automático (V2 → V1)
- [ ] Tests de integración para los escenarios de fallback

**Ejemplo de código**:

```typescript
// packages/core/src/analyzer.ts
export class PersonalityAnalyzer {
  constructor(options: {
    provider: LLMProvider
    apiKey: string
    enableV2?: boolean  // NEW: V2 opt-in
  }) {
    this.enableV2 = options.enableV2 ?? false
  }

  async analyze(textSamples: string[]): Promise<AnalysisResult> {
    const v1Result = await this.analyzeV1(textSamples)

    if (!this.enableV2) {
      return v1Result
    }

    // Run V2 analysis in parallel
    const v2Result = await this.analyzeV2(textSamples)

    return {
      ...v1Result,
      personality_v2: v2Result.personality
    }
  }
}
```

**Criterios de éxito**:
- V1 y V2 pueden ejecutarse de forma independiente
- El análisis de V2 produce salida `PersonalityV2` válida
- El fallback a V1 funciona cuando V2 falla
- Sobrecoste de rendimiento < 200ms por análisis

---

### 1.3 Soporte de V2 en el CLI (semana 4)

**Responsable**: Equipo del CLI | **Prioridad**: P1

**Entregables**:
- [ ] Flag `--experimental` para `idiomark extract`
- [ ] `idiomark info` muestra los datos de V2 cuando existen
- [ ] `idiomark chat` usa los prompts de V2 automáticamente
- [ ] `idiomark validate` comprueba el esquema de V2

**Ejemplos de uso**:

```bash
# Extract with V2 dimensions
idiomark extract --twitter --output me.idiomark.json --experimental

# View V2 data
idiomark info me.idiomark.json
# → Shows both V1 and V2 personality sections

# Chat with V2 personality
idiomark chat me.idiomark.json
# → Automatically detects and uses V2 if available
```

**Criterios de éxito**:
- Todos los comandos del CLI manejan los datos de V2 con elegancia
- El flag `--experimental` está claramente documentado
- Los mensajes de error guían a los usuarios cuando falla la extracción de V2

---

## Fase 2: Recogida de datos y validación (semanas 5-12) | 2026-03 - 2026-04

**Objetivo**: recoger datos de uso y validar las dimensiones de V2

### 2.1 Implementación de Big Five (semanas 5-6)

**Responsable**: Equipo Central | **Prioridad**: P0

**Base de investigación**: [Big Five personality traits](https://en.wikipedia.org/wiki/Big_Five_personality_traits)

**Implementación**:

```typescript
// packages/core/src/prompts.ts
const BIG_FIVE_EXTRACTION_PROMPT = `
Analyze the following text and extract Big Five personality traits (OCEAN):

For each trait, provide:
1. Score (0.0 - 1.0)
2. Confidence (0.0 - 1.0)
3. Evidence (2-3 quotes supporting score)

Traits:
- Openness: Curiosity, creativity, preference for variety
- Conscientiousness: Organization, discipline, reliability
- Extraversion: Social energy, assertiveness, enthusiasm
- Agreeableness: Empathy, cooperation, trust in others
- Neuroticism: Emotional stability (LOW score = stable)

Text to analyze:
{text_samples}

Output JSON:
{
  "big_five": {
    "openness": {"score": 0.75, "confidence": 0.85, "evidence": ["..."]},
    "conscientiousness": {...},
    "extraversion": {...},
    "agreeableness": {...},
    "neuroticism": {...}
  }
}
`
```

**Entregables**:
- [ ] Prompt de extracción de Big Five
- [ ] Integración con el proveedor de LLM
- [ ] Tests unitarios con personalidades de muestra
- [ ] Validación contra personalidades conocidas

**Criterios de éxito**:
- La extracción produce puntuaciones OCEAN válidas
- Las puntuaciones de confianza se correlacionan con la calidad del texto
- Puede distinguir entre tipos de personalidad conocidos

---

### 2.2 Marcadores lingüísticos (semanas 7-8)

**Responsable**: Equipo Central | **Prioridad**: P1

**Base de investigación**: [Linguistic Inquiry and Word Count (LIWC)](https://liwc.wpengine.com/)

**Enfoque de implementación**:

```typescript
// packages/core/src/analyzers/linguistic-markers.ts
export class LinguisticMarkerAnalyzer {
  private pronounPatterns = {
    firstPersonSingular: /\b(I|me|my|mine|myself)\b/gi,
    firstPersonPlural: /\b(we|us|our|ours|ourselves)\b/gi,
    secondPerson: /\b(you|your|yours|yourself|yourselves)\b/gi
  }

  private hedgeWords = [
    'maybe', 'perhaps', 'possibly', 'might', 'could',
    'sort of', 'kind of', 'somewhat', 'rather'
  ]

  private absolutistWords = [
    'always', 'never', 'every', 'all', 'none', 'impossible',
    'absolutely', 'completely', 'totally', 'entirely'
  ]

  analyze(text: string): LinguisticMarkers {
    const wordCount = text.split(/\s+/).length

    // Count pronouns
    const firstSingular = (text.match(this.pronounPatterns.firstPersonSingular) || []).length
    const firstPlural = (text.match(this.pronounPatterns.firstPersonPlural) || []).length
    const second = (text.match(this.pronounPatterns.secondPerson) || []).length

    // Count hedging
    const hedgeCount = this.hedgeWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    // Count absolutist language
    const absolutistCount = this.absolutistWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    return {
      pronouns: {
        first_person_singular: firstSingular / wordCount,
        first_person_plural: firstPlural / wordCount,
        second_person: second / wordCount
      },
      hedging: {
        frequency: this.classifyFrequency(hedgeCount / wordCount),
        common_hedges: this.extractCommonHedges(text)
      },
      absolutist_language: {
        frequency: absolutistCount / wordCount,
        common_absolutes: this.extractCommonAbsolutes(text)
      }
    }
  }

  private classifyFrequency(ratio: number): 'low' | 'medium' | 'high' {
    if (ratio < 0.02) return 'low'
    if (ratio < 0.05) return 'medium'
    return 'high'
  }
}
```

**Entregables**:
- [ ] Clase LinguisticMarkerAnalyzer
- [ ] Tests unitarios para la coincidencia de patrones
- [ ] Validación contra la investigación de LIWC
- [ ] Benchmarks de rendimiento (objetivo: < 50ms para 1000 palabras)

**Criterios de éxito**:
- Recuento preciso de pronombres
- Detección de matices/absolutistas con precisión > 90%
- Objetivo de rendimiento alcanzado
- Validada contra conjuntos de datos de investigación

---

### 2.3 Estilo de comunicación (semanas 9-10)

**Responsable**: Equipo Central | **Prioridad**: P1

**Implementación**:

```typescript
// packages/core/src/analyzers/communication-style.ts
const COMMUNICATION_STYLE_PROMPT = `
Analyze communication style from the following text:

Metrics to extract:
1. Question Frequency: % of sentences that are questions
2. Self-Disclosure: Amount of personal information shared (0-1)
3. Task vs Social: -1 (purely task-focused) to 1 (purely social)
4. Conflict Approach: direct | diplomatic | avoidant | collaborative
5. Explanation Style: terse | concise | balanced | detailed

Text:
{text_samples}

Output JSON:
{
  "communication_style": {
    "question_frequency": 0.25,
    "self_disclosure": 0.4,
    "task_vs_social": -0.2,
    "conflict_approach": "diplomatic",
    "explanation_style": "detailed",
    "confidence": 0.78
  }
}
`
```

**Entregables**:
- [ ] Prompt de extracción del estilo de comunicación
- [ ] Integración con el LLM
- [ ] Lógica de clasificación
- [ ] Casos de test para estilos diferentes

---

### 2.4 Patrones cognitivos y emocionales (semanas 11-12)

**Responsable**: Equipo Central | **Prioridad**: P2

**Entregables**:
- [ ] Analizador de patrones cognitivos
- [ ] Analizador de patrones emocionales
- [ ] Pipeline de extracción combinado
- [ ] Framework de validación

---

## Fase 3: Validación y refinamiento (semanas 13-20) | 2026-05 - 2026-06

**Objetivo**: medir la calidad e iterar según los datos

### 3.1 Framework de tests A/B (semanas 13-14)

**Responsable**: Equipo de Datos | **Prioridad**: P0

**Arquitectura**:

```typescript
// packages/core/src/testing/ab-test.ts
export interface ABTestConfig {
  name: string
  description: string
  variants: {
    control: { prompt: string }  // V1 prompt
    treatment: { prompt: string }  // V2 prompt
  }
  metrics: ['preference' | 'quality' | 'accuracy']
}

export class ABTestRunner {
  async runTest(
    personality: PersonalityV2,
    testCases: TestCase[]
  ): Promise<ABTestResults> {
    // Generate responses with both V1 and V2 prompts
    // Collect human evaluations
    // Calculate statistical significance
  }
}
```

**Entregables**:
- [ ] Framework de tests A/B
- [ ] Criterios de evaluación
- [ ] Calculadora de significancia estadística
- [ ] Panel de resultados

**Criterios de éxito**:
- Puede ejecutar más de 100 casos de test al día
- Confianza estadística > 95% para diferencias significativas
- Visualización clara de los resultados

---

### 3.2 Panel de métricas de calidad (semanas 15-16)

**Responsable**: Equipo de Datos | **Prioridad**: P1

**Métricas a registrar**:

| Métrica | Descripción | Objetivo |
|--------|-------------|--------|
| **Tasa de éxito de extracción** | % de extracciones que se completan | > 98% |
| **Cobertura de datos de V2** | % de extracciones con datos de V2 | > 80% |
| **Preferencia de usuario** | Preferencia V2 vs V1 en tests a ciegas | > 60% |
| **Calidad de las respuestas** | Calidad de las respuestas valorada por humanos | > 4/5 |
| **Calibración de la confianza** | Confianza vs precisión real | ± 10% |
| **Sobrecoste de rendimiento** | Tiempo adicional para el análisis de V2 | < 200ms |

**Entregables**:
- [ ] Pipeline de recogida de métricas
- [ ] Panel de UI (web)
- [ ] Informes automatizados
- [ ] Sistema de alertas por anomalías

---

### 3.3 Ciclos de iteración (semanas 17-20)

**Responsable**: Equipo Central | **Prioridad**: P0

**Proceso del ciclo**:

```
┌─────────────────────────────────────────────────────────────┐
│                    VALIDATION CYCLE                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. COLLECT     →  Gather A/B test data                    │
│  2. ANALYZE     →  Identify underperforming dimensions       │
│  3. REFACTOR    →  Improve prompts/algorithms               │
│  4. RETEST      →  Validate improvements                    │
│  5. DECIDE      →  Graduate, iterate, or deprecate         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Entregables**:
- [ ] Informes de análisis semanales
- [ ] Mejoras de prompts basadas en datos
- [ ] Refinamientos de algoritmos
- [ ] Recomendaciones de graduación

---

## Fase 4: Graduación a V1 (semanas 21-24) | 2026-07

**Objetivo**: promover las funcionalidades de V2 validadas a la V1 estable

### 4.1 Checklist de criterios de graduación

Para cada dimensión de V2, completar antes de la graduación:

| Criterio | Umbral | Estado |
|-----------|-----------|--------|
| **Calidad de extracción** | > 80% de precisión valorada por humanos | ⬜ |
| **Preferencia de usuario** | > 60% prefiere la salida de V2 | ⬜ |
| **Uso** | > 1,000 extracciones en 30 días | ⬜ |
| **Rendimiento** | < 200ms de sobrecoste | ⬜ |
| **Documentación** | Guía y ejemplos completos | ⬜ |
| **Tests** | > 90% de cobertura de código | ⬜ |
| **Estabilidad** | < 1% de tasa de fallo | ⬜ |

---

### 4.2 Plan de lanzamiento de la V1.1.0

**Responsable**: Responsable de Lanzamientos | **Prioridad**: P0

**Cambio de formato de archivo**:

```typescript
// Idiomark 1.1.0 - V1 core + graduated V2 features
export interface IdiomarkFileV1_1 extends IdiomarkFile {
  idiomark: "1.1.0"

  // V1 core (unchanged)
  personality: Personality

  // Graduated V2 features now in core
  personality_extended?: {
    // Dimensions that graduated from V2
    big_five?: BigFivePersonality  // Likely first graduate
    linguistic_markers?: LinguisticMarkers  // Likely second
  }
}
```

**Guía de migración**:

```typescript
// Automatic migration for existing files
export function migrateV2ToV1_1(idiomarkV2: IdiomarkFileV2): IdiomarkFileV1_1 {
  return {
    ...idiomarkV2,
    idiomark: "1.1.0",
    personality_extended: {
      big_five: idiomarkV2.personality_v2?.big_five,
      linguistic_markers: idiomarkV2.personality_v2?.linguistic_markers
    }
  }
}
```

**Entregables**:
- [ ] Herramienta de migración
- [ ] Shim de compatibilidad hacia atrás
- [ ] Actualizaciones de documentación
- [ ] Notas de la versión
- [ ] Changelog

**Criterios de éxito**:
- Todos los archivos Idiomark existentes se pueden leer
- La migración se completa sin pérdida de datos
- Ruta de actualización clara para los usuarios

---

## Gestión de riesgos

### Riesgos técnicos

| Riesgo | Impacto | Mitigación | Responsable |
|------|--------|------------|--------|
| **Falla la extracción de V2** | Alto | Fallback elegante a V1 | Central |
| **Mala calidad de V2** | Alto | Tests A/B antes del lanzamiento | Datos |
| **Degradación del rendimiento** | Medio | Caché, carga diferida | Central |
| **Confusión de tipos** | Medio | TypeScript estricto, validación en runtime | Central |

### Riesgos operativos

| Riesgo | Impacto | Mitigación | Responsable |
|------|--------|------------|--------|
| **Baja adopción** | Medio | Documentación y ejemplos claros | Docs |
| **Carga de soporte** | Medio | Diagnósticos de autoservicio | Central |
| **Datos engañosos** | Alto | Puntuaciones de confianza, advertencias | Datos |

---

## Requisitos de recursos

### Esfuerzo de ingeniería

| Fase | Duración | Ingenieros | Semanas totales |
|-------|----------|------------|-------------|
| Fase 1 | 4 semanas | 2 | 8 |
| Fase 2 | 8 semanas | 2 | 16 |
| Fase 3 | 8 semanas | 1 | 8 |
| Fase 4 | 4 semanas | 2 | 8 |
| **Total** | **24 semanas** | **~2 FTE** | **40 semanas** |

### Infraestructura

- [ ] Almacenamiento para tests A/B (PostgreSQL)
- [ ] Base de datos de métricas (TimescaleDB)
- [ ] Panel de resultados (Next.js)
- [ ] Pipeline de evaluación (scripts Python)

---

## Hitos y dependencias

```
┌───────────────────────────────────────────────────────────────────────────┐
│                      MILESTONE TIMELINE                                │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  WK 4                   WK 12                   WK 24                 │
│  │                         │                       │                    │
│  ▼                         ▼                       ▼                    │
│  ┌──────────┐        ┌──────────┐         ┌──────────┐             │
│  │V1+V2 CLI │        │All V2    │         │V1.1      │             │
│  │Working   │────────▶│Dimensions │────────▶│Release   │             │
│  │          │        │Extracting │         │          │             │
│  └──────────┘        └──────────┘         └──────────┘             │
│                                                                       │
└───────────────────────────────────────────────────────────────────────────┘
```

**Camino crítico**:
1. Tipos → Pipeline de extracción → CLI (Fase 1)
2. Big Five → Marcadores lingüísticos → Comunicación (Fase 2)
3. Framework A/B → Recogida de datos → Análisis (Fase 3)
4. Graduación → Migración → Lanzamiento V1.1 (Fase 4)

---

## Métricas de éxito

### Éxito de la Fase 1
- [ ] 100% de los comandos del CLI manejan los datos de V2
- [ ] La extracción de V2 produce resultados válidos
- [ ] El fallback a V1 funciona en el 100% de los casos de fallo

### Éxito de la Fase 2
- [ ] Las 6 dimensiones de V2 implementadas
- [ ] Más de 500 extracciones de prueba completadas
- [ ] Tasa de éxito de extracción > 70%

### Éxito de la Fase 3
- [ ] Más de 1,000 evaluaciones de tests A/B
- [ ] Significancia estadística alcanzada para más de 2 dimensiones
- [ ] Recomendaciones de graduación claras

### Éxito de la Fase 4
- [ ] ≥ 2 dimensiones de V2 se gradúan a V1
- [ ] Lanzamiento V1.1.0 con compatibilidad hacia atrás
- [ ] Más del 90% de los usuarios migran con éxito

---

## Próximos pasos

1. **Inmediato (esta semana)**:
   - [ ] Revisar y aprobar esta hoja de ruta
   - [ ] Asignar los tickets de la fase 1
   - [ ] Configurar el seguimiento del proyecto

2. **Corto plazo (próximas 2 semanas)**:
   - [ ] Completar types-v2.ts
   - [ ] Implementar el pipeline de extracción
   - [ ] Añadir el flag --experimental al CLI

3. **Medio plazo (próximas 8 semanas)**:
   - [ ] Completar todas las dimensiones de V2
   - [ ] Lanzar el framework de tests A/B
   - [ ] Empezar la recogida de datos

---

**Propietario del documento**: Equipo Central de Idiomark
**Cadencia de revisión**: Semanal durante las Fases 1-2, quincenal durante las Fases 3-4
**Última actualización**: 2026-02-11
**Próxima revisión**: 2026-02-18
