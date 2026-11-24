# Mapa de implementación de investigación de Idiomark V2

**Versión**: 1.0.0 | **Última actualización**: 2026-02-11 | **Estado**: Activo

---

## Resumen ejecutivo

Este documento vincula las dimensiones de personalidad de Idiomark V2 con sus fundamentos de investigación científica, aportando la base teórica para la implementación y validación.

**Principio clave**: cada dimensión de V2 debería estar fundamentada en investigación psicolingüística publicada.

---

## Visión general de las fuentes de investigación

| Dimensión | Investigación principal | Método de validación | Implementación |
|-----------|------------------|-------------------|-----------------|
| **Big Five** | Costa & McCrae (1992) | Correlación con IPIP-NEO | Extracción con LLM |
| **Marcadores lingüísticos** | LIWC (Pennebaker) | Comparación con el software LIWC | Análisis basado en reglas |
| **Estilo de comunicación** | Norton (1983), investigación sobre preguntas | Tests A/B con usuarios | Extracción con LLM |
| **Patrones cognitivos** | Literatura sobre estilos cognitivos | Evaluación de expertos | Extracción con LLM |
| **Patrones emocionales** | Investigación sobre inteligencia emocional | Tests de preferencia de usuarios | Extracción con LLM |
| **Dinámicas sociales** | Investigación en psicología social | Feedback de usuarios | Extracción con LLM |

---

## 1. Modelo de personalidad Big Five (OCEAN)

### Fundamento de investigación

**Fuente principal**: Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*

**Teoría**: el modelo de los Cinco Factores es el marco de personalidad con mayor validación científica:

| Rasgo | Descripción | Puntuación alta | Puntuación baja |
|-------|-------------|-------------|------------|
| **Apertura** | Curiosidad, creatividad, preferencia por la variedad | Imaginativo, aventurero | Práctico, convencional |
| **Responsabilidad** | Organización, disciplina, búsqueda de logros | Organizado, fiable | Espontáneo, flexible |
| **Extraversión** | Energía social, asertividad, emociones positivas | Sociable, enérgico | Reservado, solitario |
| **Amabilidad** | Empatía, cooperación, confianza | Amistoso, compasivo | Desafiante, competitivo |
| **Neuroticismo** | Estabilidad emocional (codificación inversa) | Bajo = estable, calmado | Alto = sensible, ansioso |

### Estrategia de implementación

**Enfoque**: extracción basada en LLM con validación contra el inventario IPIP-NEO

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

### Protocolo de validación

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

**Criterios de éxito**:
- Correlación de Pearson r > 0.7 para cada rasgo
- Estadísticamente significativo (p < 0.01)
- Probado con un mínimo de 50 perfiles validados

---

## 2. Marcadores lingüísticos

### Fundamento de investigación

**Fuente principal**: Pennebaker, J. W., et al. (2015). *The Development and Psychometric Properties of LIWC2015*

**Teoría**: los patrones de uso del lenguaje revelan estados psicológicos:

| Marcador | Significado psicológico | Hallazgo de investigación |
|---------|----------------------|------------------|
| **Primera persona singular (I, me, my)** | Autofoco, depresión, inseguridad | Mayor uso en depresión, menor estatus |
| **Primera persona plural (we, us, our)** | Identidad de grupo, conexión social | Mayor en contextos orientados a equipo |
| **Segunda persona (you, your)** | Foco en la audiencia, implicación | Mayor en comunicación persuasiva |
| **Matices (maybe, perhaps)** | Incertidumbre, cortesía | Mayor en escritura académica, intercultural |
| **Palabras absolutistas (always, never)** | Certeza, rigidez | Mayor en pensamiento autoritario |

### Estrategia de implementación

**Enfoque**: coincidencia de patrones basada en reglas (sin necesidad de LLM)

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

### Protocolo de validación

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

**Criterios de éxito**:
- Precisión > 95% frente a LIWC2015
- Correlación r > 0.95 en los recuentos de pronombres
- Tasa de falsos positivos < 5% para matices/absolutistas

---

## 3. Estilo de comunicación

### Fundamento de investigación

**Fuentes principales**:
- Norton, R. (1983). *Communicator Style*
- Investigación sobre patrones de pregunta en la conversación

**Teoría**: el estilo de comunicación varía de forma sistemática entre individuos:

| Dimensión | Hallazgo de investigación | Indicador conductual |
|-----------|------------------|-------------------|
| **Frecuencia de preguntas** | Varía por experiencia, género, cultura | % de preguntas en el texto |
| **Autodivulgación** | Aumenta la intimidad y la confianza | Compartir información personal |
| **Foco en tarea vs social** | Relacionado con la personalidad y el contexto | Ratio de contenido de tarea/social |
| **Enfoque ante conflictos** | Diferencias culturales e individuales | Directo, diplomático, evitador |
| **Estilo de explicación** | Diferencias de estilo cognitivo | Recuento de palabras, nivel de detalle |

### Estrategia de implementación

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

### Protocolo de validación

- **Valoración de expertos**: que expertos en comunicación evalúen los estilos extraídos
- **Fiabilidad entre evaluadores**: kappa de Cohen > 0.7
- **Feedback de usuarios**: tests A/B de las respuestas generadas

---

## 4. Patrones cognitivos

### Fundamento de investigación

**Fuentes principales**:
- Sternberg, R. J. (1997). *Thinking Styles*
- Investigación sobre diferencias de estilo cognitivo

**Teoría**: las personas tienen patrones de pensamiento característicos:

| Patrón | Descripción | Marcadores conductuales |
|----------|-------------|-------------------|
| **Analítico** | Descompone los problemas, sistemático | "Déjame analizar esto paso a paso" |
| **Intuitivo** | Basado en la corazonada, reconocimiento de patrones | "Mi instinto me dice..." |
| **Creativo** | Imaginativo, enfoques novedosos | "¿Y si probáramos...?" |
| **Pragmático** | Práctico, orientado a resultados | "¿Cuál es la solución más rápida?" |

### Estrategia de implementación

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

## 5. Patrones emocionales

### Fundamento de investigación

**Fuentes principales**:
- Investigación sobre inteligencia emocional (Goleman, Salovey & Mayer)
- Teoría del afecto

**Teoría**: la expresión emocional varía de forma sistemática:

| Patrón | Descripción | Marcadores conductuales |
|----------|-------------|-------------------|
| **Tono base** | Perspectiva emocional general | Lenguaje optimista, neutral, pesimista |
| **Expresividad** | Rango emocional en la comunicación | Variedad de palabras emocionales |
| **Contagio emocional** | Sensibilidad a las emociones de otros | Imitación, respuestas empáticas |
| **Diversidad emocional** | Rango de emociones expresadas | Recuento de palabras emocionales únicas |

### Estrategia de implementación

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

## 6. Dinámicas sociales

### Fundamento de investigación

**Fuentes principales**:
- Investigación sobre estilos de liderazgo (Lewin, Lippitt, White)
- Investigación sobre dinámicas de poder

**Teoría**: los patrones de comportamiento social revelan la personalidad:

| Patrón | Descripción | Marcadores conductuales |
|----------|-------------|-------------------|
| **Estilo de liderazgo** | Enfoque para dirigir grupos | Directivo, colaborativo, de apoyo |
| **Orientación al estatus** | Importancia dada a la jerarquía | Lenguaje formal, referencias a la autoridad |
| **Objetivos del humor** | De qué se ríe la persona | De sí mismo, de otros, de situaciones, de tabúes |

### Estrategia de implementación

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

## Cronograma de validación de la investigación

| Fase | Duración | Actividades | Criterios de éxito |
|-------|----------|-------------|------------------|
| **Revisión de literatura** | 2 semanas | Compilar papers de investigación, definir dimensiones | Todas las dimensiones tienen fuentes |
| **Prototipo** | 4 semanas | Implementar los métodos de extracción | Todas las dimensiones son extraíbles |
| **Validación** | 8 semanas | Comparar con instrumentos validados | Correlación > 0.7 |
| **Refinamiento** | 4 semanas | Mejorar los prompts según la validación | Objetivos de calidad alcanzados |
| **Documentación** | 2 semanas | Documentar la base de investigación | Doc de investigación pública |

---

## Referencias

1. Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*. Psychological Assessment Resources.

2. Pennebaker, J. W., Boyd, R. L., Jordan, K., & Blackburn, K. (2015). *The Development and Psychometric Properties of LIWC2015*. UT Austin.

3. Goldberg, L. R. (1990). *An alternative "description of personality": The Big-Five factor structure*. Journal of Personality and Social Psychology.

4. Norton, R. (1983). *Communicator style: The construction of a taxonomic scale*. Communication Yearbook.

5. Sternberg, R. J. (1997). *Thinking Styles*. Cambridge University Press.

6. Goleman, D. (1995). *Emotional Intelligence*. Bantam Books.

---

**Propietario del documento**: Equipo de Investigación de Idiomark
**Última actualización**: 2026-02-11
**Próxima revisión**: 2026-03-11
