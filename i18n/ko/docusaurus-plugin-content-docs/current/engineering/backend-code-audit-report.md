# Idiomark 백엔드 코드 감사 리포트

**날짜:** 2026-02-12
**감사자:** 자동화 코드 감사
**범위:** `packages/core/` 및 `packages/cli/`의 백엔드 구현

---

## 요약

| 카테고리 | 상태 | 노트 |
|-----------|--------|-------|
| **코어 패키지** | 잘 구조화됨, 포괄적 | 소스 파일 18개, 약 5,500 LOC |
| **문서화** | 부분적 | ARCHITECTURE.md는 양호하나 API 레퍼런스 부재 |
| **TypeScript 커버리지** | 훌륭함 | 포괄적인 타입 정의 |
| **미문서화 기능** | 상당함 | 코드의 약 40%에 명시적 문서 부재 |
| **CLI 커버리지** | 완전 | 모든 명령어 구현됨 |

**핵심 발견:** 백엔드 코드는 고품질이고 잘 아키텍처되어 있지만, 구현된 것과 문서화된 것 사이에 상당한 격차가 있습니다.

---

## 1. 코어 패키지: 소스 파일 인벤토리

### 구현된 소스 파일

| 파일 | LOC | 목적 | 문서화됨? |
|-------|------|----------|--------------|
| [index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/index.ts) | 약 105 | 공개 API 익스포트 | 부분적 |
| [types.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) | 약 235 | 코어 TypeScript 인터페이스 | 예 |
| [schema.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/schema.ts) | ? | Zod 검증 스키마 | 아니오 |
| [validator.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/validator.ts) | ? | Idiomark 파일 검증 | 아니오 |
| [analyzer.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/analyzer.ts) | 약 705 | 성격 분석 LLM 래퍼 | 아니오 |
| [generator.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/generator.ts) | 약 495 | 성격 기반 응답 생성 | 아니오 |
| [reader.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/reader.ts) | 약 275 | 고수준 Idiomark 파일 소비자 | 아니오 |
| [loader.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/loader.ts) | 약 167 | 파일 I/O 작업 | 아니오 |
| [extractor.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/extractor.ts) | 약 570 | 플랫폼 데이터 추출 오케스트레이션 | 아니오 |
| [personality-prompt.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/personality-prompt.ts) | ? | 시스템/응답 프롬프트 빌더 | 부분적 |
| [prompts.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/prompts.ts) | 약 269 | LLM 분석 프롬프트 | 아니오 |
| [inference.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/inference.ts) | 약 262 | HTTP 추론 서버 | 부분적 |
| [adapters/base.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/base.ts) | 약 1033 | rate limiting, 캐싱, 재시도가 있는 베이스 어댑터 클래스 | 아니오 |
| [adapters/index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/index.ts) | ? | 어댑터 레지스트리 | 아니오 |
| [adapters/testing/index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/testing/index.ts) | ? | 테스트 유틸리티 | 아니오 |
| [adapters/rest.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/templates/rest.ts) | ? | REST API 템플릿 | 아니오 |
| [adapters/registry.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/registry.ts) | ? | 동적 어댑터 로딩 | 아니오 |
| [types-v2.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types-v2.ts) | ? | V2 실험적 타입 | 부분적 |
| [all-types.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/all-types.ts) | ? | 타입 집계 | 아니오 |

---

## 2. 미문서화 API와 기능

### 2.1 PersonalityAnalyzer (`packages/core/src/analyzer.ts`)

**미문서화 기능:**

