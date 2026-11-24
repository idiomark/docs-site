# Cronograma de criterios de graduación de Idiomark V2

**Versión**: 1.0.0 | **Última actualización**: 2026-02-11 | **Estado**: Activo

---

## Resumen ejecutivo

Este documento define los criterios, el cronograma y el proceso para graduar las funcionalidades experimentales de V2 al núcleo estable de V1. Las dimensiones de V2 deben demostrar su valor con datos antes de formar parte del protocolo estable.

**Principio clave**: la graduación se basa en datos, no en opiniones. Las funcionalidades se gradúan cuando las métricas muestran un valor claro.

---

## Marco de graduación

### El pipeline de graduación

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    V2 TO V1 GRADUATION PIPELINE                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐          │
│  │ V2      │───▶│ COLLECT │───▶│ ANALYZE │───▶│ DECIDE  │          │
│  │ RELEASE │    │ DATA    │    │ METRICS│    │         │          │
│  └─────────┘    └────┬────┘    └────┬────┘    └────┬────┘          │
│                      │              │              │                      │
│                      ▼              ▼              ▼                      │
│                 ┌─────────┐   ┌─────────┐   ┌─────────┐             │
│                 │  1000+  │   │Stat Sig │   │GRADUATE│             │
│                 │extractions│   │p < 0.05│   │OR ITER │             │
│                 └─────────┘   └─────────┘   └─────────┘             │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Flujo de decisión de graduación

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                         │
│  START: V2 dimension released in beta                                    │
│         │                                                               │
│         ▼                                                               │
│    ┌─────────────┐                                                       │
│    │ Collect for  │                                                       │
│    │ 30 days min │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│           ▼                                                              │
│    ┌─────────────┐     NO      ┌─────────────┐                           │
│    │ Minimum     │────────────▶│ Continue    │                           │
│    │ 1000        │             | collecting  │                           │
│    │ extractions?│             | for 30 more │                           │
│    └──────┬──────┘             | days       │                           │
│           │ YES                └─────────────┘                           │
│           ▼                                                              │
│    ┌─────────────┐                                                       │
│    │ Calculate   │                                                       │
│    │ metrics     │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│           ▼                                                              │
│    ┌─────────────┐                                                       │
│    │ All criteria │                                                       │
│    │ met?        │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│     ┌─────┴─────┐                                                        │
│     │ YES       │ NO                                                       │
│     ▼          ▼                                                          │
│ ┌────────┐ ┌────────┐                                                      │
│ │GRADUATE││ ITERATE│                                                      │
│ │ TO V1  ││ PROMPT │                                                      │
│ └────────┘ └────────┘                                                      │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Criterios de graduación por dimensión

### Dimensión 1: Big Five (OCEAN)

**Probabilidad de graduación**: ALTA | **Cronograma esperado**: Mes 3-4

| Criterio | Umbral | Peso | Estado |
|-----------|-----------|---------|--------|
| **Tasa de éxito de extracción** | > 98% | 10% | ⬜ |
| **Validación de investigación** | Correlación r > 0.7 | 25% | ⬜ |
| **Preferencia de usuario** | > 60% prefiere la salida de V2 | 20% | ⬜ |
| **Uso** | > 1,000 extracciones | 15% | ⬜ |
| **Rendimiento** | < 500ms de sobrecoste | 10% | ⬜ |
| **Valoración de autenticidad** | > 4.0/5.0 | 20% | ⬜ |
| **TOTAL** | Puntuación ponderada > 70% | 100% | ⬜ |

**Por qué alta probabilidad**:
- Sólida base científica (Big Five es el estándar de oro)
- Ruta de validación clara (correlación con IPIP-NEO)
- Alta demanda de los usuarios de profundidad de personalidad

**Checklist de graduación**:
- [ ] Extraída de más de 1,000 perfiles
- [ ] Validada contra el inventario IPIP-NEO (n > 50)
- [ ] Correlación r > 0.7 para los 5 rasgos
- [ ] Preferencia de usuario > 60% en tests A/B
- [ ] Sobrecoste de rendimiento < 500ms
- [ ] Documentación completa
- [ ] Ruta de migración probada

**Fecha objetivo de graduación**: 2026-05

---

### Dimensión 2: Marcadores lingüísticos

**Probabilidad de graduación**: ALTA | **Cronograma esperado**: Mes 4-5

