# Feuille de route d'implémentation V2 d'Idiomark

**Version** : 1.0.0 | **Dernière mise à jour** : 11/02/2026 | **Statut** : Planification active

---

## Résumé exécutif

Ce document décrit la feuille de route d'implémentation concrète des fonctionnalités expérimentales V2 d'Idiomark. Contrairement à la feuille de route produit de haut niveau, ce document se concentre sur les **jalons techniques**, la **livraison des fonctionnalités** et la **collecte de données** pour valider les dimensions de personnalité V2.

**Principe clé** : les fonctionnalités V2 s'exécutent en parallèle de la V1 stable. Le succès se mesure par les données, pas par la livraison.

---

## Vue d'ensemble de la chronologie

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         V2 IMPLEMENTATION TIMELINE                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Q1 2026                    Q2 2026                    Q3 2026           │
│  │                            │                            │              │
│  ▼                            ▼                            ▼              │
│  ┌─────────┐    ┌─────────────┐    ┌───────────────┐    ┌─────────┐   │
│  │  Phase  │───▶│   Phase 2  │───▶│   Phase 3    │───▶│ Phase 4 │   │
│  │    1    │    │ (Data &    │    │ (Validation & │    │(Graduate│   │
│  │          │    │  Collect)  │    │  Refinement)  │    │   V1.1) │   │
│  └─────────┘    └─────────────┘    └───────────────┘    └─────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Phase 1 : fondations (semaines 1-4) | 02/2026

**Objectif** : établir l'infrastructure V2 et activer l'extraction parallèle

### 1.1 Système de types core (semaine 1)

**Responsable** : Core Team | **Priorité** : P0

```typescript
// packages/core/src/types-v2.ts
export interface PersonalityV2 {
  big_five?: BigFivePersonality
  linguistic_markers?: LinguisticMarkers
  communication_style?: CommunicationStyle
  cognitive_patterns?: CognitivePatterns
  emotional_patterns?: EmotionalPatterns
  social_dynamics?: SocialDynamics
}

export interface IdiomarkFileV2 extends IdiomarkFile {
  personality_v2?: PersonalityV2
}
```

**Livrables** :
- [ ] `types-v2.ts` avec toutes les interfaces V2
- [ ] Compatibilité avec le mode strict TypeScript
- [ ] Documentation JSDoc pour tous les champs
- [ ] Tests unitaires pour la validation des types

**Critères de succès** :
- Les définitions de types compilent sans erreur
- Tous les champs V2 sont correctement documentés
- Compatibilité ascendante avec IdiomarkFile V1

---

### 1.2 Pipeline d'extraction V2 (semaines 2-3)

**Responsable** : Core Team | **Priorité** : P0

**Architecture** :

```
                          ┌──────────────────────┐
                          │   PersonalityAnalyzer  │
                          │   (V1 + V2 Mode)     │
                          └──────────┬───────────┘
                                     │
                    ┌────────────────┴────────────────┐
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Analyzer     │             │  V2 Analyzer    │
           │  (Stable)        │             │  (Experimental) │
           └────────┬─────────┘             └────────┬────────┘
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Prompt       │             │  V2 Prompt      │
           │  Builder         │             │  Builder         │
           └──────────────────┘             └─────────────────┘
```

**Livrables** :
- [ ] Classe d'analyse V2 avec activation optionnelle
- [ ] `analyzeText()` supporte le flag `enableV2: boolean`
- [ ] Constructeur de prompt V2 (`buildResponsePromptV2`)
- [ ] Logique de repli automatique (V2 → V1)
- [ ] Tests d'intégration pour les scénarios de repli

**Exemple de code** :

```typescript
// packages/core/src/analyzer.ts
export class PersonalityAnalyzer {
  constructor(options: {
    provider: LLMProvider
    apiKey: string
    enableV2?: boolean  // NEW: V2 opt-in
  }) {
    this.enableV2 = options.enableV2 ?? false
  }

  async analyze(textSamples: string[]): Promise<AnalysisResult> {
    const v1Result = await this.analyzeV1(textSamples)

    if (!this.enableV2) {
      return v1Result
    }

    // Run V2 analysis in parallel
    const v2Result = await this.analyzeV2(textSamples)

    return {
      ...v1Result,
      personality_v2: v2Result.personality
    }
  }
}
```

