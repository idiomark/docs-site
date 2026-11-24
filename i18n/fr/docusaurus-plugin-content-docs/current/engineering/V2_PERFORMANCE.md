# Performance et benchmarks V2 d'Idiomark

**Version** : 1.0.0 | **Dernière mise à jour** : 11/02/2026 | **Statut** : Actif

---

## Résumé exécutif

Ce document définit les attentes de performance, les benchmarks et les stratégies d'optimisation des fonctionnalités V2 d'Idiomark. V2 ajoute une analyse psycholinguistique qui a une surcharge de calcul mesurable.

**Principe clé** : V2 ne doit pas impacter significativement l'expérience utilisateur. Les budgets de performance garantissent que V2 reste praticable.

---

## Budgets de performance

### Performance d'extraction

| Opération | Référence V1 | V1 + V2 | Surcharge | Budget |
|------------|---------------|-----------|----------|--------|
| Petite extraction (500 mots) | ~3 s | ~3,2 s | +200 ms | &lt; 500 ms |
| Extraction moyenne (2 000 mots) | ~8 s | ~8,5 s | +500 ms | &lt; 1 s |
| Grande extraction (10 000 mots) | ~35 s | ~37 s | +2 s | &lt; 5 s |

### Utilisation mémoire

| Opération | Référence V1 | V1 + V2 | Surcharge | Budget |
|------------|---------------|-----------|----------|--------|
| Extraction (au repos) | ~50 Mo | ~60 Mo | +10 Mo | &lt; 50 Mo |
| Extraction (pic) | ~150 Mo | ~180 Mo | +30 Mo | &lt; 100 Mo |
| Reader (chargé) | ~5 Mo | ~8 Mo | +3 Mo | &lt; 10 Mo |

### Construction de prompts

| Opération | Référence V1 | V1 + V2 | Surcharge | Budget |
|------------|---------------|-----------|----------|--------|
| Construction du prompt | &lt; 1 ms | &lt; 5 ms | +4 ms | &lt; 10 ms |
| Taille du prompt | ~800 tokens | ~1200 tokens | +400 tokens | &lt; 500 tokens |

---

## Benchmarks des composants

### 1. Analyse des marqueurs linguistiques

Comme c'est basé sur des règles (pas de LLM), cela devrait être très rapide :

```
Test: Analyze 10,000 words for linguistic markers

Target:
  - Duration: < 50ms
  - Memory: < 5MB
  - Accuracy: > 95%

Implementation:
  - Regex-based pattern matching
  - Single-pass text analysis
  - Pre-compiled word lists
```

**Résultats de benchmark (cibles)** :

| Taille d'entrée | Durée | Mémoire | Débit |
|------------|----------|---------|------------|
| 100 mots | &lt; 1 ms | &lt; 1 Mo | &gt; 100k mots/sec |
| 1 000 mots | &lt; 5 ms | &lt; 2 Mo | &gt; 200k mots/sec |
| 10 000 mots | &lt; 50 ms | &lt; 5 Mo | &gt; 200k mots/sec |

### 2. Extraction Big Five (basée LLM)

```
Test: Extract OCEAN scores from text samples

Target:
  - Small (500 words): < 3s total
  - Medium (2,000 words): < 8s total
  - Large (10,000 words): < 35s total

Breakdown:
  - Text preprocessing: ~5% of time
  - LLM API call: ~90% of time
  - Response parsing: ~5% of time
```

**Stratégies d'optimisation** :

```typescript
// 1. Batch processing for large texts
async function extractBigFiveLargeText(text: string) {
  const chunks = splitIntoChunks(text, 2000)  // 2000 words per chunk

  // Extract from each chunk in parallel
  const chunkResults = await Promise.all(
    chunks.map(chunk => llmCall(BIG_FIVE_PROMPT, chunk))
  )

  // Aggregate results
  return aggregateBigFiveScores(chunkResults)
}

// 2. Cache common patterns
const bigFiveCache = new LRUCache<string, BigFivePersonality>({
  max: 1000,
  ttl: 1000 * 60 * 60  // 1 hour
})

async function extractBigFiveCached(text: string) {
  const hash = hashText(text)

  if (bigFiveCache.has(hash)) {
    return bigFiveCache.get(hash)
  }

  const result = await extractBigFive(text)
  bigFiveCache.set(hash, result)

  return result
}
```