| Criterio | Umbral | Peso | Estado |
|-----------|-----------|---------|--------|
| **Precisión frente a LIWC** | > 95% de precisión | 30% | ⬜ |
| **Tasa de éxito de extracción** | > 99% (basada en reglas) | 15% | ⬜ |
| **Rendimiento** | < 50ms para 10k palabras | 20% | ⬜ |
| **Feedback de usuario** | Feedback positivo > 70% | 15% | ⬜ |
| **Uso** | > 500 extracciones | 10% | ⬜ |
| **Documentación** | Ejemplos completos | 10% | ⬜ |
| **TOTAL** | Puntuación ponderada > 70% | 100% | ⬜ |

**Por qué alta probabilidad**:
- Basada en reglas (sin dependencia del LLM)
- Rendimiento rápido
- Validada contra la investigación de LIWC

**Checklist de graduación**:
- [ ] Probada contra LIWC2015 en 100+ textos
- [ ] Precisión > 95% en la detección de pronombres
- [ ] Precisión > 90% en la detección de matices/lenguaje absolutista
- [ ] Rendimiento < 50ms para 10,000 palabras
- [ ] Feedback positivo de usuarios > 70%

**Fecha objetivo de graduación**: 2026-06

---

### Dimensión 3: Estilo de comunicación

**Probabilidad de graduación**: MEDIA | **Cronograma esperado**: Mes 5-6

| Criterio | Umbral | Peso | Estado |
|-----------|-----------|---------|--------|
| **Tasa de éxito de extracción** | > 95% | 15% | ⬜ |
| **Preferencia de usuario** | > 55% prefiere V2 | 25% | ⬜ |
| **Uso** | > 1,000 extracciones | 15% | ⬜ |
| **Significancia del test A/B** | p < 0.05 | 20% | ⬜ |
| **Calidad de las respuestas** | > 4.0/5.0 | 15% | ⬜ |
| **Documentación** | Ejemplos completos | 10% | ⬜ |
| **TOTAL** | Puntuación ponderada > 70% | 100% | ⬜ |

**Por qué probabilidad media**:
- Menos base de investigación que Big Five
- Más subjetiva de extraer
- La preferencia del usuario puede variar según el caso de uso

**Fecha objetivo de graduación**: 2026-07

---

### Dimensión 4: Patrones cognitivos

**Probabilidad de graduación**: MEDIA | **Cronograma esperado**: Mes 6-8

| Criterio | Umbral | Peso | Estado |
|-----------|-----------|---------|--------|
| **Tasa de éxito de extracción** | > 90% | 15% | ⬜ |
| **Validación de expertos** | > 70% de acuerdo | 30% | ⬜ |
| **Preferencia de usuario** | > 55% prefiere V2 | 25% | ⬜ |
| **Uso** | > 500 extracciones | 10% | ⬜ |
| **Documentación** | Ejemplos completos | 10% | ⬜ |
| **Casos de estudio** | 3+ ejemplos documentados | 10% | ⬜ |
| **TOTAL** | Puntuación ponderada > 70% | 100% | ⬜ |

**Por qué probabilidad media/baja**:
- Difícil de validar objetivamente
- Más abstracta que otras dimensiones
- Puede no generalizarse entre casos de uso

**Fecha objetivo de graduación**: 2026-08

---

### Dimensión 5: Patrones emocionales

**Probabilidad de graduación**: MEDIA | **Cronograma esperado**: Mes 7-9

| Criterio | Umbral | Peso | Estado |
|-----------|-----------|---------|--------|
| **Tasa de éxito de extracción** | > 90% | 15% | ⬜ |
| **Preferencia de usuario** | > 55% prefiere V2 | 30% | ⬜ |
| **Uso** | > 500 extracciones | 15% | ⬜ |
| **Calidad de las respuestas** | > 3.8/5.0 | 20% | ⬜ |
| **Claridad del caso de uso** | Aplicaciones claras | 10% | ⬜ |
| **Documentación** | Ejemplos completos | 10% | ⬜ |
| **TOTAL** | Puntuación ponderada > 70% | 100% | ⬜ |

**Fecha objetivo de graduación**: 2026-09

---

### Dimensión 6: Dinámicas sociales

**Probabilidad de graduación**: BAJA/MEDIA | **Cronograma esperado**: Mes 8-10

| Criterio | Umbral | Peso | Estado |
|-----------|-----------|---------|--------|
| **Tasa de éxito de extracción** | > 85% | 15% | ⬜ |
| **Preferencia de usuario** | > 50% prefiere V2 | 25% | ⬜ |
| **Uso** | > 300 extracciones | 15% | ⬜ |
| **Validación de expertos** | > 60% de acuerdo | 25% | ⬜ |
| **Claridad del caso de uso** | Aplicaciones claras | 10% | ⬜ |
| **Documentación** | Ejemplos completos | 10% | ⬜ |
| **TOTAL** | Puntuación ponderada > 70% | 100% | ⬜ |