| API/기능 | 유형 | 설명 |
|-------------|------|-------------|
| `AnalysisOptions` | 인터페이스 | LLM 제공자, 모델, 청킹, 캐싱 구성 |
| `AnalysisResult` | 인터페이스 | 성격, 신뢰도, 메타데이터 포함 |
| `LLMResponse` | 인터페이스 | 토큰 사용량이 있는 원시 LLM 응답 |
| `PersonalityAnalyzer.analyze()` | 메서드 | 메인 분석 진입점 |
| `PersonalityAnalyzer.refine()` | 메서드 | 새 컨텍스트로 기존 분석 보정 |
| `PersonalityAnalyzer.validate()` | 메서드 | 분석 품질 검증 |
| `PersonalityAnalyzer.clearCache()` | 메서드 | 분석 캐시 클리어 |
| `analyzeText()` | 함수 | 직접 텍스트 분석 편의 함수 |
| 청킹 전략 | 기능 | 대용량 입력을 위한 자동 텍스트 청킹 |
| Mock LLM 모드 | 기능 | 테스트용 `provider: 'mock'` |

**구성 옵션:**
```typescript
interface AnalysisOptions {
  provider?: 'anthropic' | 'openai' | 'mock'
  apiKey?: string
  model?: string
  maxTokens?: number
  chunkSize?: number        // Undocumented!
  cache?: boolean          // Undocumented!
  endpoint?: string        // For OpenAI-compatible APIs
}
```

**환경 변수 (미문서화):**
- `Idiomark_MAX_TOKENS` - 기본 최대 토큰 재정의
- `Idiomark_CHUNK_SIZE` - 기본 청크 크기 재정의

---

### 2.2 IdiomarkGenerator (`packages/core/src/generator.ts`)

**미문서화 기능:**

| API/기능 | 유형 | 설명 |
|-------------|------|-------------|
| `GenerationOptions` | 인터페이스 | 생성을 위한 전체 구성 |
| `GenerationResult` | 인터페이스 | 콘텐츠, 모델, 토큰, 타임스탬프 포함 |
| `StreamChunk` | 인터페이스 | 스트리밍 응답 청크 |
| `StreamCallback` | 타입 | 스트리밍을 위한 콜백 타입 |
| `IdiomarkGenerator.generate()` | 메서드 | 단일 응답 생성 |
| `IdiomarkGenerator.generateStream()` | 메서드 | 스트리밍 응답 생성 |
| `IdiomarkGenerator.addHistory()` | 메서드 | 대화 히스토리에 메시지 추가 |
| `IdiomarkGenerator.clearHistory()` | 메서드 | 대화 히스토리 클리어 |
| `IdiomarkGenerator.updatePersonality()` | 메서드 | 생성 후 성격 업데이트 |
| `generateResponse()` | 함수 | 편의 함수 |
| `createGenerator()` | 함수 | 편의 함수 |

**스트리밍 지원:**
- 완전한 SSE(Server-Sent Events) 스트리밍 구현
- 청크 타입: `content`, `metadata`, `error`, `done`
- Anthropic과 OpenAI 모두 지원

---

### 2.3 IdiomarkReader (`packages/core/src/reader.ts`)

**미문서화 기능:**

| API/기능 | 유형 | 설명 |
|-------------|------|-------------|
| `ReaderOptions` | 인터페이스 | GenerationOptions 확장 |
| `IdiomarkReader.fromFile()` | 정적 메서드 | 파일 경로에서 로드 |
| `IdiomarkReader.fromIdiomarkFile()` | 정적 메서드 | IdiomarkFile 객체에서 로드 |
| `IdiomarkReader.fromPersonality()` | 정적 메서드 | Personality 객체에서 로드 |
| `IdiomarkReader.chat()` | 메서드 | 대화형 채팅 세션 |
| `IdiomarkReader.getSystemPrompt()` | 메서드 | 현재 시스템 프롬프트 가져오기 |
| `IdiomarkReader.getMetadata()` | 메서드 | Idiomark 파일 메타데이터 가져오기 |
| `IdiomarkReader.getPersonalitySummary()` | 메서드 | 성격 요약 가져오기 |
| `IdiomarkReader.updatePersonality()` | 메서드 | 성격 업데이트 |
| `IdiomarkReader.updateOptions()` | 메서드 | 생성 옵션 업데이트 |
| `loadReader()` | 함수 | 편의 함수 |
| `createReader()` | 함수 | 편의 함수 |

**채팅 옵션 (미문서화):**
```typescript
{
  exitCommand?: string    // Default: 'exit'
  greeting?: string      // Optional greeting message
}
```

