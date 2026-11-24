# Idiomark V2 Performance & Benchmarks

**Version**: 1.0.0 | **Last Updated**: 2026-02-11 | **Status**: Aktiv

---

## Kurzfassung

Dieses Dokument definiert Performance-Erwartungen, Benchmarks und Optimierungsstrategien für Idiomark-V2-Features. V2 ergänzt psycholinguistische Analysen, die einen messbaren Rechenaufwand mit sich bringen.

**Leitprinzip**: V2 darf die Benutzererfahrung nicht spürbar beeinträchtigen. Performance-Budgets stellen sicher, dass V2 praktikabel bleibt.

---

## Performance-Budgets

### Extraktions-Performance

| Operation | V1-Baseline | V1 + V2 | Overhead | Budget |
|------------|---------------|-----------|----------|--------|
| Kleine Extraktion (500 Wörter) | ~3 s | ~3,2 s | +200 ms | &lt; 500 ms |
| Mittlere Extraktion (2.000 Wörter) | ~8 s | ~8,5 s | +500 ms | &lt; 1 s |
| Große Extraktion (10.000 Wörter) | ~35 s | ~37 s | +2 s | &lt; 5 s |

### Speicherverbrauch

| Operation | V1-Baseline | V1 + V2 | Overhead | Budget |
|------------|---------------|-----------|----------|--------|
| Extraktion (idle) | ~50 MB | ~60 MB | +10 MB | &lt; 50 MB |
| Extraktion (Peak) | ~150 MB | ~180 MB | +30 MB | &lt; 100 MB |
| Reader (geladen) | ~5 MB | ~8 MB | +3 MB | &lt; 10 MB |

### Prompt-Aufbau

| Operation | V1-Baseline | V1 + V2 | Overhead | Budget |
|------------|---------------|-----------|----------|--------|
| Prompt bauen | &lt; 1 ms | &lt; 5 ms | +4 ms | &lt; 10 ms |
| Prompt-Größe | ~800 Tokens | ~1200 Tokens | +400 Tokens | &lt; 500 Tokens |

---

## Komponenten-Benchmarks

### 1. Linguistische Marker-Analyse

Da dies regelbasiert ist (kein LLM), sollte es sehr schnell sein:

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

**Benchmark-Ergebnisse (Ziel)**:

| Eingabegröße | Dauer | Speicher | Durchsatz |
|------------|----------|---------|------------|
| 100 Wörter | &lt; 1 ms | &lt; 1 MB | &gt; 100k Wörter/s |
| 1.000 Wörter | &lt; 5 ms | &lt; 2 MB | &gt; 200k Wörter/s |
| 10.000 Wörter | &lt; 50 ms | &lt; 5 MB | &gt; 200k Wörter/s |

### 2. Big-Five-Extraktion (LLM-basiert)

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

**Optimierungsstrategien**:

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

### 3. Extraktion des Kommunikationsstils (LLM-basiert)

Ähnlich wie Big Five, benötigt aber möglicherweise weniger Stichproben:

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

## Prompt-Größenoptimierung

V2-Prompts erzeugen erheblichen Token-Overhead. Strategien zur Minimierung:

### 1. Template-Optimierung

**Vorher (unoptimiert)**:

```
{{ Big Five explanation (200 tokens) }}
{{ Communication Style explanation (150 tokens) }}
{{ Linguistic Markers explanation (150 tokens) }}
{{ Cognitive Patterns explanation (150 tokens) }}
{{ Emotional Patterns explanation (150 tokens) }}
{{ Social Dynamics explanation (150 tokens) }}
Total: ~950 tokens overhead
```

**Nachher (optimiert)**:

```
{{ Condensed V2 framework (200 tokens) }}
{{ Only present dimensions (varies) }}
Total: ~200-500 tokens overhead
```

### 2. Selektives Laden von Dimensionen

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

### 3. Lazy Prompt-Aufbau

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

## LLM-API-Optimierung

### Provider-Auswahl