**Por qué probabilidad más baja**:
- La dimensión más abstracta
- Difícil de validar
- Puede no aplicar a todos los casos de uso

**Fecha objetivo de graduación**: 2026-10

---

## Resumen del cronograma

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      GRADUATION TIMELINE                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  2026-05           2026-06           2026-07           2026-08       │
│  │                  │                  │                  │               │
│  ▼                  ▼                  ▼                  ▼               │
│  ┌────────┐        ┌────────┐        ┌────────┐        ┌────────┐      │
│  │BIG FIVE│────────▶│LINGUISTIC│────────▶│COMM     │────────▶│COGNITIVE│      │
│  │V1.1    │        │MARKERS  │        │STYLE    │        │PATTERNS │      │
│  │         │        │V1.1      │        │V1.1     │        │V1.1     │      │
│  └────────┘        └────────┘        └────────┘        └────────┘      │
│                                                                         │
│  2026-09           2026-10                                            │
│  │                  │                                                  │
│  ▼                  ▼                                                  │
│  ┌────────┐        ┌────────┐                                            │
│  │EMOTIONAL│────────▶│SOCIAL   │                                            │
│  │PATTERNS │        │DYNAMICS │                                            │
│  │V1.1?    │        │V1.1?    │                                            │
│  └────────┘        └────────┘                                            │
│                                                                         │
│  Legend:                                                                  │
│    ───────  Expected graduation                                           │
│    ─ ─ ─ ─  Possible graduation (data dependent)                            │
│    ?        Uncertain (may not graduate)                                    │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Proceso de graduación

### Paso 1: Recogida de datos (mínimo 30 días)

- Registrar la tasa de éxito de extracción
- Monitorear las estadísticas de uso
- Recoger feedback de los usuarios
- Ejecutar tests A/B

### Paso 2: Cálculo de métricas (semana 1 tras la recogida)

```typescript
interface GraduationMetrics {
  dimension: string
  collectionPeriod: {
    start: Date
    end: Date
    extractions: number
  }

  performance: {
    successRate: number
    avgDuration: number
    overheadMs: number
  }

  quality: {
    userPreference: number  // % prefer V2
    avgRating: number
    statisticallySignificant: boolean
  }

  validation: {
    researchCorrelation?: number  // For Big Five
    liwcAccuracy?: number        // For Linguistic Markers
    expertAgreement?: number     // For subjective dimensions
  }

  summary: {
    weightedScore: number
    passesThreshold: boolean
    recommendation: 'GRADUATE' | 'ITERATE' | 'EXTEND' | 'DEPRECATE'
  }
}
```

### Paso 3: Revisión de graduación (reunión quincenal)

**Asistentes**:
- Responsable del equipo central
- Analista de datos
- Aseguramiento de calidad
- Documentación (si se gradúa)

**Agenda**:
1. Revisar las métricas de cada dimensión
2. Discutir el feedback de los usuarios
3. Evaluar la validación de investigación
4. Tomar la decisión de graduación
5. Planificar los siguientes pasos

### Paso 4: Ejecución de la graduación (si se aprueba)

#### 4.1 Actualizar los tipos

```typescript
// packages/core/src/types-v1.1.ts
export interface PersonalityV1_1 extends Personality {
  // V1 core (unchanged)
  voice: Voice
  patterns: Patterns
  domains: Domain[]
  values: Value[]
  knowledge: Knowledge

  // Graduated V2 features
  big_five?: BigFivePersonality  // Graduated from V2
  linguistic_markers?: LinguisticMarkers  // Graduated from V2
}
```

#### 4.2 Actualizar los prompts

```typescript
// V1.1 prompt now includes graduated dimensions
export function buildResponsePromptV1_1(
  personality: PersonalityV1_1,
  message: string,
  options: PromptOptions
): string {
  let prompt = buildV1Core(personality, message, options)

  // Add graduated dimensions if present
  if (personality.big_five) {
    prompt += buildBigFivePrompt(personality.big_five)
  }

  if (personality.linguistic_markers) {
    prompt += buildLinguisticMarkersPrompt(personality.linguistic_markers)
  }

  return prompt
}
```

#### 4.3 Guía de migración

