# Rendimiento y benchmarks de Idiomark V2

**Versión**: 1.0.0 | **Última actualización**: 2026-02-11 | **Estado**: Activo

---

## Resumen ejecutivo

Este documento define las expectativas de rendimiento, los benchmarks y las estrategias de optimización para las funcionalidades de Idiomark V2. V2 añade análisis psicolingüístico, que tiene un sobrecoste computacional medible.

**Principio clave**: V2 no debería impactar significativamente la experiencia del usuario. Los presupuestos de rendimiento garantizan que V2 siga siendo práctico.

---

## Presupuestos de rendimiento

### Rendimiento de extracción

| Operación | Línea base V1 | V1 + V2 | Sobrecoste | Presupuesto |
|------------|---------------|-----------|----------|--------|
| Extracción pequeña (500 palabras) | ~3s | ~3.2s | +200ms | < 500ms |
| Extracción mediana (2,000 palabras) | ~8s | ~8.5s | +500ms | < 1s |
| Extracción grande (10,000 palabras) | ~35s | ~37s | +2s | < 5s |

### Uso de memoria

| Operación | Línea base V1 | V1 + V2 | Sobrecoste | Presupuesto |
|------------|---------------|-----------|----------|--------|
| Extracción (en reposo) | ~50MB | ~60MB | +10MB | < 50MB |
| Extracción (pico) | ~150MB | ~180MB | +30MB | < 100MB |
| Reader (cargado) | ~5MB | ~8MB | +3MB | < 10MB |

### Construcción de prompts

| Operación | Línea base V1 | V1 + V2 | Sobrecoste | Presupuesto |
|------------|---------------|-----------|----------|--------|
| Construir prompt | < 1ms | < 5ms | +4ms | < 10ms |
| Tamaño del prompt | ~800 tokens | ~1200 tokens | +400 tokens | < 500 tokens |

---

## Benchmarks de componentes

### 1. Análisis de marcadores lingüísticos

Como es basado en reglas (sin LLM), debería ser muy rápido:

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

**Resultados de benchmark (objetivo)**:

| Tamaño de entrada | Duración | Memoria | Throughput |
|------------|----------|---------|------------|
| 100 palabras | < 1ms | < 1MB | > 100k palabras/seg |
| 1,000 palabras | < 5ms | < 2MB | > 200k palabras/seg |
| 10,000 palabras | < 50ms | < 5MB | > 200k palabras/seg |

### 2. Extracción de Big Five (basada en LLM)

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

**Estrategias de optimización**:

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

### 3. Extracción del estilo de comunicación (basada en LLM)

Similar a Big Five, pero puede requerir menos muestras:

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

## Optimización del tamaño de los prompts

Los prompts de V2 añaden un sobrecoste significativo de tokens. Estrategias para minimizarlo:

### 1. Optimización de plantillas

**Antes (sin optimizar)**:

```
{{ Big Five explanation (200 tokens) }}
{{ Communication Style explanation (150 tokens) }}
{{ Linguistic Markers explanation (150 tokens) }}
{{ Cognitive Patterns explanation (150 tokens) }}
{{ Emotional Patterns explanation (150 tokens) }}
{{ Social Dynamics explanation (150 tokens) }}
Total: ~950 tokens overhead
```

**Después (optimizado)**:

```
{{ Condensed V2 framework (200 tokens) }}
{{ Only present dimensions (varies) }}
Total: ~200-500 tokens overhead
```

### 2. Carga selectiva de dimensiones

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

### 3. Construcción diferida de prompts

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

## Optimización de la API del LLM

### Selección de proveedor

| Proveedor | Velocidad | Calidad | Coste | Recomendación |
|----------|-------|---------|------|----------------|
| Anthropic Claude | Rápido | Alta | Medio | **Principal** |
| OpenAI GPT-4 | Medio | Alta | Alto | Secundario |
| OpenAI GPT-3.5 | Rápido | Media | Bajo | Testing |
| Llama local | Variable | Media | Bajo | Experimental |

### Extracción paralela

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

**Aceleración**: la extracción paralela reduce el tiempo total ~50% frente a la secuencial.

### Agrupación para múltiples usuarios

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

**Beneficios**:
- Una única llamada a la API para múltiples usuarios
- Latencia reducida mediante agrupación
- Menor coste por usuario

---

## Monitoreo y alertas

### Métricas a registrar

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

### Umbrales de alerta

| Métrica | Advertencia | Crítico | Acción |
|--------|---------|----------|--------|
| Sobrecoste de V2 | > 500ms | > 2000ms | Investigar cuellos de botella |
| Sobrecoste de memoria | > 50MB | > 100MB | Comprobar fugas |
| Tamaño del prompt | > 1500 tokens | > 2500 tokens | Optimizar plantillas |
| Fallos del LLM | > 5% | > 10% | Comprobar el estado de la API |
| Tasa de aciertos de caché | < 20% | < 10% | Revisar la estrategia de caché |

---

## Testing de rendimiento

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

### Load testing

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

## Hoja de ruta de optimización

### Fase 1: inmediata (semanas 1-2)

- [ ] Implementar extracción paralela de V2
- [ ] Añadir caché de prompts
- [ ] Optimizar los patrones regex de marcadores lingüísticos
- [ ] Añadir monitoreo de rendimiento

### Fase 2: corto plazo (mes 1)

- [ ] Implementar carga selectiva de dimensiones
- [ ] Añadir capa de caché de resultados
- [ ] Optimizar las plantillas de prompts
- [ ] Implementar extracción agrupada

### Fase 3: medio plazo (meses 2-3)

- [ ] Implementar extracción en streaming
- [ ] Añadir actualizaciones incrementales de V2
- [ ] Implementar extracción diferencial (solo dimensiones cambiadas)
- [ ] Explorar opciones de LLM locales

### Fase 4: largo plazo (mes 4+)

- [ ] Implementar modelos pre-entrenados para las dimensiones de V2
- [ ] Añadir soporte de edge computing
- [ ] Implementar extracción distribuida
- [ ] Optimizar para proveedores de LLM específicos

---

## Equilibrios entre rendimiento y calidad

### Modo conservador (rápido)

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

### Modo equilibrado (por defecto)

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

### Modo minucioso (alta calidad)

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

## Resumen

| Aspecto | Objetivo | Estado |
|--------|---------|--------|
| **Sobrecoste de extracción** | < 15% | ⬜ Por verificar |
| **Sobrecoste de memoria** | < 50MB | ⬜ Por verificar |
| **Sobrecoste de tokens del prompt** | < 500 | ⬜ Por verificar |
| **Velocidad de marcadores lingüísticos** | < 50ms para 10k palabras | ⬜ Por verificar |
| **Tasa de aciertos de caché** | > 30% | ⬜ Por verificar |

**Próximos pasos**:
1. Implementar el monitoreo de rendimiento
2. Ejecutar la suite de benchmarks
3. Identificar cuellos de botella
4. Optimizar los caminos calientes
5. Documentar el rendimiento real frente al esperado

---

**Propietario del documento**: Equipo de Rendimiento de Idiomark
**Cadencia de revisión**: Semanal
**Última actualización**: 2026-02-11
