# Idiomark V2 성능 및 벤치마크

**버전**: 1.0.0 | **마지막 업데이트**: 2026-02-11 | **상태**: 활성

---

## 요약

이 문서는 Idiomark V2 기능의 성능 기대치, 벤치마크, 최적화 전략을 정의합니다. V2는 측정 가능한 계산 오버헤드가 있는 심리언어학적 분석을 추가합니다.

**핵심 원칙**: V2는 사용자 경험에 큰 영향을 주어서는 안 됩니다. 성능 예산이 V2를 실용적으로 유지하도록 보장합니다.

---

## 성능 예산

### 추출 성능

| 작업 | V1 베이스라인 | V1 + V2 | 오버헤드 | 예산 |
|------------|---------------|-----------|----------|--------|
| 소규모 추출 (500단어) | 약 3초 | 약 3.2초 | +200ms | 500ms 미만 |
| 중규모 추출 (2,000단어) | 약 8초 | 약 8.5초 | +500ms | 1초 미만 |
| 대규모 추출 (10,000단어) | 약 35초 | 약 37초 | +2초 | 5초 미만 |

### 메모리 사용량

| 작업 | V1 베이스라인 | V1 + V2 | 오버헤드 | 예산 |
|------------|---------------|-----------|----------|--------|
| 추출 (유휴) | 약 50MB | 약 60MB | +10MB | 50MB 미만 |
| 추출 (피크) | 약 150MB | 약 180MB | +30MB | 100MB 미만 |
| 리더 (로드됨) | 약 5MB | 약 8MB | +3MB | 10MB 미만 |

### 프롬프트 빌딩

| 작업 | V1 베이스라인 | V1 + V2 | 오버헤드 | 예산 |
|------------|---------------|-----------|----------|--------|
| 프롬프트 빌드 | 1ms 미만 | 5ms 미만 | +4ms | 10ms 미만 |
| 프롬프트 크기 | 약 800 토큰 | 약 1200 토큰 | +400 토큰 | 500 토큰 미만 |

---

## 구성 요소 벤치마크

### 1. 언어 마커 분석

룰 기반이므로(LLM 없음) 매우 빨라야 합니다:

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

**벤치마크 결과 (목표)**:

| 입력 크기 | 소요 시간 | 메모리 | 처리량 |
|------------|----------|---------|------------|
| 100단어 | 1ms 미만 | 1MB 미만 | 초당 100k단어 이상 |
| 1,000단어 | 5ms 미만 | 2MB 미만 | 초당 200k단어 이상 |
| 10,000단어 | 50ms 미만 | 5MB 미만 | 초당 200k단어 이상 |

### 2. Big Five 추출 (LLM 기반)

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

**최적화 전략**:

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

### 3. 커뮤니케이션 스타일 추출 (LLM 기반)

Big Five와 유사하지만 더 적은 샘플이 필요할 수 있음:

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

## 프롬프트 크기 최적화

V2 프롬프트는 상당한 토큰 오버헤드를 추가합니다. 최소화 전략:

### 1. 템플릿 최적화

**이전 (최적화 전)**:

```
{{ Big Five explanation (200 tokens) }}
{{ Communication Style explanation (150 tokens) }}
{{ Linguistic Markers explanation (150 tokens) }}
{{ Cognitive Patterns explanation (150 tokens) }}
{{ Emotional Patterns explanation (150 tokens) }}
{{ Social Dynamics explanation (150 tokens) }}
Total: ~950 tokens overhead
```

**이후 (최적화 후)**:

```
{{ Condensed V2 framework (200 tokens) }}
{{ Only present dimensions (varies) }}
Total: ~200-500 tokens overhead
```

### 2. 선택적 차원 로딩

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

### 3. 레이지 프롬프트 빌딩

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

## LLM API 최적화

### 제공자 선택

| 제공자 | 속도 | 품질 | 비용 | 권장 |
|----------|-------|---------|------|----------------|
| Anthropic Claude | 빠름 | 높음 | 중간 | **1차** |
| OpenAI GPT-4 | 중간 | 높음 | 높음 | 2차 |
| OpenAI GPT-3.5 | 빠름 | 중간 | 낮음 | 테스팅 |
| Local Llama | 가변 | 중간 | 낮음 | 실험적 |

### 병렬 추출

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

**속도 향상**: 병렬 추출은 순차 방식 대비 총 시간을 약 50% 줄입니다.

### 여러 사용자를 위한 배칭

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

**이점**:
- 여러 사용자를 위한 단일 API 호출
- 배칭을 통한 지연 감소
- 사용자당 더 낮은 비용

---

## 모니터링 및 알림

### 추적할 메트릭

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

### 알림 임계값

| 메트릭 | 경고 | 크리티컬 | 조치 |
|--------|---------|----------|--------|
| V2 오버헤드 | 500ms 초과 | 2000ms 초과 | 병목 조사 |
| 메모리 오버헤드 | 50MB 초과 | 100MB 초과 | 누수 확인 |
| 프롬프트 크기 | 1500 토큰 초과 | 2500 토큰 초과 | 템플릿 최적화 |
| LLM 실패 | 5% 초과 | 10% 초과 | API 상태 확인 |
| 캐시 히트율 | 20% 미만 | 10% 미만 | 캐시 전략 검토 |

---

## 성능 테스팅

### 벤치마크 스위트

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

### 부하 테스트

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

## 최적화 로드맵

### 1단계: 즉시 (1-2주차)

- [ ] 병렬 V2 추출 구현
- [ ] 프롬프트 캐싱 추가
- [ ] 언어 마커 정규식 패턴 최적화
- [ ] 성능 모니터링 추가

### 2단계: 단기 (1개월차)

- [ ] 선택적 차원 로딩 구현
- [ ] 결과 캐싱 계층 추가
- [ ] 프롬프트 템플릿 최적화
- [ ] 배치 추출 구현

### 3단계: 중기 (2-3개월차)

- [ ] 스트리밍 추출 구현
- [ ] 점진적 V2 업데이트 추가
- [ ] 차등 추출 구현 (변경된 차원만)
- [ ] 로컬 LLM 옵션 탐색

### 4단계: 장기 (4개월차 이상)

- [ ] V2 차원을 위한 사전 학습 모델 구현
- [ ] 엣지 컴퓨팅 지원 추가
- [ ] 분산 추출 구현
- [ ] 특정 LLM 제공자에 맞춘 최적화

---

## 성능 대 품질 트레이드오프

### 보수적 모드 (빠름)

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

### 균형 모드 (기본)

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

### 정밀 모드 (고품질)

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

## 요약

| 측면 | 목표 | 상태 |
|--------|---------|--------|
| **추출 오버헤드** | 15% 미만 | ⬜ 검증 예정 |
| **메모리 오버헤드** | 50MB 미만 | ⬜ 검증 예정 |
| **프롬프트 토큰 오버헤드** | 500 미만 | ⬜ 검증 예정 |
| **언어 마커 속도** | 10k 단어 50ms 미만 | ⬜ 검증 예정 |
| **캐시 히트율** | 30% 초과 | ⬜ 검증 예정 |

**다음 단계**:
1. 성능 모니터링 구현
2. 벤치마크 스위트 실행
3. 병목 지점 식별
4. 핫 패스 최적화
5. 실제 vs 예상 성능 문서화

---

**문서 소유자**: Idiomark 성능 팀
**리뷰 주기**: 주간
**마지막 업데이트**: 2026-02-11
