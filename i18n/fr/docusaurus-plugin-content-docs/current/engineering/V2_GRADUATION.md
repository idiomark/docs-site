# Chronologie des critères de graduation V2 d'Idiomark

**Version** : 1.0.0 | **Dernière mise à jour** : 11/02/2026 | **Statut** : Actif

---

## Résumé exécutif

Ce document définit les critères, la chronologie et le processus de graduation des fonctionnalités expérimentales V2 vers le core stable V1. Les dimensions V2 doivent prouver leur valeur par les données avant de faire partie du protocole stable.

**Principe clé** : la graduation est pilotée par les données, pas par les opinions. Les fonctionnalités sont graduées lorsque les métriques montrent une valeur claire.

---

## Cadre de graduation

### Pipeline de graduation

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

### Flux de décision de graduation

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

## Critères de graduation par dimension

### Dimension 1 : Big Five (OCEAN)

**Probabilité de graduation** : ÉLEVÉE | **Chronologie attendue** : mois 3-4

| Critère | Seuil | Pondération | Statut |
|-----------|-----------|---------|--------|
| **Taux de succès d'extraction** | &gt; 98 % | 10 % | ⬜ |
| **Validation de recherche** | Corrélation r &gt; 0,7 | 25 % | ⬜ |
| **Préférence utilisateur** | &gt; 60 % préfèrent la sortie V2 | 20 % | ⬜ |
| **Usage** | &gt; 1 000 extractions | 15 % | ⬜ |
| **Performance** | &lt; 500 ms de surcharge | 10 % | ⬜ |
| **Note d'authenticité** | &gt; 4,0/5,0 | 20 % | ⬜ |
| **TOTAL** | Score pondéré &gt; 70 % | 100 % | ⬜ |

**Pourquoi une probabilité élevée** :
- Fondement scientifique solide (Big Five est le standard de référence)
- Chemin de validation clair (corrélation IPIP-NEO)
- Forte demande utilisateur pour de la profondeur de personnalité

**Liste de vérification de graduation** :
- [ ] Extrait de plus de 1 000 profils
- [ ] Validé contre l'inventaire IPIP-NEO (n &gt; 50)
- [ ] Corrélation r &gt; 0,7 pour les 5 traits
- [ ] Préférence utilisateur &gt; 60 % dans les tests A/B
- [ ] Surcharge de performance &lt; 500 ms
- [ ] Documentation complète
- [ ] Chemin de migration testé

**Date cible de graduation** : 05/2026

---

### Dimension 2 : Marqueurs linguistiques

**Probabilité de graduation** : ÉLEVÉE | **Chronologie attendue** : mois 4-5

| Critère | Seuil | Pondération | Statut |
|-----------|-----------|---------|--------|
| **Précision vs LIWC** | &gt; 95 % de précision | 30 % | ⬜ |
| **Taux de succès d'extraction** | &gt; 99 % (basé sur des règles) | 15 % | ⬜ |
| **Performance** | &lt; 50 ms pour 10k mots | 20 % | ⬜ |
| **Retours utilisateurs** | Retours positifs &gt; 70 % | 15 % | ⬜ |
| **Usage** | &gt; 500 extractions | 10 % | ⬜ |
| **Documentation** | Exemples complets | 10 % | ⬜ |
| **TOTAL** | Score pondéré &gt; 70 % | 100 % | ⬜ |

**Pourquoi une probabilité élevée** :
- Basé sur des règles (pas de dépendance au LLM)
- Performances rapides
- Validé contre la recherche LIWC

**Liste de vérification de graduation** :
- [ ] Testé contre LIWC2015 sur 100+ textes
- [ ] Précision &gt; 95 % pour la détection des pronoms
- [ ] Précision &gt; 90 % pour la détection des précautions/absolus
- [ ] Performance &lt; 50 ms pour 10 000 mots
- [ ] Retours utilisateurs positifs &gt; 70 %

**Date cible de graduation** : 06/2026

---

### Dimension 3 : Style de communication

**Probabilité de graduation** : MOYENNE | **Chronologie attendue** : mois 5-6

| Critère | Seuil | Pondération | Statut |
|-----------|-----------|---------|--------|
| **Taux de succès d'extraction** | &gt; 95 % | 15 % | ⬜ |
| **Préférence utilisateur** | &gt; 55 % préfèrent V2 | 25 % | ⬜ |
| **Usage** | &gt; 1 000 extractions | 15 % | ⬜ |
| **Significativité du test A/B** | p &lt; 0,05 | 20 % | ⬜ |
| **Qualité des réponses** | &gt; 4,0/5,0 | 15 % | ⬜ |
| **Documentation** | Exemples complets | 10 % | ⬜ |
| **TOTAL** | Score pondéré &gt; 70 % | 100 % | ⬜ |

**Pourquoi une probabilité moyenne** :
- Fondement de recherche moindre que Big Five
- Extraction plus subjective
- La préférence utilisateur peut varier selon le cas d'usage

**Date cible de graduation** : 07/2026

---

### Dimension 4 : Patterns cognitifs

**Probabilité de graduation** : MOYENNE | **Chronologie attendue** : mois 6-8

| Critère | Seuil | Pondération | Statut |
|-----------|-----------|---------|--------|
| **Taux de succès d'extraction** | &gt; 90 % | 15 % | ⬜ |
| **Validation par experts** | &gt; 70 % d'accord | 30 % | ⬜ |
| **Préférence utilisateur** | &gt; 55 % préfèrent V2 | 25 % | ⬜ |
| **Usage** | &gt; 500 extractions | 10 % | ⬜ |
| **Documentation** | Exemples complets | 10 % | ⬜ |
| **Études de cas** | 3+ exemples documentés | 10 % | ⬜ |
| **TOTAL** | Score pondéré &gt; 70 % | 100 % | ⬜ |

