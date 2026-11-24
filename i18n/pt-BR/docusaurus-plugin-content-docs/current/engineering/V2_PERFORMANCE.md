# Desempenho e benchmarks do V2 da Idiomark

**Versão**: 1.0.0 | **Última atualização**: 2026-02-11 | **Status**: Ativo

---

## Resumo executivo

Este documento define as expectativas de desempenho, benchmarks e estratégias de otimização para as funcionalidades do V2 da Idiomark. O V2 adiciona análise psicolinguística, que tem overhead computacional mensurável.

**Princípio-chave**: o V2 não deve impactar significativamente a experiência do usuário. Os orçamentos de desempenho garantem que o V2 continue prático.

---

## Orçamentos de desempenho

### Desempenho de extração

| Operação | Baseline V1 | V1 + V2 | Overhead | Orçamento |
|------------|---------------|-----------|----------|--------|
| Extração pequena (500 palavras) | ~3s | ~3,2s | +200ms | < 500ms |
| Extração média (2.000 palavras) | ~8s | ~8,5s | +500ms | < 1s |
| Extração grande (10.000 palavras) | ~35s | ~37s | +2s | < 5s |

### Uso de memória

| Operação | Baseline V1 | V1 + V2 | Overhead | Orçamento |
|------------|---------------|-----------|----------|--------|
| Extração (ociosa) | ~50MB | ~60MB | +10MB | < 50MB |
| Extração (pico) | ~150MB | ~180MB | +30MB | < 100MB |
| Reader (carregado) | ~5MB | ~8MB | +3MB | < 10MB |

### Construção de prompts

| Operação | Baseline V1 | V1 + V2 | Overhead | Orçamento |
|------------|---------------|-----------|----------|--------|
| Construir prompt | < 1ms | < 5ms | +4ms | < 10ms |
| Tamanho do prompt | ~800 tokens | ~1200 tokens | +400 tokens | < 500 tokens |

---

## Benchmarks de componentes

### 1. Análise de marcadores linguísticos

Como é baseado em regras (sem LLM), deve ser muito rápido:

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

**Resultados de benchmark (alvo)**:

| Tamanho de entrada | Duração | Memória | Throughput |
|------------|----------|---------|------------|
| 100 palavras | < 1ms | < 1MB | > 100k palavras/seg |
| 1.000 palavras | < 5ms | < 2MB | > 200k palavras/seg |
| 10.000 palavras | < 50ms | < 5MB | > 200k palavras/seg |

### 2. Extração Big Five (baseada em LLM)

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

**Estratégias de otimização**:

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

### 3. Extração do estilo de comunicação (baseada em LLM)

Semelhante ao Big Five, mas pode exigir menos amostras:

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

## Otimização do tamanho de prompts

Os prompts do V2 adicionam overhead significativo de tokens. Estratégias para minimizar:

### 1. Otimização de templates

**Antes (não otimizado)**:

```
{{ Big Five explanation (200 tokens) }}
{{ Communication Style explanation (150 tokens) }}
{{ Linguistic Markers explanation (150 tokens) }}
{{ Cognitive Patterns explanation (150 tokens) }}
{{ Emotional Patterns explanation (150 tokens) }}
{{ Social Dynamics explanation (150 tokens) }}
Total: ~950 tokens overhead
```

**Depois (otimizado)**:

```
{{ Condensed V2 framework (200 tokens) }}
{{ Only present dimensions (varies) }}
Total: ~200-500 tokens overhead
```

### 2. Carregamento seletivo de dimensões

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

### 3. Construção preguiçosa de prompts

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

## Otimização da API de LLM

### Seleção de provedor

| Provedor | Velocidade | Qualidade | Custo | Recomendação |
|----------|-------|---------|------|----------------|
| Anthropic Claude | Rápido | Alta | Médio | **Principal** |
| OpenAI GPT-4 | Médio | Alta | Alto | Secundário |
| OpenAI GPT-3.5 | Rápido | Média | Baixo | Testes |
| Llama local | Variável | Média | Baixo | Experimental |

### Extração paralela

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

**Aceleração**: a extração paralela reduz o tempo total em ~50% comparada à sequencial.

### Batching para múltiplos usuários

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

**Benefícios**:
- Uma única chamada de API para múltiplos usuários
- Latência reduzida por meio de batching
- Custo menor por usuário

---

## Monitoramento e alertas

### Métricas a acompanhar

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

### Limites de alerta

| Métrica | Aviso | Crítico | Ação |
|--------|---------|----------|--------|
| Overhead do V2 | > 500ms | > 2000ms | Investigar gargalos |
| Overhead de memória | > 50MB | > 100MB | Verificar leaks |
| Tamanho do prompt | > 1500 tokens | > 2500 tokens | Otimizar templates |
| Falhas de LLM | > 5% | > 10% | Verificar status da API |
| Taxa de acerto do cache | < 20% | < 10% | Revisar estratégia de cache |

---

## Testes de desempenho

### Suíte de benchmarks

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

### Testes de carga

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

## Roteiro de otimização

### Fase 1: imediata (semanas 1-2)

- [ ] Implementar extração V2 paralela
- [ ] Adicionar cache de prompts
- [ ] Otimizar os padrões regex de marcadores linguísticos
- [ ] Adicionar monitoramento de desempenho

### Fase 2: curto prazo (mês 1)

- [ ] Implementar carregamento seletivo de dimensões
- [ ] Adicionar camada de cache de resultados
- [ ] Otimizar templates de prompts
- [ ] Implementar extração em lote

### Fase 3: médio prazo (meses 2-3)

- [ ] Implementar extração em streaming
- [ ] Adicionar atualizações incrementais do V2
- [ ] Implementar extração diferencial (apenas dimensões alteradas)
- [ ] Explorar opções de LLM local

### Fase 4: longo prazo (mês 4+)

- [ ] Implementar modelos pré-treinados para dimensões do V2
- [ ] Adicionar suporte a edge computing
- [ ] Implementar extração distribuída
- [ ] Otimizar para provedores específicos de LLM

---

## Trade-offs de desempenho vs qualidade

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

### Modo equilibrado (padrão)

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

### Modo minucioso (alta qualidade)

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

## Resumo

| Aspecto | Alvo | Status |
|--------|---------|--------|
| **Overhead de extração** | < 15% | ⬜ A verificar |
| **Overhead de memória** | < 50MB | ⬜ A verificar |
| **Overhead de tokens do prompt** | < 500 | ⬜ A verificar |
| **Velocidade de marcadores linguísticos** | < 50ms para 10k palavras | ⬜ A verificar |
| **Taxa de acerto do cache** | > 30% | ⬜ A verificar |

**Próximos passos**:
1. Implementar monitoramento de desempenho
2. Executar a suíte de benchmarks
3. Identificar gargalos
4. Otimizar os caminhos quentes
5. Documentar desempenho real vs esperado

---

**Responsável pelo documento**: Equipe de Desempenho da Idiomark
**Cadência de revisão**: Semanal
**Última atualização**: 2026-02-11
