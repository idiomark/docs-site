# Idiomark SDK 가이드

Idiomark를 애플리케이션에 통합하기 위한 개발자 가이드입니다.

## 설치

```bash
npm install @idiomark/sdk
# or
pnpm add @idiomark/sdk
# or
yarn add @idiomark/sdk
```

## 빠른 시작

### 기본 사용법

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

// 클라이언트 초기화
const client = new IdiomarkClient({
  apiKey: process.env.IDIOMARK_API_KEY,
  model: 'gpt-4'
})

// 성격 파일 로드
const personality = require('./demo.idiomark')

// 응답 생성
const result = await client.generate({
  message: "What's the best way to learn React?",
  personality: personality
})

console.log(result.response)
```

### 환경 변수 사용

```bash
# .env
IDIOMARK_API_KEY=your-key-here
Idiomark_MODEL=gpt-4
```

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient() // 환경 변수 사용
```

---

# 전체 API 레퍼런스

## 패키지

Idiomark는 다양한 사용 사례를 위해 여러 npm 패키지를 제공합니다:

| 패키지 | 설명 |
|---------|-------------|
| `@idiomark/sdk` | 저장, 동기화, 추론을 갖춘 풀피처 SDK |
| `@idiomark/core` | 핵심 기능: 추출, 검증, 분석 |
| `@idiomark/core/adapters` | 데이터 추출을 위한 플랫폼 어댑터 프레임워크 |

---

## @idiomark/sdk

모든 Idiomark 기능에 대한 통합 접근을 제공하는 메인 SDK 패키지입니다.

### IdiomarkSDK 클래스

저장, 동기화, 추론에 대한 통합 접근을 제공하는 메인 SDK 클래스입니다.

```typescript
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY
})

await sdk.initialize()
```

#### 생성자

```typescript
new IdiomarkSDK(config?: IdiomarkConfig)
```

#### 설정 옵션

```typescript
interface IdiomarkConfig {
  /** Storage API base URL (default: https://api.idiomark.org/storage) */
  baseURL?: string

  /** Inference API base URL (default: derived from baseURL) */
  inferenceURL?: string

  /** Sync WebSocket URL (default: wss://api.idiomark.org/ws) */
  syncURL?: string

  /** API key for authentication (or set IDIOMARK_API_KEY env var) */
  apiKey?: string

  /** Local storage path for caching (default: ./idiomark-cache) */
  storagePath?: string

  /** Enable automatic synchronization (default: true) */
  enableSync?: boolean

  /** Enable client-side encryption (default: true) */
  enableEncryption?: boolean

  /** Enable caching (default: true) */
  enableCache?: boolean

  /** Sync interval in milliseconds (default: 300000 / 5 min) */
  syncInterval?: number

  /** Heartbeat interval in milliseconds (default: 60000 / 1 min) */
  heartbeatInterval?: number

  /** Connection timeout in milliseconds (default: 30000) */
  timeout?: number

  /** Maximum retry attempts (default: 3) */
  maxRetries?: number

  /** Enable automatic reconnection (default: true) */
  enableReconnect?: boolean

  /** Enable offline event queue (default: true) */
  enableOfflineQueue?: boolean

  /** Enable debug logging (default: false) */
  debug?: boolean
}
```

#### 메서드

##### `initialize(): Promise<void>`

SDK를 초기화합니다. 다른 메서드를 사용하기 전에 반드시 호출해야 합니다.

```typescript
await sdk.initialize()
```

##### `load(id: string): Promise<IdiomarkFile>`

ID로 Idiomark 파일을 로드합니다.

```typescript
const file = await sdk.load('personality-123')
console.log(file.personality.voice.tone.primary)
```

##### `save(file: IdiomarkFile): Promise<SaveResult>`

Idiomark 파일을 저장합니다.

```typescript
const result = await sdk.save({
  idiomark: '1.0.0',
  id: 'my-personality',
  created: new Date().toISOString(),
  updated: new Date().toISOString(),
  metadata: { ... },
  personality: { ... }
})

console.log(result.id, result.etag)
```

##### `delete(id: string): Promise<void>`

Idiomark 파일을 삭제합니다.

```typescript
await sdk.delete('personality-123')
```

##### `list(options?: ListOptions): Promise<ListResult>`

선택적 필터로 Idiomark 파일을 나열합니다.

```typescript
const result = await sdk.list({
  source: 'twitter',
  entityType: 'human',
  limit: 50
})

for (const file of result.files) {
  console.log(file.id)
}

if (result.nextCursor) {
  const next = await sdk.list({ cursor: result.nextCursor })
}
```

##### `respond(options: GenerateOptions): Promise<GenerateResponse>`

성격으로 응답을 생성합니다.

```typescript
const response = await sdk.respond({
  message: 'Hello!',
  personalityId: 'personality-123',
  temperature: 0.7,
  maxTokens: 500
})

console.log(response.response)
console.log(response.tone)
console.log(response.confidence)
```

##### `setPersonality(personality: Personality): void`

이후 응답에 사용될 활성 성격을 설정합니다.

```typescript
sdk.setPersonality(file.personality)
```

##### `clearPersonality(): void`

활성 성격을 지웁니다.

```typescript
sdk.clearPersonality()
```

##### `startSync(): Promise<void>`

실시간 동기화를 시작합니다.

```typescript
await sdk.startSync()
```

##### `stopSync(): Promise<void>`

동기화를 중지합니다.

```typescript
await sdk.stopSync()
```

##### `subscribe(fileId: string): void`

WebSocket으로 파일 업데이트를 구독합니다.

```typescript
sdk.subscribe('personality-123')
```

##### `unsubscribe(fileId: string): void`

파일 업데이트 구독을 해제합니다.

