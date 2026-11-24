# 어댑터 기여 가이드

Idiomark에 플랫폼 어댑터를 기여하는 데 관심을 가져주셔서 감사합니다! 이 가이드는 새 어댑터를 만들고, 테스트하고, 제출하는 과정을 안내합니다.

## 목차

1. [개요](#overview)
2. [만들 어댑터 선택하기](#choosing-an-adapter-to-build)
3. [제너레이터 CLI 사용하기](#using-the-generator-cli)
4. [어댑터 구조](#adapter-structure)
5. [구현 가이드라인](#implementation-guidelines)
6. [어댑터 테스트하기](#testing-your-adapter)
7. [어댑터 제출하기](#submitting-your-adapter)
8. [코드 리뷰 프로세스](#code-review-process)
9. ["좋은" 어댑터란](#what-makes-a-good-adapter)

## 개요 {#overview}

Idiomark 어댑터는 프로토콜을 다양한 플랫폼에 연결하여 여러 소스에서 성격 추출을 가능하게 합니다. 어댑터를 기여하면 Idiomark를 모두에게 더 유용하게 만드는 데 도움을 줍니다!

### 왜 기여하나요?

- **인정**: Hall of Fame과 어댑터 README에 이름이 표기됨
- **바운티 보상**: 우선순위가 높은 어댑터로 바운티 획득 ([bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) 참고)
- **영향력**: 수천 명의 사용자가 좋아하는 플랫폼에서 성격을 추출하도록 도움
- **학습**: TypeScript, API 통합, 오픈소스 기여 경험 축적

### 기여 흐름도

```
                    Start
                      |
                      v
           Check [bounties.yaml] or open issues
                      |
                      v
              Claim adapter (comment on issue)
                      |
                      v
        Use generator CLI: pnpm cli generate adapter
                      |
                      v
            Implement adapter logic
                      |
                      v
              Write tests (>80% coverage)
                      |
                      v
           Test locally: pnpm test --adapter <name>
                      |
                      v
            Validate: pnpm adapter validate <name>
                      |
                      v
                Submit PR
                      |
                      v
             Code review (2+ approvals)
                      |
                      v
                   Merge!
                      |
                      v
            Update Hall of Fame + Bounty
```

## 만들 어댑터 선택하기 {#choosing-an-adapter-to-build}

### 기존 어댑터 확인

시작하기 전에 어댑터가 이미 존재하는지 확인하세요:

```bash
# List all adapters
pnpm ls --filter @idiomark/adapter-*

# Or check the adapters directory
ls packages/adapters/
```

### 열린 어댑터 요청 둘러보기

`adapter-request` 라벨이 붙은 [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues?q=label%3Aadapter-request)를 확인하세요.

### 바운티 확인

바운티가 걸린 우선순위 높은 어댑터는 [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml)에 나열됩니다:

```bash
# View available bounties
cat bounties.yaml
```

### 어댑터 클레임하기

중복 작업을 피하기 위해:

1. 만들려는 어댑터의 **열린 이슈 찾기**
2. **`/claim` 댓글 달기**로 본인에게 할당
3. **이슈가 없다면**, [어댑터 요청 템플릿](https://github.com/idiomark/idiomarkengine/blob/main/.github/ISSUE_TEMPLATE/adapter_request.md)으로 새로 생성

## 제너레이터 CLI 사용하기 {#using-the-generator-cli}

새 어댑터를 만드는 가장 빠른 방법은 제너레이터 CLI를 사용하는 것입니다:

```bash
# From project root
pnpm cli generate adapter

# Interactive prompts:
# ? Adapter name (e.g., reddit): _
# ? Platform display name (e.g., Reddit): _
# ? API documentation URL: _
# ? Authentication method: _
#   - OAuth 2.0
#   - API Key
#   - Bearer Token
#   - None (public scraping)
# ? Rate limit (requests per window): _
# ? Rate limit window (seconds): _
# ? Include example README in generated adapter? Yes
```

제너레이터는 다음을 수행합니다:

- 어댑터 패키지 구조 생성
- API를 위한 TypeScript 타입 생성
- `PlatformAdapter` 인터페이스 구현
- 기본 속도 제한 추가
- 테스트 스캐폴딩 생성
- README 템플릿 생성

## 어댑터 구조 {#adapter-structure}

일반적인 어댑터는 다음 구조를 가집니다:

```
packages/adapters/myplatform/
├── src/
│   ├── index.ts           # Main adapter implementation
│   ├── types.ts           # Platform-specific TypeScript types
│   ├── api.ts             # API client wrapper
│   ├── auth.ts            # Authentication logic
│   ├── normalizer.ts      # Data normalization
│   └── __tests__/
│       ├── adapter.test.ts
│       ├── auth.test.ts
│       └── normalizer.test.ts
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md
└── .env.example           # Example credentials (NEAR commit real keys!)
```

### Package.json 예시

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark extraction",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "test": "vitest",
    "test:coverage": "vitest --coverage",
    "lint": "eslint src",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@idiomark/core": "workspace:*"
  },
  "devDependencies": {
    "@idiomark/tsconfig": "workspace:*",
    "typescript": "^5.7.3",
    "tsup": "^8.4.0",
    "vitest": "^2.0.0",
    "@vitest/coverage-v8": "^2.0.0"
  }
}
```

## 구현 가이드라인 {#implementation-guidelines}

### 1. PlatformAdapter 인터페이스 구현

```typescript
// src/index.ts
import type {
  PlatformAdapter,
  NormalizedContent,
  RawContent,
  FetchOptions
} from '@idiomark/core'

export interface MyPlatformAuth {
  accessToken: string
  userId?: string
}

export class MyPlatformAdapter implements PlatformAdapter {
  readonly name = 'myplatform'
  private auth: MyPlatformAuth
  private baseUrl = 'https://api.myplatform.com'

  constructor(auth: MyPlatformAuth) {
    this.auth = auth
  }

  async authenticate(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/verify`, {
        headers: {
          'Authorization': `Bearer ${this.auth.accessToken}`
        }
      })
      return response.ok
    } catch {
      return false
    }
  }

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    const { limit = 100, startDate, endDate } = options

    // Fetch data from the platform
    const posts = await this.fetchPosts(limit, startDate, endDate)
    const comments = await this.fetchComments(limit, startDate, endDate)

    return [...posts, ...comments]
  }

  normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: this.name,
      type: raw.type,
      text: raw.text,
      timestamp: raw.created_at,
      author: {
        id: raw.author.id,
        username: raw.author.username,
        name: raw.author.name
      },
      metrics: {
        likes: raw.likes_count,
        shares: raw.shares_count,
        replies: raw.replies_count
      },
      raw: raw
    }
  }

  private async fetchPosts(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }

  private async fetchComments(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }
}
```

### 2. 적절한 TypeScript 타입 추가

```typescript
// src/types.ts
export interface MyPlatformUser {
  id: string
  username: string
  display_name: string
  avatar_url: string
  created_at: string
}

export interface MyPlatformPost {
  id: string
  text: string
  created_at: string
  author: MyPlatformUser
  likes_count: number
  shares_count: number
  replies_count: number
  type: 'post' | 'comment' | 'reply'
}

export interface MyPlatformResponse<T> {
  data: T[]
  pagination?: {
    next_cursor?: string
    has_more: boolean
  }
}
```

### 3. 속도 제한 처리

```typescript
// src/rate-limiter.ts
export class RateLimiter {
  private requests: number[] = []
  private readonly maxRequests: number
  private readonly windowMs: number

  constructor(maxRequests: number, windowSeconds: number) {
    this.maxRequests = maxRequests
    this.windowMs = windowSeconds * 1000
  }

  async wait(): Promise<void> {
    const now = Date.now()
    this.requests = this.requests.filter(t => now - t < this.windowMs)

    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0]
      const waitTime = this.windowMs - (now - oldestRequest)
      await new Promise(resolve => setTimeout(resolve, waitTime))
    }

    this.requests.push(Date.now())
  }
}

// Usage in adapter
private rateLimiter = new RateLimiter(300, 900) // 300 requests per 15 minutes

async fetchData(options: FetchOptions): Promise<RawContent[]> {
  await this.rateLimiter.wait()
  // ... make request
}
```

### 4. 오류 처리 추가

```typescript
// src/errors.ts
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false
  ) {
    super(message)
    this.name = 'AdapterError'
  }
}

export class AuthError extends AdapterError {
  constructor(message: string) {
    super(message, 'AUTH_ERROR', false)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends AdapterError {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded', 'RATE_LIMIT', true)
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

// Usage
if (response.status === 401) {
  throw new AuthError('Invalid access token')
}

if (response.status === 429) {
  const retryAfter = response.headers.get('Retry-After')
  throw new RateLimitError(retryAfter ? parseInt(retryAfter) : undefined)
}
```

### 5. 메타데이터 보강 추가

```typescript
// src/normalizer.ts
export function enrichMetadata(
  normalized: NormalizedContent,
  raw: any
): NormalizedContent {
  return {
    ...normalized,
    metadata: {
      language: raw.lang || 'en',
      has_media: !!raw.media?.length,
      hashtags: raw.entities?.hashtags?.map((h: any) => h.text) || [],
      mentions: raw.entities?.mentions?.map((m: any) => m.username) || [],
      urls: raw.entities?.urls?.map((u: any) => u.expanded_url) || [],
      is_reply: !!raw.in_reply_to_id,
      is_quote: !!raw.quoted_post_id,
      platform_specific: {
        // Add any platform-specific fields here
      }
    }
  }
}
```

## 어댑터 테스트하기 {#testing-your-adapter}

### 단위 테스트

포괄적인 단위 테스트를 작성하세요:

```typescript
// src/__tests__/adapter.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MyPlatformAdapter } from '../index'

describe('MyPlatformAdapter', () => {
  let adapter: MyPlatformAdapter
  let mockAuth = {
    accessToken: 'test-token',
    userId: 'test-user'
  }

  beforeEach(() => {
    adapter = new MyPlatformAdapter(mockAuth)
    vi.clearAllMocks()
  })

  describe('authenticate()', () => {
    it('should return true for valid credentials', async () => {
      const result = await adapter.authenticate()
      expect(result).toBe(true)
    })

    it('should return false for invalid credentials', async () => {
      const badAdapter = new MyPlatformAdapter({ accessToken: 'bad' })
      const result = await badAdapter.authenticate()
      expect(result).toBe(false)
    })
  })

  describe('normalize()', () => {
    it('should normalize a post correctly', () => {
      const raw = {
        id: '123',
        type: 'post',
        text: 'Hello world',
        created_at: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        likes_count: 10,
        shares_count: 5,
        replies_count: 2
      }

      const normalized = adapter.normalize(raw)

      expect(normalized).toEqual({
        id: '123',
        platform: 'myplatform',
        type: 'post',
        text: 'Hello world',
        timestamp: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        metrics: {
          likes: 10,
          shares: 5,
          replies: 2
        },
        raw: raw
      })
    })
  })

  describe('fetchData()', () => {
    it('should fetch data within date range', async () => {
      const start = new Date('2026-01-01')
      const end = new Date('2026-01-31')

      const data = await adapter.fetchData({
        limit: 50,
        startDate: start,
        endDate: end
      })

      expect(data.length).toBeGreaterThan(0)
      data.forEach(item => {
        const date = new Date(item.created_at)
        expect(date.getTime()).toBeGreaterThanOrEqual(start.getTime())
        expect(date.getTime()).toBeLessThanOrEqual(end.getTime())
      })
    })

    it('should handle rate limiting', async () => {
      // Mock many requests to test rate limiting
      const promises = Array.from({ length: 350 }, (_, i) =>
        adapter.fetchData({ limit: 1 })
      )

      await expect(Promise.all(promises)).resolves.toBeDefined()
    })
  })
})
```

### 테스트 커버리지

모든 어댑터에 **테스트 커버리지 80% 초과**를 요구합니다:

```bash
# Run tests with coverage
pnpm test:coverage

# View coverage report
open coverage/index.html
```

### 통합 테스트

실제 API 자격 증명으로 테스트 (로컬에서만):

```typescript
// src/__tests__/integration.test.ts
import { describe, it, expect } from 'vitest'

describe.runIf(process.env.TEST_ADAPTER === 'myplatform')(
  'MyPlatformAdapter Integration',
  () => {
    it('should fetch real data from the platform', async () => {
      const adapter = new MyPlatformAdapter({
        accessToken: process.env.MYPLATFORM_TOKEN!,
        userId: process.env.MYPLATFORM_USER_ID!
      })

      const isValid = await adapter.authenticate()
      expect(isValid).toBe(true)

      const data = await adapter.fetchData({ limit: 10 })
      expect(data.length).toBeGreaterThan(0)
    })
  }
)
```

## 어댑터 제출하기 {#submitting-your-adapter}

### 출발 전 체크리스트

제출 전에 다음을 확인하세요:

- [ ] 어댑터가 `PlatformAdapter` 인터페이스를 구현함
- [ ] 모든 TypeScript 타입이 정의됨
- [ ] 속도 제한이 구현됨
- [ ] 오류 처리가 모든 엣지 케이스를 커버함
- [ ] 테스트 커버리지가 80% 초과임
- [ ] API 문서와 예시가 포함된 README 존재
- [ ] 하드코딩된 자격 증명 없음
- [ ] 경고 없이 빌드됨
- [ ] 린트 통과
- [ ] 모든 테스트 통과

### 검증 명령

어댑터 검증 스크립트를 실행하세요:

```bash
# Validate your adapter
pnpm adapter validate myplatform

# Expected output:
# ✅ Adapter implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is implemented
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials found
# ✅ Build succeeds
#
# Adapter is ready for submission! 🎉
```

### 풀 리퀘스트 만들기

1. **기능 브랜치 생성**:
   ```bash
   git checkout -b adapter/myplatform
   ```

2. **변경 사항 커밋**:
   ```bash
   git add packages/adapters/myplatform
   git commit -m "feat: add MyPlatform adapter

   - Implements OAuth 2.0 authentication
   - Fetches posts and comments
   - Handles rate limiting (300 req/15min)
   - Test coverage: 87%

   Closes #123"
   ```

3. **포크로 푸시**:
   ```bash
   git push origin adapter/myplatform
   ```

4. [어댑터 PR 템플릿](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md)을 사용해 **PR 생성**

## 코드 리뷰 프로세스 {#code-review-process}

### 리뷰 타임라인

- **초기 리뷰**: 영업일 기준 2-3일
- **피드백 반영**: 1주일
- **최종 리뷰**: 영업일 기준 2-3일
- **병합**: 메인테이너 승인 2개 이상 후

### 리뷰 기준

메인테이너는 다음을 확인합니다:

1. **인터페이스 준수**: `PlatformAdapter`를 올바르게 구현했는가?
2. **타입 안전성**: 모든 타입이 제대로 정의되었는가?
3. **오류 처리**: 엣지 케이스가 커버되었는가?
4. **속도 제한**: API 한도를 존중하는가?
5. **테스트 커버리지**: 커버리지가 80%를 넘는가?
6. **문서화**: README가 완전한가?
7. **보안**: 자격 증명이 안전하게 처리되는가?

### 흔한 피드백

| 문제 | 해결 방법 |
|-------|----------|
| 오류 처리 누락 | 구체적인 오류 타입과 함께 try/catch 추가 |
| 낮은 테스트 커버리지 | 엣지 케이스와 오류 경로 테스트 추가 |
| 하드코딩된 자격 증명 | 환경 변수 또는 설정 파일 사용 |
| 불완전한 타입 | 모든 API 응답 필드 정의 |
| 속도 제한 문제 | 적절한 속도 제한기 클래스 구현 |

## "좋은" 어댑터란 {#what-makes-a-good-adapter}

### 필수 품질

- **신뢰성**: 다양한 입력에서 일관되게 동작
- **성능**: API 호출 최소화와 캐싱 사용
- **복원력**: 오류를 우아하게 처리하고 복구
- **문서화**: 예시가 포함된 명확한 README
- **테스트**: 포괄적인 테스트 커버리지
- **타입 안전**: 완전한 TypeScript 정의

### 피해야 할 안티패턴

- 자격 증명 하드코딩
- 속도 제한 무시
- 오류를 조용히 삼킴
- 불필요한 API 호출
- 코드 중복 (공유 유틸리티 사용)
- 일관성 없는 네이밍 컨벤션

### 모범 사례

1. `@idiomark/core`의 **공유 속도 제한기 사용**
2. **어댑터 템플릿** 구조 준수
3. 모든 공개 메서드에 **JSDoc 주석 추가**
4. README에 **예시 출력 제공**
5. 흔한 문제를 위한 **문제 해결 섹션 포함**
6. 인증 가이드와 함께 **공식 API 문서 링크**
7. **데이터 보존** 정책 명시 (무엇이 캐시되는지)

### 좋은 어댑터 예시

- [`@idiomark/adapter-github`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/github) - OAuth 2.0, 페이지네이션, 포괄적인 타입
- [`@idiomark/adapter-twitter`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/twitter) - 속도 제한, 오류 처리, 캐싱

## 도움 받기 {#getting-help}

### 리소스

- [adapters-guide.md](./adapters-guide.md) - 상세 어댑터 구현 가이드
- [adapter-quality.md](adapter-quality.md) - 품질 표준 체크리스트
- [Idiomark Core 타입](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - 타입 정의
- [어댑터 예시](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters) - 레퍼런스 구현

### 커뮤니티

- **GitHub Issues**: 버그 리포트와 기능 요청
- **GitHub Discussions**: 일반 질문과 아이디어
- **Discord**: (Discord 서버 링크)

### 연락처

긴급한 문제나 보안 관련 사항은 이메일로: security@idiomark.org

---

**기여할 준비가 되셨나요? [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml)을 확인하고 오늘 어댑터를 클레임하세요!**
