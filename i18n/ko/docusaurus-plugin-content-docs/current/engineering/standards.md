# Idiomark - 엔지니어링 표준

> **마지막 업데이트**: 2026-02-11
> **유지보수**: 코어 엔지니어링 팀
> **상태**: 활성

## 목차

1. [엔지니어링 철학](#engineering-philosophy)
2. [코드 품질 표준](#code-quality-standards)
3. [테스트 요구사항](#testing-requirements)
4. [코드 리뷰 프로세스](#code-review-process)
5. [문서화 요구사항](#documentation-requirements)
6. [성능 표준](#performance-standards)
7. [보안 표준](#security-standards)
8. [릴리스 프로세스](#release-process)

---

## 엔지니어링 철학 {#engineering-philosophy}

### 핵심 원칙

우리의 엔지니어링 문화는 다음과 같은 기본 신념 위에 세워져 있습니다:

1. **기본은 열린 것** - 모든 내부 도구는 공개용을 염두에 두고 만들어야 한다
2. **안정적인 인프라 위에서 빠르게** - 신뢰할 수 있는 기반 위의 빠른 반복
3. **강한 의견, 느슨하게 유지** - 강한 기본값을 갖되 더 나은 아이디어는 환영
4. **출시도 기능이다** - 프로덕션의 미완성 코드는 아무에게도 도움이 되지 않는다
5. **측정된 진행** - 측정할 수 없다면 개선할 수 없다

### 표준의 "이유"

이 표준들은 코드베이스 전반에서 일하는 엔지니어의 인지 부담을 최소화하기 위해 존재합니다. 이 모노레포의 어떤 파일을 열더라도 다음을 할 수 있어야 합니다:

- 5분 안에 아키텍처 패턴 이해
- 테스트의 위치와 실행 방법 파악
- 공개 API의 문서 찾기
- 에러 처리 전략 이해

---

## 코드 품질 표준 {#code-quality-standards}

### 언어 및 런타임 베이스라인

| 구성 요소 | 버전 근거 |
|-----------|-------------------|
| **Node.js** | 18+ LTS - 비동기 캐시, 네이티브 fetch, 안정적인 ESM |
| **TypeScript** | 5.7+ - 최신 타입 내로잉, 데코레이터 지원 |
| **pnpm** | 9+ - 효율적인 모노레포, 엄격한 peer deps |
| **Vitest** | 2+ - 네이티브 ESM, Jest 호환, 더 빠른 실행 |

### TypeScript 표준

#### Strict 모드 구성

모든 패키지는 엄격한 TypeScript 구성을 사용해야 합니다(MUST):

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true
  }
}
```

**근거**: `noUncheckedIndexedAccess`는 TypeScript 코드베이스의 런타임 에러 약 15%를 차지하는 undefined 접근 버그를 방지합니다.

#### 타입 임포트

타입에는 **타입 전용 임포트를 사용**하세요:

```typescript
// ✅ GOOD
import type { IdiomarkFile, Personality } from '@idiomark/core';
import { IdiomarkExtractor } from '@idiomark/core';

// ❌ BAD
import { IdiomarkFile, Personality, IdiomarkExtractor } from '@idiomark/core';
```

**이유**: 더 나은 tree-shaking을 가능하게 하고 타입 전용 임포트의 우발적 런타임 사용을 방지합니다.

#### Interface vs Type

| Interface 사용 | Type 사용 |
|---------------|----------|
| 확장 가능한 공개 API | 유니언 타입, 매핑 타입 |
| 클래스 계약 | 함수 시그니처, 튜플 |
| 확장 가능한 객체 형태 | 복잡한 타입 변환 |

```typescript
// ✅ GOOD: Interface for public API
export interface PlatformAdapter {
  fetchContent(options: FetchOptions): Promise<NormalizedContent[]>;
  normalize(raw: RawContent): NormalizedContent;
}

// ✅ GOOD: Type for unions
export type AuthType = 'bearer_token' | 'oauth2' | 'api_key' | 'basic';

// ✅ GOOD: Type for mapped types
export type FetchOptionsByPlatform<T extends string> = {
  [K in T]: FetchOptions;
};
```

#### 네이밍 컨벤션

| 카테고리 | 컨벤션 | 예시 |
|----------|------------|---------|
| **인터페이스** | PascalCase, 접두사 없음 | `PlatformAdapter`, `IdiomarkFile` |
| **타입** | PascalCase, 접두사 없음 | `FetchOptions`, `AuthConfig` |
| **클래스** | PascalCase | `IdiomarkExtractor`, `RateLimiter` |
| **함수/메서드** | camelCase | `fetchContent()`, `normalize()` |
| **상수** | UPPER_SNAKE_CASE | `MAX_RETRY_ATTEMPTS`, `DEFAULT_TIMEOUT` |
| **비공개 멤버** | #이 붙은 camelCase | `#cache`, `#authManager` |
| **파일 이름** | kebab-case | `platform-adapter.ts`, `rate-limiter.ts` |

**예외**: 제네릭 타입 매개변수는 단일 대문자 `T`, `K`, `V` 또는 설명적인 `TConfig`, `TOptions`를 사용합니다.

### 코드 구성

#### 패키지별 파일 구조

```
packages/{package-name}/
├── src/
│   ├── index.ts           # Public API barrel export
│   ├── types.ts           # Public type definitions
│   ├── {feature}.ts       # Feature implementations
│   ├── {feature}.test.ts  # Co-located tests
│   ├── utils/             # Internal utilities
│   │   └── {util}.ts
│   └── errors.ts          # Package-specific errors
├── package.json
├── tsconfig.json
└── README.md
```

#### 배럴 익스포트

공개 API는 반드시(MUST) 배럴 파일(`src/index.ts`)을 통해 익스포트되어야 합니다:

```typescript
// src/index.ts
export { PlatformAdapter } from './platform-adapter.js';
export { RateLimiter } from './rate-limiter.js';
export type { FetchOptions, NormalizedContent } from './types.js';
export * from './errors.js';
```

**이유**: 소비자에게 단일 임포트 지점을 제공하고 명시적인 공개 API 표면을 가능하게 합니다.

### 에러 처리

#### 에러 계층 구조

모든 패키지는 반드시(MUST) 타입화된 에러를 정의하고 던져야 합니다:

```typescript
// ✅ GOOD: Typed error with code
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false,
    public cause?: Error
  ) {
    super(message);
    this.name = 'AdapterError';
  }
}

// Usage
throw new AdapterError(
  'Rate limit exceeded',
  'RATE_LIMIT_EXCEEDED',
  true,
  originalError
);
```

#### 에러 처리 패턴

```typescript
// ✅ GOOD: Explicit error handling
async function fetchWithRetry(url: string): Promise<Response> {
  try {
    return await fetch(url);
  } catch (error) {
    if (error instanceof NetworkError) {
      // Handle network-specific errors
      return handleNetworkError(error);
    }
    // Re-throw with context
    throw new AdapterError(
      `Failed to fetch ${url}`,
      'FETCH_FAILED',
      true,
      error as Error
    );
  }
}
```

### 비동기 패턴

#### 항상 async/await 사용

```typescript
// ✅ GOOD
async function fetchContent(): Promise<Content[]> {
  const response = await fetch(url);
  const data = await response.json();
  return data.items;
}

// ❌ AVOID: Promises chains
function fetchContent(): Promise<Content[]> {
  return fetch(url)
    .then(r => r.json())
    .then(data => data.items);
}
```

#### 병렬 작업에는 Promise.all

```typescript
// ✅ GOOD: Parallel fetching
async function fetchAllPlatforms(): Promise<Content[]> {
  const [github, twitter, reddit] = await Promise.all([
    fetchGitHub(),
    fetchTwitter(),
    fetchReddit()
  ]);
  return [...github, ...twitter, ...reddit];
}
```

#### 최선 노력에는 Promise.allSettled

```typescript
// ✅ GOOD: Best-effort fetching
async function fetchWithFallback(): Promise<Content[]> {
  const results = await Promise.allSettled([
    fetchPrimary(),
    fetchFallback()
  ]);

  return results
    .filter((r): r is PromiseFulfilledResult<Content[]> => r.status === 'fulfilled')
    .map(r => r.value);
}
```

### 주석과 문서

#### 주석을 다는 시점

| 주석 유형 | 사용 시점 |
|--------------|-------------|
| **JSDoc** | 모든 공개 API |
| **인라인** | 복잡한 알고리즘, 자명하지 않은 로직 |
| **TODO** | 문제가 있는 임시 우회 방법 |
| **FIXME** | 이슈가 있는 알려진 버그 |
| **NOTE** | 컨텍스트가 필요한 아키텍처 결정 |

#### JSDoc 형식

```typescript
/**
 * Fetches content from a platform with rate limiting and retry.
 *
 * @example
 * ```ts
 * const adapter = new GitHubAdapter({ token: 'ghp_xxx' });
 * const content = await adapter.fetchContent({
 *   username: 'torvalds',
 *   limit: 100
 * });
 * ```
 *
 * @throws {AdapterError} When authentication fails
 * @throws {RateLimitError} When rate limit is exceeded (retryable)
 *
 * @param options - Fetch options including username/ID and limits
 * @returns Normalized content items ready for personality extraction
 */
async fetchContent(options: FetchOptions): Promise<NormalizedContent[]>
```

---

## 테스트 요구사항 {#testing-requirements}

### 커버리지 목표

| 패키지 유형 | 커버리지 목표 | 크리티컬 경로 |
|--------------|-----------------|----------------|
| **Core** | 90% 이상 | 추출, 검증 100% |
| **Adapters** | 80% 이상 | normalize(), fetch() 모킹 100% |
| **CLI** | 70% 이상 | 명령어 파싱 100% |
| **Web** | 60% 이상 | API 라우트 100% |

**참고**: 커버리지는 천장이 아니라 바닥입니다. 형편없는 테스트를 갖춘 높은 커버리지는 훌륭한 테스트를 갖춘 낮은 커버리지보다 나쁩니다.

### 테스트 구성

#### 파일 구조

```
packages/{package}/
├── src/
│   ├── {feature}.ts
│   └── {feature}.test.ts     # Unit tests (co-located)
└── test/
    ├── fixtures/              # Test data
    │   ├── github-responses.json
    │   └── sample-idiomark.idiomark
    ├── mocks/                 # Mock servers
    │   └── github-mock.ts
    └── integration/           # Integration tests
        └── adapter-flow.test.ts
```

### 테스트 카테고리

#### 단위 테스트

**목적**: 개별 함수/클래스를 격리하여 테스트

```typescript
import { describe, it, expect, vi } from 'vitest';
import { RateLimiter } from './rate-limiter.js';

describe('RateLimiter', () => {
  it('should throttle requests when tokens are depleted', async () => {
    const limiter = new RateLimiter({ tokens: 1, refillRate: 1 });

    // First request succeeds immediately
    await limiter.throttle();

    // Second request waits
    const start = Date.now();
    await limiter.throttle();
    const elapsed = Date.now() - start;

    expect(elapsed).toBeGreaterThanOrEqual(1000);
  });
});
```

#### 통합 테스트

**목적**: 컴포넌트 상호작용 테스트

```typescript
import { describe, it, expect, beforeAll } from 'vitest';
import { GitHubAdapter } from './github-adapter.js';
import { createMockServer } from '../test/mocks/github-mock.js';

describe('GitHubAdapter Integration', () => {
  const mockServer = createMockServer();

  beforeAll(async () => {
    await mockServer.start();
  });

  afterAll(async () => {
    await mockServer.stop();
  });

  it('should fetch and normalize user content', async () => {
    const adapter = new GitHubAdapter({
      token: 'test-token',
      baseUrl: mockServer.url
    });

    const content = await adapter.fetchContent({ username: 'test-user' });

    expect(content).toHaveLength(5);
    expect(content[0]).toMatchObject({
      platform: 'github',
      type: 'commit'
    });
  });
});
```

### 테스트 픽스처

#### 픽스처 관리

```typescript
// test/fixtures/github.ts
export const githubUserResponse = {
  login: 'octocat',
  id: 583231,
  // ... full response shape
};

export const githubCommitsResponse = [
  {
    sha: 'abc123',
    commit: { message: 'Initial commit' },
    author: { login: 'octocat' }
  }
];

// Test usage
import { githubUserResponse } from '../../test/fixtures/github.js';

vi.mocked(global.fetch).mockResolvedValueOnce({
  ok: true,
  json: async () => githubUserResponse
} as Response);
```

### 모킹 전략

#### HTTP 모킹

```typescript
import { vi } from 'vitest';
import { createMockFetch } from './test/mock-fetch.js';

const mockFetch = createMockFetch({
  'https://api.github.com/users/octocat': {
    status: 200,
    body: { login: 'octocat', id: 583231 }
  },
  'https://api.github.com/users/octocat/repos': {
    status: 200,
    body: [{ name: 'Hello-World', full_name: 'octocat/Hello-World' }]
  }
});

global.fetch = mockFetch;
```

#### 어댑터 모킹

```typescript
import { MockAdapter } from './test/mocks/mock-adapter.js';

const mockAdapter = new MockAdapter({
  platform: 'test-platform',
  normalize: (raw) => ({
    platform: 'test-platform',
    type: 'post',
    content: raw.body,
    timestamp: new Date(raw.created_at).toISOString(),
    metadata: {}
  })
});
```

### 테스트 네이밍

동작을 설명하는 서술적인 테스트 이름을 사용하세요:

```typescript
// ✅ GOOD: Descriptive
it('should retry on 5xx errors up to max attempts', () => {});

// ❌ BAD: Vague
it('retries', () => {});

// ✅ GOOD: Context + behavior
describe('when rate limit is exceeded', () => {
  it('should wait for reset before retrying', () => {});
  it('should emit rate limit event', () => {});
});
```

---

## 코드 리뷰 프로세스 {#code-review-process}

### 리뷰 워크플로우

```
[Open PR] → [Auto-checks] → [Reviewer Assigned] → [Review] → [Address] → [Approve] → [Merge]
```

### 자동 체크 (리뷰 전 필수)

모든 PR은 반드시(MUST) 통과해야 합니다:

1. **CI 파이프라인** - 모든 OS 대상에서 모든 테스트 통과
2. **타입 체크** - 에러 0으로 `pnpm -r type-check`
3. **린트** - 경고 0으로 `pnpm -r lint` (또는 예외 문서화)
4. **빌드** - `pnpm -r build`가 유효한 아티팩트 생성
5. **커버리지** - 커버리지 감소 없음 (예외는 근거 필요)

### 리뷰 기준

#### 필수 (블로킹)

- **정확성**: 코드가 주장하는 대로 동작
- **타입 안전성**: 문서화된 근거 없이 `any` 타입 사용 금지
- **에러 처리**: 모든 실패 경로에 대한 적절한 에러 처리
- **테스트**: 테스트가 새 기능을 커버
- **문서화**: 공개 API에 JSDoc 주석 존재

#### 권장 (논블로킹)

- **성능**: 명백한 성능 회귀 없음
- **일관성**: 코드베이스의 기존 패턴을 따름
- **가독성**: 코드가 이해하기 쉬움
- **유지보수성**: 미래에 수정하기 쉬움

### 리뷰 응답 SLA

| 요청자 | 리뷰어 SLA | 후속 SLA |
|-----------|--------------|---------------|
| 코어 팀 | 24시간 | 반영 후 8시간 |
| 커뮤니티 | 48시간 | 반영 후 24시간 |
| 긴급 (핫픽스) | 2시간 | 반영 후 1시간 |

### 리뷰 형식

```markdown
## Review Summary

**Overall**: ✅ Approve | 🔄 Changes Requested | ❌ Not Ready

### Must Fix
- [ ] Item 1 blocking approval

### Suggestions
- [ ] Optional improvement 1

### Nitpicks
- [ ] Minor style point (feel free to ignore)

### Questions
- Question about implementation approach
```

---

## 문서화 요구사항 {#documentation-requirements}

### 문서 유형

| 유형 | 위치 | 업데이트 빈도 | 소유자 |
|------|----------|------------------|-------|
| **공개 API 문서** | `packages/*/README.md` | API 변경 시마다 | 패키지 소유자 |
| **아키텍처 문서** | `docs/engineering/` | 결정 시마다 | 코어 팀 |
| **런북** | `docs/operations/` | 인시던트 시마다 | 운영 팀 |
| **기여 가이드** | `contributing.md` | 분기별 | 코어 팀 |
| **Changelog** | `CHANGELOG.md` | 릴리스 시마다 | 릴리스 매니저 |

### 문서 표준

#### README 구조

모든 패키지는 반드시(MUST) 다음을 갖춘 README가 있어야 합니다:

```markdown
# @idiomark/package-name

[One sentence description]

## Installation

\`\`\`bash
pnpm add @idiomark/package-name
\`\`\`

## Quick Start

\`\`\`typescript
import { Feature } from '@idiomark/package-name';

const instance = new Feature();
await instance.doSomething();
\`\`\`

## API Reference

### `Feature.doSomething()`

Description...

**Parameters**:
- `options: FeatureOptions` - Configuration options

**Returns**: `Promise<Result>`

**Throws**:
- `FeatureError` - When...

## Examples

See [examples/](./examples/) for more usage examples.

## Contributing

See [contributing.md](../../contributing.md) for contribution guidelines.
```

#### API 문서 표준

모든 공개 API는 반드시(MUST) 다음을 문서화해야 합니다:

1. **목적** - API가 하는 일
2. **매개변수** - 타입과 설명 포함
3. **반환** - 타입과 설명 포함
4. **예외** - 에러 타입과 조건
5. **예제** - 사용 코드 스니펫
6. **성능** - 관련될 때 시간/공간 복잡도

#### 아키텍처 결정 기록

ADR은 반드시(MUST) 템플릿을 따라야 합니다:

```markdown
# ADR-{number}: {Title}

**Status**: Accepted | Proposed | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2

## Context

What is the problem we're trying to solve? What are the constraints?

## Decision

What are we doing? Include technical details.

## Consequences

What are the pros/cons? What does this enable? What constraints does this introduce?

## Alternatives Considered

What other options did we consider and why did we not choose them?
```

---

## 성능 표준 {#performance-standards}

### 성능 목표

| 구성 요소 | 목표 | 측정 | 알림 임계값 |
|-----------|--------|-------------|----------------|
| **CLI Extract** | 1000개 항목 30초 미만 | 엔드투엔드 시간 | 60초 초과 |
| **어댑터 페치** | 항목 100개당 5초 미만 | 요청 소요 시간 | 10초 초과 |
| **정규화** | 항목당 100ms 미만 | CPU 시간 | 200ms 초과 |
| **분석** | 10k 문자당 60초 미만 | LLM + 처리 | 120초 초과 |
| **웹 응답** | p95 200ms 미만 | API 응답 시간 | 500ms 초과 |
| **콜드 스타트** | 3초 미만 | 서버 초기화 | 5초 초과 |

### 성능 프로파일링

#### 최적화 전에

1. **먼저 측정**: 내장 프로파일링으로 병목 확인
2. **영향 확인**: 최적화가 사용자의 5% 이상에게 영향을 줄 것인가?
3. **복잡성 고려**: 최적화가 유지보수 비용의 가치가 있는가?

#### 프로파일링 도구

```bash
# Node.js built-in profiler
node --prof script.js
node --prof-process isolate-0xnnnnnnnnnnnn.log > processed.txt

# CPU profiling
clinic doctor -- node-on-'your-command'

# Heap profiling
clinic heapprofiler -- on-the-fly -- node-on-'your-command'

# Flame graphs
0x -p $(pgrep node) --output flamegraph.svg
```

### 성능 베스트 프랙티스

#### 대용량 데이터에는 스트리밍

```typescript
// ✅ GOOD: Stream large responses
async function fetchLargeFile(url: string): Promise<NodeJS.ReadableStream> {
  const response = await fetch(url);
  return response.body;
}

// ❌ BAD: Load entire file into memory
async function fetchLargeFile(url: string): Promise<Buffer> {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}
```

#### 소량 요청에는 배칭

```typescript
// ✅ GOOD: Batch small requests
async function fetchManyUsers(ids: string[]): Promise<User[]> {
  const batchSize = 100;
  const results = [];

  for (let i = 0; i < ids.length; i += batchSize) {
    const batch = ids.slice(i, i + batchSize);
    const response = await fetch(`/users?ids=${batch.join(',')}`);
    results.push(...await response.json());
  }

  return results;
}
```

#### 캐싱 전략

```typescript
// ✅ GOOD: Multi-level cache
class CacheManager {
  #l1Cache = new Map<string, any>();
  #l2Cache?: Redis;

  async get(key: string): Promise<any | null> {
    // L1: In-memory cache (fastest)
    if (this.#l1Cache.has(key)) {
      return this.#l1Cache.get(key);
    }

    // L2: Redis (fast)
    if (this.#l2Cache) {
      const value = await this.#l2Cache.get(key);
      if (value) {
        this.#l1Cache.set(key, value);
        return value;
      }
    }

    return null;
  }
}
```

---

## 보안 표준 {#security-standards}

### 보안 원칙

1. **제로 트러스트** - 내부 서비스에서 온 것이라도 모든 입력을 검증
2. **심층 방어** - 여러 계층의 보안 통제
3. **기본 보안** - 기본부터 안전한 구성
4. **최소 권한** - 기능에 필요한 최소한의 접근

### 토큰 처리

#### 토큰 로깅 금지

```typescript
// ✅ GOOD: Redact tokens from logs
function sanitizeForLogging(config: Config): string {
  return JSON.stringify(config, (key, value) => {
    if (key.toLowerCase().includes('token') ||
        key.toLowerCase().includes('secret') ||
        key.toLowerCase().includes('password')) {
      return '[REDACTED]';
    }
    return value;
  });
}
```

#### 토큰 저장

```typescript
// ✅ GOOD: Use environment variables for secrets
const token = process.env.GITHUB_TOKEN;

// ❌ BAD: Never hardcode tokens
const token =
  'ghp_1234567890abcdef';

// ❌ BAD: Never commit tokens to git
// Even in comments or examples
```

### 입력 검증

#### 모든 외부 입력 검증

```typescript
import { z } from 'zod';

const FetchOptionsSchema = z.object({
  username: z.string().min(1).max(39).regex(/^[a-zA-Z0-9-]+$/),
  limit: z.number().int().min(1).max(1000).default(100),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional()
});

// Always validate
const options = FetchOptionsSchema.parse(input);
```

### 의존성 관리

#### 의존성 감사

```bash
# Run before every release
pnpm audit

# Fix vulnerabilities
pnpm audit --fix

# Check for outdated dependencies
pnpm outdated

# Review licenses
pnpm licenses list
```

#### 의존성 수용 기준

| 의존성 유형 | 기준 |
|-----------------|----------|
| **프로덕션** | 활발한 유지보수, 호환되는 라이선스, 보안 정책 |
| **개발** | 잘 확립됨, 최소 의존성 |
| **Peer** | 요구 버전 범위 문서화됨 |

### 보안 체크리스트

출시 전 확인:

- [ ] 코드에 하드코딩된 시크릿 없음
- [ ] 모든 사용자 입력 검증됨
- [ ] 의존성 감사 및 최신 상태
- [ ] 인증이 적절히 구현됨
- [ ] Rate limiting 구성됨
- [ ] 에러 메시지가 민감한 정보를 누출하지 않음
- [ ] 웹 앱을 위한 CORS 적절히 구성됨
- [ ] 의존성이 Snyk/Dependabot PR 허용

---

## 릴리스 프로세스 {#release-process}

### 버저닝

**시맨틱 버저닝 2.0.0**을 따릅니다:

- **MAJOR** - 브레이킹 체인지
- **MINOR** - 새 기능, 하위 호환
- **PATCH** - 버그 수정, 하위 호환

### 릴리스 체크리스트

#### 릴리스 전

- [ ] 모든 테스트 통과
- [ ] 커버리지 목표 달성
- [ ] 문서 업데이트
- [ ] CHANGELOG.md 업데이트
- [ ] 모든 패키지 버전 업
- [ ] 보안 감사 통과

#### 릴리스

- [ ] Git 태그 생성: `v{version}`
- [ ] GitHub 릴리스 게시
- [ ] npm에 패키지 게시
- [ ] 레지스트리 업데이트
- [ ] 공지 게시

#### 릴리스 후

- [ ] 회귀 모니터링 (24시간)
- [ ] 에러율 추적
- [ ] 사용자 피드백 수집
- [ ] 문제 문서화

### 핫픽스 프로세스

```mermaid
graph LR
    A[Issue Found] --> B[Create Hotfix Branch]
    B --> C[Fix + Tests]
    C --> D[PR to Main]
    D --> E[Quick Review]
    E --> F[Merge]
    F --> G[Tag + Publish]
    G --> H[Backport to Release Branch]
```

핫픽스는 일반 리뷰 SLA를 우회하지만 여전히 다음이 필요합니다:

- [ ] 테스트 추가/업데이트
- [ ] 최소 1개의 승인
- [ ] CHANGELOG 업데이트

### 롤백 계획

모든 릴리스는 문서화된 롤백 절차를 가져야 합니다:

1. **npm deprecate** - 깨진 버전 표시
2. **커밋 되돌리기** - 가능하면 브레이킹 체인지 되돌리기
3. **핫픽스** - 되돌리기가 불가능하면 앞으로 패치
4. **커뮤니케이션** - 사용자에게 우회 방법 알림

---

## 부록: 빠른 참조

### 일반적인 명령어

```bash
# Development
pnpm dev                    # Start all packages in watch mode
pnpm -r dev                 # Start all packages in watch mode
pnpm --filter @idiomark/core dev # Start specific package

# Building
pnpm -r build               # Build all packages
pnpm -r --filter ./packages/* build  # Build specific packages

# Testing
pnpm test                   # Run all tests
pnpm -r test                # Run tests in all packages
pnpm test --coverage        # Run tests with coverage

# Type Checking
pnpm -r type-check          # Type check all packages

# Linting
pnpm -r lint                # Lint all packages
pnpm -r lint --fix          # Auto-fix lint issues

# Release
pnpm release                # Interactive release workflow
pnpm release patch          # Bump patch version
```

### 에디터 구성

#### VS Code 설정 (.vscode/settings.json)

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },
  "files.associations": {
    "*.idiomark": "json"
  }
}
```

#### 권장 확장

- **TypeScript** - Microsoft
- **ESLint** - Microsoft
- **Prettier** - Prettier
- **Vitest** - Vitest
- **Error Lens** - Alexander
- **GitLens** - GitKraken

---

**이 표준에 대한 질문은 디스커션을 열거나 코어 팀에 문의해 주세요.**