```typescript
sdk.unsubscribe('personality-123')
```

##### `getState(): SDKState`

현재 SDK 상태를 가져옵니다.

```typescript
const state = sdk.getState()
console.log(state.ready, state.connected, state.pendingEvents)
```

##### `isReady(): boolean`

SDK가 초기화되어 준비되었는지 확인합니다.

```typescript
if (sdk.isReady()) {
  // SDK 메서드를 안전하게 사용 가능
}
```

##### `isConnected(): boolean`

동기화 서버에 연결되어 있는지 확인합니다.

```typescript
if (sdk.isConnected()) {
  // 실시간 동기화가 활성 상태
}
```

##### `onStateChange(callback): () => void`

상태 변경을 수신합니다. 구독 해제 함수를 반환합니다.

```typescript
const unsubscribe = sdk.onStateChange((state) => {
  console.log('State changed:', state)
})

// 나중에: unsubscribe()
```

##### `onFileChanged` (setter)

파일 변경 이벤트의 콜백을 설정합니다.

```typescript
sdk.onFileChanged = (file) => {
  console.log('File updated:', file.id)
}
```

##### `onSyncComplete` (setter)

동기화 완료 이벤트의 콜백을 설정합니다.

```typescript
sdk.onSyncComplete = (result) => {
  console.log(`Synced ${result.fileCount} files in ${result.duration}ms`)
}
```

##### `onError` (setter)

오류 이벤트의 콜백을 설정합니다.

```typescript
sdk.onError = (error) => {
  console.error('SDK error:', error)
}
```

##### `dispose(): Promise<void>`

SDK 리소스를 정리합니다. SDK 사용이 끝나면 호출하세요.

```typescript
await sdk.dispose()
```

---

### 저장소 관리자 (Storage Manager)

저수준 저장소 작업입니다. SDK를 통해 접근하거나 직접 인스턴스화할 수 있습니다.

```typescript
import { Storage } from '@idiomark/sdk'

const storage = new Storage({
  baseURL: 'https://api.idiomark.org/storage',
  apiKey: 'your-key',
  enableCache: true,
  timeout: 30000,
  maxRetries: 3,
  debug: false
})
```

#### 메서드

| 메서드 | 설명 |
|--------|-------------|
| `read(id, options?)` | ID로 Idiomark 파일 읽기 |
| `create(file)` | 새 Idiomark 파일 생성 |
| `update(file)` | 기존 파일 업데이트 |
| `save(file)` | 생성 또는 업데이트 (스마트 저장) |
| `delete(id)` | 파일 삭제 |
| `list(options?)` | 필터로 파일 나열 |
| `validate(file)` | Idiomark 파일 구조 검증 |
| `clearCache()` | 인메모리 캐시 비우기 |
| `getCacheStats()` | 캐시 통계 가져오기 |

#### 읽기 옵션

```typescript
interface ReadOptions {
  /** Use cached version if available (default: true) */
  useCache?: boolean
  /** Specific version to retrieve */
  version?: string
}
```

#### 나열 옵션

```typescript
interface ListOptions {
  /** Filter by source platform */
  source?: string
  /** Filter by entity type */
  entityType?: 'human' | 'brand' | 'bot' | 'fictional'
  /** Maximum results (default: 50) */
  limit?: number
  /** Pagination cursor */
  cursor?: string
}
```

---

### 동기화 관리자 (Sync Manager)

실시간 WebSocket 동기화입니다.

```typescript
import { Sync } from '@idiomark/sdk'

const sync = new Sync({
  serverURL: 'wss://api.idiomark.org/ws',
  token: 'your-api-key',
  reconnect: true,
  heartbeatInterval: 60000,
  queueOfflineEvents: true,
  timeout: 30000,
  debug: false
})
```

#### 메서드

| 메서드 | 설명 |
|--------|-------------|
| `connect()` | 동기화 서버에 연결 |
| `disconnect()` | 서버에서 연결 해제 |
| `subscribe(fileId)` | 파일 업데이트 구독 |
| `unsubscribe(fileId)` | 업데이트 구독 해제 |
| `updatePresence(status)` | 접속 상태 업데이트 |
| `sync(file)` | 파일 업데이트 푸시 |
| `getState()` | 현재 동기화 상태 가져오기 |
| `onStateChange(callback)` | 상태 변경 수신 |
| `on(eventType, callback)` | 동기화 이벤트 수신 |
| `isConnected()` | 연결 상태 확인 |
| `getPendingEventsCount()` | 대기 중인 이벤트 수 가져오기 |

#### 동기화 이벤트

```typescript
type SyncEventType =
  | 'connected'
  | 'disconnected'
  | 'reconnecting'
  | 'file_created'
  | 'file_updated'
  | 'file_deleted'
  | 'error'
  | 'sync_complete'
```

```typescript
sync.on('file_updated', (event) => {
  console.log('File updated:', event.file.id)
})

sync.on('error', (event) => {
  console.error('Sync error:', event.error)
})
```

---

### 추론 관리자 (Inference Manager)

성격 주입이 포함된 AI 추론입니다.

```typescript
import { Inference } from '@idiomark/sdk'

const inference = new Inference({
  baseURL: 'https://api.idiomark.org/inference',
  apiKey: 'your-key',
  enableCache: true,
  timeout: 30000,
  maxRetries: 3,
  debug: false
})
```

#### 메서드

| 메서드 | 설명 |
|--------|-------------|
| `respond(options)` | 성격으로 응답 생성 |
| `respondWithSystemPrompt(message, personality, model?, temp?, tokens?)` | 시스템 프롬프트 형식 사용 |
| `generateSimulatedResponse(message)` | API를 사용할 수 없을 때의 폴백 |
| `listModels()` | 사용 가능한 모델 나열 |
| `setPersonality(personality)` | 활성 성격 설정 |
| `clearPersonality()` | 활성 성격 지우기 |
| `getActivePersonality()` | 현재 활성 성격 가져오기 |
| `validatePersonality(personality)` | 성격 구조 검증 |

