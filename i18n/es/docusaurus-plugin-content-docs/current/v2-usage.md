# Guía de uso de V2 <VersionBadge status="beta" version="2.0" />

## ¿Qué es V2?

Idiomark V2 añade **dimensiones de personalidad experimentales** basadas en investigación psicolingüística, ejecutándose en paralelo con la V1 estable.

### Principio clave: desarrollo meta-estilo

```
V1 Core (Stable) ←→ Guaranteed compatibility, boring but reliable
                        ↓
V2 Beta (Experimental) ←→ Research-backed, data-driven, may graduate to V1
```

**Los campos V2 son opcionales**: los archivos Idiomark existentes funcionan sin cambios. Los archivos nuevos pueden incluir datos V2 para una personalidad enriquecida.

---

## Dimensiones de personalidad V2

### 1. Modelo Big Five (OCEAN)

El modelo de personalidad con mayor validación científica:

```typescript
big_five?: {
  openness: number           // 0-1: curiosity, creativity, adventure
  conscientiousness: number  // 0-1: discipline, organization
  extraversion: number        // 0-1: social energy
  agreeableness: number       // 0-1: empathy, cooperation
  neuroticism: number        // 0-1: emotional stability (low=stable)
}
```

**Por qué importa:**

- Predice el comportamiento mejor que etiquetas simples de "tono"
- Estándar en la investigación psicológica
- Cubre dimensiones que la V1 pasa por alto (curiosidad intelectual, fiabilidad)

**Ejemplos de prompts:**

> **Apertura alta**: "Interesting angle! Let me explore that..."
> **Apertura baja**: "Here's the standard approach that works."
> **Responsabilidad alta**: "Let me structure this properly: first X, then Y."
> **Responsabilidad baja**: "Whatever, let's just figure it out."

### 2. Marcadores lingüísticos

Patrones sutiles del lenguaje derivados de la investigación psicolingüística:

```typescript
linguistic_markers?: {
  pronouns?: {
    first_person_singular: number   // "I" usage - self-focus
    first_person_plural: number     // "we" usage - group identity
    second_person: number           // "you" usage - audience focus
  },
  hedging?: {
    frequency: 'low' | 'medium' | 'high',
    common_hedges: ["maybe", "perhaps", "might be", "sort of"]
  },
  absolutist_language?: {
    frequency: number,
    common_absolutes: ["always", "never", "every", "impossible"]
  }
}
```

**Por qué importa:**

- El uso de pronombres revela el foco social (yo vs. grupo vs. audiencia)
- Los matices (hedging) indican niveles de confianza/certeza
- El lenguaje absolutista revela el estilo de toma de decisiones

**Ejemplos de prompts:**

> **Hedging alto**: "I might suggest that we could perhaps consider..."
> **Hedging bajo**: "Here's what we should do."
> **Absolutista alto**: "This is always the wrong approach."
> **Absolutista bajo**: "This often doesn't work well."

### 3. Estilo de comunicación

```typescript
communication_style?: {
  question_frequency: number        // 0-1: how often they ask questions
  self_disclosure: number          // 0-1: how much personal info shared
  task_vs_social: number          // -1 to 1: task-focused vs social-focused
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant' | 'collaborative'
  explanation_style: 'terse' | 'concise' | 'balanced' | 'detailed'
}
```

**Por qué importa:**

- Revela preferencias de interacción que el "tono" de la V1 no captura
- Afecta a cómo la IA gestiona desacuerdos y explicaciones

**Ejemplos de prompts:**

> **Frecuencia de preguntas alta**: Ask clarifying questions, engage in back-and-forth
> **Frecuencia de preguntas baja**: Make statements, fewer questions
> **Conflicto diplomático**: "I see your point, however have you considered..."
> **Conflicto directo**: "That won't work because..."

### 4. Patrones cognitivos

```typescript
cognitive_patterns?: {
  thinking_style: 'analytical' | 'intuitive' | 'creative' | 'pragmatic'
  decision_making: 'quick' | 'deliberate' | 'collaborative' | 'data_driven'
  information_processing: 'detailed' | 'big_picture' | 'synthesizing'
  learning_preference: 'theoretical' | 'hands_on' | 'observational'
}
```

**Por qué importa:**

- CÓMO piensa alguien importa tanto como QUÉ piensa
- Afecta al estilo de explicación y al enfoque de resolución de problemas

**Ejemplos de prompts:**

> **Analítico**: "Let me break this down into components and analyze each."
> **Intuitivo**: "My gut tells me this approach feels right."
> **Visión de conjunto**: "The overall strategy matters more than the details."
> **Detallista**: "Let me examine each aspect carefully."

### 5. Patrones emocionales

```typescript
emotional_patterns?: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic' | 'pessimistic'
  expressiveness: number              // 0-1: how freely emotions shown
  emotional_contagion: number        // 0-1: picks up others' emotions
  emotion_word_diversity: 'low' | 'medium' | 'high'
}
```

