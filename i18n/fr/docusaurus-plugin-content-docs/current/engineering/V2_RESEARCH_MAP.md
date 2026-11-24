# Carte d'implémentation de la recherche V2 d'Idiomark

**Version** : 1.0.0 | **Dernière mise à jour** : 11/02/2026 | **Statut** : Actif

---

## Résumé exécutif

Ce document relie les dimensions de personnalité V2 d'Idiomark à leurs fondations de recherche scientifique, fournissant la base théorique pour l'implémentation et la validation.

**Principe clé** : chaque dimension V2 doit être ancrée dans de la recherche en psycholinguistique publiée.

---

## Vue d'ensemble des sources de recherche

| Dimension | Recherche principale | Méthode de validation | Implémentation |
|-----------|------------------|-------------------|-----------------|
| **Big Five** | Costa & McCrae (1992) | Corrélation IPIP-NEO | Extraction LLM |
| **Linguistic Markers** | LIWC (Pennebaker) | Comparaison au logiciel LIWC | Analyse basée sur des règles |
| **Communication Style** | Norton (1983), recherche sur les questions posées | Tests utilisateurs A/B | Extraction LLM |
| **Cognitive Patterns** | Littérature sur les styles cognitifs | Évaluation par experts | Extraction LLM |
| **Emotional Patterns** | Recherche sur l'intelligence émotionnelle | Tests de préférence utilisateur | Extraction LLM |
| **Social Dynamics** | Recherche en psychologie sociale | Retours utilisateurs | Extraction LLM |

---

## 1. Modèle de personnalité Big Five (OCEAN)

### Fondation de recherche

**Source principale** : Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*

**Théorie** : le modèle à cinq facteurs est le cadre de personnalité le plus validé scientifiquement :

