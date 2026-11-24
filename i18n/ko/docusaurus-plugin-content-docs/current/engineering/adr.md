# 아키텍처 결정 기록 (ADR)

> **저장소**: Idiomark
> **유지보수**: 코어 아키텍처 팀
> **마지막 업데이트**: 2026-02-11

---

## ADR이란?

아키텍처 결정 기록(ADR)은 프로젝트의 중요한 아키텍처 결정을 문서화합니다. 각 ADR은 다음을 담습니다:

1. **배경(Context)** - 해결하려는 문제
2. **결정** - 무엇을 하기로 결정했는지
3. **결과** - 결정의 결과 (긍정적 및 부정적)
4. **대안** - 그 외에 검토한 것들

**ADR이 중요한 이유**: 미래의 유지보수자(미래의 자신 포함)는 무언가가 왜 그런 식으로 만들어졌는지 이해해야 합니다. ADR은 의도를 파악하기 위해 git 히스토리를 뒤지는 "고고학"을 방지합니다.

---

## 목차

| ADR | 제목 | 상태 | 날짜 |
|-----|-------|--------|------|
| [001](#adr-001) | pnpm 워크스페이스 기반 모노레포 | Accepted | 2025-01-15 |
| [002](#adr-002) | 모든 패키지에 TypeScript Strict 모드 적용 | Accepted | 2025-01-15 |
| [003](#adr-003) | 인프라 내장 베이스 어댑터 클래스 | Accepted | 2025-01-20 |
| [004](#adr-004) | 토큰 버킷 Rate Limiting | Accepted | 2025-01-20 |
| [005](#adr-005) | 다단계 캐싱 전략 | Accepted | 2025-01-22 |
| [006](#adr-006) | 런타임 검증을 위한 Zod | Accepted | 2025-01-25 |
| [007](#adr-007) | 대용량 텍스트 분석을 위한 청크 | Accepted | 2025-02-01 |
| [008](#adr-008) | TTL 기반 인메모리 캐시 | Accepted | 2025-02-01 |
| [009](#adr-009) | 어댑터 레지스트리 패턴 | Accepted | 2025-02-05 |
| [010](#adr-010) | 디지털 서명이 포함된 Idiomark 파일 형식 | Accepted | 2025-02-10 |
| [011](#adr-011) | 재현 가능한 빌드 | ✅ Accepted | 2026-02-17 |
| [012](#adr-012) | 순방향 완전성 (Double Ratchet) | ✅ Accepted | 2026-02-17 |

---

## ADR-001: pnpm 워크스페이스 기반 모노레포 {#adr-001}

**상태**: Accepted
**날짜**: 2025-01-15
**작성자**: @idiomark-core-team
**결정자**: 코어 팀

### 배경

Idiomark 프로젝트는 여러 관련 패키지로 구성됩니다:
- 코어 추출 로직
- 플랫폼 어댑터 (50개 이상 예상)
- CLI 도구
- 웹 인터페이스
- 다국어 SDK

**문제**: 이 패키지들을 어떻게 구성해야 할까요?

### 결정

다음 구조의 **pnpm 모노레포**를 사용합니다:

```
idiomark/
├── packages/
│   ├── core/           # Core extraction library
│   ├── cli/            # Command-line interface
│   ├── sdk/            # JavaScript/TypeScript SDK
│   ├── adapters/       # Individual adapter packages
│   │   ├── github/
│   │   ├── twitter/
│   │   └── ...
│   ├── inference/      # Inference integration
│   └── web/            # Next.js web app
├── pnpm-workspace.yaml
└── package.json
```

**핵심 구성**:

```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
  - 'packages/adapters/*'
```

### 결과

#### 긍정적

- **단일 진실 공급원**: 모든 코드가 하나의 저장소에
- **공유 도구**: ESLint 설정 하나, TypeScript 설정 하나
- **원자적 커밋**: 코어 + 어댑터를 하나의 PR에서 변경
- **더 쉬운 온보딩**: 저장소 하나만 클론하면 전부 갖춰짐
- **로컬 개발**: 로컬 코어를 대상으로 어댑터 테스트 가능
- **효율적인 CI**: Turbo가 빌드를 최적화할 수 있음

#### 부정적

- **긴 초기 클론**: 어댑터 전용 작업이라도 전체 저장소 필요
- **결합된 릴리스**: 브레이킹 체인지에는 조율된 버전 업 필요
- **CI 복잡성**: 영향받는 패키지의 테스트만 실행하도록 구성 필요

### 검토한 대안

#### 멀티 레포 (패키지별 분리)

**장점**:
- 독립적인 버전 관리
- 단일 패키지 작업 시 더 빠른 클론
- 명확한 소유권 경계

**단점**:
- 도구 중복 (15개 이상의 package.json, 설정 파일)
- 패키지 간 변경에 여러 PR 필요
- 어려운 로컬 개발 (npm link 필요)
- 높은 CI/CD 오버헤드

**기각되지 않음**: 실제로 별도 프로젝트에는 사용 (예: 완전히 독립적인 도구 라이브러리를 분리하는 경우)하나, 긴밀하게 결합된 패키지에는 너무 무겁습니다.

#### 단일 패키지

**장점**:
- 가장 단순한 구조
- 설치할 의존성 하나

**단점**:
- 어댑터를 개별적으로 설치할 수 없음
- tree-shaking 이점 없음
- 전부 아니면 전무 의존성

**기각**: 사용자가 필요한 어댑터만 설치할 수 있어야 합니다.

#### Lerna / Nx

**장점**:
- 성숙한 모노레포 도구
- 풍부한 기능 세트

**단점**:
- 추가 의존성
- 가파른 학습 곡선
- pnpm 워크스페이스가 동일한 기능 제공

**기각**: pnpm 워크스페이스가 네이티브하고 더 단순하며, 그것으로 충분합니다.

### 관련 결정

- [ADR-012](#adr-012): 빌드 오케스트레이션을 위한 Turbo
- ADR-013: 버전 관리를 위한 Changesets (아직 작성되지 않음)

### 참고 자료

- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Monorepo Patterns](https://monorepo.tools/)

---

## ADR-002: 모든 패키지에 TypeScript Strict 모드 적용 {#adr-002}

**상태**: Accepted
**날짜**: 2025-01-15
**작성자**: @idiomark-core-team

### 배경

TypeScript는 여러 엄격함 수준을 제공합니다. 더 엄격할수록 컴파일 시점에 더 많은 버그를 잡지만 코드가 더 장황해질 수 있습니다.

### 결정

모든 패키지는 추가 strict 옵션과 함께 **TypeScript strict 모드**를 사용해야 합니다(MUST):

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitReturns": true
  }
}
```

### 결과

#### 긍정적

- **null/undefined 버그 포착**: `noUncheckedIndexedAccess`가 undefined에 대한 배열 접근 방지
- **더 나은 IDE 지원**: 더 많은 타입은 더 나은 자동완성을 의미
- **자기 문서화**: 타입이 인라인 문서 역할
- **리팩토링 확신**: 컴파일러가 문제를 잡아줄 것을 알고 자신 있게 변경
- **더 나은 에러 메시지**: 더 구체적인 타입이 더 유용한 에러로 이어짐

#### 부정적

- **초기 학습 곡선**: 새 기여자는 strict 모드가 어렵게 느껴질 수 있음
- **더 장황한 타입**: 때때로 명시적 타입 어노테이션 필요
- **더 긴 컴파일 시간**: 추가 타입 검사가 오버헤드를 더함
- **더 많은 타입 테스트**: 타입 수준 동작에 대한 테스트가 필요할 수 있음

### 검토한 대안

#### 느슨한 TypeScript (Non-Strict)

**장점**:
- 초기 작성이 더 빠름
- 컴파일러와 씨름할 필요가 적음

**단점**:
- 런타임 null/undefined 에러가 흔함
- 덜 신뢰할 수 있는 리팩토링
- 잘못된 안심감 (타입은 있지만 약함)

**기각**: 안전성 이득이 초기 마찰의 가치가 있습니다.

#### TS 빌드 단계 없는 JSDoc

**장점**:
- 빌드 단계 불필요
- 순수 JS와 호환

**단점**:
- 제한적인 타입 검사
- 열악한 도구 지원
- 타입 수준 프로그래밍 불가

**기각**: 타입 힌트가 아닌 완전한 타입 안전성을 원합니다.

---

## ADR-003: 인프라 내장 베이스 어댑터 클래스 {#adr-003}

**상태**: Accepted
**날짜**: 2025-01-20
**작성자**: @idiomark-core-team

### 배경

50개 이상의 플랫폼 어댑터를 지원할 계획입니다. 모든 어댑터에 공통되는 관심사:
- Rate limiting
- 캐싱
- 재시도 로직
- 인증
- 에러 처리
- 메트릭 수집

**문제**: 이 로직을 50번 이상 중복하지 않으려면?

### 결정

모든 공통 인프라를 제공하는 **BaseAdapter** 추상 클래스를 생성합니다:

```typescript
export abstract class BaseAdapter {
  protected rateLimiter: RateLimiter;
  protected cacheManager: CacheManager;
  protected retryHandler: RetryHandler;
  protected authManager: AuthManager;
  protected errorHandler: ErrorHandler;
  protected metricsCollector: MetricsCollector;

  // High-level extract method with all infrastructure built-in
  async extract(options: FetchOptions): Promise<NormalizedContent[]> {
    await this.validateAuth(options);
    await this.rateLimiter.throttle();

    const cached = await this.cacheManager.get(options);
    if (cached) return cached;

    const raw = await this.retryHandler.execute(() =>
      this.fetchContent(options)
    );

    const normalized = this.normalize(raw);
    await this.cacheManager.set(options, normalized);

    return normalized;
  }

  // Abstract methods - platform-specific
  protected abstract fetchContent(options: FetchOptions): Promise<RawContent[]>;
  protected abstract normalize(raw: RawContent): NormalizedContent;
}
```

**어댑터 작성자는 2개의 메서드만 구현합니다**:
- `fetchContent()` - 플랫폼별 데이터 페칭
- `normalize()` - 플랫폼 데이터를 `NormalizedContent`로 변환

### 결과

#### 긍정적

- **막대한 코드 절감**: 약 5000줄의 인프라를 한 번만 구현
- **일관성**: 모든 어댑터가 동일하게 동작
- **낮은 기여 장벽**: 새 어댑터 제작이 며칠이 아닌 몇 시간 내 가능
- **쉬운 업그레이드**: 베이스 클래스 업데이트 시 모든 어댑터가 개선 사항 상속
- **테스트 용이성**: 인프라를 50번이 아닌 한 번만 테스트

#### 부정적

- **베이스 클래스 복잡성**: 베이스 클래스가 큼 (약 2700줄)
- **학습 곡선**: 베이스 클래스 아키텍처 이해 필요
- **경직성**: 베이스 클래스가 지원하지 않는 동작 커스터마이징이 어려움
- **God 객체 위험**: 베이스 클래스가 지나치게 모놀리식해질 수 있음

**완화 방안**: 어댑터 작성자를 위한 광범위한 문서와 예제.

### 검토한 대안

#### 컴포지션 (베이스 상속 대신 RateLimiter 보유)

**장점**:
- 더 유연함 (컴포넌트 교체 가능)
- 더 작은 클래스
- 격리된 테스트가 쉬움

**단점**:
- 어댑터마다 더 많은 보일러플레이트
- 일관성 없는 구현 (일부는 재시도를 잊을 수 있음)
- 업그레이드가 어려움 (변경 시 모든 어댑터 수정 필요)

**기각**: 컴포지션은 더 유연하지만 일관성 없는 구현으로 이어집니다. 어댑터에는 유연성보다 일관성을 중시합니다.

#### 믹스인

**장점**:
- 조합 가능한 기능
- 기능을 자유롭게 조합 가능

**단점**:
- TypeScript의 믹스인 지원이 불편함
- 제어 흐름 이해가 어려움
- 이름 충돌 문제

**기각**: 믹스인은 베이스 클래스 방식 대비 명확한 이점 없이 복잡성만 더합니다.

#### 프레임워크 코드 생성

**장점**:
- 어댑터 저장소의 모든 코드를 볼 수 있음
- 상속 계층 없음

**단점**:
- 생성된 코드는 커스터마이징이 어려움
- 업그레이드에 재생성 필요
- git 히스토리의 중복

**기각**: 생성보다 실제 코드 재사용을 선호합니다.

### 관련 결정

- [ADR-004](#adr-004): 토큰 버킷 rate limiting
- [ADR-005](#adr-005): 다단계 캐싱

### 참고 자료

- [어댑터 프레임워크 문서](../adapter-framework.md)

---

## ADR-004: 토큰 버킷 Rate Limiting {#adr-004}

**상태**: Accepted
**날짜**: 2025-01-20
**작성자**: @idiomark-core-team

### 배경

플랫폼마다 rate limit이 다릅니다:
- GitHub: 시간당 5000 요청 (인증 시)
- Twitter: 등급별 상이 (무료 15/15분, Pro 300/3시간)
- Reddit: 분당 600 요청

**문제**: 처리량을 최대화하면서 rate limit을 존중하려면?

### 결정

Rate limiting에 **토큰 버킷 알고리즘**을 구현합니다:

```typescript
class RateLimiter {
  #tokens: number;
  #maxTokens: number;
  #refillRate: number; // tokens per second
  #lastRefill: number;

  constructor(maxTokens: number, refillRate: number) {
    this.#tokens = maxTokens;
    this.#maxTokens = maxTokens;
    this.#refillRate = refillRate;
    this.#lastRefill = Date.now();
  }

  async throttle(): Promise<void> {
    this.#refill();

    if (this.#tokens >= 1) {
      this.#tokens--;
      return;
    }

    // Calculate wait time
    const waitTime = (1 - this.#tokens) / this.#refillRate * 1000;
    await sleep(waitTime);
    this.#tokens = 0;
  }

  #refill(): void {
    const now = Date.now();
    const elapsed = (now - this.#lastRefill) / 1000;
    const refillAmount = elapsed * this.#refillRate;

    this.#tokens = Math.min(this.#maxTokens, this.#tokens + refillAmount);
    this.#lastRefill = now;
  }
}
```

**핵심 기능**:
1. **엔드포인트별 제한**: 엔드포인트마다 다른 제한
2. **동적 조정**: rate limit 헤더를 읽어 제한 조정
3. **대기 시간 예측**: 호출자에게 정확한 대기 시간 안내
4. **버스트 허용**: 최대 토큰까지 짧은 버스트 허용

### 결과

#### 긍정적

- **공정한 할당**: 모든 요청이 공정한 접근을 받음
- **버스트 처리**: 차단 없이 짧은 버스트 처리 가능
- **예측 가능성**: 대기 시간을 사전에 알 수 있음
- **표준 알고리즘**: 문서화가 잘 되어 있고 검증됨
- **썬더링 허드 없음**: 요청을 고르게 분산

#### 부정적

- **rate limit 지식 필요**: 플랫폼의 제한을 알아야 함
- **용량 낭비**: 사용되지 않은 토큰은 소멸 (무한히 적립되지 않음)
- **시계 의존성**: 시스템 시계에 의존

**완화 방안**:
- 헤더에서 제한 자동 발견
- 미지 플랫폼을 위한 보수적 기본값

### 검토한 대안

#### 고정 윈도우 (시 경계에서 리셋)

**장점**:
- 구현이 간단
- 이해하기 쉬움

**단점**:
- 스파이크 동작: 윈도우 시작 시 버스트, 끝에서 한계
- 불공정: 리셋 직전 요청이 윈도우 전체를 낭비

**기각**: 토큰 버킷이 더 매끄러운 경험을 제공합니다.

#### 슬라이딩 윈도우 로그

**장점**:
- 더 정확한 rate limiting
- 버스트 없음

**단점**:
- 더 높은 메모리: 모든 요청 타임스탬프 저장 필요
- 더 높은 CPU: 오래된 타임스탬프 정리 필요

**기각**: 토큰 버킷이 더 단순하고 우리 사용 사례에 충분합니다.

#### 누출 버킷

**장점**:
- 요청률을 평탄화

**단점**:
- 덜 직관적: 토큰 기반이 아닌 큐 기반
- 덜 유연함: 버스트 허용 구성이 어려움

**기각**: API rate limiting에는 토큰 버킷이 더 직관적입니다.

---

## ADR-005: 다단계 캐싱 전략 {#adr-005}

**상태**: Accepted
**날짜**: 2025-01-22
**작성자**: @idiomark-core-team

### 배경

어댑터 페치 작업은 비쌉니다:
- API 호출에는 rate limit이 있음
- 네트워크 왕복은 느림
- 일부 플랫폼은 요청당 과금

**문제**: 중복 API 호출을 최소화하려면?

### 결정

**2단계 캐싱**(L1 + L2)을 구현합니다:

```typescript
class CacheManager {
  // L1: In-memory LRU cache (fastest)
  #l1Cache: LRUCache<string, CachedData>;
  // L2: Persistent cache (slower but survives restarts)
  #l2Cache: RedisCache | FileCache;

  async get(key: string): Promise<NormalizedContent[] | null> {
    // Check L1 first
    const l1Value = this.#l1Cache.get(key);
    if (l1Value && !this.isExpired(l1Value)) {
      return l1Value.data;
    }

    // Fall back to L2
    if (this.#l2Cache) {
      const l2Value = await this.#l2Cache.get(key);
      if (l2Value && !this.isExpired(l2Value)) {
        // Promote to L1
        this.#l1Cache.set(key, l2Value);
        return l2Value.data;
      }
    }

    return null;
  }

  async set(key: string, value: NormalizedContent[], ttl: number): Promise<void> {
    const cached = { data: value, expiresAt: Date.now() + ttl };
    this.#l1Cache.set(key, cached);
    if (this.#l2Cache) {
      await this.#l2Cache.set(key, cached);
    }
  }
}
```

**캐시 키 전략**: 페치 옵션의 결정론적 해시

```typescript
function getCacheKey(options: FetchOptions): string {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(options))
    .digest('hex');
}
```

**기본 TTL**: 1시간 (어댑터별 설정 가능)

### 결과

#### 긍정적

- **극적인 속도 향상**: 캐시 히트는 API 호출 대비 즉각적
- **감소된 rate limit 부담**: 실제 API 호출 감소
- **비용 절감**: 유료 플랫폼의 API 호출 감소
- **더 나은 UX**: 반복 쿼리에 대한 더 빠른 응답
- **우아한 성능 저하**: L2를 사용할 수 없어도 L1 동작

#### 부정적

- **오래된 데이터 위험**: 캐시된 데이터가 outdated일 수 있음
- **메모리 사용량**: L1 캐시가 메모리 사용
- **복잡성**: 캐시 무효화 관리 필요
- **콜드 스타트**: 첫 요청은 여전히 느림

**완화 방안**:
- 설정 가능한 TTL
- 수동 캐시 무효화 API
- 자주 사용되는 쿼리에 대한 캐시 워밍

### 검토한 대안

#### 단일 계층 인메모리 캐시

**장점**:
- 더 단순한 구현
- 더 빠름 (L2 조회 없음)

**단점**:
- 재시작 시 소실
- 프로세스 간 공유 불가

**기각**: L2는 복잡성의 가치가 있는 영속성과 프로세스 간 공유를 제공합니다.

#### 단일 계층 영속 캐시

**장점**:
- 더 단순한 구현
- 재시작 후에도 데이터 유지

**단점**:
- 인메모리보다 느림
- 더 높은 지연 시간

**기각**: L1이 핫 데이터에 상당한 속도 향상을 제공합니다.

#### 캐싱 없음

**장점**:
- 항상 신선한 데이터
- 더 단순함

**단점**:
- 훨씬 느림
- rate limit 낭비
- 반복 쿼리에 대한 열악한 UX

**기각**: 캐싱의 이점이 너무 큽니다.

### 관련 결정

- [ADR-008](#adr-008): TTL 기반 인메모리 캐시
- [ADR-003](#adr-003): 캐싱 내장 베이스 어댑터

---

## ADR-006: 런타임 검증을 위한 Zod {#adr-006}

**상태**: Accepted
**날짜**: 2025-01-25
**작성자**: @idiomark-core-team

### 배경

Idiomark 파일은 검증이 필요한 외부 데이터입니다:
- 파일이 잘못된 형식일 수 있음
- 외부 API가 예상치 못한 데이터를 반환할 수 있음
- LLM 응답이 예상 스키마와 일치하지 않을 수 있음

**문제**: 런타임에 데이터를 검증하려면?

### 결정

모든 런타임 검증에 **Zod**를 사용합니다:

```typescript
import { z } from 'zod';

const VoiceSchema = z.object({
  tone: z.object({
    primary: z.string(),
    secondary: z.string().optional(),
    confidence: z.number().min(0).max(1)
  }),
  formality: z.number().min(0).max(1),
  humor: z.number().min(0).max(1),
  sarcasm: z.number().min(0).max(1),
  enthusiasm: z.number().min(0).max(1),
  directness: z.number().min(0).max(1)
});

const PersonalitySchema = z.object({
  voice: VoiceSchema,
  patterns: PatternsSchema,
  domains: DomainsSchema,
  values: ValuesSchema,
  knowledge: KnowledgeSchema
});

// Type inference
export type Voice = z.infer<typeof VoiceSchema>;

// Validation
function validateIdiomarkFile(data: unknown): IdiomarkFile {
  return IdiomarkFileSchema.parse(data);
}
```

**전반적인 사용**:

```typescript
// Validate external API responses
const githubUser = GitHubUserSchema.parse(response.json());

// Validate LLM outputs
const analysis = PersonalityAnalysisSchema.parse(llmResponse);

// Validate Idiomark files
const idiomarkFile = IdiomarkFileSchema.parse(rawFile);
```

### 결과

#### 긍정적

- **타입 안전성**: 동일한 소스에서 런타임 검증 + TypeScript 타입
- **상세한 에러**: Zod가 명확한 에러 메시지 제공
- **조합 가능**: 스키마를 결합할 수 있음
- **추론**: 스키마에서 TypeScript 타입 도출
- **제로 의존성**: Zod는 가벼움

#### 부정적

- **스키마 중복**: Zod 스키마와 잠재적으로 TypeScript 인터페이스 모두 유지 필요
- **런타임 오버헤드**: 검증이 CPU 시간 추가
- **학습 곡선**: Zod API 학습 필요

**완화 방안**:
- 타입 추론으로 스키마에서 타입 도출
- 성능이 중요한 곳에서는 검증 결과 캐시

### 검토한 대안

#### 수동 검증

**장점**:
- 의존성 없음
- 완전한 제어

**단점**:
- 보일러플레이트 과다
- 오류 발생 가능성 높음
- 일관성 없는 에러 메시지

**기각**: Zod의 이점이 의존성 추가의 가치가 있습니다.

#### io-ts

**장점**:
- 함수형 프로그래밍 스타일
- 더 성숙함

**단점**:
- 더 복잡한 API
- 더 나쁜 에러 메시지
- 덜 대중적

**기각**: Zod가 더 나은 인체공학과 에러 메시지를 제공합니다.

#### class-validator

**장점**:
- 데코레이터 기반
- 클래스와 호환

**단점**:
- class-transformer 필요
- 데코레이터 과다
- 타입 우선이 아님

**기각**: Zod의 스키마 우선 접근이 더 깔끔합니다.

#### 런타임 검증 없음

**장점**:
- 가장 빠름
- 가장 단순함

**단점**:
- 잘못된 형식의 데이터로 런타임 크래시
- 조용한 데이터 손상 가능

**기각**: 외부 데이터는 반드시(MUST) 검증되어야 합니다.

---

## ADR-007: 대용량 텍스트 분석을 위한 청킹 {#adr-007}

**상태**: Accepted
**날짜**: 2025-02-01
**작성자**: @idiomark-core-team

### 배경

LLM에는 컨텍스트 윈도우 한도가 있습니다:
- Claude 3: 약 200k 토큰 (약 750k 문자)
- GPT-4: 약 128k 토큰 (약 500k 문자)
- 대용량 사용자 히스토리는 한도를 초과할 수 있음

**문제**: LLM 컨텍스트 윈도우보다 큰 콘텐츠를 분석하려면?

### 결정

문장 경계에서 **지능적인 청킹**을 구현합니다:

```typescript
const CHUNK_SIZE = 15000; // characters
const CHUNK_OVERLAP = 500; // characters

function chunkText(text: string): string[] {
  const chunks: string[] = [];
  let remaining = text;

  while (remaining.length > CHUNK_SIZE) {
    // Find break point at sentence boundary
    let breakPoint = CHUNK_SIZE;

    // Look for sentence ending within last 500 chars
    const searchArea = remaining.substring(CHUNK_SIZE - 500, CHUNK_SIZE + 500);
    const sentenceEnd = searchArea.match(/[.!?]+\s/g);

    if (sentenceEnd) {
      const lastEnd = sentenceEnd[sentenceEnd.length - 1].index!;
      breakPoint = CHUNK_SIZE - 500 + lastEnd + 1;
    }

    chunks.push(remaining.substring(0, breakPoint).trim());
    remaining = remaining.substring(breakPoint - CHUNK_OVERLAP);
  }

  if (remaining.length > 0) {
    chunks.push(remaining.trim());
  }

  return chunks;
}
```

**분석 전략**:
1. 문장 경계에서 텍스트 청킹
2. 각 청크를 독립적으로 분석
3. 신뢰도 가중치로 결과 병합
4. 겹치는 영역은 평균으로 처리

### 결과

#### 긍정적

- **임의 크기 처리**: 어떤 크기의 텍스트든 분석 가능
- **컨텍스트 보존**: 겹침이 경계 아티팩트 방지
- **병렬화 가능**: 청크를 병렬로 분석 가능
- **품질**: 문장 경계가 의미를 유지

#### 부정적

- **복잡한 병합**: 결과를 지능적으로 결합해야 함
- **겹침 중복**: 일부 콘텐츠가 두 번 분석됨
- **비용**: 더 많은 청크 = 더 많은 API 호출
- **경계 효과**: 청크가 문장 간 컨텍스트를 잃을 수 있음

**완화 방안**:
- 설정 가능한 청크 크기
- 신뢰도 가중치를 적용한 스마트 결과 병합
- 청크 분석 후 요약 분석

### 검토한 대안

#### 잘라내기(Truncation)

**장점**:
- 간단함
- 병합 불필요

**단점**:
- 데이터 손실
- 불완전한 분석

**기각**: 잘라내는 것보다 모든 데이터를 분석하는 것이 낫습니다.

#### 스트리밍 분석

**장점**:
- 청킹 불필요
- 실시간 결과

**단점**:
- 대부분의 LLM이 지원하지 않음
- 복잡한 상태 관리

**기각**: LLM이 아직 스트리밍 입력을 지원하지 않습니다.

#### 샘플링

**장점**:
- 전체 분석보다 빠름
- 더 적은 API 호출

**단점**:
- 중요한 패턴을 놓칠 수 있음
- 불완전한 그림

**기각**: 성격 분석에서는 속도보다 완전성이 중요합니다.

---

## ADR-008: TTL 기반 인메모리 캐시 {#adr-008}

**상태**: Accepted
**날짜**: 2025-02-01
**작성자**: @idiomark-core-team

### 배경

LLM 분석은 비쌉니다:
- 요청당 API 비용
- LLM 제공자의 rate limit
- 동일한 콘텐츠가 여러 번 분석될 수 있음

**문제**: LLM 분석 결과를 캐시하려면?

### 결정

`PersonalityAnalyzer`를 위해 **TTL 기반 인메모리 LRU 캐시**를 구현합니다:

```typescript
class PersonalityAnalyzer {
  #cache = new Map<string, { result: PersonalityAnalysis; expiresAt: number }>();
  #CACHE_TTL = 3600000; // 1 hour

  async analyze(text: string, options?: AnalysisOptions): Promise<PersonalityAnalysis> {
    const cacheKey = this.getCacheKey(text, options);

    // Check cache
    const cached = this.#cache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.result;
    }

    // Not in cache or expired, analyze
    const result = await this.performAnalysis(text, options);

    // Store in cache
    this.#cache.set(cacheKey, {
      result,
      expiresAt: Date.now() + this.#CACHE_TTL
    });

    // Prune old entries
    this.pruneCache();

    return result;
  }

  private pruneCache(): void {
    const now = Date.now();
    for (const [key, value] of this.#cache.entries()) {
      if (value.expiresAt < now) {
        this.#cache.delete(key);
      }
    }
  }
}
```

**캐시 키 전략**: 텍스트 + 옵션의 해시

```typescript
private getCacheKey(text: string, options?: AnalysisOptions): string {
  return crypto.createHash('sha256')
    .update(text)
    .update(JSON.stringify(options ?? {}))
    .digest('hex');
}
```

### 결과

#### 긍정적

- **극적인 비용 절감**: 반복 쿼리는 무료
- **더 빠른 응답**: 캐시 히트는 즉각적
- **감소된 rate limit 부담**: 더 적은 LLM API 호출
- **단순한 구현**: 외부 의존성 없음

#### 부정적

- **메모리 사용량**: 캐시가 사용량과 함께 증가
- **오래된 결과**: 동일 텍스트가 시간에 따라 다른 결과를 낼 수 있음
- **프로세스 한정**: 프로세스 간 공유 불가
- **재시작 시 소실**: 캐시가 영속되지 않음

**완화 방안**:
- TTL이 최종적인 신선도 보장
- 수동 무효화 API
- 설정 가능한 캐시 크기 제한

### 검토한 대안

#### Redis 캐시

**장점**:
- 재시작 간 영속
- 프로세스 간 공유
- 내장된 LRU 퇴거

**단점**:
- 외부 의존성
- 네트워크 지연
- 인프라 비용

**기각**: 단일 프로세스 CLI에는 과합니다. 필요 시 나중에 추가 가능.

#### 캐싱 없음

**장점**:
- 항상 신선한 결과
- 더 단순함

**단점**:
- 비쌈 (LLM 비용)
- 느림
- rate limit 낭비

**기각**: 비용과 성능 이득이 상당합니다.

#### 파일 기반 캐시

**장점**:
- 재시작 간 영속
- 외부 의존성 없음

**단점**:
- 인메모리보다 느림
- I/O 오버헤드
- 동시 접근 문제

**기각**: 현재 사용 사례에는 인메모리로 충분합니다.

---

## ADR-009: 어댑터 레지스트리 패턴 {#adr-009}

**상태**: Accepted
**날짜**: 2025-02-05
**작성자**: @idiomark-core-team

### 배경

50개 이상의 어댑터가 계획되어 있으므로 다음이 필요합니다:
- 발견 메커니즘
- 헬스 모니터링
- 메트릭 집계
- 동적 로딩

**문제**: 어댑터 생태계를 어떻게 관리할까요?

### 결정

**중앙 AdapterRegistry** 클래스를 구현합니다:

```typescript
class AdapterRegistry {
  #adapters = new Map<string, AdapterInfo>();
  #instances = new Map<string, PlatformAdapter>();

  register(info: AdapterInfo): void {
    this.#adapters.set(info.name, info);
    this.emit('registered', info);
  }

  async get(name: string, auth?: any): Promise<PlatformAdapter> {
    // Check if already instantiated
    if (this.#instances.has(name)) {
      return this.#instances.get(name)!;
    }

    // Get adapter info
    const info = this.#adapters.get(name);
    if (!info) {
      throw new AdapterNotFoundError(name);
    }

    // Dynamic import
    const module = await import(info.package);
    const AdapterClass = module.default || module[info.className];

    // Create instance with auth
    const instance = new AdapterClass({ auth });
    this.#instances.set(name, instance);

    return instance;
  }

  search(query: string): AdapterInfo[] {
    const results: AdapterInfo[] = [];

    for (const adapter of this.#adapters.values()) {
      if (adapter.name.includes(query) ||
          adapter.category.includes(query) ||
          adapter.tags.includes(query)) {
        results.push(adapter);
      }
    }

    return results;
  }

  async healthCheck(name: string): Promise<AdapterHealth> {
    const adapter = await this.get(name);
    return adapter.healthCheck();
  }
}
```

**레지스트리 JSON**:

```json
{
  "adapters": [
    {
      "name": "github",
      "version": "1.0.0",
      "package": "@idiomark/adapter-github",
      "className": "GitHubAdapter",
      "category": "development",
      "platform": "github.com",
      "website": "https://github.com",
      "docs": "https://docs.github.com",
      "auth": ["bearer_token"],
      "rateLimit": {
        "authenticated": 5000,
        "unauthenticated": 60,
        "window": "hour"
      },
      "status": "stable",
      "tags": ["git", "code", "development"]
    }
  ]
}
```

### 결과

#### 긍정적

- **중앙 발견**: 모든 어댑터를 찾는 한 곳
- **헬스 모니터링**: 어댑터 헬스 확인 가능
- **동적 로딩**: 온디맨드로 어댑터 로드
- **메트릭 집계**: 모든 어댑터에 걸친 메트릭 수집
- **쉬운 테스트**: 테스트에서 레지스트리 모킹 가능

#### 부정적

- **중앙 장애 지점**: 레지스트리 문제가 모든 어댑터에 영향
- **추가 복잡성**: 레지스트리 유지보수 필요
- **동기화**: 레지스트리 JSON이 코드와 동기화 유지 필요

**완화 방안**:
- 코드로부터의 레지스트리 생성
- 레지스트리 관리를 위한 CLI 명령어
- 로드 시 검증

### 검토한 대안

#### 직접 임포트

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github';
const adapter = new GitHubAdapter({ token });
```

**장점**:
- 간단함
- 직접 의존성

**단점**:
- 발견 메커니즘 없음
- 헬스 모니터링 없음
- 테스트에서 모킹이 어려움

**기각**: 레지스트리가 필수 인프라를 제공합니다.

#### 플러그인 시스템

**장점**:
- 동적 발견
- 자가 등록

**단점**:
- 더 복잡함
- 보안 우려 (임의 코드)

**기각**: 어댑터 사용 사례에는 과합니다.

---

## ADR-010: 디지털 서명이 포함된 Idiomark 파일 형식 {#adr-010}

**상태**: Accepted
**날짜**: 2025-02-10
**작성자**: @idiomark-core-team

### 배경

Idiomark 파일은 성격 프로필을 나타냅니다. 사용자는:
- Idiomark 파일을 공개적으로 공유
- 프로필의 진위성 검증
- 변조 탐지

을 원할 수 있습니다.

**문제**: Idiomark 파일의 무결성과 진위성을 어떻게 보장할까요?

### 결정

Idiomark 파일 형식에 선택적 **디지털 서명** 필드를 추가합니다:

```typescript
interface IdiomarkFile {
  idiomark: string;              // "1.0.0"
  id: string;               // "idiomark_abc123..."
  created: string;           // ISO timestamp
  updated: string;           // ISO timestamp
  metadata: IdiomarkMetadata;
  personality: Personality;
  signature?: string;        // NEW: Digital signature
}
```

**서명 과정**:

```typescript
import { createSign, createVerify } from 'crypto';

function signIdiomarkFile(idiomarkFile: IdiomarkFile, privateKey: string): string {
  // Create canonical representation
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const sign = createSign('SHA256');
  sign.update(canonical);
  sign.end();

  return sign.sign(privateKey, 'base64');
}

function verifyIdiomarkFile(idiomarkFile: IdiomarkFile, publicKey: string): boolean {
  if (!idiomarkFile.signature) {
    return false; // No signature
  }

  // Create same canonical representation
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const verify = createVerify('SHA256');
  verify.update(canonical);
  verify.end();

  return verify.verify(publicKey, idiomarkFile.signature, 'base64');
}
```

**서명 필드는 선택 사항**: Idiomark 파일은 서명 없이도 동작하지만, 서명된 파일은 진위성 보장을 제공합니다.

### 결과

#### 긍정적

- **진위성**: 사용자가 프로필 생성자를 검증 가능
- **무결성**: 프로필의 변조 탐지
- **신뢰**: 신뢰할 수 있는 프로필 공유 가능
- **선택 사항**: 기존 워크플로우를 깨지 않음
- **표준**: 확립된 암호 표준 사용

#### 부정적

- **키 관리**: 사용자가 키를 관리해야 함
- **복잡성**: 추가 암호 인프라
- **학습 곡선**: 서명 이해 필요
- **복구**: 키 분실 시 새 파일 서명 불가

**완화 방안**:
- 선택적 기능 (필수 아님)
- 도구 지원 (CLI 서명 명령어)
- 키 관리 문서

### 검토한 대안

#### 해시만 사용

```typescript
hash: string; // SHA256 of content
```

**장점**:
- 변조 탐지
- 더 단순함
- 키 관리 불필요

**단점**:
- 진위성 검증 불가
- 누구나 해시 재계산 가능

**기각**: 서명이 진위성 보장을 제공합니다.

#### 무결성 메커니즘 없음

**장점**:
- 더 단순함

**단점**:
- 무결성 보장 없음
- 프로필 변조가 쉬움

**기각**: 신뢰할 수 있는 프로필에는 무결성이 중요합니다.

#### 블록체인 검증

**장점**:
- 불변성
- 탈중앙화

**단점**:
- 과함
- 비용이 큼
- 복잡함

**기각**: 전통적인 암호화로 충분합니다.

---

## ADR-011: 재현 가능한 빌드 {#adr-011}

**상태**: ✅ Accepted
**날짜**: 2026-02-17
**작성자**: @idiomark-core-team

### 배경

Idiomark는 오픈 소스지만, 사용자는 게시된 npm 패키지가 소스 코드와 일치하는지 검증할 수 없습니다. 이는 공급망 보안에 신뢰 공백을 만듭니다.

### 결정

결정론적 구성과 암호학적 검증을 갖춘 재현 가능한 빌드를 구현합니다:

1. 결정론적 `tsup` 및 TypeScript 구성
2. 모든 아티팩트의 SHA-256 해시가 담긴 빌드 매니페스트
3. GitHub Actions를 통한 SLSA 어테스테이션
4. CLI 검증 명령어 (`idiomark verify @idiomark/core`)

### 구현

- `tsup.config.base.ts` - 결정론적 빌드 구성
- `scripts/verify-build.mjs` - 빌드 검증 및 매니페스트 생성
- [ADR-011 전체 스펙](#adr-011) 참조

### 결과

#### 긍정적

- 공급망 보안: 사용자가 패키지 무결성 검증 가능
- 기본 신뢰: 게시된 패키지가 소스 코드와 정확히 일치
- 감사 추적: 모든 릴리스에 암호학적 증명 존재

#### 부정적

- 미니피케이션 없음: 더 큰 번들 크기
- 빌드 복잡성: 추가 스크립트 필요
- 엄격한 순서: 빌드가 일관된 환경에서 이루어져야 함

### 전체 스펙

[ADR-011 전체 스펙](#adr-011) 참조

---

## ADR-012: 순방향 완전성 (Double Ratchet) {#adr-012}

**상태**: ✅ Accepted
**날짜**: 2026-02-17
**작성자**: @idiomark-core-team

### 배경

정적 키를 사용하는 현재의 대칭 암호화는 키 유출 시 모든 과거 및 미래 데이터가 노출됨을 의미합니다. 민감한 성격 프로필을 다루는 신원 프로토콜에는 순방향 완전성(forward secrecy)이 필수입니다.

### 결정

세션 기반 암호화를 위해 Double Ratchet 알고리즘(Signal Protocol)을 구현합니다:

1. X25519 Diffie-Hellman 키 교환
2. 자동 삭제가 있는 메시지별 키 유도
3. 루트 키, 체인 키, 메시지 키 계층
4. 순서가 뒤바뀐 메시지 전달 지원

### 구현

- `packages/core/src/crypto/ratchet.ts` - Double Ratchet 구현 (테스트 16개 ✅)
- `packages/sync/src/secure-sync.ts` - SecureSyncSession 래퍼 (테스트 17개 ✅)
- X25519를 위한 `@noble/curves` 의존성
- [ADR-012 전체 스펙](#adr-012) 참조

### 결과

#### 긍정적

- 순방향 완전성: 유출된 키가 과거 메시지를 노출하지 않음
- 침해 후 보안: 침해 후에도 보안이 회복 가능
- 표준 알고리즘: 검증된 Signal Protocol 기반

#### 부정적

- 복잡성: 대칭 암호화보다 상당히 복잡
- 상태 관리: ratchet 상태를 영속하고 보호해야 함
- 성능 오버헤드: 각 ratchet 단계마다 DH 연산

### 전체 스펙

[ADR-012 전체 스펙](#adr-012) 참조

---

## ADR 템플릿

새 ADR을 만들 때는 이 템플릿을 사용하세요:

```markdown
## ADR-XXX: [Title]

**Status**: Proposed | Accepted | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2
**Deciders**: Core Team | Community Vote

### Context

[Describe the problem we're trying to solve. What are the constraints? What has changed that makes this decision necessary now?]

### Decision

[What are we doing? Include technical details, code snippets, configuration, etc.]

### Consequences

#### Positive

- [Benefit 1]
- [Benefit 2]

#### Negative

- [Drawback 1]
- [Drawback 2]

**Mitigation**: [How we're addressing the drawbacks]

### Alternatives Considered

#### Alternative Name

**Pros**:
- Pro 1
- Pro 2

**Cons**:
- Con 1
- Con 2

**Rejected**: [Why we didn't choose this]

### Related Decisions

- [ADR-XXX](#adr-xxx): Related decision

### References

- [Link 1]
- [Link 2]
```

---

## ADR 유지보수

### 상태 변경

ADR의 상태는 변경될 수 있습니다:

- **Proposed** → **Accepted**: 결정 승인됨
- **Accepted** → **Deprecated**: 결정이 더 이상 권장되지 않지만 여전히 유효
- **Accepted** → **Superseded**: 새 ADR로 대체됨 (새 ADR 참조)

### ADR 업데이트

구현이 ADR과 다를 경우:
1. 현실을 반영하도록 ADR 업데이트
2. 차이를 설명하는 노트 추가
3. 차이가 크다면 새 ADR 생성

### ADR 은퇴

ADR은 절대 삭제되지 않습니다. 은퇴 시:
1. 상태를 **Deprecated** 또는 **Superseded**로 표시
2. 대체 항목에 대한 노트 추가
3. 역사적 참조를 위해 보존

---

**이 결정들에 대한 질문은 이슈나 디스커션을 열어 주세요.**