### 3. Extraction du style de communication (basée LLM)

Similaire à Big Five, mais peut nécessiter moins d'échantillons :

```
Target:
  - Small (500 words): < 2s
  - Medium (2,000 words): < 5s
  - Large (10,000 words): < 20s

Optimization:
  - Can be inferred from smaller sample size
  - Cacheable patterns
  - Less context required than Big Five
```

---

## Optimisation de la taille des prompts

Les prompts V2 ajoutent une surcharge de tokens significative. Stratégies pour la minimiser :

### 1. Optimisation des modèles

**Avant (non optimisé)** :

```
{{ Big Five explanation (200 tokens) }}
{{ Communication Style explanation (150 tokens) }}
{{ Linguistic Markers explanation (150 tokens) }}
{{ Cognitive Patterns explanation (150 tokens) }}
{{ Emotional Patterns explanation (150 tokens) }}
{{ Social Dynamics explanation (150 tokens) }}
Total: ~950 tokens overhead
```

**Après (optimisé)** :

```
{{ Condensed V2 framework (200 tokens) }}
{{ Only present dimensions (varies) }}
Total: ~200-500 tokens overhead
```

### 2. Chargement sélectif des dimensions

```typescript
interface PromptOptions {
  includeV2?: boolean
  v2Dimensions?: Array<keyof PersonalityV2>
}

function buildPrompt(
  personality: Personality,
  personalityV2: PersonalityV2 | undefined,
  options: PromptOptions
): string {
  let prompt = buildV1Prompt(personality)

  if (options.includeV2 && personalityV2) {
    const dimensions = options.v2Dimensions || Object.keys(personalityV2)

    for (const dim of dimensions) {
      if (personalityV2[dim]) {
        prompt += buildDimensionPrompt(dim, personalityV2[dim])
      }
    }
  }

  return prompt
}

// Usage: Only include dimensions that matter
const prompt = buildPrompt(
  personality,
  personality_v2,
  {
    includeV2: true,
    v2Dimensions: ['big_five', 'communication_style']  // Skip others
  }
)
```

### 3. Construction différée des prompts

```typescript
class CachedPromptBuilder {
  private cache = new Map<string, string>()

  build(idiomarkFile: IdiomarkFileV2, message: string): string {
    const cacheKey = this.getCacheKey(idiomarkFile)

    // Reuse cached personality section
    let personalitySection = this.cache.get(cacheKey)

    if (!personalitySection) {
      personalitySection = this.buildPersonalitySection(idiomarkFile)
      this.cache.set(cacheKey, personalitySection)
    }

    // Only rebuild message-specific part
    return `${personalitySection}\n\nUser: ${message}\nResponse:`
  }

  private getCacheKey(file: IdiomarkFileV2): string {
    // Hash of personality_v2 structure
    return JSON.stringify(file.personality_v2)
  }
}
```

---

## Optimisation de l'API LLM

### Choix du fournisseur

| Fournisseur | Vitesse | Qualité | Coût | Recommandation |
|----------|-------|---------|------|----------------|
| Anthropic Claude | Rapide | Élevée | Moyen | **Principal** |
| OpenAI GPT-4 | Moyenne | Élevée | Élevé | Secondaire |
| OpenAI GPT-3.5 | Rapide | Moyenne | Faible | Tests |
| Llama local | Variable | Moyenne | Faible | Expérimental |

### Extraction parallèle

```typescript
// Extract all V2 dimensions in parallel
async function extractV2Parallel(text: string): Promise<PersonalityV2> {
  const [
    bigFive,
    linguisticMarkers,  // No LLM needed
    communicationStyle,
    cognitivePatterns,
    emotionalPatterns,
    socialDynamics
  ] = await Promise.all([
    extractBigFive(text),
    extractLinguisticMarkers(text),  // Fast, local
    extractCommunicationStyle(text),
    extractCognitivePatterns(text),
    extractEmotionalPatterns(text),
    extractSocialDynamics(text)
  ])

  return {
    big_five: bigFive,
    linguistic_markers: linguisticMarkers,
    communication_style: communicationStyle,
    cognitive_patterns: cognitivePatterns,
    emotional_patterns: emotionalPatterns,
    social_dynamics: socialDynamics
  }
}
```