```typescript
// packages/core/src/migration/v1-to-v1.1.ts
export function migrateV1ToV1_1(idiomarkV1: IdiomarkFile): IdiomarkFileV1_1 {
  // If file already has personality_v2, copy graduated fields
  if ('personality_v2' in idiomarkV1 && idiomarkV1.personality_v2) {
    return {
      ...idiomarkV1,
      idiomark: '1.1.0',
      personality: {
        ...idiomarkV1.personality,
        big_five: idiomarkV1.personality_v2.big_five,
        linguistic_markers: idiomarkV1.personality_v2.linguistic_markers
      },
      personality_v2: undefined  // Clean up
    }
  }

  // Otherwise, just update version
  return {
    ...idiomarkV1,
    idiomark: '1.1.0'
  }
}
```

#### 4.4 Notas de la versión

```markdown
# Idiomark 1.1.0 Release Notes

## Graduated Features

### Big Five (OCEAN) Personality
- Graduated from experimental V2 to stable V1
- Based on Costa & McCrae Five Factor Model
- Validated against IPIP-NEO inventory (r > 0.7)

### Linguistic Markers
- Graduated from experimental V2 to stable V1
- Based on LIWC2015 research
- Pronoun usage, hedging, absolutist language detection

## Migration

Existing Idiomark files work unchanged. To use new features:
- Re-extract with `--include-v1.1` flag
- Or run migration tool on existing V2 files

## API Changes

```typescript
// New V1.1 personality interface
import type { PersonalityV1_1 } from '@idiomark/core'

const personality: PersonalityV1_1 = {
  // V1 fields
  voice: { ... },
  // NEW: Graduated V2 fields
  big_five: { ... },
  linguistic_markers: { ... }
}
```
```

---

## Resultados sin graduación

### ITERAR: mejorar y volver a probar

**Cuándo**:
- Las métricas están cerca pero no del todo
- Hay una ruta de mejora clara identificada

**Acción**:
- Refinar los prompts de extracción
- Ajustar los algoritmos
- Extender el periodo de recogida 30 días más
- Re-evaluar

### EXTENDER: ampliar el periodo de recogida

**Cuándo**:
- Datos insuficientes recogidos
- El uso crece pero no alcanza el umbral

**Acción**:
- Seguir recogiendo 30 días más
- Monitorear las métricas semanalmente
- Re-evaluar al final de la extensión

### DESCARTAR: eliminar de V2

**Cuándo**:
- Métricas consistentemente pobres
- Bajo interés de los usuarios
- Existen alternativas mejores

**Acción**:
- Marcar como obsoleta en V2
- Eliminar de la documentación
- Eliminar de la próxima versión de V2

---

## Gobernanza

### Comité de graduación

**Miembros**:
- Responsable técnico (presidente)
- Analista de datos
- Aseguramiento de calidad
- Defensor del usuario (opcional)

**Autoridad**:
- Puede aprobar la graduación con voto ≥ 3/4
- Puede requerir datos adicionales por unanimidad
- El responsable técnico tiene poder de veto

### Proceso de apelación

Si una dimensión no se gradúa:
1. El comité proporciona una justificación por escrito
2. La comunidad puede presentar una apelación con datos
3. El comité re-evalúa en un plazo de 2 semanas

---

## Panel de seguimiento

```typescript
// Public dashboard at https://idiomark.org/v2/progress
interface GraduationDashboard {
  dimensions: Array<{
    name: string
    status: 'BETA' | 'IN_REVIEW' | 'GRADUATED' | 'DEPRECATED'
    metrics: GraduationMetrics
    targetDate: Date
    progress: number  // % to graduation threshold
  }>

  summary: {
    totalGraduated: number
    inBeta: number
    underReview: number
    deprecated: number
  }
}
```

---

## Resumen

| Dimensión | Mes objetivo | Probabilidad | Estado |
|-----------|--------------|-------------|--------|
| Big Five | 2026-05 | ALTA | Beta |
| Marcadores lingüísticos | 2026-06 | ALTA | Beta |
| Estilo de comunicación | 2026-07 | MEDIA | Beta |
| Patrones cognitivos | 2026-08 | MEDIA | Beta |
| Patrones emocionales | 2026-09 | MEDIA | Beta |
| Dinámicas sociales | 2026-10 | BAJA/MEDIA | Beta |

**Próximo hito**: primera revisión de graduación de dimensión en 2026-05

---

**Propietario del documento**: Comité de Graduación de Idiomark
**Cadencia de revisión**: Quincenal
**Última actualización**: 2026-02-11
**Próxima revisión**: 2026-03-01
