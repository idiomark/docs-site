# Stratégie V2 d'Idiomark : développement parallèle à la Meta

## Philosophie

Plutôt que des « breaking changes » ou un chamboulement de versions majeures, nous adoptons une **approche à la Meta/Facebook** :

- **V1 Core (stable)** - Éprouvée, compatible ascendante, ennuyeuse mais fiable
- **V2 Beta (expérimentale)** - Dimensions issues de la recherche, exécutées en parallèle
- **Graduation pilotée par les données** - L'usage et les retours déterminent ce qui passe de V2 → V1

Voilà comment on livre : **un produit stable + des expérimentations beta simultanément**.

---

## Architecture

### Structure du fichier Idiomark

```typescript
interface IdiomarkFile {
  idiomark: string              // "1.0.0" or "2.0.0-beta"
  personality: Personality  // V1 core (always present)
  personality_v2?: PersonalityV2  // V2 experimental (optional)
}
```

### Versions de personnalité

| Version | Statut | Champs | Quand l'utiliser |
|----------|----------|---------|-------------|
| **V1** | Stable | `voice`, `patterns`, `domains`, `values`, `knowledge` | Production, compatibilité garantie |
| **V2** | Beta | `big_five`, `linguistic_markers`, `communication_style`, `cognitive_patterns`, `emotional_patterns`, `social_dynamics` | Expérimentations, validation de recherche |

### Comportement de repli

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

## Dimensions expérimentales V2

### 1. Modèle Big Five (OCEAN)

Standard de psychologie de la personnalité appuyé par la recherche :

```typescript
big_five: {
  openness: number           // curiosity, creativity, adventure
  conscientiousness: number  // discipline, organization
  extraversion: number        // social energy
  agreeableness: number       // empathy, cooperation
  neuroticism: number        // emotional stability (low = stable)
}
```

**Pourquoi** : le modèle de personnalité le plus étudié en psychologie. Meilleur que des attributs de ton personnalisés.

**Métrique de succès** : des sorties LLM qui semblent plus « cohérentes » en personnalité

---

### 2. Marqueurs linguistiques

Patterns langagiers subtils issus de la recherche en psycholinguistique :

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

**Pourquoi** : la recherche montre que les patterns de pronoms et de précautions langagières prédisent fortement la personnalité.

**Métrique de succès** : les réponses générées respectent les patterns de précaution/absolu

---

### 3. Style de communication

```typescript
communication_style: {
  question_frequency: number
  self_disclosure: number
  task_vs_social: number           // -1 (task) to 1 (social)
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant'
}
```

**Pourquoi** : capture le style d'interaction que le simple « ton » manque.

**Métrique de succès** : une conversation qui semble plus naturelle/cohérente

---

### 4. Patterns cognitifs

```typescript
cognitive_patterns: {
  thinking_style: 'analytical' | 'intuitive' | 'creative'
  decision_making: 'quick' | 'deliberate' | 'data_driven'
  information_processing: 'detailed' | 'big_picture'
}
```

**Pourquoi** : COMMENT quelqu'un pense importe autant que CE qu'il pense.

**Métrique de succès** : des réponses montrant des patterns de raisonnement cohérents

---

### 5. Patterns émotionnels

```typescript
emotional_patterns: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic'
  expressiveness: number
  emotional_contagion: number       // picks up others' emotions
}
```

**Pourquoi** : « enthousiasme » seul est trop grossier.

**Métrique de succès** : une gamme émotionnelle qui semble plus humaine

---

### 6. Dynamiques sociales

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

**Pourquoi** : la façon dont les gens naviguent dans les hiérarchies/groupes.

**Métrique de succès** : des interactions sociales qui semblent authentiques

---

## Critères de graduation

Chaque dimension V2 dispose de **métriques de succès** claires. Lorsque les données montrent :

| Seuil de métrique | Action |
|-----------------|--------|
| &gt;80 % de retours positifs | Envisager la graduation vers le core V1 |
| &gt;10k usages avec &lt;10 % de replis | Devenir standard dans V1 |
| Corrélation claire avec la satisfaction utilisateur | Intégrer dans la prochaine version mineure |

Voilà comment **itérer sans casser**.

---

## Usage

### Pour les utilisateurs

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

### Pour les développeurs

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

## Stratégie de versionnage

### Chaînes de version Idiomark

- `1.0.0` - Core V1 uniquement (stable)
- `1.1.0` - Core V1 + certaines fonctionnalités V2 graduées
- `2.0.0-beta` - V2 expérimentale active
- `2.0.0` - V2 devient stable (futur)

### Chemin de migration

1. **Phase 1** (maintenant) : données V2 optionnelles, extraction en parallèle
2. **Phase 2** : suivre les métriques des dimensions V2
3. **Phase 3** : graduer les fonctionnalités V2 qui réussissent vers V1
4. **Phase 4** : V1.1.0 avec les fonctionnalités V2 éprouvées comme core

---

## Sources de recherche

- [LMLPA: Language Model Linguistic Personality Assessment](https://direct.mit.edu/coli/article/51/2/599/127544/LMLPA-Language-Model-Linguistic-Personality) - MIT
- [Extracting Personality Traits from Online Texts (IJIRSET, 2026)](https://www.ijirset.com/upload/2026/january/62_Extracting%20Personality%20Traits%20from%20Online%20Traits.pdf)
- [Modèle de personnalité Big Five](https://en.wikipedia.org/wiki/Big_Five_personality_traits) - OCEAN
- [Recherche sur les marqueurs psycholinguistiques](https://www.researchgate.net/publication/397105791_Linguistic_feature_selection_for_personality_trait_identification_from_textual_data) - Sélection de caractéristiques pour l'identification de la personnalité

---

## Résumé

- ✅ V1 reste stable, ne casse jamais
- ✅ Les expérimentations V2 s'exécutent en parallèle
- ✅ Compatibilité ascendante - les anciens fichiers fonctionnent toujours
- ✅ Compatibilité descendante - le nouveau code détecte et utilise V2
- ✅ Piloté par les données - les métriques guident ce qui est gradué
- ✅ Appuyé par la recherche - dimensions issues de la psycholinguistique réelle

**Voilà comment on livre une personnalité.**