#### 생성 옵션

```typescript
interface GenerateOptions {
  /** User message to respond to */
  message: string
  /** Personality ID to use */
  personalityId?: string
  /** Personality file (overrides personalityId) */
  personality?: Personality
  /** Temperature: 0.0 - 1.0 (default: 0.7) */
  temperature?: number
  /** Max tokens (default: 500) */
  maxTokens?: number
  /** Sampling strategy */
  sampling?: 'temperature' | 'top_k' | 'top_p'
  /** Include raw response data */
  includeRaw?: boolean
}
```

#### 생성 응답

```typescript
interface GenerateResponse {
  /** Generated response text */
  response: string
  /** Tone used */
  tone: string
  /** Confidence score (0.0 - 1.0) */
  confidence: number
  /** Model used for generation */
  model: string
  /** Tokens used */
  tokensUsed?: number
  /** Generation time in ms */
  duration?: number
  /** Raw API response (if includeRaw=true) */
  raw?: unknown
}
```

---

### 프롬프트 생성 유틸리티

성격이 강화된 프롬프트를 생성하는 독립 함수입니다.

```typescript
import { generatePrompt, generateSystemPrompt } from '@idiomark/sdk'
```

#### `generatePrompt(userQuery: string, idiomarkData: IdiomarkFile): string`

성격 주입이 포함된 전체 프롬프트를 생성합니다.

```typescript
const prompt = generatePrompt("What's the best way to learn React?", personality)
// Returns detailed prompt with voice, patterns, domains, values
```

#### `generateSystemPrompt(idiomarkData: IdiomarkFile): string`

챗 컴플리션 API를 위한 간결한 시스템 프롬프트를 생성합니다.

```typescript
const systemPrompt = generateSystemPrompt(personality)
// Returns: "You are an AI with a friendly tone. You communicate casually..."
```

---

### 레거시 IdiomarkClient

> **지원 중단 예정**: 대신 `IdiomarkSDK`를 사용하세요. 이 클래스는 하위 호환성을 위해 유지됩니다.

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

// @deprecated - Use IdiomarkSDK instead
const client = new IdiomarkClient({
  apiKey: process.env.IDIOMARK_API_KEY,
  baseUrl: 'https://api.idiomark.org',
  model: 'gpt-4'
})

interface IdiomarkClientOptions {
  apiKey?: string
  baseUrl?: string
  model?: string
}
```

---

## @idiomark/core

추출, 검증, 분석의 핵심 기능입니다.

### 추출

```typescript
import {
  IdiomarkExtractor,
  extractFromTextString,
  extractFromTextStrings,
  extractFromPlatforms,
  getSupportedPlatforms,
  isPlatformSupported,
  getAdapterPackage
} from '@idiomark/core'
```

| 익스포트 | 설명 |
|--------|-------------|
| `IdiomarkExtractor` | 메인 추출기 클래스 |
| `extractFromTextString(text)` | 단일 텍스트에서 추출 |
| `extractFromTextStrings(texts)` | 여러 텍스트에서 추출 |
| `extractFromPlatforms(platforms, options)` | 플랫폼에서 추출 |
| `getSupportedPlatforms()` | 지원 플랫폼 나열 |
| `isPlatformSupported(platform)` | 플랫폼 지원 여부 확인 |
| `getAdapterPackage(platform)` | 어댑터 패키지 이름 가져오기 |

### 검증

```typescript
import { IdiomarkValidator, IdiomarkDValidator, validateIdiomarkD } from '@idiomark/core'

const validator = new IdiomarkValidator()
const result = validator.validate(idiomarkFile)

if (!result.valid) {
  console.log('Errors:', result.errors)
}
```

### 분석

```typescript
import {
  PersonalityAnalyzer,
  analyzeText,
  createTextSamples,
  DeveloperBehaviorAnalyzer,
  analyzeDeveloperBehavior
} from '@idiomark/core'

// 텍스트 분석
const result = await analyzeText(textSamples)
console.log(result.personality)

// 개발자 행동 분석
const devResult = await analyzeDeveloperBehavior(codeSamples)
```

### AST 분석

```typescript
import { ASTAnalyzer, analyzeCodeAST } from '@idiomark/core'

const astResult = await analyzeCodeAST(sourceCode)
console.log(astResult.metrics)
```

### Idiomark 파일 로딩

```typescript
import {
  loadIdiomarkFile,
  loadIdiomarkById,
  listIdiomarkFiles,
  loadAllIdiomarkFiles,
  writeIdiomarkFile,
  deleteIdiomarkFile
} from '@idiomark/core'

// 파일 경로에서 로드
const file = await loadIdiomarkFile('./personality.idiomark')

// 저장소에서 ID로 로드
const file = await loadIdiomarkById('personality-123')

// 모든 파일 나열
const files = await listIdiomarkFiles('./personalities')

// 파일에 쓰기
await writeIdiomarkFile('./output.idiomark', idiomarkFile)
```

### 응답 생성

```typescript
import {
  IdiomarkGenerator,
  createGenerator,
  generateResponse
} from '@idiomark/core'

const generator = createGenerator({ model: 'gpt-4' })
const response = await generator.generate({
  message: 'Hello!',
  personality: file.personality
})
```

### Idiomark 리더

```typescript
import { IdiomarkReader, loadReader, createReader } from '@idiomark/core'