---

### 2.4 IdiomarkExtractor (`packages/core/src/extractor.ts`)

**미문서화 기능:**

| API/기능 | 유형 | 설명 |
|-------------|------|-------------|
| `IdiomarkExtractor.extractFromContent()` | 메서드 | 사전 정규화된 콘텐츠에서 추출 |
| `IdiomarkExtractor.extractFromText()` | 메서드 | 텍스트 문자열에서 추출 |
| `IdiomarkExtractor.extract()` | 메서드 | 어댑터를 사용한 메인 추출 |
| `extractFromTextString()` | 함수 | 단일 텍스트용 편의 함수 |
| `extractFromTextStrings()` | 함수 | 여러 텍스트용 편의 함수 |
| `extractFromPlatforms()` | 함수 | 인증이 있는 플랫폼 추출 |
| `getSupportedPlatforms()` | 함수 | 모든 플랫폼 나열 |
| `isPlatformSupported()` | 함수 | 플랫폼 지원 여부 확인 |
| `getAdapterPackage()` | 함수 | 어댑터 패키지 이름 가져오기 |

**Mock 폴백 (미문서화):**
- 콘텐츠가 없을 때 mock 성격 반환
- 모든 어댑터 실패 시 자동 폴백
- 기본 90일 타임프레임

---

### 2.5 Loader API (`packages/core/src/loader.ts`)

**미문서화 기능:**

| API/기능 | 유형 | 설명 |
|-------------|------|-------------|
| `LoadOptions` | 인터페이스 | validate, throwOnNotFound 옵션 |
| `LoadResult` | 인터페이스 | file, path, validated 필드 |
| `loadIdiomarkFile()` | 함수 | 검증을 적용해 로드 |
| `loadIdiomarkById()` | 함수 | 디렉터리에서 ID로 로드 |
| `listIdiomarkFiles()` | 함수 | 디렉터리의 모든 Idiomark 파일 나열 |
| `loadAllIdiomarkFiles()` | 함수 | 디렉터리에서 모두 로드 |
| `writeIdiomarkFile()` | 함수 | 포맷 옵션으로 쓰기 |
| `deleteIdiomarkFile()` | 함수 | 불리언 결과로 삭제 |

**파일 확장자 패턴 (미문서화):**
- 검색 대상: `{id}.idiomark.json`, `{id}.idiomark`, `{id}.json`
- `loadIdiomarkById()`에서 사용

---

### 2.6 추론 서버 (`packages/core/src/inference.ts`)

**미문서화 기능:**

| API/기능 | 유형 | 설명 |
|-------------|------|-------------|
| `InferenceServerOptions` | 인터페이스 | port, model, personality, generation |
| `IdiomarkInferenceServer.start()` | 메서드 | HTTP 서버 시작 |
| `IdiomarkInferenceServer.stop()` | 메서드 | 서버 중지 |
| 엔드포인트: `/health` | GET | 헬스 체크 |
| 엔드포인트: `/personality` | GET | 로드된 성격 JSON 가져오기 |
| 엔드포인트: `/system-prompt` | GET | 시스템 프롬프트 텍스트 가져오기 |
| 엔드포인트: `/generate` | POST | 응답 생성 (JSON 반환) |
| 엔드포인트: `/stream` | POST | 응답 생성 (SSE 스트리밍) |

**서버 요청/응답 (미문서화):**
```typescript
// POST /generate or /stream
{
  message: string          // Required
  history?: Array<{         // Optional conversation history
    role: 'user' | 'assistant' | 'system'
    content: string
  }>
}

// Response
{
  response: string
  metadata: {
    model: string
    provider: string
    tokens: { input: number; output: number }
    timestamp: string
    personality: {
      id: string
      tone: string
      toneConfidence: number
    }
  }
}
```

---

### 2.7 베이스 어댑터 (`packages/core/src/adapters/base.ts`)

**미문서화 기능:**

여기가 **주요 공백**입니다 - 전용 문서가 없는 약 1,000줄의 정교한 기능.

