# Idiomark V2 性能与基准测试

**版本**: 1.0.0 | **最后更新**: 2026-02-11 | **状态**: 生效中

---

## 执行摘要 {#executive-summary}

本文档定义 Idiomark V2 功能的性能预期、基准测试与优化策略。V2 增加了心理语言学分析，会带来可度量的计算开销。

**核心原则**：V2 不应显著影响用户体验。性能预算确保 V2 始终保持实用性。

---

## 性能预算 {#performance-budgets}

### 提取性能 {#extraction-performance}

| 操作 | V1 基线 | V1 + V2 | 开销 | 预算 |
|------------|---------------|-----------|----------|--------|
| 小型提取（500 词） | 约 3s | 约 3.2s | +200ms | < 500ms |
| 中型提取（2,000 词） | 约 8s | 约 8.5s | +500ms | < 1s |
| 大型提取（10,000 词） | 约 35s | 约 37s | +2s | < 5s |

### 内存占用 {#memory-usage}

| 操作 | V1 基线 | V1 + V2 | 开销 | 预算 |
|------------|---------------|-----------|----------|--------|
| 提取（空闲） | 约 50MB | 约 60MB | +10MB | < 50MB |
| 提取（峰值） | 约 150MB | 约 180MB | +30MB | < 100MB |
| Reader（已加载） | 约 5MB | 约 8MB | +3MB | < 10MB |

### 提示词构建 {#prompt-building}

| 操作 | V1 基线 | V1 + V2 | 开销 | 预算 |
|------------|---------------|-----------|----------|--------|
| 构建提示词 | < 1ms | < 5ms | +4ms | < 10ms |
| 提示词大小 | 约 800 tokens | 约 1200 tokens | +400 tokens | < 500 tokens |

---

## 组件基准 {#component-benchmarks}

### 1. 语言标记分析 {#1-linguistic-marker-analysis}

由于这是基于规则的（不依赖 LLM），速度应当非常快：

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

**基准测试结果（目标）**：

| 输入大小 | 耗时 | 内存 | 吞吐量 |
|------------|----------|---------|------------|
| 100 词 | < 1ms | < 1MB | > 100k 词/秒 |
| 1,000 词 | < 5ms | < 2MB | > 200k 词/秒 |
| 10,000 词 | < 50ms | < 5MB | > 200k 词/秒 |

### 2. 大五人格提取（基于 LLM） {#2-big-five-extraction}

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

**优化策略**：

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

### 3. 沟通风格提取（基于 LLM） {#3-communication-style-extraction}

与大五人格类似，但所需样本可能更少：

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

## 提示词大小优化 {#prompt-size-optimization}

V2 提示词会带来显著的 token 开销。缩减策略如下：

### 1. 模板优化 {#1-template-optimization}

**优化前（未优化）**：

```
{{ Big Five explanation (200 tokens) }}
{{ Communication Style explanation (150 tokens) }}
{{ Linguistic Markers explanation (150 tokens) }}
{{ Cognitive Patterns explanation (150 tokens) }}
{{ Emotional Patterns explanation (150 tokens) }}
{{ Social Dynamics explanation (150 tokens) }}
Total: ~950 tokens overhead
```

**优化后**：

```
{{ Condensed V2 framework (200 tokens) }}
{{ Only present dimensions (varies) }}
Total: ~200-500 tokens overhead
```

### 2. 选择性维度加载 {#2-selective-dimension-loading}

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

### 3. 懒构建提示词 {#3-lazy-prompt-building}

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

## LLM API 优化 {#llm-api-optimization}

### 服务商选择 {#provider-selection}

| 服务商 | 速度 | 质量 | 成本 | 建议 |
|----------|-------|---------|------|----------------|
| Anthropic Claude | 快 | 高 | 中 | **首选** |
| OpenAI GPT-4 | 中 | 高 | 高 | 备选 |
| OpenAI GPT-3.5 | 快 | 中 | 低 | 测试用 |
| 本地 Llama | 不定 | 中 | 低 | 实验性 |

### 并行提取 {#parallel-extraction}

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

**加速比**：与串行相比，并行提取可将总耗时缩短约 50%。

### 多用户批处理 {#batching-for-multiple-users}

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

**收益**：
- 一次 API 调用处理多个用户
- 批处理降低延迟
- 每用户成本更低

---

## 监控与告警 {#monitoring-and-alerting}

### 需要追踪的指标 {#metrics-to-track}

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

### 告警阈值 {#alert-thresholds}

| 指标 | 警告 | 严重 | 动作 |
|--------|---------|----------|--------|
| V2 开销 | > 500ms | > 2000ms | 排查瓶颈 |
| 内存开销 | > 50MB | > 100MB | 检查泄漏 |
| 提示词大小 | > 1500 tokens | > 2500 tokens | 优化模板 |
| LLM 失败率 | > 5% | > 10% | 检查 API 状态 |
| 缓存命中率 | < 20% | < 10% | 复查缓存策略 |

---

## 性能测试 {#performance-testing}

### 基准测试套件 {#benchmark-suite}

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

### 负载测试 {#load-testing}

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

## 优化路线图 {#optimization-roadmap}

### 阶段 1：立即执行（第 1-2 周） {#phase-1}

- [ ] 实现并行 V2 提取
- [ ] 增加提示词缓存
- [ ] 优化语言标记的正则模式
- [ ] 增加性能监控

### 阶段 2：短期（第 1 个月） {#phase-2}

- [ ] 实现选择性维度加载
- [ ] 增加结果缓存层
- [ ] 优化提示词模板
- [ ] 实现批量提取

### 阶段 3：中期（第 2-3 个月） {#phase-3}

- [ ] 实现流式提取
- [ ] 增加 V2 增量更新
- [ ] 实现差分提取（仅针对变化的维度）
- [ ] 探索本地 LLM 方案

### 阶段 4：长期（第 4 个月起） {#phase-4}

- [ ] 为 V2 维度实现预训练模型
- [ ] 增加边缘计算支持
- [ ] 实现分布式提取
- [ ] 针对特定 LLM 服务商优化

---

## 性能与质量的权衡 {#performance-vs-quality-trade-offs}

### 保守模式（快速） {#conservative-mode-fast}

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

### 平衡模式（默认） {#balanced-mode-default}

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

### 深度模式（高质量） {#thorough-mode-high-quality}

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

## 总结 {#summary}

| 方面 | 目标 | 状态 |
|--------|---------|--------|
| **提取开销** | < 15% | ⬜ 待验证 |
| **内存开销** | < 50MB | ⬜ 待验证 |
| **提示词 token 开销** | < 500 | ⬜ 待验证 |
| **语言标记速度** | 10k 词 < 50ms | ⬜ 待验证 |
| **缓存命中率** | > 30% | ⬜ 待验证 |

**后续步骤**：
1. 实现性能监控
2. 运行基准测试套件
3. 识别瓶颈
4. 优化热点路径
5. 记录实际与预期性能的差异

---

**文档负责人**：Idiomark 性能团队
**审查周期**：每周
**最后更新**：2026-02-11