| Trait | Description | Score élevé | Score faible |
|-------|-------------|-------------|------------|
| **Openness** | Curiosité, créativité, goût de la variété | Imaginatif, aventurier | Pragmatique, conventionnel |
| **Conscientiousness** | Organisation, discipline, recherche de réussite | Organisé, fiable | Spontané, flexible |
| **Extraversion** | Énergie sociale, assurance, émotions positives | Sociable, énergique | Réservé, solitaire |
| **Agreeableness** | Empathie, coopération, confiance | Amical, compatissant | Contrariant, compétitif |
| **Neuroticism** | Stabilité émotionnelle (codée à l'envers) | Faible = stable, calme | Élevé = sensible, anxieux |

### Stratégie d'implémentation

**Approche** : extraction basée LLM avec validation contre l'inventaire IPIP-NEO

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

### Protocole de validation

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

**Critères de succès** :
- Corrélation de Pearson r &gt; 0,7 pour chaque trait
- Statistiquement significative (p &lt; 0,01)
- Testée sur un minimum de 50 profils validés

---

## 2. Marqueurs linguistiques

### Fondation de recherche

**Source principale** : Pennebaker, J. W., et al. (2015). *The Development and Psychometric Properties of LIWC2015*

**Théorie** : les patterns d'usage du langage révèlent les états psychologiques :

| Marqueur | Signification psychologique | Résultat de recherche |
|---------|----------------------|------------------|
| **Première personne du singulier (I, me, my)** | Centrage sur soi, dépression, insécurité | Usage plus élevé en dépression, statut plus bas |
| **Première personne du pluriel (we, us, our)** | Identité de groupe, connexion sociale | Plus élevé dans les contextes orientés équipe |
| **Deuxième personne (you, your)** | Centrage sur l'auditoire, engagement | Plus élevé dans la communication persuasive |
| **Précautions langagières (maybe, perhaps)** | Incertitude, politesse | Plus élevé dans l'écriture académique, interculturel |
| **Mots absolutistes (always, never)** | Certitude, rigidité | Plus élevé dans la pensée autoritaire |

### Stratégie d'implémentation

**Approche** : correspondance de patterns basée sur des règles (pas besoin de LLM)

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

### Protocole de validation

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

**Critères de succès** :
- &gt; 95 % de précision comparé à LIWC2015
- Corrélation r &gt; 0,95 pour les comptages de pronoms
- &lt; 5 % de faux positifs pour les précautions/absolus

---

## 3. Style de communication

### Fondation de recherche

**Sources principales** :
- Norton, R. (1983). *Communicator Style*
- Recherche sur les patterns de questions dans la conversation

**Théorie** : le style de communication varie systématiquement d'un individu à l'autre :

| Dimension | Résultat de recherche | Indicateur comportemental |
|-----------|------------------|-------------------|
| **Fréquence des questions** | Varie selon l'expertise, le genre, la culture | % de questions dans le texte |
| **Auto-divulgation** | Augmente l'intimité, la confiance | Partage d'informations personnelles |
| **Focus tâche vs social** | Lié à la personnalité, au contexte | Ratio de contenu tâche/social |
| **Approche du conflit** | Différences culturelles et individuelles | Direct, diplomate, évitant |
| **Style d'explication** | Différences de style cognitif | Nombre de mots, niveau de détail |

### Stratégie d'implémentation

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

### Protocole de validation

- **Évaluation par experts** : faire évaluer les styles extraits par des experts en communication
- **Fiabilité inter-juges** : kappa de Cohen &gt; 0,7
- **Retours utilisateurs** : tests A/B des réponses générées

---

## 4. Patterns cognitifs

### Fondation de recherche

**Sources principales** :
- Sternberg, R. J. (1997). *Thinking Styles*
- Recherche sur les différences de styles cognitifs

**Théorie** : les gens ont des patterns de pensée caractéristiques :

| Pattern | Description | Marqueurs comportementaux |
|----------|-------------|-------------------|
| **Analytique** | Décompose les problèmes, systématique | « Laissez-moi analyser cela étape par étape » |
| **Intuitif** | Basé sur l'intuition, reconnaissance de patterns | « Mon instinct me dit... » |
| **Créatif** | Imaginatif, approches novatrices | « Et si on essayait... » |
| **Pragmatique** | Pratique, orienté résultats | « Quelle est la solution la plus rapide ? » |

### Stratégie d'implémentation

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

## 5. Patterns émotionnels

### Fondation de recherche

**Sources principales** :
- Recherche sur l'intelligence émotionnelle (Goleman, Salovey & Mayer)
- Théorie de l'affect

**Théorie** : l'expression émotionnelle varie systématiquement :

| Pattern | Description | Marqueurs comportementaux |
|----------|-------------|-------------------|
| **Ton de base** | Perspective émotionnelle générale | Langage optimiste, neutre, pessimiste |
| **Expressivité** | Gamme émotionnelle dans la communication | Variété de mots émotionnels |
| **Contagion émotionnelle** | Sensibilité aux émotions d'autrui | Effet miroir, réponses empathiques |
| **Diversité émotionnelle** | Gamme des émotions exprimées | Nombre de mots émotionnels uniques |

### Stratégie d'implémentation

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

## 6. Dynamiques sociales

### Fondation de recherche

**Sources principales** :
- Recherche sur les styles de leadership (Lewin, Lippitt, White)
- Recherche sur les dynamiques de pouvoir

**Théorie** : les patterns de comportement social révèlent la personnalité :

| Pattern | Description | Marqueurs comportementaux |
|----------|-------------|-------------------|
| **Style de leadership** | Approche pour diriger des groupes | Directif, collaboratif, bienveillant |
| **Orientation statut** | Importance accordée à la hiérarchie | Langage formel, références à l'autorité |
| **Cibles de l'humour** | De quoi la personne rit | Soi, les autres, les situations, les tabous |

### Stratégie d'implémentation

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

## Chronologie de validation de la recherche

| Phase | Durée | Activités | Critères de succès |
|-------|----------|-------------|------------------|
| **Revue de littérature** | 2 semaines | Compiler les articles de recherche, définir les dimensions | Toutes les dimensions ont des sources |
| **Prototype** | 4 semaines | Implémenter les méthodes d'extraction | Toutes les dimensions extractibles |
| **Validation** | 8 semaines | Comparer aux instruments validés | Corrélation &gt; 0,7 |
| **Raffinement** | 4 semaines | Améliorer les prompts selon la validation | Objectifs de qualité atteints |
| **Documentation** | 2 semaines | Documenter la base de recherche | Document de recherche public |

---

## Références

1. Costa, P. T., & McCrae, R. R. (1992). *Revised NEO Personality Inventory (NEO-PI-R)*. Psychological Assessment Resources.

2. Pennebaker, J. W., Boyd, R. L., Jordan, K., & Blackburn, K. (2015). *The Development and Psychometric Properties of LIWC2015*. UT Austin.

3. Goldberg, L. R. (1990). *An alternative "description of personality": The Big-Five factor structure*. Journal of Personality and Social Psychology.

4. Norton, R. (1983). *Communicator style: The construction of a taxonomic scale*. Communication Yearbook.

5. Sternberg, R. J. (1997). *Thinking Styles*. Cambridge University Press.

6. Goleman, D. (1995). *Emotional Intelligence*. Bantam Books.

---

**Propriétaire du document** : Idiomark Research Team
**Dernière mise à jour** : 11/02/2026
**Prochaine relecture** : 11/03/2026