const reader = await loadReader('./personality.idiomark')
const response = await reader.respond('What do you think?')
```

### 성격 프롬프트 빌딩

```typescript
import {
  buildSystemPrompt,
  buildResponsePrompt,
  buildChatHistoryPrompt,
  buildSystemPromptV2,
  buildResponsePromptV2,
  buildResponsePromptFromIdiomarkFile
} from '@idiomark/core'

// V1 프롬프트
const system = buildSystemPrompt(personality)
const response = buildResponsePrompt(personality, userQuery)

// V2 강화 프롬프트
const v2System = buildSystemPromptV2(personalityV2)
const v2Response = buildResponsePromptFromIdiomarkFile(idiomarkFile)
```

### 추론 서버

```typescript
import { IdiomarkInferenceServer } from '@idiomark/core'

const server = new IdiomarkInferenceServer({
  port: 3000,
  model: 'gpt-4'
})

await server.start()
```

---

## @idiomark/core/adapters

데이터 추출을 위한 플랫폼 어댑터 프레임워크입니다.

### 베이스 어댑터

```typescript
import {
  BaseAdapter,
  RateLimiter,
  CacheManager,
  RetryHandler,
  AuthManager,
  ErrorHandler,
  MetricsCollector,
  sleep
} from '@idiomark/core/adapters'
```

### 어댑터 설정

```typescript
interface AdapterConfig {
  name: string
  version: string
  rateLimits?: RateLimiterConfig
  cache?: CacheConfig
  retry?: RetryConfig
  auth?: AuthConfig
}

interface RateLimiterConfig {
  requestsPerSecond?: number
  requestsPerMinute?: number
  requestsPerHour?: number
}

interface CacheConfig {
  enabled?: boolean
  ttl?: number
  maxSize?: number
}

interface RetryConfig {
  maxRetries?: number
  baseDelay?: number
  maxDelay?: number
}

interface AuthConfig {
  type: AuthType
  credentials: Record<string, any>
}

type AuthType = 'none' | 'api_key' | 'oauth2' | 'basic' | 'bearer'
```

### 커스텀 어댑터 만들기

```typescript
import { BaseAdapter, type NormalizedContent, type FetchOptions } from '@idiomark/core/adapters'

class MyPlatformAdapter extends BaseAdapter {
  constructor(config: AdapterConfig) {
    super(config)
  }

  async fetchContent(options: FetchOptions): Promise<NormalizedContent[]> {
    // 플랫폼별 페칭 구현
    const response = await this.request('/api/posts', options)
    return response.map(this.normalize.bind(this))
  }

  normalize(raw: any): NormalizedContent {
    return {
      id: raw.id,
      platform: 'my-platform',
      type: 'post',
      text: raw.content,
      timestamp: raw.created_at,
      author: {
        id: raw.author.id,
        username: raw.author.username,
        name: raw.author.name
      },
      metrics: {
        likes: raw.likes,
        shares: raw.shares
      },
      raw
    }
  }
}
```

### 어댑터 레지스트리

```typescript
import {
  AdapterRegistry,
  adapterRegistry,
  registerAdapter,
  registerAdapters,
  getAdapter,
  listAdapters,
  searchAdapters,
  checkAdapterHealth,
  extractFromMultiple
} from '@idiomark/core/adapters'

// 어댑터 등록
registerAdapter('twitter', TwitterAdapter)

// 어댑터 인스턴스 가져오기
const adapter = await getAdapter('twitter', config)

// 등록된 모든 어댑터 나열
const adapters = listAdapters()

// 카테고리로 어댑터 검색
const socialAdapters = searchAdapters({ category: 'social' })

// 어댑터 헬스 확인
const health = await checkAdapterHealth('twitter')

// 여러 플랫폼에서 한 번에 추출
const results = await extractFromMultiple(['twitter', 'github'], {
  limit: 100
})
```

### REST 어댑터 템플릿

```typescript
import { RESTAdapterTemplate, createRESTAdapter } from '@idiomark/core/adapters'

const myAdapter = createRESTAdapter({
  name: 'my-api',
  baseUrl: 'https://api.example.com',
  endpoints: {
    posts: '/users/{username}/posts',
    post: '/posts/{id}'
  },
  auth: {
    type: 'bearer',
    token: 'your-token'
  }
})
```

### 어댑터 테스트 유틸리티

```typescript
import {
  createMockServer,
  createAdapterTestSuite,
  benchmarkAdapter,
  assertNormalizedFormat,
  assertDateRange,
  assertLimit,
  assertUniqueIds,
  generateMockContent,
  generateMockOptions,
  createSpy,
  detectMemoryLeaks
} from '@idiomark/core/adapters'

// 테스트용 목 서버 생성
const mockServer = await createMockServer({
  port: 9999,
  routes: [
    { method: 'GET', path: '/posts', response: mockPosts }
  ]
})

// 테스트 스위트 실행
const testSuite = createAdapterTestSuite(adapter, {
  mockServer,
  timeout: 5000
})

await testSuite.runAll()

// 성능 벤치마크
const benchmark = await benchmarkAdapter(adapter, {
  iterations: 100,
  concurrency: 10
})