**Critères de succès** :
- V1 et V2 peuvent s'exécuter indépendamment
- L'analyse V2 produit une sortie `PersonalityV2` valide
- Le repli vers V1 fonctionne quand V2 échoue
- Surcharge de performance &lt; 200 ms par analyse

---

### 1.3 Support V2 du CLI (semaine 4)

**Responsable** : CLI Team | **Priorité** : P1

**Livrables** :
- [ ] Flag `--experimental` pour `idiomark extract`
- [ ] `idiomark info` affiche les données V2 quand présentes
- [ ] `idiomark chat` utilise les prompts V2 automatiquement
- [ ] `idiomark validate` vérifie le schéma V2

**Exemples d'usage** :

```bash
# Extract with V2 dimensions
idiomark extract --twitter --output me.idiomark.json --experimental

# View V2 data
idiomark info me.idiomark.json
# → Shows both V1 and V2 personality sections

# Chat with V2 personality
idiomark chat me.idiomark.json
# → Automatically detects and uses V2 if available
```

**Critères de succès** :
- Toutes les commandes CLI gèrent les données V2 avec tact
- Le flag `--experimental` est clairement documenté
- Les messages d'erreur guident les utilisateurs quand l'extraction V2 échoue

---

## Phase 2 : collecte et validation de données (semaines 5-12) | 03/2026 - 04/2026

**Objectif** : collecter les données d'usage et valider les dimensions V2

### 2.1 Implémentation Big Five (semaines 5-6)

**Responsable** : Core Team | **Priorité** : P0

