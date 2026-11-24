# Estrategia de Idiomark V2: desarrollo paralelo estilo Meta

## Filosofía

En lugar de "cambios con ruptura" o un churn de versiones mayores, adoptamos un **enfoque estilo Meta/Facebook**:

- **Núcleo V1 (estable)** - Probado en batalla, compatible hacia atrás, aburrido pero fiable
- **V2 Beta (experimental)** - Dimensiones respaldadas por investigación ejecutándose en paralelo
- **Graduación basada en datos** - El uso y el feedback determinan qué pasa de V2 → V1

Así se envía: **producto estable + experimentos beta simultáneamente**.

---

## Arquitectura

### Estructura del archivo Idiomark

```typescript
interface IdiomarkFile {
  idiomark: string              // "1.0.0" or "2.0.0-beta"
  personality: Personality  // V1 core (always present)
  personality_v2?: PersonalityV2  // V2 experimental (optional)
}
```

### Versiones de personalidad

| Versión | Estado | Campos | Cuándo usarla |
|----------|----------|---------|-------------|
| **V1** | Estable | `voice`, `patterns`, `domains`, `values`, `knowledge` | Producción, compatibilidad garantizada |
| **V2** | Beta | `big_five`, `linguistic_markers`, `communication_style`, `cognitive_patterns`, `emotional_patterns`, `social_dynamics` | Experimentos, validación de investigación |

### Comportamiento de fallback

```typescript
// Readers/generators automatically use V2 if available, fall back to V1
export function buildResponsePromptFromIdiomarkFile(idiomarkFile, message, options) {
  const personality = idiomarkFile.personality_v2 || idiomarkFile.personality
  return idiomarkFile.personality_v2
    ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
    : buildResponsePrompt(idiomarkFile.personality, message, options)
}
```

---

## Dimensiones experimentales de V2

### 1. Modelo Big Five (OCEAN)

Estándar de psicología de la personalidad respaldado por investigación:

```typescript
big_five: {
  openness: number           // curiosity, creativity, adventure
  conscientiousness: number  // discipline, organization
  extraversion: number        // social energy
  agreeableness: number       // empathy, cooperation
  neuroticism: number        // emotional stability (low = stable)
}
```

**Por qué**: el modelo de personalidad más estudiado en psicología. Mejor que atributos de tono personalizados.

**Métrica de éxito**: salidas del LLM que se sienten más "coherentes" en personalidad

---

### 2. Marcadores lingüísticos

Patrones lingüísticos sutiles de la investigación psicolingüística:

```typescript
linguistic_markers: {
  pronouns: {
    first_person_singular: number  // "I" = self-focus
    first_person_plural: number    // "we" = group identity
  },
  hedging: {
    frequency: 'low' | 'medium' | 'high'
    common_hedges: ["maybe", "perhaps", "might be"]
  },
  absolutist_language: {
    frequency: number
    common_absolutes: ["always", "never", "every"]
  }
}
```

**Por qué**: la investigación muestra que los patrones de pronombres y matices predicen fuertemente la personalidad.

**Métrica de éxito**: las respuestas generadas coinciden con los patrones de matices/lenguaje absolutista

---

### 3. Estilo de comunicación

```typescript
communication_style: {
  question_frequency: number
  self_disclosure: number
  task_vs_social: number           // -1 (task) to 1 (social)
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant'
}
```

**Por qué**: captura el estilo de interacción que un simple "tono" pasa por alto.

**Métrica de éxito**: el chat se siente más natural/consistente

---

### 4. Patrones cognitivos

```typescript
cognitive_patterns: {
  thinking_style: 'analytical' | 'intuitive' | 'creative'
  decision_making: 'quick' | 'deliberate' | 'data_driven'
  information_processing: 'detailed' | 'big_picture'
}
```

**Por qué**: CÓMO piensa alguien importa tanto como QUÉ piensa.