console.log(benchmark.avgLatency, benchmark.throughput)
```

---

# 타입 정의

## 핵심 타입

### IdiomarkFile

메인 Idiomark 파일 구조입니다.

```typescript
interface IdiomarkFile {
  idiomark: string                     // Version: "1.0.0", "2.0.0-beta"
  id: string
  created: string                 // ISO timestamp
  updated: string                 // ISO timestamp
  metadata: IdiomarkMetadata
  personality: Personality        // V1 core (stable)
  personality_v2?: PersonalityV2  // V2 experimental (optional)
  signature?: string
}
```

### IdiomarkMetadata

```typescript
interface IdiomarkMetadata {
  entity: {
    name?: string
    type: 'human' | 'brand' | 'bot' | 'fictional'
    sources: string[]
  }
  extraction: {
    date: string
    sample_size: number
    timeframe: {
      from: string
      to: string
    }
  }
  validator?: string
}
```

### Personality (V1)

```typescript
interface Personality {
  voice: Voice
  patterns: Patterns
  domains: Domain[]
  values: Value[]
  knowledge: Knowledge
}
```

### Voice

```typescript
interface Voice {
  tone: {
    primary: string
    secondary?: string
    confidence: number  // 0.0 - 1.0
  }
  formality: number       // 0.0 - 1.0
  humor: number           // 0.0 - 1.0
  sarcasm: number         // 0.0 - 1.0
  enthusiasm: number      // 0.0 - 1.0
  directness: number      // 0.0 - 1.0
  // Big Five / OCEAN traits (optional)
  openness?: number
  conscientiousness?: number
  extraversion?: number
  agreeableness?: number
  neuroticism?: number
}
```

### Patterns

```typescript
interface Patterns {
  sentence_length: {
    mean: number
    stddev: number
  }
  paragraph_length?: {
    mean: number
    stddev: number
  }
  emoji_usage: {
    frequency: 'none' | 'low' | 'medium' | 'high'
    top_emojis: string[]
    position?: 'start' | 'end' | 'mixed'
  }
  punctuation: {
    exclamation_frequency: number
    question_frequency: number
    ellipsis_usage: 'none' | 'low' | 'medium' | 'high'
  }
  capitalization?: {
    all_caps_frequency: number
    random_caps: boolean
  }
  liwc_categories?: {
    first_person_singular: number
    first_person_plural: number
    third_person: number
    positive_emotion: number
    negative_emotion: number
    cognitive_process: number
    social_words: number
    work_words: number
    achievement_words: number
    articles: number
    long_words: number
  }
}
```

### Domain, Value, Knowledge

```typescript
interface Domain {
  name: string
  confidence: number  // 0.0 - 1.0
  evidence?: string[]
}

interface Value {
  name: string
  sentiment: 'positive' | 'negative' | 'neutral'
  confidence: number
}

interface Knowledge {
  frequent_terms: string[]
  mentions: {
    people?: string[]
    projects?: string[]
    organizations?: string[]
  }
  topics: {
    primary: string[]
    secondary?: string[]
  }
}
```

## V2 실험적 타입

```typescript
interface PersonalityV2 extends Personality {
  // Big Five personality traits (OCEAN model)
  big_five?: BigFiveTraits

  // Linguistic markers from psycholinguistics
  linguistic_markers?: LinguisticMarkers

  // Communication style patterns
  communication_style?: CommunicationStyle

  // Cognitive patterns and thinking style
  cognitive_patterns?: CognitivePatterns

  // Emotional patterns
  emotional_patterns?: EmotionalPatterns

  // Social dynamics and interaction patterns
  social_dynamics?: SocialDynamics

  _meta?: PersonalityV2Meta
}
```

### BigFiveTraits

```typescript
interface BigFiveTraits {
  openness: number          // 0.0 - 1.0
  conscientiousness: number // 0.0 - 1.0
  extraversion: number      // 0.0 - 1.0
  agreeableness: number     // 0.0 - 1.0
  neuroticism: number       // 0.0 - 1.0
  confidence: number        // 0.0 - 1.0
}
```

### LinguisticMarkers

```typescript
interface LinguisticMarkers {
  pronouns?: {
    first_person_singular: number
    first_person_plural: number
    second_person: number
  }
  hedging?: {
    frequency: 'low' | 'medium' | 'high'
    common_hedges: string[]
    confidence: number
  }
  absolutist_language?: {
    frequency: number
    common_absolutes: string[]
  }
  concreteness?: {
    score: number       // -1.0 (concrete) to 1.0 (abstract)
    confidence: number
  }
}
```

### CommunicationStyle

```typescript
interface CommunicationStyle {
  question_frequency: number
  self_disclosure: number
  task_vs_social: number  // -1.0 (task) to 1.0 (social)
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant' | 'collaborative' | 'competitive'
  explanation_style: 'terse' | 'concise' | 'balanced' | 'detailed' | 'comprehensive'
  response_pattern?: {
    average_delay_seconds?: number
    burst_frequency?: number
  }
}
```

### CognitivePatterns

```typescript
interface CognitivePatterns {
  thinking_style: 'analytical' | 'intuitive' | 'creative' | 'pragmatic' | 'scientific' | 'artistic'
  decision_making: 'quick' | 'deliberate' | 'collaborative' | 'data_driven' | 'gut_instinct'
  information_processing: 'detailed' | 'big_picture' | 'synthesizing' | 'filtering'
  learning_preference: 'theoretical' | 'hands_on' | 'observational' | 'experimental' | 'collaborative'
  problem_solving: {
    structured?: boolean
    iterative?: boolean
    lateral?: boolean
  }
}
```

### EmotionalPatterns

```typescript
interface EmotionalPatterns {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic' | 'pessimistic' | 'skeptical'
  expressiveness: number
  emotional_contagion: number
  stress_indicators?: string[]
  excitement_indicators?: string[]
  emotion_word_diversity: 'low' | 'medium' | 'high'
  empathy_markers?: {
    perspective_taking: number
    validation_responses: number
  }
}
```

### SocialDynamics

```typescript
interface SocialDynamics {
  leadership_style: 'directive' | 'collaborative' | 'supportive' | 'delegative' | 'situational'
  status_orientation: number
  ingroup_signals?: {
    jargon: string[]
    cultural_references: string[]
    community_phrases: string[]
  }
  humor_targets?: {
    self_deprecating: boolean
    targets_others: boolean
    targets_situations: boolean
    targets_absurd: boolean
    taboo_topics: string[]
  }
  community_engagement?: {
    helping_behavior: number
    mentoring: number
    conflict_mediation: number
  }
}
```

## 오류 타입

```typescript
enum IdiomarkErrorCode {
  FILE_NOT_FOUND = 'FILE_NOT_FOUND',
  SYNC_NOT_AVAILABLE = 'SYNC_NOT_AVAILABLE',
  STORAGE_NOT_AVAILABLE = 'STORAGE_NOT_AVAILABLE',
  INFERENCE_NOT_AVAILABLE = 'INFERENCE_NOT_AVAILABLE',
  INVALID_CONFIG = 'INVALID_CONFIG',
  NETWORK_ERROR = 'NETWORK_ERROR',
  AUTHENTICATION_FAILED = 'AUTHENTICATION_FAILED',
  RATE_LIMITED = 'RATE_LIMITED',
  INVALID_RESPONSE = 'INVALID_RESPONSE',
  TIMEOUT = 'TIMEOUT',
  UNKNOWN = 'UNKNOWN'
}

