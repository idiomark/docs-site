# Mapa de implementação de pesquisa do V2 da Idiomark

**Versão**: 1.0.0 | **Última atualização**: 2026-02-11 | **Status**: Ativo

---

## Resumo executivo

Este documento mapeia as dimensões de personalidade do V2 da Idiomark para suas fundamentações de pesquisa científica, fornecendo a base teórica para implementação e validação.

**Princípio-chave**: cada dimensão do V2 deve estar fundamentada em pesquisa de psicolinguística publicada.

---

## Visão geral das fontes de pesquisa

| Dimensão | Pesquisa principal | Método de validação | Implementação |
|-----------|------------------|-------------------|-----------------|
| **Big Five** | Costa & McCrae (1992) | Correlação com IPIP-NEO | Extração por LLM |
| **Linguistic Markers** | LIWC (Pennebaker) | Comparação com o software LIWC | Análise baseada em regras |
| **Communication Style** | Norton (1983), pesquisa sobre perguntas | Testes A/B com usuários | Extração por LLM |
| **Cognitive Patterns** | Literatura sobre estilos cognitivos | Avaliação por especialistas | Extração por LLM |
| **Emotional Patterns** | Pesquisa sobre inteligência emocional | Testes de preferência de usuários | Extração por LLM |
| **Social Dynamics** | Pesquisa em psicologia social | Feedback dos usuários | Extração por LLM |

---

## 1. Modelo de personalidade Big Five (OCEAN)

### Fundamentação de pesquisa

**Fonte principal**: Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*

**Teoria**: o Modelo de Cinco Fatores é o framework de personalidade com maior validação científica:

| Traço | Descrição | Pontuação alta | Pontuação baixa |
|-------|-------------|-------------|------------|
| **Openness** | Curiosidade, criatividade, preferência por variedade | Imaginativo, aventureiro | Prático, convencional |
| **Conscientiousness** | Organização, disciplina, busca por realizações | Organizado, confiável | Espontâneo, flexível |
| **Extraversion** | Energia social, assertividade, emoções positivas | Extrovertido, energético | Reservado, solitário |
| **Agreeableness** | Empatia, cooperação, confiança | Amigável, compassivo | Desafiador, competitivo |
| **Neuroticism** | Estabilidade emocional (codificação reversa) | Baixo = estável, calmo | Alto = sensível, ansioso |

### Estratégia de implementação

**Abordagem**: extração baseada em LLM com validação contra o inventário IPIP-NEO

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

### Protocolo de validação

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

**Critérios de sucesso**:
- Correlação de Pearson r > 0,7 para cada traço
- Estatisticamente significativa (p < 0,01)
- Testado em no mínimo 50 perfis validados

---

## 2. Marcadores linguísticos

### Fundamentação de pesquisa

**Fonte principal**: Pennebaker, J. W., et al. (2015). *The Development and Psychometric Properties of LIWC2015*

**Teoria**: padrões de uso da linguagem revelam estados psicológicos:

| Marcador | Significado psicológico | Descoberta da pesquisa |
|---------|----------------------|------------------|
| **Primeira pessoa do singular (I, me, my)** | Foco em si, depressão, insegurança | Uso maior em depressão, status mais baixo |
| **Primeira pessoa do plural (we, us, our)** | Identidade de grupo, conexão social | Maior em contextos orientados a equipe |
| **Segunda pessoa (you, your)** | Foco na audiência, engajamento | Maior em comunicação persuasiva |
| **Hedging (maybe, perhaps)** | Incerteza, polidez | Maior em escrita acadêmica, transcultural |
| **Palavras absolutistas (always, never)** | Certeza, rigidez | Maior em pensamento autoritário |

### Estratégia de implementação

**Abordagem**: correspondência de padrões baseada em regras (sem necessidade de LLM)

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

### Protocolo de validação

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

**Critérios de sucesso**:
- Mais de 95% de precisão comparado ao LIWC2015
- Correlação r > 0,95 para contagens de pronomes
- Menos de 5% de taxa de falso positivo para hedges/absolutistas

---

## 3. Estilo de comunicação

### Fundamentação de pesquisa

**Fontes principais**:
- Norton, R. (1983). *Communicator Style*
- Pesquisa sobre padrões de perguntas em conversas

**Teoria**: o estilo de comunicação varia sistematicamente entre indivíduos:

| Dimensão | Descoberta da pesquisa | Indicador comportamental |
|-----------|------------------|-------------------|
| **Frequência de perguntas** | Varia por expertise, gênero, cultura | % de perguntas no texto |
| **Autorrevelação** | Aumenta intimidade, confiança | Compartilhamento de informações pessoais |
| **Foco em tarefa vs social** | Relacionado à personalidade, contexto | Razão de conteúdo tarefa/social |
| **Abordagem a conflitos** | Diferenças culturais e individuais | Direta, diplomática, evasiva |
| **Estilo de explicação** | Diferenças de estilo cognitivo | Contagem de palavras, nível de detalhe |

### Estratégia de implementação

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

### Protocolo de validação

- **Avaliação por especialistas**: especialistas em comunicação avaliam os estilos extraídos
- **Confiabilidade entre avaliadores**: kappa de Cohen > 0,7
- **Feedback dos usuários**: testes A/B das respostas geradas

---

## 4. Padrões cognitivos

### Fundamentação de pesquisa

**Fontes principais**:
- Sternberg, R. J. (1997). *Thinking Styles*
- Pesquisa sobre diferenças de estilo cognitivo

**Teoria**: as pessoas têm padrões característicos de pensamento:

| Padrão | Descrição | Marcadores comportamentais |
|----------|-------------|-------------------|
| **Analítico** | Decompõe problemas, sistemático | "Deixe-me analisar isso passo a passo" |
| **Intuitivo** | Baseado no instinto, reconhecimento de padrões | "Meu instinto me diz..." |
| **Criativo** | Imaginativo, abordagens inovadoras | "E se tentássemos..." |
| **Pragmático** | Prático, orientado a resultados | "Qual é a solução mais rápida?" |

### Estratégia de implementação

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

## 5. Padrões emocionais

### Fundamentação de pesquisa

**Fontes principais**:
- Pesquisa sobre inteligência emocional (Goleman, Salovey & Mayer)
- Teoria do afeto

**Teoria**: a expressão emocional varia sistematicamente:

| Padrão | Descrição | Marcadores comportamentais |
|----------|-------------|-------------------|
| **Tom de base** | Perspectiva emocional geral | Linguagem otimista, neutra, pessimista |
| **Expressividade** | Gama emocional na comunicação | Variedade de palavras de emoção |
| **Contágio emocional** | Sensibilidade às emoções dos outros | Espelhamento, respostas de empatia |
| **Diversidade emocional** | Gama de emoções expressas | Contagem de palavras de emoção únicas |

### Estratégia de implementação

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

## 6. Dinâmicas sociais

### Fundamentação de pesquisa

**Fontes principais**:
- Pesquisa sobre estilos de liderança (Lewin, Lippitt, White)
- Pesquisa sobre dinâmicas de poder

**Teoria**: padrões de comportamento social revelam personalidade:

| Padrão | Descrição | Marcadores comportamentais |
|----------|-------------|-------------------|
| **Estilo de liderança** | Abordagem para liderar grupos | Diretiva, colaborativa, apoiadora |
| **Orientação a status** | Importância dada à hierarquia | Linguagem formal, referências a autoridade |
| **Alvos de humor** | Sobre o que a pessoa brinca | Sobre si, sobre outros, sobre situações, tabus |

### Estratégia de implementação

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

## Cronograma de validação de pesquisa

| Fase | Duração | Atividades | Critérios de sucesso |
|-------|----------|-------------|------------------|
| **Revisão de literatura** | 2 semanas | Compilar artigos de pesquisa, definir dimensões | Todas as dimensões têm fontes |
| **Protótipo** | 4 semanas | Implementar métodos de extração | Todas as dimensões extraíveis |
| **Validação** | 8 semanas | Comparar com instrumentos validados | Correlação > 0,7 |
| **Refinamento** | 4 semanas | Melhorar prompts com base na validação | Metas de qualidade atingidas |
| **Documentação** | 2 semanas | Documentar a base de pesquisa | Doc de pesquisa pública |

---

## Referências

1. Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*. Psychological Assessment Resources.

2. Pennebaker, J. W., Boyd, R. L., Jordan, K., & Blackburn, K. (2015). *The Development and Psychometric Properties of LIWC2015*. UT Austin.

3. Goldberg, L. R. (1990). *An alternative "description of personality": The Big-Five factor structure*. Journal of Personality and Social Psychology.

4. Norton, R. (1983). *Communicator style: The construction of a taxonomic scale*. Communication Yearbook.

5. Sternberg, R. J. (1997). *Thinking Styles*. Cambridge University Press.

6. Goleman, D. (1995). *Emotional Intelligence*. Bantam Books.

---

**Responsável pelo documento**: Equipe de Pesquisa da Idiomark
**Última atualização**: 2026-02-11
**Próxima revisão**: 2026-03-11