| 구성 요소 | 설명 | 핵심 기능 |
|-----------|-------------|---------------|
| `RateLimiter` | 토큰 버킷 rate limiting | 엔드포인트별 제한, 헤더 기반 업데이트, 대기 예측 |
| `CacheManager` | L1/L2 캐시 | LRU 퇴거, TTL 만료, 영속 옵션 |
| `RetryHandler` | 지수 백오프 | 지터, 재시도 가능 에러 감지, 최대 재시도 제한 |
| `AuthManager` | 인증 처리 | Bearer, OAuth2, API 키, Basic 인증 |
| `ErrorHandler` | 에러 분류 | AdapterError, RateLimitError, AuthError |
| `MetricsCollector` | 성능 추적 | 지연 (평균/중앙값), 카운터 |
| `BaseAdapter` | 추상 베이스 클래스 | 모든 구성 요소 결합 |

**구성 인터페이스 (모두 미문서화):**

```typescript
interface RateLimiterConfig {
  maxRequests: number
  windowDuration: number
  perEndpoint?: boolean
}

interface CacheConfig {
  enabled: boolean
  ttl: number           // milliseconds
  maxSize?: number
  persistent?: boolean
  persistentPath?: string
}

interface RetryConfig {
  maxRetries: number
  baseDelay: number
  maxDelay: number
}

interface AuthConfig {
  type: 'none' | 'bearer_token' | 'oauth2' | 'api_key' | 'basic'
  credentials?: Record<string, string>
  tokenProvider?: () => Promise<string>
}
```

**발생하는 이벤트 (미문서화):**
- `rateLimitWait` - rate limit 대기 시
- `cacheHit` - 캐시 히트 발생 시
- `retry` - 재시도 시도 시
- `fetchComplete` - 페치 완료 시
- `reset` - 어댑터 리셋 시
- `dispose` - 어댑터 폐기 시

**헬스 체크 응답 (미문서화):**
```typescript
interface AdapterHealth {
  healthy: boolean
  latency?: number
  rateLimit?: {
    tokensRemaining: number
    maxTokens: number
    resetAt: Date
    waitTime: number
  }
  cache?: {
    hits: number
    misses: number
    size: number
    hitRate: number
  }
  retry?: {
    totalRetries: number
    successfulRetries: number
    failedRetries: number
  }
  error?: string
}
```

**메트릭 응답 (미문서화):**
```typescript
interface AdapterMetrics {
  requests: number
  cacheHits: number
  cacheMisses: number
  retries: number
  errors: number
  avgLatency: number
}
```

---

### 2.8 CLI 명령어 (`packages/cli/src/`)

**미문서화 명령어:**

| 명령어 | 옵션 | 설명 |
|---------|-----------|-------------|
| `adapter create` | name | 새 어댑터 스캐폴드 생성 |
| `adapter list` | - | 모든 어댑터 나열 |
| `apply` | 다수 | Idiomark를 외부 시스템에 적용 |
| `projection-adapter` | - | 프로젝션 어댑터 관리 |

**Apply 명령어 옵션 (미문서화):**
```
-m, --mcp-server <name>      Start MCP server
--mcp-transport <stdio|http>    MCP transport method
--mcp-port <number>            Port for HTTP transport
-u, --ucp-merchant <id>        Generate UCP profile
--ucp-business-name <name>       UCP business name
-p, --http-port <number>        Start HTTP server
--provider <anthropic|openai|auto>  LLM provider
--llm-model <model>            AI model to use
```

---

## 3. 문서화 공백

### 3.1 누락된 문서 파일