**Base de recherche** : [Big Five personality traits](https://en.wikipedia.org/wiki/Big_Five_personality_traits)

**Implémentation** :

```typescript
// packages/core/src/prompts.ts
const BIG_FIVE_EXTRACTION_PROMPT = `
Analyze the following text and extract Big Five personality traits (OCEAN):

For each trait, provide:
1. Score (0.0 - 1.0)
2. Confidence (0.0 - 1.0)
3. Evidence (2-3 quotes supporting score)

Traits:
- Openness: Curiosity, creativity, preference for variety
- Conscientiousness: Organization, discipline, reliability
- Extraversion: Social energy, assertiveness, enthusiasm
- Agreeableness: Empathy, cooperation, trust in others
- Neuroticism: Emotional stability (LOW score = stable)

Text to analyze:
{text_samples}

Output JSON:
{
  "big_five": {
    "openness": {"score": 0.75, "confidence": 0.85, "evidence": ["..."]},
    "conscientiousness": {...},
    "extraversion": {...},
    "agreeableness": {...},
    "neuroticism": {...}
  }
}
`
```

**Livrables** :
- [ ] Prompt d'extraction Big Five
- [ ] Intégration au fournisseur LLM
- [ ] Tests unitaires avec des personnalités d'exemple
- [ ] Validation contre des personnalités connues

**Critères de succès** :
- L'extraction produit des scores OCEAN valides
- Les scores de confiance corrèlent avec la qualité du texte
- Peut distinguer des types de personnalité connus

---

### 2.2 Marqueurs linguistiques (semaines 7-8)

**Responsable** : Core Team | **Priorité** : P1

**Base de recherche** : [Linguistic Inquiry and Word Count (LIWC)](https://liwc.wpengine.com/)

**Approche d'implémentation** :

```typescript
// packages/core/src/analyzers/linguistic-markers.ts
export class LinguisticMarkerAnalyzer {
  private pronounPatterns = {
    firstPersonSingular: /\b(I|me|my|mine|myself)\b/gi,
    firstPersonPlural: /\b(we|us|our|ours|ourselves)\b/gi,
    secondPerson: /\b(you|your|yours|yourself|yourselves)\b/gi
  }

  private hedgeWords = [
    'maybe', 'perhaps', 'possibly', 'might', 'could',
    'sort of', 'kind of', 'somewhat', 'rather'
  ]

  private absolutistWords = [
    'always', 'never', 'every', 'all', 'none', 'impossible',
    'absolutely', 'completely', 'totally', 'entirely'
  ]

  analyze(text: string): LinguisticMarkers {
    const wordCount = text.split(/\s+/).length

    // Count pronouns
    const firstSingular = (text.match(this.pronounPatterns.firstPersonSingular) || []).length
    const firstPlural = (text.match(this.pronounPatterns.firstPersonPlural) || []).length
    const second = (text.match(this.pronounPatterns.secondPerson) || []).length

    // Count hedging
    const hedgeCount = this.hedgeWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    // Count absolutist language
    const absolutistCount = this.absolutistWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    return {
      pronouns: {
        first_person_singular: firstSingular / wordCount,
        first_person_plural: firstPlural / wordCount,
        second_person: second / wordCount
      },
      hedging: {
        frequency: this.classifyFrequency(hedgeCount / wordCount),
        common_hedges: this.extractCommonHedges(text)
      },
      absolutist_language: {
        frequency: absolutistCount / wordCount,
        common_absolutes: this.extractCommonAbsolutes(text)
      }
    }
  }

  private classifyFrequency(ratio: number): 'low' | 'medium' | 'high' {
    if (ratio < 0.02) return 'low'
    if (ratio < 0.05) return 'medium'
    return 'high'
  }
}
```

**Livrables** :
- [ ] Classe LinguisticMarkerAnalyzer
- [ ] Tests unitaires pour la correspondance de patterns
- [ ] Validation contre la recherche LIWC
- [ ] Benchmarks de performance (cible : &lt; 50 ms pour 1000 mots)

**Critères de succès** :
- Comptage des pronoms précis
- Détection des précautions/absolus &gt; 90 % de précision
- Objectif de performance atteint
- Validé contre des jeux de données de recherche

---

### 2.3 Style de communication (semaines 9-10)

**Responsable** : Core Team | **Priorité** : P1

**Implémentation** :

```typescript
// packages/core/src/analyzers/communication-style.ts
const COMMUNICATION_STYLE_PROMPT = `
Analyze communication style from the following text:

Metrics to extract:
1. Question Frequency: % of sentences that are questions
2. Self-Disclosure: Amount of personal information shared (0-1)
3. Task vs Social: -1 (purely task-focused) to 1 (purely social)
4. Conflict Approach: direct | diplomatic | avoidant | collaborative
5. Explanation Style: terse | concise | balanced | detailed

Text:
{text_samples}

Output JSON:
{
  "communication_style": {
    "question_frequency": 0.25,
    "self_disclosure": 0.4,
    "task_vs_social": -0.2,
    "conflict_approach": "diplomatic",
    "explanation_style": "detailed",
    "confidence": 0.78
  }
}
`
```

**Livrables** :
- [ ] Prompt d'extraction du style de communication
- [ ] Intégration LLM
- [ ] Logique de classification
- [ ] Cas de test pour différents styles

---

### 2.4 Patterns cognitifs et émotionnels (semaines 11-12)

**Responsable** : Core Team | **Priorité** : P2

**Livrables** :
- [ ] Analyseur de patterns cognitifs
- [ ] Analyseur de patterns émotionnels
- [ ] Pipeline d'extraction combiné
- [ ] Cadre de validation

---

## Phase 3 : validation et raffinement (semaines 13-20) | 05/2026 - 06/2026

**Objectif** : mesurer la qualité et itérer selon les données

### 3.1 Cadre de tests A/B (semaines 13-14)

**Responsable** : Data Team | **Priorité** : P0

**Architecture** :

```typescript
// packages/core/src/testing/ab-test.ts
export interface ABTestConfig {
  name: string
  description: string
  variants: {
    control: { prompt: string }  // V1 prompt
    treatment: { prompt: string }  // V2 prompt
  }
  metrics: ['preference' | 'quality' | 'accuracy']
}

export class ABTestRunner {
  async runTest(
    personality: PersonalityV2,
    testCases: TestCase[]
  ): Promise<ABTestResults> {
    // Generate responses with both V1 and V2 prompts
    // Collect human evaluations
    // Calculate statistical significance
  }
}
```

**Livrables** :
- [ ] Cadre de tests A/B
- [ ] Critères d'évaluation
- [ ] Calculateur de significativité statistique
- [ ] Tableau de bord des résultats

**Critères de succès** :
- Peut exécuter 100+ cas de test par jour
- Confiance statistique &gt; 95 % pour les différences significatives
- Visualisation claire des résultats

---

### 3.2 Tableau de bord des métriques de qualité (semaines 15-16)

**Responsable** : Data Team | **Priorité** : P1

**Métriques à suivre** :

| Métrique | Description | Cible |
|--------|-------------|--------|
| **Taux de succès d'extraction** | % des extractions qui aboutissent | &gt; 98 % |
| **Couverture des données V2** | % des extractions avec données V2 | &gt; 80 % |
| **Préférence utilisateur** | Préférence V2 vs V1 en tests à l'aveugle | &gt; 60 % |
| **Qualité des réponses** | Qualité des réponses notée par des humains | &gt; 4/5 |
| **Calibration de la confiance** | Confiance vs précision réelle | ± 10 % |
| **Surcharge de performance** | Temps supplémentaire pour l'analyse V2 | &lt; 200 ms |

**Livrables** :
- [ ] Pipeline de collecte des métriques
- [ ] UI du tableau de bord (web)
- [ ] Rapports automatisés
- [ ] Système d'alertes pour les anomalies

---

### 3.3 Cycles d'itération (semaines 17-20)

**Responsable** : Core Team | **Priorité** : P0

**Processus de cycle** :

```
┌─────────────────────────────────────────────────────────────┐
│                    VALIDATION CYCLE                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. COLLECT     →  Gather A/B test data                    │
│  2. ANALYZE     →  Identify underperforming dimensions       │
│  3. REFACTOR    →  Improve prompts/algorithms               │
│  4. RETEST      →  Validate improvements                    │
│  5. DECIDE      →  Graduate, iterate, or deprecate         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Livrables** :
- [ ] Rapports d'analyse hebdomadaires
- [ ] Améliorations des prompts selon les données
- [ ] Raffinements d'algorithmes
- [ ] Recommandations de graduation

---

## Phase 4 : graduation vers V1 (semaines 21-24) | 07/2026

**Objectif** : promouvoir les fonctionnalités V2 validées vers la V1 stable

### 4.1 Liste de vérification des critères de graduation

Pour chaque dimension V2, à compléter avant graduation :

| Critère | Seuil | Statut |
|-----------|-----------|--------|
| **Qualité d'extraction** | &gt; 80 % de précision notée par des humains | ⬜ |
| **Préférence utilisateur** | &gt; 60 % préfèrent la sortie V2 | ⬜ |
| **Usage** | &gt; 1 000 extractions en 30 jours | ⬜ |
| **Performance** | &lt; 200 ms de surcharge | ⬜ |
| **Documentation** | Guide et exemples complets | ⬜ |
| **Tests** | &gt; 90 % de couverture de code | ⬜ |
| **Stabilité** | &lt; 1 % de taux d'échec | ⬜ |

---

### 4.2 Plan de release V1.1.0

**Responsable** : Release Manager | **Priorité** : P0

**Changement de format de fichier** :

```typescript
// Idiomark 1.1.0 - V1 core + graduated V2 features
export interface IdiomarkFileV1_1 extends IdiomarkFile {
  idiomark: "1.1.0"

  // V1 core (unchanged)
  personality: Personality

  // Graduated V2 features now in core
  personality_extended?: {
    // Dimensions that graduated from V2
    big_five?: BigFivePersonality  // Likely first graduate
    linguistic_markers?: LinguisticMarkers  // Likely second
  }
}
```

**Guide de migration** :

```typescript
// Automatic migration for existing files
export function migrateV2ToV1_1(idiomarkV2: IdiomarkFileV2): IdiomarkFileV1_1 {
  return {
    ...idiomarkV2,
    idiomark: "1.1.0",
    personality_extended: {
      big_five: idiomarkV2.personality_v2?.big_five,
      linguistic_markers: idiomarkV2.personality_v2?.linguistic_markers
    }
  }
}
```

**Livrables** :
- [ ] Outil de migration
- [ ] Shim de compatibilité ascendante
- [ ] Mises à jour de la documentation
- [ ] Notes de version
- [ ] Changelog

**Critères de succès** :
- Tous les fichiers Idiomark existants peuvent être lus
- La migration s'effectue sans perte de données
- Chemin de mise à niveau clair pour les utilisateurs

---

## Gestion des risques

### Risques techniques

| Risque | Impact | Atténuation | Responsable |
|------|--------|------------|--------|
| **Échec de l'extraction V2** | Élevé | Repli gracieux vers V1 | Core |
| **Qualité V2 médiocre** | Élevé | Tests A/B avant release | Data |
| **Dégradation des performances** | Moyen | Cache, lazy loading | Core |
| **Confusion de types** | Moyen | TypeScript strict, validation à l'exécution | Core |

### Risques opérationnels

| Risque | Impact | Atténuation | Responsable |
|------|--------|------------|--------|
| **Faible adoption** | Moyen | Documentation claire, exemples | Docs |
| **Charge de support** | Moyen | Diagnostics en libre-service | Core |
| **Données trompeuses** | Élevé | Scores de confiance, avertissements | Data |

---

## Besoins en ressources

### Effort d'ingénierie

| Phase | Durée | Ingénieurs | Total semaines |
|-------|----------|------------|-------------|
| Phase 1 | 4 semaines | 2 | 8 |
| Phase 2 | 8 semaines | 2 | 16 |
| Phase 3 | 8 semaines | 1 | 8 |
| Phase 4 | 4 semaines | 2 | 8 |
| **Total** | **24 semaines** | **~2 ETP** | **40 semaines** |

### Infrastructure

- [ ] Stockage des tests A/B (PostgreSQL)
- [ ] Base de données de métriques (TimescaleDB)
- [ ] Tableau de bord des résultats (Next.js)
- [ ] Pipeline d'évaluation (scripts Python)

---

## Jalons et dépendances

```
┌───────────────────────────────────────────────────────────────────────────┐
│                      MILESTONE TIMELINE                                │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  WK 4                   WK 12                   WK 24                 │
│  │                         │                       │                    │
│  ▼                         ▼                       ▼                    │
│  ┌──────────┐        ┌──────────┐         ┌──────────┐             │
│  │V1+V2 CLI │        │All V2    │         │V1.1      │             │
│  │Working   │────────▶│Dimensions │────────▶│Release   │             │
│  │          │        │Extracting │         │          │             │
│  └──────────┘        └──────────┘         └──────────┘             │
│                                                                       │
└───────────────────────────────────────────────────────────────────────────┘
```

**Chemin critique** :
1. Types → Pipeline d'extraction → CLI (Phase 1)
2. Big Five → Marqueurs linguistiques → Communication (Phase 2)
3. Cadre A/B → Collecte de données → Analyse (Phase 3)
4. Graduation → Migration → Release V1.1 (Phase 4)

---

## Métriques de succès

### Succès Phase 1
- [ ] 100 % des commandes CLI gèrent les données V2
- [ ] L'extraction V2 produit des résultats valides
- [ ] Le repli vers V1 fonctionne dans 100 % des cas d'échec

### Succès Phase 2
- [ ] Les 6 dimensions V2 implémentées
- [ ] &gt; 500 extractions de test terminées
- [ ] &gt; 70 % de taux de succès d'extraction

### Succès Phase 3
- [ ] &gt; 1 000 évaluations de tests A/B
- [ ] Significativité statistique atteinte pour &gt; 2 dimensions
- [ ] Recommandations de graduation claires

### Succès Phase 4
- [ ] ≥ 2 dimensions V2 graduées vers V1
- [ ] Release V1.1.0 avec compatibilité ascendante
- [ ] &gt; 90 % des utilisateurs migrent avec succès

---

## Étapes suivantes

1. **Immédiat (cette semaine)** :
   - [ ] Relire et approuver cette feuille de route
   - [ ] Assigner les tickets de la phase 1
   - [ ] Mettre en place le suivi de projet

2. **Court terme (2 prochaines semaines)** :
   - [ ] Terminer types-v2.ts
   - [ ] Implémenter le pipeline d'extraction
   - [ ] Ajouter le flag CLI --experimental

3. **Moyen terme (8 prochaines semaines)** :
   - [ ] Terminer toutes les dimensions V2
   - [ ] Lancer le cadre de tests A/B
   - [ ] Démarrer la collecte de données

---

**Propriétaire du document** : Idiomark Core Team
**Cadence de relecture** : hebdomadaire pendant les phases 1-2, bimensuelle pendant les phases 3-4
**Dernière mise à jour** : 11/02/2026
**Prochaine relecture** : 18/02/2026