**Por qué importa:**

- "Entusiasmo" por sí solo es demasiado burdo
- El rango emocional hace las respuestas más humanas
- El tono base afecta al color general de la respuesta

**Ejemplos de prompts:**

> **Base optimista**: Generally positive, looks for opportunities
> **Base realista**: Balanced optimism/pessimism, acknowledges constraints
> **Expresividad alta**: Uses emotional language, shows feelings
> **Expresividad baja**: More reserved, less emotional language

### 6. Dinámicas sociales

```typescript
social_dynamics?: {
  leadership_style: 'directive' | 'collaborative' | 'supportive' | 'situational'
  status_orientation: number           // 0-1: how much hierarchy matters
  humor_targets?: {
    self_deprecating: boolean
    targets_others: boolean
    targets_situations: boolean
    taboo_topics: string[]
  }
}
```

**Por qué importa:**

- Revela cómo la persona navega por grupos/jerarquías
- Los objetivos del humor son muy específicos de cada personalidad

**Ejemplos de prompts:**

> **Liderazgo directivo**: "Here's what we need to do."
> **Liderazgo colaborativo**: "What are your thoughts on this approach?"
> **Orientación al estatus alta**: Uses formal language, references authority
> **Humor autodespreciable**: Makes self the joke, builds rapport

---

## Extracción con V2

### Vía CLI

```bash
# Extract with V2 dimensions (experimental)
idiomark extract --twitter --output me.idiomark.json --experimental

# View what V2 fields were extracted
idiomark info me.idiomark.json
```

### Programáticamente

```typescript
import { PersonalityAnalyzer, analyzeText } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  enableV2: true, // Enable experimental dimensions
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const result = await analyzer.analyze(textSamples);

// result.personality will include V2 fields if enabled
console.log(result.personality.big_five); // V2 data
console.log(result.personality.voice); // V1 data (always present)
```

---

## Consumo con V2

### Construcción de prompts consciente de V2

```typescript
import { buildResponsePromptFromIdiomarkFile } from "@idiomark/core";

// Automatically uses V2 if available, falls back to V1
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage);

// If idiomarkFile.personality_v2 exists:
// → Uses enhanced V2 prompt with all experimental dimensions
// If only idiomarkFile.personality exists:
// → Uses V1 prompt (backward compatible)
```

### Secciones del prompt de personalidad V2

Cuando hay datos V2 presentes, el system prompt incluye:

```markdown
## Big Five Personality Traits (OCEAN)

**Openness:** high (75%) - curiosity/adventure
**Conscientiousness:** moderate (50%) - organization/discipline
...

## Linguistic Markers

**Pronoun Usage:**

- First person singular ("I"): 65%
- First person plural ("we"): 12%
  ...

## Communication Style

**Question Frequency:** high
**Self-Disclosure:** moderate
**Conflict Approach:** diplomatic
...
```

---

## Ruta de migración

### Fase 1: ahora (en paralelo)

- ✅ Datos V2 opcionales en los archivos Idiomark
- ✅ V1 y V2 coexisten
- ✅ Detección automática en los consumidores

### Fase 2: recopilación de datos

- 📊 Registrar qué dimensiones V2 se usan
- 📊 Medir la satisfacción del usuario
- 📊 Monitorizar la calidad de salida del LLM

### Fase 3: graduación

Las dimensiones que demuestren valor pasan al núcleo V1:

| Dimensión V2        | Métrica de éxito                         | Criterios de graduación       |
| ------------------- | -------------------------------------- | ------------------------- |
| Big Five            | &gt;80% de feedback positivo                 | Convertir en estándar en V1.1.0   |
| Marcadores lingüísticos  | Correlación clara con la percepción del usuario | Añadir a la voz de V1           |
| Estilo de comunicación | &gt;10k de uso                             | Integrar en el núcleo            |
| Patrones cognitivos  | Alta tasa de peticiones                      | Promover desde experimental |

### Fase 4: lanzamiento de V1.1.0

Las funcionalidades V2 que se gradúan pasan a formar parte de la V1 estable:

```json
{
  "idiomark": "1.1.0",
  "personality": {
    // V1 core + graduated V2 features
    "voice": {
      /* original */
    },
    "big_five": {
      /* was V2, now V1 */
    },
    "linguistic_markers": {
      /* was V2, now V1 */
    }
  }
}
```

---

## Ejemplos {#examples}

### Archivo Idiomark V2 completo