**Gain** : l'extraction parallèle réduit le temps total d'environ 50 % par rapport au séquentiel.

### Batching pour plusieurs utilisateurs

```typescript
// Batch multiple extractions in single API call
async function batchExtractBigFive(
  userTexts: Array<{ userId: string, text: string }>
): Promise<Map<string, BigFivePersonality>> {
  const prompt = `
Extract Big Five personality for each user below:

${userTexts.map((u, i) => `
User ${i + 1} (ID: ${u.userId}):
${u.text.substring(0, 500)}...
`).join('\n')}

Output JSON mapping user IDs to OCEAN scores:
{
  "user_id_1": { "openness": 0.5, ... },
  "user_id_2": { "openness": 0.7, ... }
}
  `.trim()

  const response = await llmCall(prompt)

  return new Map(Object.entries(response))
}
```

**Avantages** :
- Un seul appel API pour plusieurs utilisateurs
- Latence réduite grâce au batching
- Coût par utilisateur plus faible

---

## Supervision et alertes

### Métriques à suivre

```typescript
// packages/core/src/monitoring/performance.ts
export interface PerformanceMetrics {
  extraction: {
    duration_v1: number
    duration_v2: number
    overhead_ms: number
    overhead_percent: number
  }

  prompt: {
    build_duration_ms: number
    v1_token_count: number
    v2_token_count: number
    token_overhead: number
  }

  memory: {
    heap_used_mb: number
    heap_total_mb: number
    external_mb: number
  }

  api: {
    llm_calls_count: number
    llm_duration_total_ms: number
    llm_duration_avg_ms: number
    cache_hit_rate: number
  }
}

export function recordExtractionMetrics(
  v1Duration: number,
  v2Duration: number,
  result: AnalysisResult
): void {
  const metrics: PerformanceMetrics = {
    extraction: {
      duration_v1: v1Duration,
      duration_v2: v2Duration,
      overhead_ms: v2Duration - v1Duration,
      overhead_percent: ((v2Duration - v1Duration) / v1Duration) * 100
    },
    // ...
  }

  // Send to monitoring service
  monitor.track('idiomark.extraction', metrics)
}
```

### Seuils d'alerte

| Métrique | Avertissement | Critique | Action |
|--------|---------|----------|--------|
| Surcharge V2 | &gt; 500 ms | &gt; 2000 ms | Investiguer les goulots d'étranglement |
| Surcharge mémoire | &gt; 50 Mo | &gt; 100 Mo | Vérifier les fuites |
| Taille du prompt | &gt; 1500 tokens | &gt; 2500 tokens | Optimiser les modèles |
| Échecs LLM | &gt; 5 % | &gt; 10 % | Vérifier le statut de l'API |
| Taux de hits du cache | &lt; 20 % | &lt; 10 % | Revoir la stratégie de cache |

---

## Tests de performance

### Suite de benchmarks

```typescript
// tests/performance/benchmark.ts
import { performance } from 'perf_hooks'

export class PerformanceBenchmark {
  async benchmarkExtraction(
    sampleTexts: Array<{ size: number, text: string }>
  ): Promise<BenchmarkResults> {
    const results = []

    for (const sample of sampleTexts) {
      // Warmup
      await this.runExtraction(sample.text, { enableV2: false })

      // V1 baseline
      const v1Start = performance.now()
      await this.runExtraction(sample.text, { enableV2: false })
      const v1Duration = performance.now() - v1Start

      // V2 extraction
      const v2Start = performance.now()
      await this.runExtraction(sample.text, { enableV2: true })
      const v2Duration = performance.now() - v2Start

      results.push({
        wordCount: sample.size,
        v1Duration,
        v2Duration,
        overhead: v2Duration - v1Duration,
        overheadPercent: ((v2Duration - v1Duration) / v1Duration) * 100
      })
    }

    return results
  }

  async benchmarkPromptBuilding(
    iterations: number = 1000
  ): Promise<PromptBenchmarkResults> {
    const idiomarkFile = await loadTestFile()

    const start = performance.now()

    for (let i = 0; i < iterations; i++) {
      buildResponsePromptFromIdiomarkFile(idiomarkFile, 'test message')
    }

    const duration = performance.now() - start

    return {
      totalDuration: duration,
      avgDuration: duration / iterations,
      operationsPerSecond: iterations / (duration / 1000)
    }
  }
}
```

