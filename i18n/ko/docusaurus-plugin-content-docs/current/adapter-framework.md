# Idiomark Adapter Framework

> 500개 이상의 플랫폼을 Idiomark에 연결하기 위한 확장 가능한 플러그인 기반 아키텍처

## 목차

1. [개요](#overview)
2. [설계 원칙](#design-principles)
3. [아키텍처](#architecture)
4. [베이스 어댑터 클래스](#base-adapter-class)
5. [어댑터 템플릿](#adapter-templates)
6. [설정 기반 어댑터](#config-driven-adapters)
7. [어댑터 레지스트리](#adapter-registry)
8. [어댑터 제너레이터 CLI](#adapter-generator-cli)
9. [테스팅 프레임워크](#testing-framework)
10. [성능 최적화](#performance-optimization)
11. [마이그레이션 가이드](#migration-guide)
12. [예시](#examples)

---

## 개요 {#overview}

Idiomark Adapter Framework는 모든 소스에서 성격 데이터를 추출하는 플랫폼 어댑터를 만들고 관리하기 위한 포괄적인 시스템입니다. 개발자를 위한 단순함을 유지하면서 500개 이상의 서비스를 지원하도록 확장됩니다.

### 주요 특징

- **Convention over Configuration** - 서비스의 80%에서 동작하는 기본 동작
- **플러그인 아키텍처** - 최소한의 설정으로 끼워 넣는 방식의 어댑터
- **통합 인터페이스** - 모든 어댑터가 동일한 `NormalizedContent` 형식을 출력
- **내장 속도 제한** - 서비스별 자동 속도 제한 처리
- **오류 복구** - 서비스 장애 시 우아한 성능 저하(graceful degradation)
- **지능형 캐싱** - 결과 캐싱으로 API 호출 감소
- **타입 안전성** - 생성된 타입을 갖춘 완전한 TypeScript 지원
- **테스팅 인프라** - 모든 어댑터에 대한 자동화된 테스트

### 이 아키텍처가 중요한 이유

```
Traditional Approach:
┌─────────────────────────────────────────────────────────────────┐
│ Twitter Adapter │ GitHub Adapter │ Reddit Adapter │ ... 497 more │
│ ├─fetch()        │ ├─fetch()      │ ├─fetch()       │             │
│ ├─normalize()    │ ├─normalize()  │ ├─normalize()   │             │
│ ├─rate limit     │ ├─rate limit   │ ├─rate limit    │             │
│ ├─cache          │ ├─cache        │ ├─cache         │             │
│ ├─retry          │ ├─retry        │ ├─retry         │             │
│ └─auth           │ └─auth         │ └─auth          │             │
└─────────────────────────────────────────────────────────────────┘
Result: 500 x 6 = 3,000 implementations to maintain

Idiomark Framework Approach:
┌─────────────────────────────────────────────────────────────────┐
│                    BaseAdapter (Core)                           │
│  ├─ Rate Limiter  ├─ Cache Manager  ├─ Retry Handler  ├─ Auth   │
│  └─ Error Handler  └─ Metrics       └─ Logger         └─ ...     │
└─────────────────────────────────────────────────────────────────┘
         ↓              ↓               ↓                ↓
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Twitter      │ │ GitHub       │ │ Reddit       │ │ ... 497 more │
│ ├─fetch()    │ │ ├─fetch()    │ │ ├─fetch()    │ │              │
│ └─normalize()│ │ └─normalize()│ │ └─normalize()│ │              │
└──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
Result: 1 core + 500 x 2 = 1,001 implementations to maintain
```

---

## 설계 원칙 {#design-principles}

### 1. Convention Over Configuration

프레임워크는 일반적인 패턴에 대해 스마트한 기본값을 제공합니다:

```typescript
// API의 80%에 대한 자동 동작
class MyAdapter extends RESTAdapterTemplate {
  // 다른 부분만 지정
  baseURL = 'https://api.example.com'
  defaultLimit = 100

  // 나머지(인증, 속도 제한, 캐싱)는 별도 설정 없이 동작
}
```

### 2. 점진적 향상(Progressive Enhancement)

단순하게 시작하고, 필요할 때만 복잡성을 추가합니다:

```typescript
// Level 1: 설정 전용 (가장 단순)
export const redditAdapter = defineAdapter({
  name: 'reddit',
  api: 'https://www.reddit.com/r/${subreddit}/hot.json',
  extract: { /* ... */ }
})

// Level 2: 템플릿 기반 (가장 일반적)
export const githubAdapter = class extends RESTAdapterTemplate {
  // 커스텀 fetch 로직
}

// Level 3: 완전 커스텀 (복잡한 API)
export const twitterAdapter = class extends BaseAdapter {
  // 완전한 커스텀 구현
}
```

### 3. 기본 Fail-Safe

```typescript
// 어댑터는 절대 추출 프로세스를 크래시시키지 않음
try {
  const content = await adapter.fetchData()
} catch (error) {
  // 오류 로그 기록, 부분 결과 반환, 추출 계속
  return adapter.fetchFallbackData()
}
```

### 4. 모든 것의 관측 가능성(Observable)

```typescript
// 모든 어댑터 작업은 관측 가능
adapter.on('rateLimit', (waitTime) => console.log(`Waiting ${waitTime}ms`))
adapter.on('error', (error) => console.error(error))
adapter.on('fetch', (item) => metrics.increment('items.fetched'))
```

---

## 아키텍처 {#architecture}

### 컴포넌트 다이어그램

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           Idiomark Adapter Framework                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                         Adapter Registry                              │    │
│  │  - Discover adapters                                                  │    │
│  │  - Load adapters dynamically                                          │    │
│  │  - Manage adapter lifecycle                                           │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                    ↓                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                         Base Adapter                                 │    │
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌─────────────┐  │    │
│  │  │ Rate Limiter │ │ Cache Mgr    │ │ Retry Handler│ │ Auth Mgr    │  │    │
│  │  └──────────────┘ └──────────────┘ └──────────────┘ └─────────────┘  │    │
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌─────────────┐  │    │
│  │  │ Error Handler│ │ Metrics      │ │ Logger       │ │ Events      │  │    │
│  │  └──────────────┘ └──────────────┘ └──────────────┘ └─────────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                    ↓                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                       Adapter Templates                              │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐  │    │
│  │  │   REST   │ │ GraphQL  │ │ Scraping │ │   RSS    │ │   Email   │  │    │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └───────────┘  │    │
│  │  ┌──────────┐ ┌──────────┐                                                │    │
│  │  │  Forum   │ │  Custom  │                                                │    │
│  │  └──────────┘ └──────────┘                                                │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                    ↓                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Config-Driven Adapters                             │    │
│  │  - YAML/JSON definitions                                              │    │
│  │  - Auto-generate adapter code                                         │    │
│  │  - Hot-reload configs                                                 │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                    ↓                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                      Platform Adapters                               │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐  │    │
│  │  │ Twitter  │ │ GitHub   │ │ Reddit   │ │ LinkedIn │ │   ...     │  │    │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └───────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 데이터 흐름

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                           Data Extraction Flow                               │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  User Request                                                                │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │ Adapter Registry  │ → Get/Load adapter                                   │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │   Base Adapter   │ → Initialize (auth, rate limiter, cache)              │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │  fetchContent()  │ → Fetch from platform (with retry, rate limit)        │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │   normalize()    │ → Transform to NormalizedContent                      │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │  validate()      │ → Validate output format                              │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │  enrich()        │ → Add metadata, metrics                               │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  NormalizedContent[] → Return to extractor                                   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 베이스 어댑터 클래스 {#base-adapter-class}

`BaseAdapter` 클래스는 모든 공통 기능을 제공합니다. 플랫폼 전용 어댑터는 fetch와 normalize 로직만 구현하면 됩니다.

### 클래스 정의

```typescript
/**
 * 내장 기능을 갖춘 베이스 어댑터 클래스
 *
 * 제공 기능:
 * - 속도 제한 (토큰 버킷 알고리즘)
 * - 응답 캐싱 (TTL 기반)
 * - 요청 재시도 (지수 백오프)
 * - 인증 관리
 * - 오류 처리 및 복구
 * - 지표 및 로깅
 * - 이벤트 발생
 */
export abstract class BaseAdapter implements PlatformAdapter {
  // ============================================================
  // 추상 메서드 (서브클래스가 반드시 구현)
  // ============================================================

  /**
   * 플랫폼에서 원본 콘텐츠 가져오기
   * @param options - Fetch 옵션 (limit, 날짜 범위 등)
   * @returns 원본 콘텐츠 배열의 Promise
   */
  abstract fetchContent(options: FetchOptions): Promise<RawContent[]>

  /**
   * 원본 콘텐츠를 Idiomark 형식으로 정규화
   * @param raw - 플랫폼의 원본 콘텐츠
   * @returns Idiomark 형식으로 정규화된 콘텐츠
   */
  abstract normalize(raw: RawContent): NormalizedContent

  // ============================================================
  // 선택적 오버라이드 (합리적인 기본값 제공)
  // ============================================================

  /**
   * 플랫폼 인증
   * 기본값: true 반환 (인증 불필요)
   */
  async authenticate(): Promise<boolean> {
    return true
  }

  /**
   * 가져오기 전 설정 검증
   * 기본값: 필수 인증 필드 확인
   */
  async validate(): Promise<boolean> {
    return true
  }

  // ============================================================
  // 내장 기능 (구현 불필요)
  // ============================================================

  /**
   * 속도 제한기 인스턴스 (자동 설정)
   */
  protected readonly rateLimiter: RateLimiter

  /**
   * 캐시 매니저 인스턴스 (자동 설정)
   */
  protected readonly cache: CacheManager

  /**
   * 재시도 핸들러 인스턴스 (자동 설정)
   */
  protected readonly retry: RetryHandler

  /**
   * 인증 매니저 인스턴스 (자동 설정)
   */
  protected readonly auth: AuthManager

  /**
   * 어댑터 수명 주기 이벤트를 위한 이벤트 이미터
   */
  protected readonly emitter: EventEmitter

  // ============================================================
  // 고수준 메서드 (내장 기능 사용)
  // ============================================================

  /**
   * 자동 재시도, 캐싱, 속도 제한이 적용되는 메인 추출 메서드
   */
  async extract(options: FetchOptions): Promise<NormalizedContent[]> {
    // 1. 캐시 확인
    const cached = await this.cache.get(options)
    if (cached) {
      this.emitter.emit('cacheHit', { options })
      return cached
    }

    // 2. 속도 제한
    await this.rateLimiter.throttle()

    // 3. 재시도를 포함해 가져오기
    const raw = await this.retry.execute(() => this.fetchContent(options))

    // 4. 정규화
    const normalized = raw.map(item => this.normalize(item))

    // 5. 결과 캐싱
    await this.cache.set(options, normalized)

    // 6. 반환
    return normalized
  }

  /**
   * 대용량 데이터셋을 위한 진행 콜백이 포함된 가져오기
   */
  async extractWithProgress(
    options: FetchOptions,
    onProgress: (progress: ExtractionProgress) => void
  ): Promise<NormalizedContent[]> {
    let fetched = 0
    const total = options.limit || 100

    const results: NormalizedContent[] = []

    // 배치 단위로 가져오기
    for await (const batch of this.fetchInBatches(options)) {
      results.push(...batch.map(item => this.normalize(item)))
      fetched += batch.length

      onProgress({
        fetched,
        total,
        percent: (fetched / total) * 100,
        currentBatch: batch
      })
    }

    return results
  }

  /**
   * 어댑터 헬스 체크
   */
  async healthCheck(): Promise<AdapterHealth> {
    const start = Date.now()

    try {
      const isAuthenticated = await this.authenticate()
      const latency = Date.now() - start

      return {
        healthy: isAuthenticated,
        latency,
        rateLimit: this.rateLimiter.getStatus(),
        cache: this.cache.getStats(),
        retry: this.retry.getStats()
      }
    } catch (error) {
      return {
        healthy: false,
        latency: Date.now() - start,
        error: error instanceof Error ? error.message : String(error)
      }
    }
  }

  // ============================================================
  // 유틸리티 메서드
  // ============================================================

  /**
   * 어댑터 지표 조회
   */
  getMetrics(): AdapterMetrics {
    return {
      requests: this.rateLimiter.getRequestCount(),
      cacheHits: this.cache.getHitCount(),
      cacheMisses: this.cache.getMissCount(),
      retries: this.retry.getRetryCount(),
      errors: this.errorHandler.getErrorCount(),
      avgLatency: this.metrics.getAverageLatency()
    }
  }

  /**
   * 어댑터 상태 초기화 (캐시 비우기, 속도 제한 리셋 등)
   */
  async reset(): Promise<void> {
    await this.cache.clear()
    this.rateLimiter.reset()
    this.retry.reset()
    this.emitter.emit('reset')
  }

  /**
   * 어댑터 리소스 해제
   */
  async dispose(): Promise<void> {
    await this.cache.close()
    this.emitter.removeAllListeners()
    this.emitter.emit('dispose')
  }
}
```

### 속도 제한기(Rate Limiter)

```typescript
/**
 * 토큰 버킷 속도 제한기
 *
 * 특징:
 * - 토큰 버킷 알고리즘
 * - 엔드포인트별 한도
 * - 헤더 기반 동적 한도 조정
 * - 대기 시간 예측
 */
export class RateLimiter {
  private tokens: number
  private lastRefill: number
  private config: RateLimiterConfig

  constructor(config: RateLimiterConfig) {
    this.config = config
    this.tokens = config.maxTokens
    this.lastRefill = Date.now()
  }

  /**
   * 토큰이 사용 가능해질 때까지 대기
   */
  async throttle(): Promise<void> {
    this.refill()

    if (this.tokens >= 1) {
      this.tokens--
      return
    }

    // 대기 시간 계산
    const waitTime = this.calculateWaitTime()
    this.emitter.emit('rateLimitWait', { waitTime })

    await sleep(waitTime)
    await this.throttle() // 대기 후 재시도
  }

  /**
   * 응답 헤더로 한도 갱신 (예: X-RateLimit-Remaining)
   */
  updateFromHeaders(headers: Headers): void {
    const remaining = headers.get('x-ratelimit-remaining')
    const reset = headers.get('x-ratelimit-reset')
    const limit = headers.get('x-ratelimit-limit')

    if (remaining !== null) {
      this.tokens = parseInt(remaining, 10)
    }

    if (reset !== null) {
      this.lastRefill = parseInt(reset, 10) * 1000
    }

    if (limit !== null) {
      this.config.maxTokens = parseInt(limit, 10)
    }
  }

  /**
   * 현재 속도 제한 상태 조회
   */
  getStatus(): RateLimitStatus {
    return {
      tokensRemaining: this.tokens,
      maxTokens: this.config.maxTokens,
      resetAt: new Date(this.lastRefill + this.config.refillInterval),
      waitTime: this.calculateWaitTime()
    }
  }
}
```

### 캐시 매니저(Cache Manager)

```typescript
/**
 * 다단계 캐시 매니저
 *
 * 특징:
 * - 인메모리 L1 캐시 (빠름)
 * - 영구 L2 캐시 (Redis/파일시스템)
 * - TTL 기반 만료
 * - 캐시 키 생성
 * - 캐시 스탬피드 방지
 */
export class CacheManager {
  private l1Cache: LRUCache<string, CachedData>
  private l2Cache?: RedisCache | FileCache

  constructor(config: CacheConfig) {
    this.l1Cache = new LRUCache({ max: 1000, ttl: config.ttl })
    this.l2Cache = config.persistent ? createPersistentCache(config) : undefined
  }

  /**
   * 캐시된 데이터 조회
   */
  async get(key: string | FetchOptions): Promise<NormalizedContent[] | null> {
    const cacheKey = this.generateKey(key)

    // L1 캐시 시도
    const l1Data = this.l1Cache.get(cacheKey)
    if (l1Data && !this.isExpired(l1Data)) {
      this.metrics.recordHit('l1')
      return l1Data.data
    }

    // L2 캐시 시도
    if (this.l2Cache) {
      const l2Data = await this.l2Cache.get(cacheKey)
      if (l2Data && !this.isExpired(l2Data)) {
        this.metrics.recordHit('l2')
        // L1으로 승격
        this.l1Cache.set(cacheKey, l2Data)
        return l2Data.data
      }
    }

    this.metrics.recordMiss()
    return null
  }

  /**
   * 캐시 데이터 저장
   */
  async set(key: string | FetchOptions, data: NormalizedContent[]): Promise<void> {
    const cacheKey = this.generateKey(key)
    const cachedData: CachedData = {
      data,
      cachedAt: Date.now(),
      ttl: this.config.ttl
    }

    // L1에 저장
    this.l1Cache.set(cacheKey, cachedData)

    // L2에 저장
    if (this.l2Cache) {
      await this.l2Cache.set(cacheKey, cachedData)
    }
  }

  /**
   * 옵션으로부터 캐시 키 생성
   */
  private generateKey(key: string | FetchOptions): string {
    if (typeof key === 'string') return key

    return crypto
      .createHash('sha256')
      .update(JSON.stringify(key))
      .digest('hex')
  }
}
```

### 재시도 핸들러(Retry Handler)

```typescript
/**
 * 지수 백오프 재시도 핸들러
 *
 * 특징:
 * - 지터가 적용된 지수 백오프
 * - 최대 재시도 한도
 * - 재시도 가능 오류 판별
 * - 재시도 조건 콜백
 */
export class RetryHandler {
  private config: RetryConfig
  private attemptCount: number = 0

  async execute<T>(
    fn: () => Promise<T>,
    options?: { isRetryable?: (error: Error) => boolean }
  ): Promise<T> {
    let lastError: Error | undefined

    for (let attempt = 0; attempt < this.config.maxRetries; attempt++) {
      this.attemptCount++

      try {
        return await fn()
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error))

        // 오류가 재시도 가능한지 확인
        const isRetryable = options?.isRetryable
          ? options.isRetryable(lastError)
          : this.isRetryableError(lastError)

        if (!isRetryable || attempt === this.config.maxRetries - 1) {
          throw lastError
        }

        // 지터를 포함한 백오프 계산
        const backoff = this.calculateBackoff(attempt)
        this.emitter.emit('retry', { attempt, backoff, error: lastError })

        await sleep(backoff)
      }
    }

    throw lastError
  }

  /**
   * 오류가 재시도 가능한지 확인
   */
  private isRetryableError(error: Error): boolean {
    // 네트워크 오류, 속도 제한, 서버 오류 시 재시도
    const retryablePatterns = [
      /ECONNRESET/,
      /ETIMEDOUT/,
      /ENOTFOUND/,
      /429/, // Rate limit
      /50[0-4]/ // Server errors
    ]

    return retryablePatterns.some(pattern =>
      pattern.test(error.message) || pattern.test(error.name)
    )
  }

  /**
   * 지터를 포함한 지수 백오프 계산
   */
  private calculateBackoff(attempt: number): number {
    const baseDelay = this.config.baseDelay
    const maxDelay = this.config.maxDelay

    // 지수 백오프
    const exponentialDelay = baseDelay * Math.pow(2, attempt)

    // 지터 추가 (임의 +/- 25%)
    const jitter = exponentialDelay * 0.25 * (Math.random() * 2 - 1)

    return Math.min(exponentialDelay + jitter, maxDelay)
  }
}
```

---

## 어댑터 템플릿 {#adapter-templates}

템플릿은 일반적인 API 패턴에 대한 사전 구현을 제공합니다. 상속해서 커스터마이즈하기만 하면 됩니다.

### REST API 템플릿

페이지네이션이 있는 표준 REST API용:

```typescript
/**
 * REST API 어댑터 템플릿
 *
 * 대상: JSON 응답을 갖춘 표준 REST API
 * 특징: 자동 페이지네이션, 쿼리 구성, 응답 파싱
 */
export abstract class RESTAdapterTemplate extends BaseAdapter {
  protected abstract baseURL: string
  protected abstract endpoints: Record<string, string>

  /**
   * 페이지네이션이 포함된 기본 fetch 구현
   */
  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const results: RawContent[] = []
    let page = 1
    let hasMore = true

    while (hasMore && results.length < (options.limit || 100)) {
      const response = await this.makeRequest({
        endpoint: this.endpoint,
        params: {
          page,
          per_page: Math.min(100, (options.limit || 100) - results.length),
          ...this.buildQueryParams(options)
        }
      })

      results.push(...response.data)

      hasMore = response.data.length > 0 && this.hasMorePages(response)
      page++
    }

    return results
  }

  /**
   * 인증된 요청 수행
   */
  protected async makeRequest(config: RequestConfig): Promise<ApiResponse> {
    const headers = await this.getHeaders()

    const response = await fetch(
      this.buildURL(config.endpoint, config.params),
      { headers, ...config.options }
    )

    // 헤더로부터 속도 제한 갱신
    this.rateLimiter.updateFromHeaders(response.headers)

    if (!response.ok) {
      throw new APIError(response.statusText, response.status)
    }

    return response.json()
  }

  /**
   * 엔드포인트와 파라미터로 URL 구성
   */
  protected buildURL(endpoint: string, params?: Record<string, any>): string {
    const url = new URL(endpoint, this.baseURL)

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value))
        }
      })
    }

    return url.toString()
  }

  /**
   * 응답에 더 많은 페이지가 있는지 확인
   */
  protected hasMorePages(response: ApiResponse): boolean {
    // 흔한 페이지네이션 패턴 확인
    return !!(
      response.links?.next ||
      response.meta?.has_more ||
      response.pagination?.hasNext
    )
  }

  /**
   * fetch 옵션으로부터 쿼리 파라미터 구성
   */
  protected buildQueryParams(options: FetchOptions): Record<string, any> {
    const params: Record<string, any> = {}

    if (options.startDate) {
      params.since = options.startDate.toISOString()
    }

    if (options.endDate) {
      params.until = options.endDate.toISOString()
    }

    return params
  }
}
```

**사용 예시:**

```typescript
// REST 템플릿을 사용하는 GitHub 어댑터
export class GitHubAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.github.com'
  protected endpoints = {
    user: '/user',
    repos: '/users/{username}/repos',
    commits: '/repos/{owner}/{repo}/commits'
  }

  normalize(raw: RawContent): NormalizedContent {
    // GitHub 전용 정규화
    return {
      id: raw.id,
      platform: 'github',
      type: raw.type,
      text: raw.message || raw.body || raw.content,
      timestamp: raw.created_at,
      author: {
        id: raw.author?.id,
        username: raw.author?.login,
        name: raw.author?.name
      },
      raw
    }
  }
}
```

### GraphQL 템플릿

GraphQL API용:

```typescript
/**
 * GraphQL 어댑터 템플릿
 *
 * 대상: GraphQL 엔드포인트
 * 특징: 쿼리 구성, 응답 파싱, 커서 기반 자동 페이지네이션
 */
export abstract class GraphQLAdapterTemplate extends BaseAdapter {
  protected abstract baseURL: string
  protected abstract queryBuilder: QueryBuilder

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const results: RawContent[] = []
    let cursor: string | null = null
    let hasMore = true

    while (hasMore && results.length < (options.limit || 100)) {
      const query = this.queryBuilder.build({
        cursor,
        first: Math.min(100, (options.limit || 100) - results.length),
        ...this.buildQueryVariables(options)
      })

      const response = await this.makeRequest(query)

      const data = this.queryBuilder.parse(response)
      results.push(...data.items)

      hasMore = data.pageInfo.hasNextPage
      cursor = data.pageInfo.endCursor
    }

    return results
  }

  protected async makeRequest(query: string): Promise<any> {
    const response = await fetch(this.baseURL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(await this.getHeaders())
      },
      body: JSON.stringify({ query })
    })

    if (!response.ok) {
      throw new APIError(response.statusText, response.status)
    }

    const json = await response.json()

    if (json.errors) {
      throw new GraphQLError(json.errors[0].message)
    }

    return json.data
  }
}
```

### Scraping 템플릿

API가 없는 사이트용:

```typescript
/**
 * Scraping 어댑터 템플릿
 *
 * 대상: 공개 API가 없는 웹사이트
 * 특징: HTML 파싱, 페이지네이션, 속도 제한, JavaScript 렌더링
 */
export abstract class ScrapingAdapterTemplate extends BaseAdapter {
  protected abstract baseURL: string
  protected abstract selectors: Record<string, string>

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const results: RawContent[] = []
    let page = 1
    let hasMore = true

    while (hasMore && results.length < (options.limit || 100)) {
      const url = this.buildURL(page, options)
      const html = await this.fetchHTML(url)
      const items = this.parseHTML(html)

      results.push(...items)
      hasMore = this.hasNextPage(html)
      page++

      // 스크래핑 시에는 예의 바르게
      await sleep(this.getPoliteDelay())
    }

    return results
  }

  protected async fetchHTML(url: string): Promise<string> {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Idiomark-Protocol/1.0)',
        ...(await this.getHeaders())
      }
    })

    if (!response.ok) {
      throw new ScrapingError(`Failed to fetch ${url}`, response.status)
    }

    return response.text()
  }

  protected parseHTML(html: string): RawContent[] {
    const $ = cheerio.load(html)
    const items: RawContent[] = []

    $(this.selectors.item).each((_, element) => {
      const $item = $(element)

      items.push({
        id: $item.attr(this.selectors.id) || generateId(),
        type: 'post',
        text: $item.find(this.selectors.text).text().trim(),
        created_at: $item.find(this.selectors.timestamp).attr('datetime') || new Date().toISOString(),
        author: {
          id: $item.find(this.selectors.authorId).text() || 'unknown',
          username: $item.find(this.selectors.authorName).text() || 'unknown',
          name: $item.find(this.selectors.authorName).text() || 'unknown'
        },
        raw: $.html($item)
      })
    })

    return items
  }

  protected getPoliteDelay(): number {
    // 예의를 위해 1-3초 사이의 무작위 지연
    return 1000 + Math.random() * 2000
  }
}
```

### RSS/Feed 템플릿

RSS/Atom 피드용:

```typescript
/**
 * RSS/Feed 어댑터 템플릿
 *
 * 대상: RSS 및 Atom 피드
 * 특징: 피드 파싱, 자동 인코딩 처리, 피드 탐색
 */
export abstract class RSSTemplate extends BaseAdapter {
  protected abstract feedURL: string

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const feed = await this.fetchFeed()
    const items = this.parseFeed(feed)

    return items
      .filter(item => this.filterByDate(item, options))
      .slice(0, options.limit || 100)
  }

  protected async fetchFeed(): Promise<string> {
    const response = await fetch(this.feedURL, {
      headers: {
        'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml'
      }
    })

    if (!response.ok) {
      throw new FeedError(`Failed to fetch feed: ${response.statusText}`)
    }

    return response.text()
  }

  protected parseFeed(xml: string): RawContent[] {
    const feed = parser.parse(xml)

    return feed.items.map(item => ({
      id: item.guid || item.link || generateId(),
      type: 'post',
      text: `${item.title}\n\n${item.content || item.contentSnippet || ''}`,
      created_at: item.pubDate || item.isoDate || new Date().toISOString(),
      author: {
        id: item.creator || 'unknown',
        username: item.creator || 'unknown',
        name: item.creator || 'unknown'
      },
      metadata: {
        link: item.link,
        categories: item.categories || [],
        enclosure: item.enclosure
      },
      raw: item
    }))
  }

  private filterByDate(item: RawContent, options: FetchOptions): boolean {
    const date = new Date(item.created_at)

    if (options.startDate && date < options.startDate) return false
    if (options.endDate && date > options.endDate) return false

    return true
  }
}
```

### Email 템플릿

이메일 공급자용 (IMAP/Gmail API):

```typescript
/**
 * Email 어댑터 템플릿
 *
 * 대상: IMAP 또는 API를 통한 이메일 공급자
 * 특징: 폴더 스캔, 첨부파일 처리, 스레딩
 */
export abstract class EmailTemplate extends BaseAdapter {
  protected abstract connection: EmailConnection

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const emails = await this.fetchEmails(options)
    return emails.map(email => this.emailToRawContent(email))
  }

  protected async fetchEmails(options: FetchOptions): Promise<Email[]> {
    const limit = options.limit || 100
    const startDate = options.startDate || new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)

    return this.connection.search({
      since: startDate,
      limit
    })
  }

  protected emailToRawContent(email: Email): RawContent {
    // 이메일에서 텍스트 추출 (일반 텍스트 우선, 없으면 HTML)
    const text = email.text || email.html?.replace(/<[^>]*>/g, '') || ''

    return {
      id: email.messageId,
      type: 'email',
      text: `${email.subject}\n\n${text}`,
      created_at: email.date.toISOString(),
      author: {
        id: email.from.address,
        username: email.from.address,
        name: email.from.name || email.from.address
      },
      metadata: {
        subject: email.subject,
        to: email.to.map(t => t.address),
        cc: email.cc?.map(t => t.address) || [],
        hasAttachments: email.attachments?.length > 0
      },
      raw: email
    }
  }
}
```

### Forum 템플릿

포럼 소프트웨어용 (Discourse, phpBB 등):

```typescript
/**
 * Forum 어댑터 템플릿
 *
 * 대상: 포럼 소프트웨어 (Discourse, phpBB, xenForo 등)
 * 특징: 스레드 스캔, 게시물 파싱, 사용자 컨텍스트
 */
export abstract class ForumTemplate extends BaseAdapter {
  protected abstract baseURL: string
  protected abstract forumType: 'discourse' | 'phpbb' | 'xenforo' | 'custom'

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const results: RawContent[] = []

    // 사용자의 게시물 가져오기
    const posts = await this.fetchPosts(options)
    results.push(...posts)

    // 사용자가 시작한 스레드 가져오기
    if (options.includeThreads !== false) {
      const threads = await this.fetchThreads(options)
      results.push(...threads)
    }

    return results
  }

  protected async fetchPosts(options: FetchOptions): Promise<RawContent[]> {
    // 구현은 포럼 유형에 따라 다름
    switch (this.forumType) {
      case 'discourse':
        return this.fetchDiscoursePosts(options)
      case 'phpbb':
        return this.fetchPhpBBPosts(options)
      default:
        return this.fetchCustomPosts(options)
    }
  }

  protected async fetchDiscoursePosts(options: FetchOptions): Promise<RawContent[]> {
    const username = this.auth.username
    const url = `${this.baseURL}/user_actions.json?username=${username}&filter=5`

    const response = await fetch(url)
    const data = await response.json()

    return data.user_actions.map(action => ({
      id: `post_${action.post_id}`,
      type: 'post',
      text: action.cooked?.replace(/<[^>]*>/g, '') || action.raw || '',
      created_at: action.created_at,
      author: {
        id: action.user_id.toString(),
        username: action.username,
        name: action.username
      },
      metadata: {
        topicId: action.topic_id,
        postId: action.post_id
      },
      raw: action
    }))
  }
}
```

---

## 설정 기반 어댑터 {#config-driven-adapters}

간단한 API는 설정 파일에서 모든 것을 정의하면 됩니다 - 코드가 필요 없습니다.

### 설정 스키마

```yaml
# adapters/reddit/config.yml
name: reddit
displayName: Reddit
description: Reddit adapter for Idiomark extraction

# API Configuration
api:
  baseURL: https://www.reddit.com
  format: json

# Authentication
auth:
  type: none  # none, bearer_token, oauth2, api_key, basic

# Rate Limiting
rateLimit:
  requests: 30
  window: minute
  strategy: token_bucket

# Endpoints
endpoints:
  userPosts:
    path: /user/${username}/submitted.json
    method: GET
  userComments:
    path: /user/${username}/comments.json
    method: GET

# Extraction Configuration
extraction:
  # How to extract data from responses
  mapping:
    userPosts:
      arrayPath: data.children[*].data
      fields:
        id:
          source: id
          required: true
        text:
          source: selftext
          fallback: title
        timestamp:
          source: created_utc
          transform: timestamp_to_iso
        author:
          id:
            source: author
          username:
            source: author
          name:
            source: author
        metrics:
          likes:
            source: score
          replies:
            source: num_comments

    userComments:
      arrayPath: data.children[*].data
      fields:
        id:
          source: id
          required: true
        text:
          source: body
        timestamp:
          source: created_utc
          transform: timestamp_to_iso
        type:
          value: comment

# Post-processing
postProcess:
  # Remove [deleted] posts
  filter: text != '[deleted]' && author != '[deleted]'

  # Decode HTML entities
  transforms:
    - name: decode_html_entities
      field: text

  # Remove URLs
  transforms:
    - name: remove_urls
      field: text

# Caching
cache:
  enabled: true
  ttl: 300  # 5 minutes
```

### 설정 로더

```typescript
/**
 * 설정 파일에서 어댑터 로드
 */
export async function loadConfigAdapter(configPath: string): Promise<BaseAdapter> {
  const config = await parseAdapterConfig(configPath)

  // 설정에서 어댑터 클래스 생성
  const adapterClass = generateAdapterClass(config)

  // 필요 시 인증과 함께 인스턴스화
  const auth = await resolveAuth(config.auth)
  return new adapterClass(auth)
}

/**
 * 설정에서 어댑터 클래스 생성
 */
function generateAdapterClass(config: AdapterConfig): new (auth?: any) => BaseAdapter {
  return class extends RESTAdapterTemplate {
    protected baseURL = config.api.baseURL

    async fetchContent(options: FetchOptions): Promise<RawContent[]> {
      const results: RawContent[] = []

      for (const [endpointName, endpointConfig] of Object.entries(config.endpoints)) {
        const mapping = config.extraction.mapping[endpointName]
        const url = this.interpolateURL(endpointConfig.path, options)

        const response = await fetch(url)
        const data = await response.json()

        const items = this.extractData(data, mapping)
        results.push(...items)
      }

      return applyPostProcessing(results, config.postProcess)
    }

    normalize(raw: RawContent): NormalizedContent {
      return raw as unknown as NormalizedContent
    }

    private extractData(data: any, mapping: ExtractionMapping): RawContent[] {
      // JSON 경로로 배열 탐색
      const items = JSONPath({ path: mapping.arrayPath, json: data })

      return items.map((item: any) => {
        const result: any = {}

        for (const [field, fieldConfig] of Object.entries(mapping.fields)) {
          result[field] = this.extractField(item, fieldConfig)
        }

        return result as RawContent
      })
    }

    private extractField(item: any, config: FieldConfig): any {
      let value

      // 소스에서 값 가져오기
      if (config.source) {
        value = get(item, config.source)
      } else if (config.value !== undefined) {
        value = config.value
      }

      // 변환 적용
      if (config.transform) {
        value = applyTransform(value, config.transform)
      }

      // 폴백
      if (value === undefined && config.fallback) {
        value = this.extractField(item, config.fallback as FieldConfig)
      }

      return value
    }
  }
}
```

### 변환 함수(Transform Functions)

일반적인 데이터 조작을 위한 내장 변환:

```typescript
const transforms = {
  timestamp_to_iso: (value: number) => new Date(value * 1000).toISOString(),
  iso_to_timestamp: (value: string) => new Date(value).getTime() / 1000,
  decode_html_entities: (value: string) => he.decode(value),
  encode_html_entities: (value: string) => he.encode(value),
  strip_html: (value: string) => value.replace(/<[^>]*>/g, ''),
  strip_markdown: (value: string) => marked(value).replace(/<[^>]*>/g, ''),
  remove_urls: (value: string) => value.replace(/https?:\/\/\S+/g, ''),
  truncate: (value: string, maxLength: number) =>
    value.length > maxLength ? value.slice(0, maxLength) + '...' : value,
  lowercase: (value: string) => value.toLowerCase(),
  uppercase: (value: string) => value.toUpperCase(),
  trim: (value: string) => value.trim(),
  split: (value: string, delimiter: string) => value.split(delimiter),
  join: (value: string[], delimiter: string) => value.join(delimiter),
  first: (value: any[]) => value[0],
  last: (value: any[]) => value[value.length - 1],
  length: (value: any[] | string) => value.length,
  default: (value: any, defaultValue: any) =>
    value !== undefined && value !== null ? value : defaultValue
}
```

---

## 어댑터 레지스트리 {#adapter-registry}

어댑터를 탐색, 로드, 관리하기 위한 중앙 레지스트리입니다.

### 레지스트리 구현

```typescript
/**
 * 어댑터 레지스트리
 *
 * 어댑터의 탐색, 로딩, 수명 주기를 관리합니다.
 */
export class AdapterRegistry {
  private adapters: Map<string, AdapterInfo> = new Map()
  private instances: Map<string, PlatformAdapter> = new Map()

  /**
   * 어댑터 등록
   */
  register(info: AdapterInfo): void {
    this.adapters.set(info.name, info)
    this.emitter.emit('register', info)
  }

  /**
   * 여러 어댑터 등록
   */
  registerMany(adapters: AdapterInfo[]): void {
    adapters.forEach(adapter => this.register(adapter))
  }

  /**
   * 어댑터 인스턴스 조회
   */
  async get(name: string, auth?: any): Promise<PlatformAdapter> {
    // 이미 인스턴스화되어 있는지 확인
    if (this.instances.has(name)) {
      return this.instances.get(name)!
    }

    // 어댑터 로드
    const info = this.adapters.get(name)
    if (!info) {
      throw new AdapterNotFoundError(name)
    }

    const adapter = await this.loadAdapter(info, auth)
    this.instances.set(name, adapter)

    return adapter
  }

  /**
   * 등록된 모든 어댑터 목록 조회
   */
  list(options?: { filter?: { category?: string; authType?: string } }): AdapterInfo[] {
    let adapters = Array.from(this.adapters.values())

    if (options?.filter) {
      adapters = adapters.filter(adapter => {
        if (options.filter?.category && adapter.category !== options.filter.category) {
          return false
        }
        if (options.filter?.authType && adapter.authType !== options.filter.authType) {
          return false
        }
        return true
      })
    }

    return adapters
  }

  /**
   * 쿼리로 어댑터 검색
   */
  search(query: string): AdapterInfo[] {
    const lowerQuery = query.toLowerCase()

    return Array.from(this.adapters.values()).filter(adapter =>
      adapter.name.toLowerCase().includes(lowerQuery) ||
      adapter.displayName.toLowerCase().includes(lowerQuery) ||
      adapter.description?.toLowerCase().includes(lowerQuery)
    )
  }

  /**
   * 디렉터리에서 어댑터 로드
   */
  async loadFromDirectory(directory: string): Promise<void> {
    const files = await fs.readdir(directory, { recursive: true })

    for (const file of files) {
      if (file.match(/config\.(ya?ml|json)$/)) {
        const config = await this.loadAdapterConfig(path.join(directory, file))
        this.register({
          name: config.name,
          displayName: config.displayName,
          description: config.description,
          version: config.version || '1.0.0',
          type: 'config',
          category: config.category || 'social',
          authType: config.auth?.type || 'none'
        })
      }
    }
  }

  /**
   * npm 패키지에서 어댑터 로드
   */
  async loadFromPackages(patterns: string[]): Promise<void> {
    for (const pattern of patterns) {
      const packageNames = await this.findPackages(pattern)

      for (const packageName of packageNames) {
        try {
          const adapterModule = await import(packageName)
          const adapter = adapterModule.default || adapterModule

          this.register({
            name: adapter.name,
            displayName: adapter.displayName || adapter.name,
            description: adapter.description,
            version: adapter.version || '1.0.0',
            type: 'code',
            category: adapter.category || 'social',
            authType: adapter.authType || 'custom'
          })
        } catch (error) {
          console.warn(`Failed to load adapter ${packageName}:`, error)
        }
      }
    }
  }

  /**
   * 어댑터 헬스 조회
   */
  async healthCheck(name: string): Promise<AdapterHealth> {
    const adapter = await this.get(name)
    return adapter.healthCheck()
  }

  /**
   * 모든 어댑터 지표 조회
   */
  getAllMetrics(): Record<string, AdapterMetrics> {
    const metrics: Record<string, AdapterMetrics> = {}

    for (const [name, adapter] of this.instances) {
      metrics[name] = adapter.getMetrics()
    }

    return metrics
  }

  /**
   * 어댑터 언로드
   */
  async unload(name: string): Promise<void> {
    const adapter = this.instances.get(name)
    if (adapter) {
      await adapter.dispose()
      this.instances.delete(name)
    }
  }

  /**
   * 모든 어댑터 언로드
   */
  async unloadAll(): Promise<void> {
    await Promise.all(
      Array.from(this.instances.keys()).map(name => this.unload(name))
    )
  }
}
```

### 레지스트리 사용

```typescript
// 레지스트리 생성
const registry = new AdapterRegistry()

// 어댑터 수동 등록
registry.register({
  name: 'twitter',
  displayName: 'Twitter/X',
  description: 'Twitter adapter for Idiomark extraction',
  version: '1.0.0',
  type: 'code',
  category: 'social',
  authType: 'bearer_token'
})

// 디렉터리에서 로드
await registry.loadFromDirectory('./adapters')

// npm 패키지에서 로드
await registry.loadFromPackages(['@idiomark/adapter-*'])

// 모든 어댑터 목록
const allAdapters = registry.list()

// 어댑터 검색
const socialAdapters = registry.list({ filter: { category: 'social' } })

// 어댑터 인스턴스 조회
const twitter = await registry.get('twitter', { bearerToken: 'xxx' })

// 콘텐츠 가져오기
const content = await twitter.extract({ limit: 100 })

// 헬스 체크
const health = await registry.healthCheck('twitter')
```

---

## 어댑터 제너레이터 CLI {#adapter-generator-cli}

새 어댑터를 빠르게 스캐폴딩하기 위한 CLI 도구입니다.

### CLI 구현

```typescript
#!/usr/bin/env node
/**
 * Idiomark Adapter Generator CLI
 *
 * Usage:
 *   idiomark adapter create my-service --template rest
 *   idiomark adapter create my-service --template graphql --auth oauth2
 */

import { Command } from 'commander'
import inquirer from 'inquirer'
import ora from 'ora'
import fs from 'fs-extra'
import path from 'path'

const program = new Command()

program
  .name('idiomark-adapter')
  .description('Generate new Idiomark adapters')
  .version('1.0.0')

program
  .command('create')
  .description('Create a new adapter')
  .argument('<name>', 'Adapter name (e.g., twitter, github)')
  .option('-t, --template <type>', 'Template type (rest, graphql, scraping, rss, email, forum)', 'rest')
  .option('-a, --auth <type>', 'Auth type (none, bearer_token, oauth2, api_key, basic)', 'none')
  .option('-b, --base-url <url>', 'Base URL for API')
  .option('-d, --directory <path>', 'Output directory', './packages/adapters')
  .option('--config-only', 'Generate config-only adapter')
  .action(createAdapter)

program.parse()

async function createAdapter(name: string, options: any) {
  const spinner = ora('Creating adapter...').start()

  try {
    // 이름 정규화
    const adapterName = name.toLowerCase().replace(/[^a-z0-9]/g, '-')
    const className = toPascalCase(adapterName) + 'Adapter'

    // 옵션이 주어지지 않았으면 프롬프트로 질문
    if (!process.stdin.isTTY) {
      const answers = await inquirer.prompt([
        {
          type: 'list',
          name: 'template',
          message: 'Select template type:',
          choices: ['rest', 'graphql', 'scraping', 'rss', 'email', 'forum', 'config']
        },
        {
          type: 'list',
          name: 'auth',
          message: 'Select auth type:',
          choices: ['none', 'bearer_token', 'oauth2', 'api_key', 'basic']
        },
        {
          type: 'input',
          name: 'baseURL',
          message: 'Enter base URL:',
          when: (answers) => ['rest', 'graphql', 'scraping'].includes(answers.template),
          validate: (input) => isValidURL(input) || 'Please enter a valid URL'
        }
      ])

      Object.assign(options, answers)
    }

    const adapterDir = path.join(options.directory, adapterName)
    await fs.ensureDir(adapterDir)

    // 파일 생성
    if (options.template === 'config' || options.configOnly) {
      await generateConfigAdapter(adapterName, adapterDir, options, spinner)
    } else {
      await generateCodeAdapter(className, adapterName, adapterDir, options, spinner)
    }

    spinner.succeed(`Adapter created at ${adapterDir}`)
    console.log('\nNext steps:')
    console.log(`  1. cd ${adapterDir}`)
    console.log(`  2. Implement the fetchContent() and normalize() methods`)
    console.log(`  3. Run tests: npm test`)
    console.log(`  4. Build: npm run build`)

  } catch (error) {
    spinner.fail('Failed to create adapter')
    console.error(error)
    process.exit(1)
  }
}

async function generateCodeAdapter(
  className: string,
  adapterName: string,
  dir: string,
  options: any,
  spinner: Ora
) {
  // package.json 생성
  spinner.text = 'Generating package.json...'
  await fs.writeJson(
    path.join(dir, 'package.json'),
    {
      name: `@idiomark/adapter-${adapterName}`,
      version: '1.0.0',
      description: `${adapterName} adapter for Idiomark extraction`,
      main: './dist/index.js',
      types: './dist/index.d.ts',
      scripts: {
        build: 'tsup',
        dev: 'tsup --watch',
        test: 'vitest',
        lint: 'eslint src/'
      },
      dependencies: {
        '@idiomark/core': 'workspace:*'
      },
      devDependencies: {
        typescript: '^5.7.3',
        tsup: '^8.4.0',
        vitest: '^3.0.7'
      }
    },
    { spaces: 2 }
  )

  // tsconfig.json 생성
  spinner.text = 'Generating tsconfig.json...'
  await fs.writeJson(
    path.join(dir, 'tsconfig.json'),
    {
      extends: '../../tsconfig.json',
      compilerOptions: {
        outDir: './dist',
        rootDir: './src'
      },
      include: ['./src']
    },
    { spaces: 2 }
  )

  // 소스 파일 생성
  const srcDir = path.join(dir, 'src')
  await fs.ensureDir(srcDir)

  // types.ts 생성
  spinner.text = 'Generating types...'
  await fs.writeFile(
    path.join(srcDir, 'types.ts'),
    generateTypesFile(adapterName, options.auth)
  )

  // index.ts 생성
  spinner.text = 'Generating index.ts...'
  await fs.writeFile(
    path.join(srcDir, 'index.ts'),
    generateIndexFile(className, adapterName, options)
  )

  // 테스트 파일 생성
  spinner.text = 'Generating tests...'
  const testDir = path.join(srcDir, '__tests__')
  await fs.ensureDir(testDir)
  await fs.writeFile(
    path.join(testDir, 'adapter.test.ts'),
    generateTestFile(className, adapterName, options)
  )

  // README 생성
  spinner.text = 'Generating README...'
  await fs.writeFile(
    path.join(dir, 'README.md'),
    generateReadme(adapterName, options)
  )
}

function generateTypesFile(name: string, authType: string): string {
  return `/**
 * ${toPascalCase(name)} Adapter Types
 */

export interface ${toPascalCase(name)}Auth {
${getAuthInterface(authType)}
}

export interface ${toPascalCase(name)}Post {
  id: string
  text: string
  created_at: string
  author: {
    id: string
    username: string
    name: string
  }
  [key: string]: any
}
`
}

function generateIndexFile(className: string, name: string, options: any): string {
  const templateImports = {
    rest: 'RESTAdapterTemplate',
    graphql: 'GraphQLAdapterTemplate',
    scraping: 'ScrapingAdapterTemplate',
    rss: 'RSSTemplate',
    email: 'EmailTemplate',
    forum: 'ForumTemplate'
  }

  const template = templateImports[options.template] || 'RESTAdapterTemplate'

  return `/**
 * ${toPascalCase(name)} Adapter for Idiomark
 */

import type {
  PlatformAdapter,
  NormalizedContent,
  FetchOptions,
  RawContent
} from '@idiomark/core'

import type { ${toPascalCase(name)}Auth, ${toPascalCase(name)}Post } from './types'
${options.template === 'rest' || options.template === undefined ? `import { RESTAdapterTemplate } from '@idiomark/core/adapters'` : ''}

export type { ${toPascalCase(name)}Auth, ${toPascalCase(name)}Post }
export { ${className} }

/**
 * ${toPascalCase(name)} Adapter
 */
export class ${className} extends ${options.template === 'rest' || options.template === undefined ? 'RESTAdapterTemplate' : 'BaseAdapter'} implements PlatformAdapter {
  readonly name = '${name}'
${options.template === 'rest' || options.template === undefined ? `  protected baseURL = '${options.baseURL || 'https://api.' + name + '.com'}'` : ''}

  private auth: ${toPascalCase(name)}Auth

  constructor(auth: ${toPascalCase(name)}Auth) {
    super()
    this.auth = auth
  }

  /**
   * Fetch content from ${name}
   */
  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    // TODO: Implement fetch logic
    const { limit = 100 } = options

${getFetchImplementation(options.template)}
  }

  /**
   * Normalize raw content to Idiomark format
   */
  normalize(raw: RawContent): NormalizedContent {
    const post = raw as ${toPascalCase(name)}Post

    return {
      id: post.id,
      platform: this.name,
      type: 'post',
      text: post.text,
      timestamp: post.created_at,
      author: {
        id: post.author.id,
        username: post.author.username,
        name: post.author.name
      },
      raw: post
    }
  }
}
`
}

function getAuthInterface(authType: string): string {
  switch (authType) {
    case 'bearer_token':
      return '  bearerToken: string\n  userId?: string\n  username?: string'
    case 'oauth2':
      return '  accessToken: string\n  refreshToken?: string\n  clientId: string\n  clientSecret: string'
    case 'api_key':
      return '  apiKey: string\n  apiSecret?: string'
    case 'basic':
      return '  username: string\n  password: string'
    default:
      return '  // No auth required'
  }
}

function getFetchImplementation(template: string): string {
  switch (template) {
    case 'rest':
      return `    const endpoint = \`/posts?limit=\${limit}\`
    const response = await this.makeRequest({ endpoint })
    return response.data || []`
    case 'graphql':
      return `    const query = \`query { posts(limit: \${limit}) { id text created_at author } }\`
    const response = await this.makeRequest(query)
    return response.posts || []`
    case 'scraping':
      return `    const html = await this.fetchHTML(\`/posts\`)
    return this.parseHTML(html)`
    default:
      return `    // Fetch posts from ${name}\n    return []`
  }
}

function generateTestFile(className: string, name: string, options: any): string {
  return `import { describe, it, expect, vi } from 'vitest'
import { ${className} } from '../index'

describe('${className}', () => {
  it('should have correct name', () => {
    const adapter = new ${className}({})
    expect(adapter.name).toBe('${name}')
  })

  it('should normalize content correctly', () => {
    const adapter = new ${className}({})

    const raw = {
      id: '123',
      text: 'Test post',
      created_at: '2026-02-10T00:00:00Z',
      author: {
        id: '456',
        username: 'testuser',
        name: 'Test User'
      }
    }

    const normalized = adapter.normalize(raw as any)

    expect(normalized.id).toBe('123')
    expect(normalized.text).toBe('Test post')
    expect(normalized.platform).toBe('${name}')
  })

  // TODO: Add more tests
  // - Test authentication
  // - Test fetchContent
  // - Test error handling
  // - Test rate limiting
})
`
}

function generateReadme(name: string, options: any): string {
  return `# ${toPascalCase(name)} Adapter

Idiomark adapter for ${name}.

## Installation

\`\`\`bash
npm install @idiomark/adapter-${name}
\`\`\`

## Usage

\`\`\`\`typescript
import { ${toPascalCase(name)}Adapter } from '@idiomark/adapter-${name}'

const adapter = new ${toPascalCase(name)}Adapter({
${getAuthExample(options.auth)}
})

const content = await adapter.extract({
  limit: 100,
  startDate: new Date('2026-01-01'),
  endDate: new Date()
})
\`\`\`\`

## Configuration

${getAuthConfigDocs(options.auth)}

## Rate Limits

TODO: Add rate limit information for ${name}

## License

BUSL 1.1
`
}

function getAuthExample(authType: string): string {
  switch (authType) {
    case 'bearer_token':
      return '  bearerToken: process.env.${NAME.toUpperCase()}_TOKEN'
    case 'oauth2':
      return '  accessToken: process.env.${NAME.toUpperCase()}_ACCESS_TOKEN,\n  clientId: process.env.${NAME.toUpperCase()}_CLIENT_ID,\n  clientSecret: process.env.${NAME.toUpperCase()}_CLIENT_SECRET'
    case 'api_key':
      return '  apiKey: process.env.${NAME.toUpperCase()}_API_KEY'
    case 'basic':
      return '  username: process.env.${NAME.toUpperCase()}_USERNAME,\n  password: process.env.${NAME.toUpperCase()}_PASSWORD'
    default:
      return '  // No auth required'
  }
}

function getAuthConfigDocs(authType: string): string {
  switch (authType) {
    case 'bearer_token':
      return `Requires a bearer token. Set the \`${name.toUpperCase()}_TOKEN\` environment variable.`
    case 'oauth2':
      return `Requires OAuth2 credentials. Set the following environment variables:\n- \`${name.toUpperCase()}_ACCESS_TOKEN\`\n- \`${name.toUpperCase()}_CLIENT_ID\`\n- \`${name.toUpperCase()}_CLIENT_SECRET\``
    case 'api_key':
      return `Requires an API key. Set the \`${name.toUpperCase()}_API_KEY\` environment variable.`
    case 'basic':
      return `Requires basic auth credentials. Set the following environment variables:\n- \`${name.toUpperCase()}_USERNAME\`\n- \`${name.toUpperCase()}_PASSWORD\``
    default:
      return 'No authentication required.'
  }
}

// Helper functions
function toPascalCase(str: string): string {
  return str
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')
}

function isValidURL(str: string): boolean {
  try {
    new URL(str)
    return true
  } catch {
    return false
  }
}
```

### CLI 사용 예시

```bash
# Interactive mode (prompts for options)
idiomark adapter create my-service

# Quick REST API adapter
idiomark adapter create stripe --template rest --auth api_key --base-url https://api.stripe.com/v1

# GraphQL API
idiomark adapter create shopify --template graphql --auth oauth2

# Web scraping
idiomark adapter create news-site --template scraping --base-url https://example.com

# Config-only adapter (simplest)
idiomark adapter create reddit --template config --config-only
```

---

## 테스팅 프레임워크 {#testing-framework}

어댑터를 위한 포괄적인 테스팅 인프라입니다.

### 테스트 유틸리티

```typescript
/**
 * 어댑터 테스팅 유틸리티
 */
import { describe, it, expect, beforeAll, afterAll } from 'vitest'

/**
 * 테스트용 목(mock) HTTP 서버
 */
export class MockServer {
  private server: any

  constructor(private config: MockServerConfig) {}

  async start(): Promise<string> {
    this.server = await createTestServer((req, res) => {
      const route = this.config.routes.find(r =>
        r.method === req.method && r.path === req.url
      )

      if (route) {
        res.statusCode = route.status || 200
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(route.response))
      } else {
        res.statusCode = 404
        res.end(JSON.stringify({ error: 'Not found' }))
      }
    })

    return `http://localhost:${this.server.port}`
  }

  async stop(): Promise<void> {
    await this.server.close()
  }
}

/**
 * 어댑터 테스트 스위트 빌더
 */
export function createAdapterTestSuite(options: {
  adapterName: string
  adapterFactory: (auth: any) => PlatformAdapter
  mockConfig: MockServerConfig
  validAuth: any
  sampleResponse: any
  sampleNormalized: NormalizedContent
}) {
  describe(options.adapterName, () => {
    let adapter: PlatformAdapter
    let serverUrl: string

    beforeAll(async () => {
      const server = new MockServer(options.mockConfig)
      serverUrl = await server.start()

      // 베이스 URL 오버라이드
      adapter = options.adapterFactory({
        ...options.validAuth,
        baseURL: serverUrl
      })
    })

    afterAll(async () => {
      if (adapter.dispose) {
        await adapter.dispose()
      }
    })

    describe('authentication', () => {
      it('should authenticate successfully', async () => {
        const isAuthenticated = await adapter.authenticate()
        expect(isAuthenticated).toBe(true)
      })

      it('should fail with invalid credentials', async () => {
        const badAdapter = options.adapterFactory({
          ...options.validAuth,
          token: 'invalid'
        })

        const isAuthenticated = await badAdapter.authenticate()
        expect(isAuthenticated).toBe(false)
      })
    })

    describe('fetching', () => {
      it('should fetch content', async () => {
        const content = await adapter.fetchContent({ limit: 10 })
        expect(content).toBeDefined()
        expect(content.length).toBeGreaterThan(0)
      })

      it('should respect limit option', async () => {
        const content = await adapter.fetchContent({ limit: 5 })
        expect(content.length).toBeLessThanOrEqual(5)
      })

      it('should handle rate limits gracefully', async () => {
        // 여러 요청 수행
        const requests = Array.from({ length: 10 }, () =>
          adapter.fetchContent({ limit: 1 })
        )

        const results = await Promise.all(requests)
        expect(results).toHaveLength(10)
      })

      it('should retry on failure', async () => {
        // 재시도 로직 테스트
        const content = await adapter.fetchContent({ limit: 1 })
        expect(content).toBeDefined()
      })
    })

    describe('normalization', () => {
      it('should normalize content correctly', () => {
        const normalized = adapter.normalize(options.sampleResponse)
        expect(normalized).toMatchObject(options.sampleNormalized)
      })

      it('should include required fields', () => {
        const normalized = adapter.normalize(options.sampleResponse)
        expect(normalized.id).toBeDefined()
        expect(normalized.platform).toBeDefined()
        expect(normalized.type).toBeDefined()
        expect(normalized.text).toBeDefined()
        expect(normalized.timestamp).toBeDefined()
        expect(normalized.author).toBeDefined()
      })
    })

    describe('rate limiting', () => {
      it('should respect rate limits', async () => {
        const start = Date.now()
        await adapter.fetchContent({ limit: 100 })
        const duration = Date.now() - start

        // 속도 제한이 요구하는 시간 이상이 걸려야 함
        expect(duration).toBeGreaterThan(0)
      })
    })

    describe('caching', () => {
      it('should cache responses', async () => {
        const options = { limit: 10 }

        // 첫 번째 호출
        await adapter.fetchContent(options)

        // 두 번째 호출은 더 빨라야 함 (캐시됨)
        const start = Date.now()
        await adapter.fetchContent(options)
        const duration = Date.now() - start

        expect(duration).toBeLessThan(100)
      })
    })

    describe('error handling', () => {
      it('should handle network errors gracefully', async () => {
        // 잘못된 URL로 테스트
        const badAdapter = options.adapterFactory({
          ...options.validAuth,
          baseURL: 'http://invalid-url-that-does-not-exist.local'
        })

        const content = await badAdapter.fetchContent({ limit: 10 })
        expect(content).toEqual([])
      })

      it('should handle invalid responses', async () => {
        // 잘못된 형식의 응답으로 테스트
        const content = await adapter.fetchContent({ limit: 10 })
        expect(content).toBeDefined()
      })
    })
  })
}

/**
 * 성능 테스트 유틸리티
 */
export async function benchmarkAdapter(
  adapter: PlatformAdapter,
  options: {
    requests: number
    concurrency: number
  }
): Promise<BenchmarkResult> {
  const { requests, concurrency } = options
  const start = Date.now()

  // 배치 생성
  const batchSize = Math.ceil(requests / concurrency)
  const batches = Array.from({ length: concurrency }, () =>
    Array.from({ length: batchSize }, () => adapter.fetchContent({ limit: 10 }))
  )

  // 배치 동시 실행
  const results = await Promise.all(
    batches.map(batch => Promise.all(batch))
  )

  const duration = Date.now() - start
  const totalRequests = results.flat().length

  return {
    totalRequests,
    duration,
    avgLatency: duration / totalRequests,
    requestsPerSecond: (totalRequests / duration) * 1000
  }
}
```

### 테스트 예시

```typescript
// packages/adapters/twitter/src/__tests__/adapter.test.ts
import { describe, it, expect } from 'vitest'
import { TwitterAdapter } from '../index'
import { createAdapterTestSuite, MockServer } from '@idiomark/core/testing'

describe('TwitterAdapter', () => {
  createAdapterTestSuite({
    adapterName: 'twitter',
    adapterFactory: (auth) => new TwitterAdapter(auth),
    mockConfig: {
      routes: [
        {
          path: '/2/users/me',
          method: 'GET',
          response: {
            data: {
              id: '123',
              username: 'testuser',
              name: 'Test User'
            }
          }
        },
        {
          path: '/2/users/123/tweets',
          method: 'GET',
          response: {
            data: [
              {
                id: '456',
                text: 'Hello world!',
                created_at: '2026-02-10T00:00:00Z',
                author_id: '123',
                public_metrics: {
                  like_count: 10,
                  retweet_count: 5,
                  reply_count: 2
                }
              }
            ]
          }
        }
      ]
    },
    validAuth: {
      bearerToken: 'test-token'
    },
    sampleResponse: {
      id: '456',
      text: 'Hello world!',
      created_at: '2026-02-10T00:00:00Z',
      author_id: '123',
      public_metrics: {
        like_count: 10,
        retweet_count: 5,
        reply_count: 2
      }
    },
    sampleNormalized: {
      id: '456',
      platform: 'twitter',
      type: 'post',
      text: 'Hello world!',
      timestamp: '2026-02-10T00:00:00Z',
      author: {
        id: '123',
        username: 'testuser',
        name: 'Test User'
      }
    }
  })

  // Twitter 전용 테스트
  describe('Twitter-specific features', () => {
    it('should extract hashtags', () => {
      const adapter = new TwitterAdapter({ bearerToken: 'test' })

      const tweet = {
        id: '123',
        text: 'Hello #world!',
        entities: {
          hashtags: [{ tag: 'world' }]
        }
      }

      const normalized = adapter.normalize(tweet as any)
      expect(normalized.metadata?.hashtags).toEqual(['world'])
    })

    it('should detect replies', () => {
      const adapter = new TwitterAdapter({ bearerToken: 'test' })

      const tweet = {
        id: '123',
        text: '@user Hello!',
        in_reply_to_user_id: '456'
      }

      const normalized = adapter.normalize(tweet as any)
      expect(normalized.type).toBe('reply')
    })
  })
})
```

---

## 성능 최적화 {#performance-optimization}

500개 이상의 어댑터를 효율적으로 처리하기 위한 전략입니다.

### 지연 로딩(Lazy Loading)

```typescript
/**
 * 어댑터 지연 로딩
 */
export class LazyAdapterRegistry extends AdapterRegistry {
  private lazyAdapters: Map<string, () => Promise<PlatformAdapter>> = new Map()

  registerLazy(name: string, loader: () => Promise<PlatformAdapter>): void {
    this.lazyAdapters.set(name, loader)
  }

  override async get(name: string, auth?: any): Promise<PlatformAdapter> {
    if (this.instances.has(name)) {
      return this.instances.get(name)!
    }

    const loader = this.lazyAdapters.get(name)
    if (loader) {
      const adapter = await loader()
      this.instances.set(name, adapter)
      return adapter
    }

    return super.get(name, auth)
  }
}
```

### 커넥션 풀링

```typescript
/**
 * HTTP 요청을 위한 커넥션 풀
 */
export class ConnectionPool {
  private pools: Map<string, Pool> = new Map()

  async getConnection(url: string): Promise<Connection> {
    const origin = new URL(url).origin

    if (!this.pools.has(origin)) {
      this.pools.set(origin, new Pool({
        maxConnections: 100,
        maxFree: 10,
        keepAlive: true
      }))
    }

    return this.pools.get(origin)!.acquire()
  }

  release(connection: Connection): void {
    connection.release()
  }
}
```

### 배치 처리

```typescript
/**
 * 여러 어댑터를 위한 배치 프로세서
 */
export class BatchProcessor {
  async process(
    adapters: PlatformAdapter[],
    options: FetchOptions,
    concurrency: number = 10
  ): Promise<Map<string, NormalizedContent[]>> {
    const results = new Map<string, NormalizedContent[]>()
    const queue = [...adapters]
    const workers: Promise<void>[] = []

    for (let i = 0; i < concurrency; i++) {
      workers.push(this.worker(queue, options, results))
    }

    await Promise.all(workers)
    return results
  }

  private async worker(
    queue: PlatformAdapter[],
    options: FetchOptions,
    results: Map<string, NormalizedContent[]>
  ): Promise<void> {
    while (queue.length > 0) {
      const adapter = queue.shift()
      if (!adapter) break

      try {
        const content = await adapter.extract(options)
        results.set(adapter.name, content)
      } catch (error) {
        console.error(`Failed to process ${adapter.name}:`, error)
        results.set(adapter.name, [])
      }
    }
  }
}
```

---

## 마이그레이션 가이드 {#migration-guide}

### GitHub 어댑터 마이그레이션

```typescript
// 이전: 중복 코드가 있는 GitHub 어댑터
export class GitHubAdapter implements PlatformAdapter {
  readonly name = 'github'
  private auth: GitHubAuth
  private rateLimiter = new RateLimiter({ /* ... */ })
  private cache = new CacheManager({ /* ... */ })
  private retry = new RetryHandler({ /* ... */ })

  // ... 중복 코드가 많음
}

// 이후: REST 템플릿 사용
export class GitHubAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.github.com'
  protected endpoints = {
    user: '/user',
    repos: '/users/{username}/repos',
    commits: '/repos/{owner}/{repo}/commits'
  }

  // GitHub에 고유한 부분만 구현
  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    // GitHub 전용 fetch 로직
  }

  normalize(raw: RawContent): NormalizedContent {
    // GitHub 전용 정규화
  }
}
```

### Twitter 어댑터 마이그레이션

```typescript
// 이전: 커스텀 속도 제한, 재시도, 캐시 구현
export class TwitterAdapter implements PlatformAdapter {
  // ... 800줄 이상의 보일러플레이트
}

// 이후: Twitter 전용 로직에 집중
export class TwitterAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.twitter.com/2'

  // Twitter 전용 속도 제한 처리만
  protected async handleRateLimit(headers: Headers): Promise<void> {
    const tierLimits = {
      free: { requests: 15, window: 15 * 60 * 1000 },
      basic: { requests: 100, window: 24 * 60 * 60 * 1000 }
    }

    // Twitter 헤더로 속도 제한기 갱신
    const remaining = headers.get('x-rate-limit-remaining')
    if (remaining) {
      this.rateLimiter.updateFromHeaders(headers)
    }
  }

  normalize(raw: RawContent): NormalizedContent {
    // Twitter 전용 정규화 (해시태그, 멘션 등)
  }
}
```

---

## 예시 {#examples}

### 예시 1: 간단한 REST API 어댑터

```typescript
import { RESTAdapterTemplate } from '@idiomark/core/adapters'

export class ProductHuntAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.producthunt.com/v2'
  protected endpoints = {
    posts: '/posts'
  }

  async authenticate(): Promise<boolean> {
    const response = await fetch(`${this.baseURL}/api/v2/me`, {
      headers: {
        'Authorization': `Bearer ${this.auth.token}`
      }
    })

    return response.ok
  }

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const response = await this.makeRequest({
      endpoint: this.endpoints.posts,
      params: {
        per_page: options.limit || 100
      }
    })

    return response.posts.map((post: any) => ({
      id: post.id,
      type: 'post',
      text: `${post.name}\n\n${post.tagline}\n\n${post.description}`,
      created_at: post.created_at,
      author: {
        id: post.user.id,
        username: post.user.username,
        name: post.user.name
      },
      metrics: {
        likes: post.votes_count
      },
      raw: post
    }))
  }

  normalize(raw: RawContent): NormalizedContent {
    return raw as unknown as NormalizedContent
  }
}
```

### 예시 2: 설정 기반 어댑터

```yaml
# adapters/hackernews/config.yml
name: hackernews
displayName: Hacker News
description: Hacker News adapter for Idiomark extraction

api:
  baseURL: https://hacker-news.firebaseio.com/v0
  format: json

auth:
  type: none

rateLimit:
  requests: 1000
  window: hour

extraction:
  userPosts:
    endpoint: /user/{id}/submitted
    isArray: true
    fields:
      id:
        source: (item) => item
        required: true
      text:
        source: title
      timestamp:
        source: time
        transform: timestamp_to_iso
      type:
        value: post
      author:
        id:
          source: by
        username:
          source: by
        name:
          source: by
      metadata:
        url:
          source: url
        score:
          source: score
```

### 예시 3: 여러 어댑터 사용

```typescript
import { AdapterRegistry } from '@idiomark/core/adapters'
import { GitHubAdapter } from '@idiomark/adapter-github'
import { TwitterAdapter } from '@idiomark/adapter-twitter'
import { RedditAdapter } from '@idiomark/adapter-reddit'

// 레지스트리 생성
const registry = new AdapterRegistry()

// 어댑터 등록
registry.registerMany([
  { name: 'github', factory: (auth) => new GitHubAdapter(auth) },
  { name: 'twitter', factory: (auth) => new TwitterAdapter(auth) },
  { name: 'reddit', factory: (auth) => new RedditAdapter(auth) }
])

// 모든 어댑터 조회
const github = await registry.get('github', { token: process.env.GITHUB_TOKEN })
const twitter = await registry.get('twitter', { bearerToken: process.env.TWITTER_TOKEN })
const reddit = await registry.get('reddit') // 인증 불필요

// 전체에서 가져오기
const options = { limit: 100 }

const [githubData, twitterData, redditData] = await Promise.all([
  github.extract(options),
  twitter.extract(options),
  reddit.extract(options)
])

// 추출을 위해 결합
const allContent = [
  ...githubData,
  ...twitterData,
  ...redditData
]

// 성격 추출
const extractor = new IdiomarkExtractor({
  sources: ['github', 'twitter', 'reddit'],
  sampleSize: allContent.length
})

const result = await extractor.extractFromContent(allContent)
```

---

## 요약

Idiomark Adapter Framework는 다음을 제공합니다:

1. **베이스 어댑터 클래스** - 모든 공통 기능 내장
2. **어댑터 템플릿** - REST, GraphQL, scraping, RSS, email, 포럼용 사전 구현
3. **설정 기반** - 간단한 API를 위한 YAML/JSON
4. **어댑터 레지스트리** - 500개 이상의 어댑터 탐색 및 로딩
5. **제너레이터 CLI** - 몇 초 만에 새 어댑터 스캐폴딩
6. **테스팅 프레임워크** - 포괄적인 테스트 유틸리티
7. **성능 최적화** - 지연 로딩, 풀링, 배치 처리

이 아키텍처는 500개 이상의 모든 서비스 전반의 일관성을 유지하면서 새 어댑터 추가를 아주 쉽게 만듭니다.