class IdiomarkError extends Error {
  readonly code: IdiomarkErrorCode
  readonly statusCode?: number
  readonly retryable: boolean

  static fromResponse(statusCode: number, message: string): IdiomarkError
  static network(error: Error): IdiomarkError
  static timeout(message?: string): IdiomarkError
}
```

## 어댑터 타입

```typescript
interface PlatformAdapter {
  readonly name: string
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  fetchContent?(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
  extract?(options: FetchOptions): Promise<NormalizedContent[]>
  healthCheck?(): Promise<{ healthy: boolean; latency?: number; error?: string }>
  reset?(): Promise<void>
  dispose?(): Promise<void>
  getMetrics?(): AdapterMetrics
}

interface NormalizedContent {
  id: string
  platform: string
  type: 'post' | 'comment' | 'reply'
  text: string
  timestamp: string
  author: {
    id: string
    username: string
    name: string
  }
  metrics?: {
    likes?: number
    shares?: number
    replies?: number
  }
  metadata?: Record<string, any>
  raw: any
}

interface FetchOptions {
  limit?: number
  startDate?: Date
  endDate?: Date
  includeReplies?: boolean
  includeReactions?: boolean
}
```

---

# 오류 처리

## 기본 오류 처리

```typescript
import { IdiomarkClient, IdiomarkError, IdiomarkErrorCode } from '@idiomark/sdk'

const client = new IdiomarkClient()

try {
  const result = await client.generate({
    message: "Hello",
    personality: invalidData
  })
} catch (error) {
  if (error instanceof IdiomarkError) {
    console.error('Idiomark Error:', error.code, error.message)

    switch (error.code) {
      case IdiomarkErrorCode.INVALID_RESPONSE:
        console.log('Invalid personality data')
        break
      case IdiomarkErrorCode.AUTHENTICATION_FAILED:
        console.log('Check your API key')
        break
      case IdiomarkErrorCode.RATE_LIMITED:
        console.log('Rate limited, retry later')
        break
      case IdiomarkErrorCode.NETWORK_ERROR:
        if (error.retryable) {
          console.log('Network error, will retry')
        }
        break
    }
  }
}
```

## 오류 콜백 패턴

```typescript
const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

sdk.onError = (error) => {
  // 전역 오류 핸들러
  console.error('SDK Error:', error)
}

await sdk.initialize()
```

## 재시도 로직

SDK에는 재시도 가능한 오류를 위한 지수 백오프 자동 재시도가 포함되어 있습니다:

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  maxRetries: 5,        // 최대 재시도 횟수
  timeout: 60000,       // 60초 타임아웃
  enableReconnect: true // WebSocket 자동 재연결
})
```

## 재시도 가능 여부 확인

```typescript
try {
  const response = await sdk.respond({ message: 'Hi', personalityId: '123' })
} catch (error) {
  if (error instanceof IdiomarkError) {
    if (error.retryable) {
      // 이 작업은 재시도해도 안전합니다
      console.log('Operation can be retried')
    }
  }
}
```

---

# 고급 사용 패턴

## 싱글톤 패턴

```typescript
// lib/idiomark.ts
import { IdiomarkSDK } from '@idiomark/sdk'

let sdkInstance: IdiomarkSDK | null = null

export async function getSDK(): Promise<IdiomarkSDK> {
  if (!sdkInstance) {
    sdkInstance = new IdiomarkSDK({
      apiKey: process.env.IDIOMARK_API_KEY
    })
    await sdkInstance.initialize()
  }
  return sdkInstance
}

// 사용 예
import { getSDK } from './lib/idiomark'

const sdk = await getSDK()
const response = await sdk.respond({ message: 'Hello', personalityId: '123' })
```

## 연결 상태 관리

```typescript
const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

await sdk.initialize()

// 연결 상태 모니터링
const unsubscribe = sdk.onStateChange((state) => {
  console.log('State:', {
    ready: state.ready,
    connected: state.connected,
    reconnecting: state.reconnecting,
    pendingEvents: state.pendingEvents
  })

  if (state.error) {
    console.error('Error:', state.error)
  }
})

await sdk.startSync()

// 나중에: unsubscribe()
```

## 실시간 파일 동기화

```typescript
const sdk = new IdiomarkSDK({ enableSync: true })
await sdk.initialize()

// 파일 변경 수신
sdk.onFileChanged = (file) => {
  console.log('File changed:', file.id)
  // 로컬 캐시/UI 업데이트
}

// 특정 파일 구독
await sdk.startSync()
sdk.subscribe('personality-123')

// 끝나면 구독 해제
sdk.unsubscribe('personality-123')
```

## 배치 작업

```typescript
const sdk = new IdiomarkSDK()
await sdk.initialize()

// 여러 성격 배치 로드
const ids = ['id1', 'id2', 'id3', 'id4', 'id5']
const personalities = await Promise.all(
  ids.map(id => sdk.load(id))
)

// 응답 배치 생성
const messages = [
  'What is Idiomark?',
  'How does it work?',
  'Why open source?'
]

const responses = await Promise.all(
  messages.map(message =>
    sdk.respond({
      message,
      personalityId: 'brand-personality',
      temperature: 0.7
    })
  )
)
```

## 커스텀 모델 설정

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  inferenceURL: 'https://custom-inference.example.com',
  timeout: 60000,
  maxRetries: 5
})