### Tests de charge

```bash
# Run performance benchmarks
pnpm test:performance

# Expected output:
#
# Extraction Performance:
#   500 words:  V1=2.8s, V2=3.0s, overhead=200ms (7%)
#   2000 words: V1=7.5s, V2=8.0s, overhead=500ms (6%)
#   10000 words: V1=34s, V2=36s, overhead=2000ms (5%)
#
# Prompt Building:
#   V1: 0.5ms avg, 2000 ops/sec
#   V2: 3ms avg, 333 ops/sec
#
# Memory Usage:
#   Base: 50MB
#   V2 overhead: +10MB (20%)
```

---

## Feuille de route d'optimisation

### Phase 1 : immédiat (semaines 1-2)

- [ ] Implémenter l'extraction V2 parallèle
- [ ] Ajouter le cache des prompts
- [ ] Optimiser les patterns regex des marqueurs linguistiques
- [ ] Ajouter la supervision des performances

### Phase 2 : court terme (mois 1)

- [ ] Implémenter le chargement sélectif des dimensions
- [ ] Ajouter une couche de cache des résultats
- [ ] Optimiser les modèles de prompts
- [ ] Implémenter l'extraction par lots

### Phase 3 : moyen terme (mois 2-3)

- [ ] Implémenter l'extraction en streaming
- [ ] Ajouter les mises à jour V2 incrémentales
- [ ] Implémenter l'extraction différentielle (uniquement les dimensions modifiées)
- [ ] Explorer les options de LLM locaux

### Phase 4 : long terme (mois 4+)

- [ ] Implémenter des modèles pré-entraînés pour les dimensions V2
- [ ] Ajouter le support du edge computing
- [ ] Implémenter l'extraction distribuée
- [ ] Optimiser pour des fournisseurs LLM spécifiques

---

## Arbitrages performance vs qualité

### Mode conservateur (rapide)

```typescript
const analyzer = new PersonalityAnalyzer({
  enableV2: true,
  mode: 'conservative',  // Fast, lower quality
  v2Options: {
    dimensions: ['big_five', 'linguistic_markers'],  // Only fastest
    sampleSize: 500,  // Smaller samples
    parallel: false  // Sequential for stability
  }
})

// Expected: < 5s for 2000 words
// Quality: Good for basic personality
```

### Mode équilibré (défaut)

```typescript
const analyzer = new PersonalityAnalyzer({
  enableV2: true,
  mode: 'balanced',  // Default
  v2Options: {
    dimensions: ['big_five', 'linguistic_markers', 'communication_style'],
    sampleSize: 2000,
    parallel: true
  }
})

// Expected: ~8s for 2000 words
// Quality: Good for most use cases
```

### Mode approfondi (haute qualité)

```typescript
const analyzer = new PersonalityAnalyzer({
  enableV2: true,
  mode: 'thorough',  // Slow, highest quality
  v2Options: {
    dimensions: 'all',  // All 6 dimensions
    sampleSize: 5000,
    parallel: true,
    retries: 3,
    aggregate: true  // Multiple extractions, aggregate results
  }
})

// Expected: ~20s for 5000 words
// Quality: Research-grade personality profile
```

---

## Résumé

| Aspect | Cible | Statut |
|--------|---------|--------|
| **Surcharge d'extraction** | &lt; 15 % | ⬜ À vérifier |
| **Surcharge mémoire** | &lt; 50 Mo | ⬜ À vérifier |
| **Surcharge de tokens du prompt** | &lt; 500 | ⬜ À vérifier |
| **Vitesse des marqueurs linguistiques** | &lt; 50 ms pour 10k mots | ⬜ À vérifier |
| **Taux de hits du cache** | &gt; 30 % | ⬜ À vérifier |

**Étapes suivantes** :
1. Implémenter la supervision des performances
2. Exécuter la suite de benchmarks
3. Identifier les goulots d'étranglement
4. Optimiser les chemins chauds
5. Documenter la performance réelle vs attendue

---

**Propriétaire du document** : Idiomark Performance Team
**Cadence de relecture** : hebdomadaire
**Dernière mise à jour** : 11/02/2026