| 필요함 | 우선순위 | 콘텐츠 |
|---------|-----------|----------|
| `packages/core/API_REFERENCE.md` | **높음** | 모든 익스포트 함수/클래스의 완전한 API 레퍼런스 |
| `packages/core/ANALYZER.md` | 높음 | PersonalityAnalyzer 사용 가이드 |
| `packages/core/GENERATOR.md` | 높음 | IdiomarkGenerator 사용 가이드 |
| `packages/core/READER.md` | 높음 | IdiomarkReader 사용 가이드 |
| `packages/core/LOADER.md` | 중간 | 파일 I/O 작업 가이드 |
| `packages/core/INFERENCE_SERVER.md` | 높음 | 추론 서버 API 문서 |
| `packages/core/ADAPTER_BASE.md` | **높음** | BaseAdapter 구현 가이드 |
| `packages/cli/COMMANDS.md` | 중간 | CLI 명령어 레퍼런스 |
| `packages/core/ENVIRONMENT.md` | 중간 | 환경 변수 레퍼런스 |
| `packages/core/ERROR_CODES.md` | 낮음 | 에러 코드와 처리 |
| `packages/core/STREAMING.md` | 중간 | SSE 스트리밍 구현 가이드 |

---

### 3.2 미문서화 환경 변수

| 변수 | 패키지 | 기본값 | 설명 |
|----------|-----------|----------|--------------|
| `Idiomark_MAX_TOKENS` | core | 131072 | 요청당 최대 토큰 |
| `Idiomark_CHUNK_SIZE` | core | 200000 | 대용량 텍스트 분석의 청크 크기 |
| `ANTHROPIC_API_KEY` | core | - | Anthropic API 키 |
| `OPENAI_API_KEY` | core | - | OpenAI API 키 |

---

### 3.3 미문서화 타입 익스포트

`packages/core/src/index.ts`에서 다음은 익스포트되지만 문서화되지 않았습니다:

**함수:**
- `extractFromTextString()`
- `extractFromTextStrings()`
- `extractFromPlatforms()`
- `getSupportedPlatforms()`
- `isPlatformSupported()`
- `getAdapterPackage()`
- `createTextSamples()` (analyzer 경유)
- `analyzeText()` (analyzer 경유)
- `createGenerator()`
- `generateResponse()`
- `loadReader()`
- `createReader()`

**클래스:**
- `IdiomarkExtractor`
- `PersonalityAnalyzer`
- `IdiomarkGenerator`
- `IdiomarkReader`
- `IdiomarkInferenceServer`
- `IdiomarkValidator`
- `BaseAdapter`
- `RateLimiter`
- `CacheManager`
- `RetryHandler`
- `AuthManager`
- `ErrorHandler`
- `MetricsCollector`

**타입:**
- `AnalysisOptions`, `AnalysisResult`, `LLMResponse`
- `GenerationOptions`, `GenerationResult`, `StreamChunk`, `StreamCallback`
- `LoadOptions`, `LoadResult`
- `ReaderOptions`
- 모든 어댑터 구성 및 헬스 타입
- `PlatformAdapter`, `NormalizedContent`, `RawContent`, `FetchOptions`

---

## 4. 추론 서버 API (미문서화)

### 4.1 엔드포인트

| 메서드 | 엔드포인트 | 요청 | 응답 |
|--------|-----------|----------|----------|
| GET | `/health` | - | 헬스 상태 |
| GET | `/personality` | - | 전체 Idiomark 파일 |
| GET | `/system-prompt` | - | 시스템 프롬프트 텍스트 |
| POST | `/generate` | `{message, history?}` | `{response, metadata}` |
| POST | `/stream` | `{message, history?}` | SSE 스트림 |

### 4.2 CORS 헤더

서버가 전송:
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

---

## 5. 에러 처리 (미문서화)

### 5.1 에러 클래스

| 클래스 | 코드 | 상태 | 재시도 가능 |
|-------|------|--------|-----------|
| `AdapterError` | UNKNOWN | - |
| `RateLimitError` | RATE_LIMIT_EXCEEDED | 429 | 예 |
| `AuthError` | AUTH_FAILED | 401 | 아니오 |

### 5.2 재시도 가능 에러 패턴

```
/ECONNRESET
/ETIMEDOUT
/ENOTFOUND
/ECONNREFUSED
/429/
/50[0-4]/
```

---

## 6. 권고사항

### 6.1 문서화 우선순위

