# Idiomark V2 Forschungs-Implementierungskarte

**Version**: 1.0.0 | **Last Updated**: 2026-02-11 | **Status**: Aktiv

---

## Kurzfassung

Dieses Dokument ordnet die Idiomark-V2-Persönlichkeitsdimensionen ihren wissenschaftlichen Forschungsgrundlagen zu und liefert die theoretische Basis für Implementierung und Validierung.

**Leitprinzip**: Jede V2-Dimension sollte auf veröffentlichter Psycholinguistik-Forschung fußen.

---

## Überblick der Forschungsquellen

| Dimension | Primärforschung | Validierungsmethode | Implementierung |
|-----------|------------------|-------------------|-----------------|
| **Big Five** | Costa & McCrae (1992) | IPIP-NEO-Korrelation | LLM-Extraktion |
| **Linguistic Markers** | LIWC (Pennebaker) | Vergleich mit LIWC-Software | Regelbasierte Analyse |
| **Communication Style** | Norton (1983), Forschung zum Fragestellen | A/B-Benutzertests | LLM-Extraktion |
| **Cognitive Patterns** | Literatur zu kognitiven Stilen | Expertenbewertung | LLM-Extraktion |
| **Emotional Patterns** | Forschung zu emotionaler Intelligenz | Tests der Benutzerpräferenz | LLM-Extraktion |
| **Social Dynamics** | Forschung zur Sozialpsychologie | Benutzerfeedback | LLM-Extraktion |

---

## 1. Big-Five-Persönlichkeitsmodell (OCEAN)

### Forschungsgrundlage

**Primärquelle**: Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*

**Theorie**: Das Fünf-Faktoren-Modell ist das wissenschaftlich am besten validierte Persönlichkeitsframework:

| Trait | Beschreibung | Hoher Score | Niedriger Score |
|-------|-------------|-------------|------------|
| **Openness** | Neugier, Kreativität, Vorliebe für Abwechslung | Imaginativ, abenteuerlustig | Pragmatisch, konventionell |
| **Conscientiousness** | Organisation, Disziplin, Leistungsstreben | Organisiert, zuverlässig | Spontan, flexibel |
| **Extraversion** | Soziale Energie, Durchsetzungsvermögen, positive Emotionen | Kontaktfreudig, energetisch | Reserviert, einzelgängerisch |
| **Agreeableness** | Empathie, Kooperation, Vertrauen | Freundlich, mitfühlend | Herausfordernd, kompetitiv |
| **Neuroticism** | Emotionale Stabilität (reverse-kodiert) | Niedrig = stabil, ruhig | Hoch = sensibel, ängstlich |

### Implementierungsstrategie

**Ansatz**: LLM-basierte Extraktion mit Validierung gegen das IPIP-NEO-Inventar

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

### Validierungsprotokoll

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

**Erfolgskriterien**:
- Pearson-Korrelation r &gt; 0,7 für jeden Trait
- Statistisch signifikant (p &lt; 0,01)
- Getestet an mindestens 50 validierten Profilen

---

## 2. Linguistic Markers

### Forschungsgrundlage

**Primärquelle**: Pennebaker, J. W., et al. (2015). *The Development and Psychometric Properties of LIWC2015*

**Theorie**: Sprachnutzungsmuster verraten psychische Zustände:

| Marker | Psychologische Bedeutung | Forschungsbefund |
|---------|----------------------|------------------|
| **Erste Person Singular (I, me, my)** | Selbstfokus, Depression, Unsicherheit | Höhere Nutzung bei Depression, niedrigerem Status |
| **Erste Person Plural (we, us, our)** | Gruppenidentität, soziale Verbindung | Höher in teamorientierten Kontexten |
| **Zweite Person (you, your)** | Publikumsfokus, Engagement | Höher in überzeugender Kommunikation |
| **Abschwächungen (maybe, perhaps)** | Unsicherheit, Höflichkeit | Höher in akademischem Schreiben, interkulturell |
| **Absolutistische Wörter (always, never)** | Gewissheit, Starrheit | Höher bei autoritärem Denken |

### Implementierungsstrategie

**Ansatz**: Regelbasiertes Mustermatching (kein LLM nötig)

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

### Validierungsprotokoll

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

**Erfolgskriterien**:
- &gt; 95 % Genauigkeit im Vergleich zu LIWC2015
- Korrelation r &gt; 0,95 für Pronomenzählungen
- &lt; 5 % Fehlalarmrate für Abschwächungen/Absolutismen

---

## 3. Communication Style

### Forschungsgrundlage

**Primärquellen**:
- Norton, R. (1983). *Communicator Style*
- Forschung zu Fragemustern in Gesprächen

**Theorie**: Der Kommunikationsstil variiert systematisch zwischen Individuen:

| Dimension | Forschungsbefund | Verhaltensindikator |
|-----------|------------------|-------------------|
| **Fragehäufigkeit** | Variiert nach Expertise, Geschlecht, Kultur | % der Fragen im Text |
| **Selbstoffenbarung** | Steigert Intimität, Vertrauen | Teilen persönlicher Informationen |
| **Task- vs. Sozialfokus** | Verknüpft mit Persönlichkeit, Kontext | Verhältnis von Task-/Sozialinhalt |
| **Konfliktansatz** | Kulturelle und individuelle Unterschiede | Direkt, diplomatisch, vermeidend |
| **Erklärungsstil** | Unterschiede im kognitiven Stil | Wortzahl, Detaillierungsgrad |

### Implementierungsstrategie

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

### Validierungsprotokoll

- **Expertenbewertung**: Kommunikationsexperten bewerten die extrahierten Stile
- **Inter-Rater-Reliabilität**: Cohen's kappa &gt; 0,7
- **Benutzerfeedback**: A/B-Tests der generierten Antworten

---

## 4. Cognitive Patterns

### Forschungsgrundlage

**Primärquellen**:
- Sternberg, R. J. (1997). *Thinking Styles*
- Forschung zu Unterschieden im kognitiven Stil

**Theorie**: Menschen haben charakteristische Denkmuster:

| Muster | Beschreibung | Verhaltensmarker |
|----------|-------------|-------------------|
| **Analytisch** | Zerlegt Probleme, systematisch | „Lass mich das Schritt für Schritt analysieren" |
| **Intuitiv** | Bauchgefühl, Mustererkennung | „Mein Instinkt sagt mir …" |
| **Kreativ** | Imaginativ, neuartige Ansätze | „Was wäre, wenn wir … versuchten" |
| **Pragmatisch** | Praktisch, ergebnisorientiert | „Was ist die schnellste Lösung?" |

### Implementierungsstrategie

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

## 5. Emotional Patterns

### Forschungsgrundlage

**Primärquellen**:
- Forschung zu emotionaler Intelligenz (Goleman, Salovey & Mayer)
- Affekttheorie

**Theorie**: Emotionaler Ausdruck variiert systematisch:

| Muster | Beschreibung | Verhaltensmarker |
|----------|-------------|-------------------|
| **Baseline-Tonalität** | Allgemeine emotionale Grundhaltung | Optimistische, neutrale, pessimistische Sprache |
| **Expressivität** | Emotionale Bandbreite in der Kommunikation | Vielfalt an Emotionswörtern |
| **Emotionale Ansteckung** | Sensibilität für die Emotionen anderer | Spiegelung, Empathie-Antworten |
| **Emotionsvielfalt** | Bandbreite der gezeigten Emotionen | Anzahl einzigartiger Emotionswörter |

### Implementierungsstrategie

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

## 6. Social Dynamics

### Forschungsgrundlage

**Primärquellen**:
- Forschung zu Führungsstilen (Lewin, Lippitt, White)
- Forschung zu Machtdynamiken

**Theorie**: Soziale Verhaltensmuster verraten Persönlichkeit:

| Muster | Beschreibung | Verhaltensmarker |
|----------|-------------|-------------------|
| **Führungsstil** | Ansatz zum Führen von Gruppen | Direktiv, kollaborativ, unterstützend |
| **Statusorientierung** | Bedeutung von Hierarchie | Formelle Sprache, Autoritätsbezüge |
| **Humorziele** | Worauf die Person Witze macht | Selbst, andere, Situationen, Tabus |

### Implementierungsstrategie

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

## Validierungszeitlinie der Forschung

| Phase | Dauer | Aktivitäten | Erfolgskriterien |
|-------|----------|-------------|------------------|
| **Literaturrecherche** | 2 Wochen | Forschungspapiere zusammenstellen, Dimensionen definieren | Alle Dimensionen haben Quellen |
| **Prototyp** | 4 Wochen | Extraktionsmethoden implementieren | Alle Dimensionen extrahierbar |
| **Validierung** | 8 Wochen | Vergleich mit validierten Instrumenten | Korrelation &gt; 0,7 |
| **Verfeinerung** | 4 Wochen | Prompts anhand der Validierung verbessern | Qualitätsziele erreicht |
| **Dokumentation** | 2 Wochen | Forschungsgrundlage dokumentieren | Öffentliches Forschungsdokument |

---

## Referenzen

1. Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*. Psychological Assessment Resources.

2. Pennebaker, J. W., Boyd, R. L., Jordan, K., & Blackburn, K. (2015). *The Development and Psychometric Properties of LIWC2015*. UT Austin.

3. Goldberg, L. R. (1990). *An alternative "description of personality": The Big-Five factor structure*. Journal of Personality and Social Psychology.

4. Norton, R. (1983). *Communicator style: The construction of a taxonomic scale*. Communication Yearbook.

5. Sternberg, R. J. (1997). *Thinking Styles*. Cambridge University Press.

6. Goleman, D. (1995). *Emotional Intelligence*. Bantam Books.

---

**Dokumentverantwortlicher**: Idiomark Research Team
**Last Updated**: 2026-02-11
**Next Review**: 2026-03-11