// 사용 가능한 모델 나열
const inference = new Inference({
  baseURL: 'https://api.idiomark.org/inference',
  apiKey: process.env.IDIOMARK_API_KEY
})

const models = await inference.listModels()
for (const model of models) {
  console.log(model.id, model.name, model.maxContext)
}
```

## 스트리밍 응답 (계획됨)

```typescript
// 향후 버전에서 제공 예정
const stream = await sdk.respondStream({
  message: 'Tell me a story',
  personalityId: 'creative-writer',
  temperature: 0.9
})

for await (const chunk of stream) {
  process.stdout.write(chunk)
}
```

---

# 모범 사례

## 1. 성격 파일 캐싱

```typescript
// 나쁜 예: 요청마다 다시 로드
async function handleRequest(message: string) {
  const personality = await loadPersonalityFile() // 느림!
  return await sdk.respond({ message, personality })
}

// 좋은 예: 한 번 로드하고 재사용
let cachedPersonality: Personality | null = null

async function initialize() {
  const file = await sdk.load('brand-personality')
  cachedPersonality = file.personality
}

async function handleRequest(message: string) {
  return await sdk.respond({
    message,
    personality: cachedPersonality!
  })
}
```

## 2. SDK 인스턴스 재사용

```typescript
// 나쁜 예: 매번 새 클라이언트 생성
async function chat(message: string) {
  const client = new IdiomarkClient() // 느림!
  return await client.generate({ message, personality })
}

// 좋은 예: 단일 인스턴스
const client = new IdiomarkClient()

async function chat(message: string) {
  return await client.generate({ message, personality })
}
```

## 3. 적절한 Temperature 설정

```typescript
// 고객 서비스: 일관성을 위해 낮게
const csResponse = await sdk.respond({
  message,
  personalityId: 'support-bot',
  temperature: 0.3  // 더 일관되고 예측 가능
})

// 창작: 창의성을 위해 높게
const creativeResponse = await sdk.respond({
  message,
  personalityId: 'creative-writer',
  temperature: 0.9  // 더 창의적이고 다양함
})
```

## 4. 오류를 우아하게 처리

```typescript
async function safeGenerate(message: string): Promise<string> {
  try {
    const response = await sdk.respond({
      message,
      personalityId: 'default'
    })
    return response.response
  } catch (error) {
    if (error instanceof IdiomarkError) {
      if (error.retryable) {
        // 로그를 남기고 재시도할 수 있음
        console.warn('Retryable error:', error.message)
        // 여기에 커스텀 재시도 로직을 구현할 수 있음
      }
    }
    // 폴백 응답 반환
    return 'I apologize, but I encountered an error. Please try again.'
  }
}
```

## 5. 입력 검증

```typescript
async function generateWithValidation(
  message: string,
  personalityId: string
): Promise<GenerateResponse> {
  // 메시지 검증
  if (!message || message.trim().length === 0) {
    throw new Error('Message cannot be empty')
  }

  if (message.length > 10000) {
    throw new Error('Message too long (max 10000 characters)')
  }

  // 성격 존재 여부 검증
  const file = await sdk.load(personalityId)
  if (!file.personality) {
    throw new Error('Invalid personality file')
  }

  return await sdk.respond({
    message: message.trim(),
    personalityId
  })
}
```

## 6. 리소스 정리

```typescript
// 장기 실행 애플리케이션에서
class IdiomarkService {
  private sdk: IdiomarkSDK

  async initialize() {
    this.sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })
    await this.sdk.initialize()
  }

  async shutdown() {
    // 끝나면 반드시 dispose
    await this.sdk.dispose()
  }
}
```

---

# 프레임워크 통합

## Next.js

### API 라우트

```typescript
// app/api/chat/route.ts
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

// 첫 요청 시 초기화
let initialized = false

export async function POST(req: Request) {
  if (!initialized) {
    await sdk.initialize()
    initialized = true
  }

  const { message } = await req.json()

  const result = await sdk.respond({
    message,
    personalityId: 'brand-personality'
  })

  return Response.json({ response: result.response })
}
```

### 싱글톤과 함께

```typescript
// lib/idiomark-instance.ts
import { IdiomarkSDK } from '@idiomark/sdk'

declare global {
  var idiomarkSdk: IdiomarkSDK | undefined
}

export function getSDK(): IdiomarkSDK {
  if (!global.idiomarkSdk) {
    global.idiomarkSdk = new IdiomarkSDK({
      apiKey: process.env.IDIOMARK_API_KEY
    })
    // 참고: 앱 시작 시 초기화하세요
  }
  return global.idiomarkSdk
}
```

## Express

```typescript
import express from 'express'
import { IdiomarkSDK } from '@idiomark/sdk'

const app = express()
app.use(express.json())

// SDK를 한 번만 초기화
const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