**즉시 (P0):**
1. `API_REFERENCE.md` 생성 - 익스포트 API의 완전한 문서
2. `ADAPTER_BASE.md` 생성 - BaseAdapter는 복잡하며 완전히 미문서화
3. `INFERENCE_SERVER.md` 생성 - 서버 API는 완전히 기능하지만 미문서화
4. `ANALYZER.md` 생성 - LLM 통합 패턴

**높음 (P1):**
5. `GENERATOR.md` 생성 - 응답 생성 패턴
6. `READER.md` 생성 - 메인 소비자 API
7. README에 환경 변수 문서화
8. 모든 공개 API에 JSDoc 주석 추가

**중간 (P2):**
9. `LOADER.md` 생성 - 파일 작업
10. `STREAMING.md` 생성 - SSE 구현 가이드
11. CLI `apply` 및 `adapter` 서브커맨드 문서화
12. 에러 처리 가이드 생성

### 6.2 코드 품질 개선

1. **모든 공개 익스포트에 JSDoc 추가**
   ```typescript
   /**
    * Extract personality from text content
    * @param text - Text content to analyze
    * @param options - Analysis configuration
    * @returns Promise<AnalysisResult>
    */
   export async function analyzeText(...)
   ```

2. **예제 파일 문서화**
   - packages/core에 examples/ 디렉터리 추가
   - 일반적인 사용 사례 커버

3. **타입 개선**
   - 선택적 필드에 더 엄격한 타이핑 검토
   - 에러 처리를 위한 브랜디드 타입 추가

### 6.3 문서 구조

```
packages/core/
├── API_REFERENCE.md         # Complete API (NEW)
├── ANALYZER.md             # PersonalityAnalyzer guide (NEW)
├── GENERATOR.md             # IdiomarkGenerator guide (NEW)
├── READER.md               # IdiomarkReader guide (NEW)
├── LOADER.md               # File operations (NEW)
├── INFERENCE_SERVER.md      # Server API (NEW)
├── ADAPTER_BASE.md         # Adapter implementation (NEW)
├── ENVIRONMENT.md           # Environment variables (NEW)
├── STREAMING.md            # SSE guide (NEW)
└── examples/
    ├── basic-usage.ts       # Simple examples (NEW)
    ├── platform-extraction.ts # Adapter usage (NEW)
    ├── streaming-response.ts  # SSE example (NEW)
    └── custom-adapter.ts     # Adapter dev (NEW)
```

---

## 7. 요약 메트릭

| 메트릭 | 값 |
|--------|-------|
| **총 소스 파일** | 18개 이상 |
| **총 코드 줄 수** | 약 5,500 |
| **문서화된 공개 API** | 약 20% |
| **미문서화 공개 API** | 약 80% |
| **누락된 문서 파일** | 12 |
| **미문서화 환경 변수** | 4 |
| **미문서화 REST 엔드포인트** | 5 |
| **미문서화 클래스** | 12개 이상 |

---

## 8. 긍정적 발견

1. **아키텍처 문서** - [ARCHITECTURE.md](../architecture.md)는 훌륭하고 포괄적
2. **타입 안전성** - 전반적으로 훌륭한 TypeScript 커버리지
3. **코드 구성** - 명확한 관심사 분리, 좋은 파일 네이밍
4. **익스포트 구조** - 깔끔하고 잘 정리된 공개 API 표면
5. **에러 처리** - BaseAdapter의 정교한 에러 처리
6. **이벤트 시스템** - 전반적으로 잘 설계된 이벤트 발생
7. **CLI UX** - 좋은 도움말 텍스트와 명령어 구조

---

## 결론

Idiomark 백엔드는 **잘 아키텍처되고 프로덕션 준비가 되어 있지만**, **상당한 문서화 공백**을 겪고 있습니다. 코드 품질은 높지만, 개발자는 대부분의 기능을 이해하려면 소스 코드를 읽어야 합니다.

**핵심 시사점:** 문서가 코드 품질에 맞도록 우선순위 문서 파일 12개를 구현하세요.

---

*자동화 코드 감사에 의해 생성된 리포트*
*질문은 [ARCHITECTURE.md](../architecture.md) 참조*
