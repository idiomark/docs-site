# Guide d'utilisation V2 <VersionBadge status="beta" version="2.0" />

## Qu'est-ce que la V2 ?

Idiomark V2 ajoute des **dimensions de personnalité expérimentales** fondées sur la recherche en psycholinguistique, exécutées en parallèle de la V1 stable.

### Principe clé : développement méta-style

```
V1 Core (Stable) ←→ Guaranteed compatibility, boring but reliable
                        ↓
V2 Beta (Experimental) ←→ Research-backed, data-driven, may graduate to V1
```

**Les champs V2 sont facultatifs** — les fichiers Idiomark existants fonctionnent sans modification. Les nouveaux fichiers peuvent inclure des données V2 pour une personnalité enrichie.

---

## Dimensions de personnalité V2

### 1. Modèle des Big Five (OCEAN)

Le modèle de personnalité le plus validé scientifiquement :

```typescript
big_five?: {
  openness: number           // 0-1: curiosity, creativity, adventure
  conscientiousness: number  // 0-1: discipline, organization
  extraversion: number        // 0-1: social energy
  agreeableness: number       // 0-1: empathy, cooperation
  neuroticism: number        // 0-1: emotional stability (low=stable)
}
```

**Pourquoi c'est important :**

- Plus prédictif du comportement que de simples étiquettes de « ton »
- Standard dans la recherche en psychologie
- Couvre des dimensions que la V1 ignore (curiosité intellectuelle, fiabilité)

**Exemples de prompts :**

> **Ouverture élevée** : « Angle intéressant ! Laissez-moi explorer cela... »
> **Ouverture faible** : « Voici l'approche standard qui fonctionne. »
> **Conscienciosité élevée** : « Laissez-moi structurer cela correctement : d'abord X, puis Y. »
> **Conscienciosité faible** : « Peu importe, on va débrouiller ça. »

### 2. Marqueurs linguistiques

Schémas langagiers subtils issus de la recherche en psycholinguistique :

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

**Pourquoi c'est important :**

- L'usage des pronoms révèle le focus social (soi vs groupe vs auditoire)
- Le verbiage attentatoire indique le niveau de confiance/certitude
- Le langage absolutiste révèle le style de prise de décision

**Exemples de prompts :**

> **Verbiage attentatoire élevé** : « Je pourrais suggérer que nous pourrions peut-être envisager... »
> **Verbiage attentatoire faible** : « Voici ce que nous devrions faire. »
> **Absolutisme élevé** : « C'est toujours la mauvaise approche. »
> **Absolutisme faible** : « Cela fonctionne souvent mal. »

### 3. Style de communication

```typescript
communication_style?: {
  question_frequency: number        // 0-1: how often they ask questions
  self_disclosure: number          // 0-1: how much personal info shared
  task_vs_social: number          // -1 to 1: task-focused vs social-focused
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant' | 'collaborative'
  explanation_style: 'terse' | 'concise' | 'balanced' | 'detailed'
}
```

**Pourquoi c'est important :**

- Révèle les préférences d'interaction que le « ton » de la V1 ignore
- Influence la façon dont l'IA gère les désaccords et les explications

**Exemples de prompts :**

> **Fréquence de questions élevée** : poser des questions de clarification, s'engager dans des échanges
> **Fréquence de questions faible** : faire des déclarations, poser moins de questions
> **Conflit diplomatique** : « Je vois votre point, cependant avez-vous considéré... »
> **Conflit direct** : « Cela ne fonctionnera pas parce que... »

### 4. Schémas cognitifs

```typescript
cognitive_patterns?: {
  thinking_style: 'analytical' | 'intuitive' | 'creative' | 'pragmatic'
  decision_making: 'quick' | 'deliberate' | 'collaborative' | 'data_driven'
  information_processing: 'detailed' | 'big_picture' | 'synthesizing'
  learning_preference: 'theoretical' | 'hands_on' | 'observational'
}
```

**Pourquoi c'est important :**

- LA FAÇON dont quelqu'un pense compte autant que CE qu'il pense
- Influence le style d'explication et l'approche de résolution de problèmes

**Exemples de prompts :**

> **Analytique** : « Laissez-moi décomposer cela en composants et analyser chacun. »
> **Intuitif** : « Mon instinct me dit que cette approche est la bonne. »
> **Vue d'ensemble** : « La stratégie globale compte plus que les détails. »
> **Détaillé** : « Laissez-moi examiner chaque aspect attentivement. »

### 5. Schémas émotionnels

```typescript
emotional_patterns?: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic' | 'pessimistic'
  expressiveness: number              // 0-1: how freely emotions shown
  emotional_contagion: number        // 0-1: picks up others' emotions
  emotion_word_diversity: 'low' | 'medium' | 'high'
}
```

**Pourquoi c'est important :**

- « L'enthousiasme » seule est bien trop grossière
- La gamme émotionnelle rend les réponses plus humaines
- Le ton de base colore l'ensemble de la réponse

**Exemples de prompts :**