```json
{
  "idiomark": "2.0.0-beta",
  "id": "idiomark_v2_example",
  "personality": {
    // V1 core (always present)
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.85 },
      "formality": 0.3,
      "humor": 0.7
    },
    "patterns": {
      "sentence_length": { "mean": 14.2, "stddev": 4.5 },
      "emoji_usage": { "frequency": "high", "top_emojis": ["🚀", "💻", "🔥"] }
    },
    "domains": [{ "name": "software_development", "confidence": 0.9 }],
    "values": [
      { "name": "open_source", "sentiment": "positive", "confidence": 0.95 }
    ],
    "knowledge": {
      "frequent_terms": ["component", "hook", "state", "interface"],
      "topics": { "primary": ["web_development", "react"] }
    },

    // V2 experimental (optional)
    "big_five": {
      "openness": 0.82,
      "conscientiousness": 0.71,
      "extraversion": 0.58,
      "agreeableness": 0.64,
      "neuroticism": 0.35,
      "confidence": 0.87
    },

    "linguistic_markers": {
      "hedging": {
        "frequency": "medium",
        "common_hedges": ["maybe", "kind of", "I think"]
      },
      "absolutist_language": {
        "frequency": 0.15,
        "common_absolutes": ["always", "never"]
      }
    },

    "communication_style": {
      "question_frequency": 0.72,
      "self_disclosure": 0.45,
      "conflict_approach": "diplomatic",
      "explanation_style": "detailed"
    },

    "cognitive_patterns": {
      "thinking_style": "analytical",
      "decision_making": "data_driven",
      "information_processing": "detailed",
      "learning_preference": "hands_on"
    },

    "emotional_patterns": {
      "baseline_tone": "optimistic",
      "expressiveness": 0.68,
      "emotional_contagion": 0.72
    },

    "social_dynamics": {
      "leadership_style": "collaborative",
      "status_orientation": 0.32,
      "humor_targets": {
        "self_deprecating": true,
        "targets_others": false
      }
    }
  }
}
```

---

## Uso con CLI

```bash
# Chat with V2-enhanced personality
idiomark chat profile-v2.idiomark.json

# The CLI automatically detects and uses V2 data if available

# Generate single response
idiomark respond profile-v2.idiomark.json "What's your take on this?"

# Start server with V2 personality
idiomark serve profile-v2.idiomark.json -p 3000
```

---

## Uso programático

```typescript
import {
  IdiomarkReader,
  loadReader,
  buildResponsePromptFromIdiomarkFile,
} from "@idiomark/core";

// Load Idiomark file - automatically detects V2
const reader = await loadReader("./profile.idiomark.json");

// Check if V2 data is present
const hasV2 = reader.getPersonalitySummary().big_five !== undefined;

// Generate response - uses V2 or V1 automatically
const response = await reader.respond(
  "Tell me about your decision-making process",
);

// V2-aware prompt building
const prompt = buildResponsePromptFromIdiomarkFile(
  reader["idiomarkFile"], // Access internal IdiomarkFile
  "What's your approach to problem-solving?",
);
```

---

## Comportamiento de respaldo

El sistema es **compatible hacia atrás y hacia adelante**:

1. **Archivo Idiomark antiguo (solo V1)**: usa el constructor de prompts V1
2. **Archivo Idiomark nuevo (V1 + V2)**: usa el constructor de prompts enriquecido V2
3. **Archivo solo V2** (futuro): usa solo dimensiones V2

```typescript
// Automatic fallback in buildResponsePromptFromIdiomarkFile
const personality = idiomarkFile.personality_v2 || idiomarkFile.personality;

return personality.big_five
  ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
  : buildResponsePrompt(idiomarkFile.personality, message, options);
```

---

## Probar V2

```bash
# Create a test Idiomark file with V2 data
cp examples/demo.idiomark.json test-v2.idiomark.json

# Edit to add V2 dimensions
# (Add big_five, linguistic_markers, etc.)

# Test with chat command
idiomark chat test-v2.idiomark.json

# Verify V2 is being used
# System prompt should include V2 sections
```

---

## FAQ

**P: ¿V2 romperá mis archivos Idiomark existentes?**
R: No. V2 es completamente opcional y compatible hacia atrás. Los archivos existentes funcionan sin cambios.

**P: ¿Debería usar siempre V2?**
R: Usa V2 cuando necesites las dimensiones de personalidad enriquecidas. Para una personalidad básica, V1 es suficiente.

**P: ¿Cómo sé si V2 está funcionando?**
R: Revisa el system prompt en los logs del servidor de inferencia o activa el modo verbose. Aparecerán las secciones V2.

**P: ¿Puedo mezclar datos V1 y V2?**
R: Sí. Puedes tener el núcleo V1 + algunas dimensiones V2. El sistema usa lo que esté presente.

**P: ¿Cómo promociono funcionalidades V2 a V1?**
R: Registra las métricas de éxito (feedback de usuarios, calidad de salida). Cuando una dimensión demuestre valor, promuévela en la siguiente versión menor.

---

## Ver también

- [Estrategia V2](./engineering/v2-strategy.md) - Estrategia de desarrollo meta-estilo
- `types-v2.ts` - Definiciones de tipos V2
- `personality-prompt.ts` - Constructores de prompts V2

---

**Estado**: Experimental — sujeto a cambios según datos y feedback.