app.post('/chat', async (req, res) => {
  try {
    const { message, personalityId } = req.body

    const result = await sdk.respond({
      message,
      personalityId: personalityId || 'default'
    })

    res.json({ response: result.response })
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})

// 우아한 종료
process.on('SIGTERM', async () => {
  await sdk.dispose()
  process.exit(0)
})

async function start() {
  await sdk.initialize()
  app.listen(3000)
}

start()
```

## Vite + Vue

```typescript
// src/lib/idiomark.ts
import { IdiomarkSDK } from '@idiomark/sdk'

export const sdk = new IdiomarkSDK({
  apiKey: import.meta.env.VITE_IDIOMARK_API_KEY
})

export async function chat(message: string): Promise<string> {
  const response = await sdk.respond({
    message,
    personalityId: 'brand-personality'
  })
  return response.response
}
```

```vue
<!-- src/components/Chat.vue -->
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { sdk, chat } from '../lib/idiomark'

const message = ref('')
const response = ref('')
const loading = ref(false)

onMounted(async () => {
  await sdk.initialize()
})

async function sendMessage() {
  loading.value = true
  try {
    response.value = await chat(message.value)
  } finally {
    loading.value = false
  }
}
</script>
```

## React

```typescript
// hooks/useIdiomark.ts
import { useState, useEffect, useCallback } from 'react'
import { IdiomarkSDK, GenerateResponse } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({ apiKey: process.env.REACT_APP_IDIOMARK_API_KEY })

export function useIdiomark() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    sdk.initialize().then(() => setReady(true))
    return () => { sdk.dispose() }
  }, [])

  const respond = useCallback(async (
    message: string,
    personalityId: string
  ): Promise<GenerateResponse> => {
    if (!ready) throw new Error('SDK not ready')
    return await sdk.respond({ message, personalityId })
  }, [ready])

  return { ready, respond }
}
```

---

# 마이그레이션 가이드

## IdiomarkClient에서 IdiomarkSDK로

새로운 `IdiomarkSDK` 클래스는 레거시 `IdiomarkClient`보다 많은 기능을 제공합니다:

### 이전 (IdiomarkClient)

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient({
  apiKey: process.env.IDIOMARK_API_KEY,
  model: 'gpt-4'
})

const result = await client.generate({
  message: 'Hello',
  personality: personalityFile
})
```

### 이후 (IdiomarkSDK)

```typescript
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY
})

await sdk.initialize()

const result = await sdk.respond({
  message: 'Hello',
  personalityId: 'personality-123',
  // OR pass personality directly:
  // personality: personalityFile.personality
})
```

### 주요 차이점

| 기능 | IdiomarkClient | IdiomarkSDK |
|---------|-----------|--------|
| 초기화 | 자동 | `initialize()` 필요 |
| 저장 | 없음 | 있음 |
| 동기화 | 없음 | 있음 (WebSocket) |
| 상태 관리 | 없음 | 있음 |
| 파일 작업 | 없음 | load, save, delete, list |
| 콜백 | 없음 | 있음 |
| 정리 | 없음 | `dispose()` |

---

# 성능 팁

## 메모리 관리

```typescript
// 필요할 때 캐시 비우기
const storage = new Storage(config)
storage.clearCache()

// 캐시 통계 확인
const stats = storage.getCacheStats()
console.log(`Cache has ${stats.size} entries`)
```

## 커넥션 풀링

```typescript
// SDK가 커넥션 풀링을 자동으로 처리합니다
// 같은 인스턴스를 재사용하기만 하면 됩니다
const sdk = new IdiomarkSDK({ maxRetries: 5 })
await sdk.initialize()

// 모든 작업이 같은 연결을 사용합니다
await sdk.load('id1')
await sdk.load('id2')
await sdk.respond({ message: 'Hi', personalityId: 'id1' })
```

## 병렬 요청

```typescript
// 여러 파일을 병렬로 로드
const [p1, p2, p3] = await Promise.all([
  sdk.load('personality-1'),
  sdk.load('personality-2'),
  sdk.load('personality-3')
])
```

## 디버그 모드

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  debug: true  // 로깅 활성화
})

// 로그에 표시되는 내용:
// [Idiomark SDK] Loading file: personality-123
// [Idiomark Storage] Fetching file: personality-123
// [Idiomark Sync] WebSocket connected
```

---

# 예시

전체 동작 예시는 [examples](https://github.com/idiomark/idiomarkengine/tree/main/examples) 디렉터리를 참고하세요.

## 완전한 애플리케이션 예시

```typescript
import { IdiomarkSDK, IdiomarkError, IdiomarkErrorCode } from '@idiomark/sdk'

class ChatBot {
  private sdk: IdiomarkSDK
  private personalityId: string

  constructor(personalityId: string) {
    this.personalityId = personalityId
    this.sdk = new IdiomarkSDK({
      apiKey: process.env.IDIOMARK_API_KEY,
      enableSync: true,
      debug: process.env.NODE_ENV === 'development'
    })

    // 오류 처리 설정
    this.sdk.onError = (error) => {
      console.error('SDK Error:', error)
    }

    // 파일 업데이트 처리
    this.sdk.onFileChanged = (file) => {
      console.log('Personality updated:', file.id)
    }
  }

  async start() {
    await this.sdk.initialize()
    await this.sdk.startSync()
    this.sdk.subscribe(this.personalityId)
    console.log('ChatBot ready!')
  }

  async chat(message: string): Promise<string> {
    try {
      const response = await this.sdk.respond({
        message,
        personalityId: this.personalityId,
        temperature: 0.7,
        maxTokens: 500
      })

      return response.response
    } catch (error) {
      if (error instanceof IdiomarkError) {
        if (error.code === IdiomarkErrorCode.RATE_LIMITED) {
          return 'Please wait a moment and try again.'
        }
      }
      throw error
    }
  }

  async stop() {
    await this.sdk.dispose()
  }
}

// 사용 예
async function main() {
  const bot = new ChatBot('brand-personality')
  await bot.start()

  const response = await bot.chat('Hello!')
  console.log(response)

  await bot.stop()
}

main()
```