**Pourquoi une probabilité moyenne/plus faible** :
- Difficile à valider objectivement
- Plus abstrait que les autres dimensions
- Peut ne pas se généraliser à tous les cas d'usage

**Date cible de graduation** : 08/2026

---

### Dimension 5 : Patterns émotionnels

**Probabilité de graduation** : MOYENNE | **Chronologie attendue** : mois 7-9

| Critère | Seuil | Pondération | Statut |
|-----------|-----------|---------|--------|
| **Taux de succès d'extraction** | &gt; 90 % | 15 % | ⬜ |
| **Préférence utilisateur** | &gt; 55 % préfèrent V2 | 30 % | ⬜ |
| **Usage** | &gt; 500 extractions | 15 % | ⬜ |
| **Qualité des réponses** | &gt; 3,8/5,0 | 20 % | ⬜ |
| **Clarté du cas d'usage** | Applications claires | 10 % | ⬜ |
| **Documentation** | Exemples complets | 10 % | ⬜ |
| **TOTAL** | Score pondéré &gt; 70 % | 100 % | ⬜ |

**Date cible de graduation** : 09/2026

---

### Dimension 6 : Dynamiques sociales

**Probabilité de graduation** : FAIBLE/MOYENNE | **Chronologie attendue** : mois 8-10

| Critère | Seuil | Pondération | Statut |
|-----------|-----------|---------|--------|
| **Taux de succès d'extraction** | &gt; 85 % | 15 % | ⬜ |
| **Préférence utilisateur** | &gt; 50 % préfèrent V2 | 25 % | ⬜ |
| **Usage** | &gt; 300 extractions | 15 % | ⬜ |
| **Validation par experts** | &gt; 60 % d'accord | 25 % | ⬜ |
| **Clarté du cas d'usage** | Applications claires | 10 % | ⬜ |
| **Documentation** | Exemples complets | 10 % | ⬜ |
| **TOTAL** | Score pondéré &gt; 70 % | 100 % | ⬜ |

**Pourquoi une probabilité plus faible** :
- Dimension la plus abstraite
- Difficile à valider
- Peut ne pas s'appliquer à tous les cas d'usage

**Date cible de graduation** : 10/2026

---

## Résumé de la chronologie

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

## Processus de graduation

### Étape 1 : collecte de données (minimum 30 jours)

- Suivre le taux de succès d'extraction
- Surveiller les statistiques d'usage
- Recueillir les retours utilisateurs
- Exécuter des tests A/B

### Étape 2 : calcul des métriques (semaine 1 après la collecte)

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

### Étape 3 : revue de graduation (réunion bimensuelle)

**Participants** :
- Responsable de la core team
- Analyste de données
- Assurance qualité
- Documentation (si graduation)

**Ordre du jour** :
1. Examiner les métriques de chaque dimension
2. Discuter des retours utilisateurs
3. Évaluer la validation de recherche
4. Prendre la décision de graduation
5. Planifier les prochaines étapes

### Étape 4 : exécution de la graduation (si approuvée)

#### 4.1 Mettre à jour les types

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

#### 4.2 Mettre à jour les prompts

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

#### 4.3 Guide de migration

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

#### 4.4 Notes de version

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

## Issues hors graduation

### ITERATE : améliorer et retester

**Quand** :
- Les métriques sont proches mais pas tout à fait au niveau
- Un chemin d'amélioration clair est identifié

**Action** :
- Affiner les prompts d'extraction
- Ajuster les algorithmes
- Prolonger la période de collecte de 30 jours
- Réévaluer

### EXTEND : prolonger la période de collecte

**Quand** :
- Données insuffisantes collectées
- L'usage croît mais n'atteint pas le seuil

**Action** :
- Continuer la collecte pendant 30 jours supplémentaires
- Surveiller les métriques chaque semaine
- Réévaluer à la fin de la prolongation

### DEPRECATE : retirer de V2

**Quand** :
- Métriques constamment médiocres
- Faible intérêt des utilisateurs
- De meilleures alternatives existent

**Action** :
- Marquer comme dépréciée dans V2
- Retirer de la documentation
- Retirer de la prochaine version V2

---

## Gouvernance

### Comité de graduation

**Membres** :
- Responsable technique (président)
- Analyste de données
- Assurance qualité
- Défenseur des utilisateurs (optionnel)

**Pouvoirs** :
- Peut approuver une graduation avec un vote ≥ 3/4
- Peut exiger des données supplémentaires à l'unanimité
- Le responsable technique dispose d'un droit de veto

### Processus de recours

Si une dimension n'est pas graduée :
1. Le comité fournit une justification écrite
2. La communauté peut soumettre un recours avec des données
3. Le comité réévalue sous 2 semaines

---

## Tableau de bord de suivi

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

## Résumé

| Dimension | Mois cible | Probabilité | Statut |
|-----------|--------------|-------------|--------|
| Big Five | 05/2026 | ÉLEVÉE | Beta |
| Linguistic Markers | 06/2026 | ÉLEVÉE | Beta |
| Communication Style | 07/2026 | MOYENNE | Beta |
| Cognitive Patterns | 08/2026 | MOYENNE | Beta |
| Emotional Patterns | 09/2026 | MOYENNE | Beta |
| Social Dynamics | 10/2026 | FAIBLE/MOYENNE | Beta |

**Prochain jalon** : première revue de graduation de dimension en 05/2026

---

**Propriétaire du document** : Idiomark Graduation Committee
**Cadence de relecture** : bimensuelle
**Dernière mise à jour** : 11/02/2026
**Prochaine relecture** : 01/03/2026