**Métrica de éxito**: las respuestas muestran patrones de razonamiento consistentes

---

### 5. Patrones emocionales

```typescript
emotional_patterns: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic'
  expressiveness: number
  emotional_contagion: number       // picks up others' emotions
}
```

**Por qué**: "entusiasmo" solo es demasiado burdo.

**Métrica de éxito**: el rango emocional se siente más humano

---

### 6. Dinámicas sociales

```typescript
social_dynamics: {
  leadership_style: 'directive' | 'collaborative' | 'supportive'
  status_orientation: number
  humor_targets: {
    self_deprecating: boolean
    targets_others: boolean
  }
}
```

**Por qué**: cómo las personas navegan las jerarquías/grupos.

**Métrica de éxito**: las interacciones sociales se sienten auténticas

---

## Criterios de graduación

Cada dimensión de V2 tiene **métricas de éxito** claras. Cuando los datos muestran:

| Umbral de métrica | Acción |
|-----------------|--------|
| >80% de feedback positivo | Considerar graduar al núcleo V1 |
| &gt;10k de usos con &lt;10% de fallback | Volverla estándar en V1 |
| Correlación clara con la satisfacción del usuario | Integrarla en la próxima versión minor |

Así se **itera sin romper**.

---

## Uso

### Para usuarios

```typescript
import { IdiomarkReader, loadReader } from '@idiomark/core'

// Load a Idiomark file - automatically uses V2 if available
const reader = await loadReader('./my-personality.idiomark.json')

// Check if V2 data is present
const summary = reader.getPersonalitySummary()
// summary will include V2 fields if personality_v2 exists

// Generate response - automatically uses best available personality data
const response = await reader.respond("What's your opinion?")
```

### Para desarrolladores

```typescript
import { buildResponsePromptFromIdiomarkFile } from '@idiomark/core'

// Automatically uses V2 or falls back to V1
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage, {
  userName: 'User',
  task: 'Answer the question'
})

// Send to LLM...
```

---

## Estrategia de versionado

### Cadenas de versión de Idiomark

- `1.0.0` - Solo núcleo V1 (estable)
- `1.1.0` - Núcleo V1 + algunas funcionalidades V2 graduadas
- `2.0.0-beta` - V2 experimental activo
- `2.0.0` - V2 se vuelve estable (futuro)

### Ruta de migración

1. **Fase 1** (ahora): datos de V2 opcionales, extracción paralela
2. **Fase 2**: registrar métricas de las dimensiones de V2
3. **Fase 3**: graduar las funcionalidades V2 exitosas a V1
4. **Fase 4**: V1.1.0 con las funcionalidades V2 probadas como núcleo

---

## Fuentes de investigación

- [LMLPA: Language Model Linguistic Personality Assessment](https://direct.mit.edu/coli/article/51/2/599/127544/LMLPA-Language-Model-Linguistic-Personality) - MIT
- [Extracting Personality Traits from Online Texts (IJIRSET, 2026)](https://www.ijirset.com/upload/2026/january/62_Extracting%20Personality%20Traits%20from%20Online%20Traits.pdf)
- [Big Five personality model](https://en.wikipedia.org/wiki/Big_Five_personality_traits) - OCEAN
- [Psycholinguistic markers research](https://www.researchgate.net/publication/397105791_Linguistic_feature_selection_for_personality_trait_identification_from_textual_data) - Selección de características para la identificación de personalidad

---

## Resumen

- ✅ V1 sigue estable, nunca se rompe
- ✅ Los experimentos de V2 se ejecutan en paralelo
- ✅ Compatible hacia atrás - los archivos antiguos siguen funcionando
- ✅ Compatible hacia delante - el código nuevo detecta y usa V2
- ✅ Basado en datos - las métricas guían qué se gradúa
- ✅ Respaldado por investigación - dimensiones de la psicolingüística real

**Así se envía personalidad.**