> **Base optimiste** : généralement positif, cherche les opportunités
> **Base réaliste** : optimisme/pessimisme équilibrés, reconnaît les contraintes
> **Expressivité élevée** : utilise un langage émotionnel, montre ses sentiments
> **Expressivité faible** : plus réservé, langage moins émotionnel

### 6. Dynamiques sociales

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

**Pourquoi c'est important :**

- Révèle comment la personne navigue dans les groupes/hiérarchies
- Les cibles d'humour sont très spécifiques à la personnalité

**Exemples de prompts :**

> **Leadership directif** : « Voici ce que nous devons faire. »
> **Leadership collaboratif** : « Que pensez-vous de cette approche ? »
> **Orientation statut élevée** : utilise un langage formel, se réfère à l'autorité
> **Humour autodépréciatif** : se met en scène comme la blague, crée un lien

---

## Extraction avec la V2

### Via la CLI

```bash
# Extract with V2 dimensions (experimental)
idiomark extract --twitter --output me.idiomark.json --experimental

# View what V2 fields were extracted
idiomark info me.idiomark.json
```

### Par programmation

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

## Consommation avec la V2

### Construction de prompts tenant compte de la V2

```typescript
import { buildResponsePromptFromIdiomarkFile } from "@idiomark/core";

// Automatically uses V2 if available, falls back to V1
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage);

// If idiomarkFile.personality_v2 exists:
// → Uses enhanced V2 prompt with all experimental dimensions
// If only idiomarkFile.personality exists:
// → Uses V1 prompt (backward compatible)
```

### Sections du prompt de personnalité V2

Lorsque des données V2 sont présentes, le prompt système inclut :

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

## Chemin de migration

### Phase 1 : maintenant (parallèle)

- ✅ Données V2 facultatives dans les fichiers Idiomark
- ✅ Coexistence de la V1 et de la V2
- ✅ Détection automatique chez les consommateurs

### Phase 2 : collecte de données

- 📊 Suivi des dimensions V2 utilisées
- 📊 Mesure de la satisfaction utilisateur
- 📊 Surveillance de la qualité des sorties LLM

### Phase 3 : graduation

Les dimensions qui font leurs preuves passent dans le cœur de la V1 :

| Dimension V2        | Métrique de succès                         | Critères de graduation       |
| ------------------- | -------------------------------------- | ------------------------- |
| Big Five            | plus de 80 % de retours positifs                 | Devenir standard en V1.1.0   |
| Marqueurs linguistiques  | Corrélation claire avec la perception utilisateur | Ajouter à la voix V1           |
| Style de communication | plus de 10k utilisations                             | Intégrer au cœur            |
| Schémas cognitifs  | Taux de requêtes élevé                      | Promouvoir depuis l'expérimental |

### Phase 4 : sortie V1.1.0

Les fonctionnalités V2 qui graduent deviennent partie intégrante de la V1 stable :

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

## Exemples {#examples}

### Fichier Idiomark V2 complet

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

## Utilisation en CLI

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

## Utilisation par programmation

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

## Comportement de repli

Le système est **compatible en amont et en aval** :

1. **Ancien fichier Idiomark (V1 uniquement)** : utilise le constructeur de prompt V1
2. **Nouveau fichier Idiomark (V1 + V2)** : utilise le constructeur de prompt enrichi V2
3. **Fichier V2 uniquement** (futur) : utilise uniquement les dimensions V2

```typescript
// Automatic fallback in buildResponsePromptFromIdiomarkFile
const personality = idiomarkFile.personality_v2 || idiomarkFile.personality;

return personality.big_five
  ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
  : buildResponsePrompt(idiomarkFile.personality, message, options);
```

---

## Tester la V2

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

**Q : La V2 va-t-elle casser mes fichiers Idiomark existants ?**
R : Non. La V2 est entièrement facultative et rétrocompatible. Les fichiers existants fonctionnent sans modification.

**Q : Dois-je toujours utiliser la V2 ?**
R : Utilisez la V2 lorsque vous avez besoin des dimensions de personnalité enrichies. Pour une personnalité basique, la V1 suffit.

**Q : Comment savoir si la V2 fonctionne ?**
R : Vérifiez le prompt système dans les journaux du serveur d'inférence ou activez le mode verbeux. Les sections V2 apparaîtront.

**Q : Puis-je mélanger des données V1 et V2 ?**
R : Oui. Vous pouvez avoir un cœur V1 plus certaines dimensions V2. Le système utilise ce qui est présent.

**Q : Comment faire passer des fonctionnalités V2 vers la V1 ?**
R : Suivez les métriques de succès (retours utilisateurs, qualité des sorties). Lorsqu'une dimension fait ses preuves, promouvez-la dans la prochaine version mineure.

---

## Voir aussi

- [Stratégie V2](./engineering/v2-strategy.md) - Stratégie de développement méta-style
- `types-v2.ts` - Définitions de types V2
- `personality-prompt.ts` - Constructeurs de prompts V2

---

**Statut** : Expérimental — susceptible d'évoluer selon les données et les retours.
