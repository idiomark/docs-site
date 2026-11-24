# Idiomark - 성능 특성

> **마지막 업데이트**: 2026-02-11

:::note 예정된 도구

이 페이지에서 설명하는 `idiomark-ops` 운영 CLI는 **계획 단계로 아직 출시되지 않았습니다**. 아래 명령어는 목표 인터페이스를 문서화한 것입니다.

:::

> **유지보수**: 성능 팀

## 목차

1. [개요](#overview)
2. [성능 목표](#performance-targets)
3. [벤치마크](#benchmarks)
4. [병목 지점](#bottlenecks)
5. [최적화 전략](#optimization-strategies)
6. [프로파일링 가이드](#profiling-guide)
7. [용량 계획](#capacity-planning)

---

## 개요 {#overview}

이 문서는 Idiomark 시스템의 성능 특성을 설명합니다. 성능 최적화와 용량 계획을 수행하는 엔지니어를 위한 문서입니다.

### 성능 철학

1. **먼저 측정** - 프로파일링 없이 최적화하지 않는다
2. **사용자 체감 성능** - 사용자가 경험하는 것을 기준으로 최적화
3. **비용-성능 트레이드오프** - LLM 비용과 품질의 균형
4. **점진적 개선** - 큰 재작성보다 작고 측정 가능한 승리

### 핵심 성능 지표

| KPI | 목표 | 현재 | 상태 |
|------|---------|----------|--------|
| **CLI 추출 시간 (1000개 항목)** | 30초 미만 | 18초 | ✅ |
| **API 응답 시간 (p95)** | 500ms 미만 | 234ms | ✅ |
| **분석 정확도** | 신뢰도 0.8 초과 | 0.85 | ✅ |
| **캐시 히트율** | 70% 초과 | 87% | ✅ |
| **어댑터 페치 시간** | 항목 100개당 5초 미만 | 2.3초 | ✅ |

---

## 성능 목표 {#performance-targets}

### 지연 시간 목표

구성 요소별:

| 구성 요소 | 목표 (p50) | 목표 (p95) | 목표 (p99) |
|-----------|----------------|----------------|----------------|
| **API - Extract** | 10초 | 25초 | 45초 |
| **API - Analyze** | 5초 | 12초 | 20초 |
| **API - Validate** | 100ms | 300ms | 500ms |
| **CLI - Extract** | 15초 | 30초 | 60초 |
| **어댑터 페치** | 2초 | 4초 | 8초 |
| **정규화** | 50ms | 100ms | 200ms |
| **LLM 분석** | 3초 | 8초 | 15초 |
| **캐시 읽기** | 1ms | 5ms | 10ms |
| **캐시 쓰기** | 2ms | 10ms | 20ms |

### 처리량 목표

| 메트릭 | 목표 | 현재 | 상태 |
|--------|---------|----------|--------|
| **초당 API 요청** | 1000 | 450 | ⚠️ |
| **분당 워커 작업** | 500 | 320 | ⚠️ |
| **동시 추출** | 100 | 45 | ⚠️ |
| **초당 어댑터 요청** | 5000 | 2800 | ⚠️ |

### 리소스 사용률

| 리소스 | 목표 | 알림 임계값 |
|----------|---------|-----------------|
| **API 서버 CPU** | 60% 미만 | 80% 초과 |
| **워커 CPU** | 70% 미만 | 90% 초과 |
| **메모리** | 70% 미만 | 85% 초과 |
| **데이터베이스 커넥션** | 50% 미만 | 80% 초과 |
| **캐시 메모리** | 60% 미만 | 80% 초과 |

---

## 벤치마크 {#benchmarks}

### 추출 성능

#### 샘플 크기별

| 샘플 크기 | 총 시간 | 페치 시간 | 분석 시간 | 신뢰도 |
|-------------|-------------|-------------|---------------|-------------|
| 100 | 3.2초 | 1.1초 | 2.1초 | 0.72 |
| 500 | 12.4초 | 4.2초 | 8.2초 | 0.84 |
| 1000 | 24.8초 | 8.5초 | 16.3초 | 0.87 |
| 2500 | 58.3초 | 21.2초 | 37.1초 | 0.89 |
| 5000 | 112.7초 | 42.5초 | 70.2초 | 0.91 |

**벤치마크 명령어**:

```bash
pnpm benchmark --scenario extraction --samples 1000 --iterations 10
```

#### 플랫폼별

| 플랫폼 | 100개 항목 | 500개 항목 | 1000개 항목 |
|----------|------------|------------|-------------|
| **GitHub** | 2.1초 | 8.4초 | 16.7초 |
| **Twitter** | 2.8초 | 11.2초 | 22.3초 |
| **Reddit** | 3.5초 | 14.1초 | 28.2초 |
| **Discord** | 2.5초 | 10.0초 | 20.0초 |

### 분석 성능

#### 제공자별

| 제공자 | 모델 | 10k 문자 | 50k 문자 | 100k 문자 | 비용 |
|----------|--------|------------|-------------|--------------|-------|
| **Anthropic** | Claude 3.5 Sonnet | 4.2초 | 18.3초 | 37.1초 | $0.012 |
| **OpenAI** | GPT-4o | 3.8초 | 16.5초 | 33.2초 | $0.015 |
| **Mock** | - | 1초 미만 | 1초 미만 | 1초 미만 | $0 |

#### 청킹 성능

| 텍스트 크기 | 청킹 없이 | 청킹 적용 | 속도 향상 |
|-----------|-----------------|---------------|----------|
| 15k 문자 | 4.2초 | 4.2초 | 1.0x |
| 50k 문자 | 18.3초 | 21.1초 | 0.87x |
| 100k 문자 | 타임아웃 | 42.3초 | 2.0x+ |
| 250k 문자 | 타임아웃 | 98.2초 | 3.0x+ |

**참고**: 청킹은 오버헤드를 추가하지만 대용량 텍스트 처리를 가능하게 합니다.

### 캐시 성능

#### 워크로드별 히트율

| 워크로드 | 히트율 | 미스율 | 평균 지연 |
|----------|-----------|-----------|-------------|
| **반복 쿼리** | 94% | 6% | 45ms |
| **신규 쿼리** | 12% | 88% | 2.1초 |
| **혼합** | 67% | 33% | 723ms |

#### 캐시 크기 대비 히트율

| 캐시 크기 | 히트율 | 사용된 메모리 |
|------------|-----------|-------------|
| 100 키 | 23% | 12MB |
| 1,000 키 | 45% | 120MB |
| 10,000 키 | 68% | 1.2GB |
| 100,000 키 | 87% | 12GB |

### 어댑터 성능

#### GitHub 어댑터

| 작업 | 100개 항목 | 500개 항목 | 1000개 항목 |
|-----------|------------|------------|-------------|
| **페치** | 1.1초 | 4.2초 | 8.5초 |
| **정규화** | 45ms | 180ms | 350ms |
| **합계** | 1.15초 | 4.4초 | 8.9초 |

**Rate Limit 동작**:

| 등급 | 제한 | 리셋 시간 | 전체 배치 시간 |
|------|-------|------------|-----------------|
| 비인증 | 시간당 60 | 1시간 | 60시간 이상 |
| 인증 | 시간당 5000 | 1시간 | 1시간 미만 |

#### Twitter 어댑터

| 작업 | Free | Basic | Pro |
|-----------|-------|-------|------|
| **Rate Limit** | 15분당 15 | 일당 100 | 3시간당 300 |
| **100개 항목** | 100분 이상 | 15분 | 5분 |
| **1000개 항목** | 1000분 이상 | 150분 | 50분 |

---

## 병목 지점 {#bottlenecks}

### 현재 병목 지점 (영향도 순)

#### 1. LLM API 지연 (추출 시간의 약 60%)

**영향도**: 높음
**영향 대상**: 모든 추출
**근본 원인**: LLM API 호출은 네트워크 바운드이며 지연이 가변적

**완화 방안**:
- 초기 분석에 더 빠른 모델 사용
- 스트리밍 분석 구현
- 중간 결과 캐시
- 일반 패턴에 로컬 모델 검토

#### 2. 어댑터 Rate Limiting (추출 시간의 약 25%)

**영향도**: 중상
**영향 대상**: 대규모 추출
**근본 원인**: 플랫폼 API rate limit

**완화 방안**:
- 더 나은 캐싱으로 API 호출 감소
- 소스 간 병렬 추출
- rate limit 인식 스케줄링
- 대량 필요를 위한 프록시 서비스 구현

#### 3. 순차 처리 (추출 시간의 약 10%)

**영향도**: 중간
**영향 대상**: 멀티 소스 추출
**근본 원인**: 소스가 순차적으로 처리됨

**완화 방안**:
- 병렬 어댑터 실행
- 소스별 독립 작업 큐잉
- 독립 연산에 대한 공격적 병렬화

#### 4. 대용량 텍스트의 메모리 사용 (약 5% 영향)

**영향도**: 중하
**영향 대상**: 매우 큰 콘텐츠 세트
**근본 원인**: 모든 콘텐츠를 메모리에 로드

**완화 방안**:
- 스트리밍 콘텐츠 처리
- 청크 기반 처리
- 매우 큰 데이터셋을 위한 메모리 매핑 파일

### 예상 vs 실제 병목

때로는 병목이 예상과 다른 곳에 있습니다:

| 예상 병목 | 실제 병목 | 해결 |
|---------------------|-------------------|-------------|
| LLM 분석 | 어댑터 페칭 | 캐싱 구현 |
| 캐시 I/O | 네트워크 지연 | 캐시 조회 감소 |
| 처리 | 가비지 컬렉션 | 객체 할당 최적화 |

---

## 최적화 전략 {#optimization-strategies}

### 고영향 최적화

#### 1. 병렬 추출

**이전**: 순차 소스 처리

```typescript
for (const source of sources) {
  await extractFromSource(source);
}
```

**이후**: 병렬 소스 처리

```typescript
await Promise.all(sources.map(source =>
  extractFromSource(source)
));
```

**영향**: 여러 소스에서 3-5배 빠름

#### 2. 공격적 캐싱

**전략**: 여러 계층에서 캐시

```typescript
// L1: In-memory (process)
const l1 = inMemoryCache.get(key);
if (l1) return l1;

// L2: Redis (cross-process)
const l2 = await redis.get(key);
if (l2) {
  inMemoryCache.set(key, l2);
  return l2;
}

// L3: Compute and cache
const result = await compute();
await redis.set(key, result);
inMemoryCache.set(key, result);
return result;
```

**영향**: 일반 쿼리에 대해 70-90% 캐시 히트율

#### 3. 어댑터 요청 배칭

**이전**: 항목당 API 호출 하나

```typescript
for (const id of itemIds) {
  await fetch(`/items/${id}`);
}
```

**이후**: 배치 API 호출

```typescript
for (const batch of chunks(itemIds, 100)) {
  await fetch(`/items?ids=${batch.join(',')}`);
}
```

**영향**: 벌크 작업에서 5-10배 빠름

### 중영향 최적화

#### 4. 레이지 로딩

**전략**: 필요할 때만 어댑터 로드

```typescript
// Lazy load adapter
const adapter = await import(`@idiomark/adapter-${platform}`);
```

**영향**: CLI 시작 시간 30% 빨라짐

#### 5. 스트리밍 분석

**전략**: 도착하는 대로 청크 처리

```typescript
for await (const chunk of streamChunks(text)) {
  const partial = await analyze(chunk);
  emit('progress', partial);
}
```

**영향**: 더 나은 UX, 체감 지연 20% 감소

#### 6. 커넥션 풀링

**전략**: HTTP 커넥션 재사용

```typescript
const agent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10
});

fetch(url, { agent });
```

**영향**: 반복 요청에서 15-25% 빠름

### 저영향 최적화

#### 7. 문자열 최적화

**이전**: 루프에서 문자열 연결

```typescript
let result = '';
for (const item of items) {
  result += item.text;
}
```

**이후**: 배열 join

```typescript
const parts = [];
for (const item of items) {
  parts.push(item.text);
}
const result = parts.join('');
```

**영향**: 대용량 텍스트에서 5-10% 빠름

#### 8. 객체 재사용

**전략**: 새로 만드는 대신 객체 재사용

```typescript
// Object pool for frequent operations
const objectPool = new Map<string, NormalizedContent>();

function getOrCreate(id: string): NormalizedContent {
  if (!objectPool.has(id)) {
    objectPool.set(id, createNormalizedContent());
  }
  return objectPool.get(id)!;
}
```

**영향**: GC 부담 10-20% 감소

---

## 프로파일링 가이드 {#profiling-guide}

### 내장 프로파일링

#### CLI 프로파일링

```bash
# Profile extraction
idiomark extract --github --sample-size 1000 --profile

# Output:
# Fetch: 8.5s (34%)
# Normalize: 0.35s (1%)
# Analyze: 16.3s (65%)
# Total: 25.15s
```

#### API 프로파일링

```bash
# Enable profiling
idiomark-ops profile enable --service api

# Generate report
idiomark-ops profile report --last 1h

# Output:
# POST /extract: 234ms p95 (45% requests)
# POST /analyze: 5.6s p95 (30% requests)
# GET /health: 5ms p95 (25% requests)
```

### Node.js 프로파일링

#### CPU 프로파일링

```bash
# Start with profiling
node --prof --logfile=%p.prof.js $(which idiomark) extract --github

# Process profile
node --prof-process isolate-0xnnnn.prof > processed.txt

# Visualize
0x --profile-path isolate-0xnnnn.prof --kernel
```

#### 힙 프로파일링

```bash
# Take heap snapshot
node --heap-prof script.js

# Analyze heap
clinic heapprofiler -- script.js
```

#### 플레임 그래프

```bash
# Generate flame graph
0x -p $(pgrep node) --output flamegraph.svg

# Analyze hot paths
# Look for wide bars (most time spent)
# Look for deep stacks (many function calls)
```

### 데이터베이스 프로파일링

#### 느린 쿼리

```bash
# Find slow queries
idiomark-ops db slow-queries --threshold 1s

# Output:
# SELECT * FROM content WHERE ... : 2.3s (4523 rows)
# UPDATE cache SET ... : 1.8s
```

#### 쿼리 분석

```sql
EXPLAIN ANALYZE
SELECT * FROM normalized_content
WHERE platform = 'github' AND timestamp > '2025-01-01';
```

### 캐시 프로파일링

#### 캐시 통계

```bash
# Real-time cache monitoring
idiomark-ops cache monitor

# Output:
# Hit Rate: 87.3%
# Avg Latency: 2.3ms
# Evictions/min: 45
# Memory: 1.2GB / 4GB
```

#### 캐시 키 분석

```bash
# Find hot keys
idiomark-ops cache hot-keys --top 100

# Find unused keys
idiomark-ops cache unused --older-than 7d
```

---

## 용량 계획 {#capacity-planning}

### 스케일링 모델

#### 요청 증가

월간 20% 성장 가정:

| 월 | 일당 요청 | 피크 RPS | 필요 노드 |
|-------|---------------|------------|--------------|
| 현재 | 100K | 50 | 5 |
| +1개월 | 120K | 60 | 6 |
| +3개월 | 173K | 86 | 9 |
| +6개월 | 299K | 150 | 15 |
| +12개월 | 891K | 445 | 45 |

#### 스토리지 증가

| 데이터 유형 | 사용자당 | 증가율 | 12개월 예측 |
|-----------|-----------|--------------|---------------------|
| Idiomark Files | 50KB | 월간 20% | 500GB |
| Cache Data | 100KB | 월간 30% | 2TB |
| Logs | 일당 10MB | 월간 10% | 4TB |

### 스케일링 임계값

#### 수평 확장 트리거

| 메트릭 | 트리거 | 조치 |
|--------|----------|--------|
| **CPU** | 70% 초과 지속 | 레플리카 추가 |
| **메모리** | 75% 초과 지속 | 레플리카 추가 또는 업그레이드 |
| **Queue Depth** | 1000 초과 | 워커 추가 |
| **커넥션** | 최대의 80% 초과 | 데이터베이스 스케일링 |

#### 수직 확장 트리거

| 메트릭 | 트리거 | 조치 |
|--------|----------|--------|
| **단일 노드 CPU** | 90% 초과 | 인스턴스 타입 업그레이드 |
| **I/O 바운드** | 높은 I/O wait | SSD 최적화로 이전 |
| **요청당 메모리** | 증가 중 | 누수 프로파일링 |

### 비용 모델링

#### 추출당 LLM 비용

| 샘플 크기 | Anthropic | OpenAI | 혼합 |
|-------------|------------|---------|--------|
| 100 | $0.008 | $0.012 | $0.010 |
| 500 | $0.032 | $0.048 | $0.040 |
| 1000 | $0.064 | $0.096 | $0.080 |
| 5000 | $0.32 | $0.48 | $0.40 |

**비용 최적화 전략**:
- 초기 분석에 더 작은 모델 사용
- 공격적으로 캐시
- 가능하면 분석 배칭
- 대량 필요에 로컬 모델 검토

#### 인프라 비용 구성

| 구성 요소 | 월간 비용 | 요청 1K당 |
|-----------|---------------|-------------------|
| **API 서버** | $1,200 | $0.24 |
| **워커** | $800 | $0.16 |
| **데이터베이스** | $600 | $0.12 |
| **캐시** | $300 | $0.06 |
| **LLM API** | $2,000 | $0.40 |
| **합계** | $4,900 | $0.98 |

---

## 성능 테스팅

### 부하 테스트

#### K6 구성

```javascript
// load-test.js
import http from 'k6/http';
import { check } from 'k6';

export let options = {
  stages: [
    { duration: '2m', target: 50 },   // Ramp up
    { duration: '5m', target: 50 },   // Sustained
    { duration: '2m', target: 100 },  // Ramp up
    { duration: '5m', target: 100 },  // Sustained
    { duration: '2m', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% under 500ms
    http_req_failed: ['rate<0.01'],     // <1% errors
  },
};

export default function() {
  const response = http.post(
    'https://api.idiomark.org/v1/analyze',
    JSON.stringify({
      texts: ['Sample text']
    }),
    { headers: { 'Content-Type': 'application/json' }}
  );

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
}
```

**부하 테스트 실행**:

```bash
k6 run load-test.js
```

### 스트레스 테스트

#### 한계점 찾기

```bash
# Gradually increase load until failure
idiomark-ops stress test --start 10 --increment 10 --max 1000

# Monitor for:
# - Error rate spike
# - Latency increase
# - Service crashes
```

### 소크 테스트

#### 장시간 부하

```bash
# Run for 24 hours at 50% capacity
idiomark-ops soak-test --duration 24h --load 50

# Monitor for:
# - Memory leaks
# - Connection pool exhaustion
# - Degradation over time
```

---

## 성능 모니터링

### 실시간 모니터링

#### 메트릭 대시보드

**URL**: https://grafana.idiomark.org/d/performance

**핵심 패널**:
1. 요청 지연 히트맵
2. 엔드포인트별 에러율
3. 어댑터 헬스 대시보드
4. LLM 비용 추적
5. 캐시 성능

#### 알림

| 메트릭 | 경고 | 크리티컬 |
|---------|----------|----------|
| **p95 지연** | 500ms 초과 | 1000ms 초과 |
| **에러율** | 0.5% 초과 | 1% 초과 |
| **Queue Depth** | 1000 초과 | 5000 초과 |
| **캐시 히트율** | 60% 미만 | 40% 미만 |

### 성능 회귀 탐지

#### 베이스라인 비교

```bash
# Compare current performance with baseline
idiomark-ops perf compare --baseline yesterday

# Output:
# Extract 1000 items: 18.2s vs 24.1s (↑24% improvement)
# API p95 latency: 234ms vs 312ms (↑25% improvement)
# Cache hit rate: 87% vs 82% (↑6% improvement)
```

---

**성능에 대한 질문은 다음으로 문의:** perf@idiomark.org