| Provider | Geschwindigkeit | Qualität | Kosten | Empfehlung |
|----------|-------|---------|------|----------------|
| Anthropic Claude | Schnell | Hoch | Mittel | **Primär** |
| OpenAI GPT-4 | Mittel | Hoch | Hoch | Sekundär |
| OpenAI GPT-3.5 | Schnell | Mittel | Niedrig | Testen |
| Local Llama | Variabel | Mittel | Niedrig | Experimentell |

### Parallele Extraktion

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

**Beschleunigung**: Parallele Extraktion reduziert die Gesamtzeit um ~50 % gegenüber sequenzieller Verarbeitung.

### Batching für mehrere Benutzer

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

**Vorteile**:
- Ein einziger API-Aufruf für mehrere Benutzer
- Reduzierte Latenz durch Batching
- Niedrigere Kosten pro Benutzer

---

## Monitoring & Alerting

### Zu verfolgende Metriken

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

### Alarmschwellen

| Metrik | Warnung | Kritisch | Aktion |
|--------|---------|----------|--------|
| V2-Overhead | &gt; 500 ms | &gt; 2000 ms | Engpässe untersuchen |
| Speicher-Overhead | &gt; 50 MB | &gt; 100 MB | Auf Lecks prüfen |
| Prompt-Größe | &gt; 1500 Tokens | &gt; 2500 Tokens | Templates optimieren |
| LLM-Fehler | &gt; 5 % | &gt; 10 % | API-Status prüfen |
| Cache-Trefferquote | &lt; 20 % | &lt; 10 % | Cache-Strategie überprüfen |

---

## Performance-Tests

### Benchmark-Suite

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

### Lasttests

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

## Optimierungs-Roadmap

### Phase 1: Sofort (Woche 1–2)

- [ ] Parallele V2-Extraktion implementieren
- [ ] Prompt-Caching ergänzen
- [ ] Regex-Muster der linguistischen Marker optimieren
- [ ] Performance-Monitoring ergänzen

### Phase 2: Kurzfristig (Monat 1)

- [ ] Selektives Laden von Dimensionen implementieren
- [ ] Ergebnis-Caching-Schicht ergänzen
- [ ] Prompt-Templates optimieren
- [ ] Batch-Extraktion implementieren

### Phase 3: Mittelfristig (Monat 2–3)

- [ ] Streaming-Extraktion implementieren
- [ ] Inkrementelle V2-Updates ergänzen
- [ ] Differentielle Extraktion implementieren (nur geänderte Dimensionen)
- [ ] Lokale LLM-Optionen erkunden

### Phase 4: Langfristig (Monat 4+)

- [ ] Vortrainierte Modelle für V2-Dimensionen implementieren
- [ ] Edge-Computing-Unterstützung ergänzen
- [ ] Verteilte Extraktion implementieren
- [ ] Für bestimmte LLM-Provider optimieren

---

## Performance-vs.-Qualitäts-Abwägungen

### Konservativer Modus (schnell)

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

### Ausbalancierter Modus (Standard)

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

### Gründlicher Modus (hohe Qualität)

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

## Zusammenfassung

| Aspekt | Ziel | Status |
|--------|---------|--------|
| **Extraktions-Overhead** | &lt; 15 % | ⬜ Zu verifizieren |
| **Speicher-Overhead** | &lt; 50 MB | ⬜ Zu verifizieren |
| **Prompt-Token-Overhead** | &lt; 500 | ⬜ Zu verifizieren |
| **Geschwindigkeit linguistischer Marker** | &lt; 50 ms für 10k Wörter | ⬜ Zu verifizieren |
| **Cache-Trefferquote** | &gt; 30 % | ⬜ Zu verifizieren |

**Nächste Schritte**:
1. Performance-Monitoring implementieren
2. Benchmark-Suite ausführen
3. Engpässe identifizieren
4. Hot Paths optimieren
5. Tatsächliche vs. erwartete Performance dokumentieren

---

**Dokumentverantwortlicher**: Idiomark Performance Team
**Review-Takt**: wöchentlich
**Last Updated**: 2026-02-11
