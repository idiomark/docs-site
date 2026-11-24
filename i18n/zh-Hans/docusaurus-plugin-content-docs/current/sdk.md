# Idiomark SDK 指南

面向开发者的集成指南，帮助你在应用中使用 Idiomark。

## 安装

```bash
npm install @idiomark/sdk
# or
pnpm add @idiomark/sdk
# or
yarn add @idiomark/sdk
```

## 快速上手

### 基本用法

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

// 初始化客户端
const client = new IdiomarkClient({
  apiKey: process.env.IDIOMARK_API_KEY,
  model: 'gpt-4'
})

// 加载人格文件
const personality = require('./demo.idiomark')

// 生成回复
const result = await client.generate({
  message: "What's the best way to learn React?",
  personality: personality
})

console.log(result.response)
```

### 使用环境变量

```bash
# .env
IDIOMARK_API_KEY=your-key-here
Idiomark_MODEL=gpt-4
```

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient() // 自动使用环境变量
```

---

# 完整 API 参考

## 包

Idiomark 为不同用例提供了多个 npm 包：

| 包 | 描述 |
|---------|-------------|
| `@idiomark/sdk` | 全功能 SDK，包含存储、同步与推理 |
| `@idiomark/core` | 核心功能：提取、校验、分析 |
| `@idiomark/core/adapters` | 用于数据提取的平台适配器框架 |

---

## @idiomark/sdk

主 SDK 包，提供对所有 Idiomark 功能的统一访问。

### IdiomarkSDK 类

提供对存储、同步与推理统一访问的主 SDK 类。

```typescript
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY
})

await sdk.initialize()
```

#### 构造函数

```typescript
new IdiomarkSDK(config?: IdiomarkConfig)
```

#### 配置选项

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

#### 方法

##### `initialize(): Promise<void>`

初始化 SDK。必须先调用它才能使用其他方法。

```typescript
await sdk.initialize()
```

##### `load(id: string): Promise<IdiomarkFile>`

按 ID 加载 Idiomark 文件。

```typescript
const file = await sdk.load('personality-123')
console.log(file.personality.voice.tone.primary)
```

##### `save(file: IdiomarkFile): Promise<SaveResult>`

保存 Idiomark 文件。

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

删除 Idiomark 文件。

```typescript
await sdk.delete('personality-123')
```

##### `list(options?: ListOptions): Promise<ListResult>`

带可选过滤条件列出 Idiomark 文件。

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

以人格生成回复。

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

设置后续回复使用的活跃人格。

```typescript
sdk.setPersonality(file.personality)
```

##### `clearPersonality(): void`

清除活跃人格。

```typescript
sdk.clearPersonality()
```

##### `startSync(): Promise<void>`

启动实时同步。

```typescript
await sdk.startSync()
```

##### `stopSync(): Promise<void>`

停止同步。

```typescript
await sdk.stopSync()
```

##### `subscribe(fileId: string): void`

通过 WebSocket 订阅文件更新。

```typescript
sdk.subscribe('personality-123')
```

##### `unsubscribe(fileId: string): void`

取消订阅文件更新。

```typescript
sdk.unsubscribe('personality-123')
```

##### `getState(): SDKState`

获取当前 SDK 状态。

```typescript
const state = sdk.getState()
console.log(state.ready, state.connected, state.pendingEvents)
```

##### `isReady(): boolean`

检查 SDK 是否已初始化并就绪。

```typescript
if (sdk.isReady()) {
  // 可以安全使用 SDK 方法
}
```

##### `isConnected(): boolean`

检查是否已连接同步服务器。

```typescript
if (sdk.isConnected()) {
  // 实时同步已激活
}
```

##### `onStateChange(callback): () => void`

监听状态变更。返回取消订阅函数。

```typescript
const unsubscribe = sdk.onStateChange((state) => {
  console.log('State changed:', state)
})

// 之后：unsubscribe()
```

##### `onFileChanged`（setter）

设置文件变更事件的回调。

```typescript
sdk.onFileChanged = (file) => {
  console.log('File updated:', file.id)
}
```

##### `onSyncComplete`（setter）

设置同步完成事件的回调。

```typescript
sdk.onSyncComplete = (result) => {
  console.log(`Synced ${result.fileCount} files in ${result.duration}ms`)
}
```

##### `onError`（setter）

设置错误事件的回调。

```typescript
sdk.onError = (error) => {
  console.error('SDK error:', error)
}
```

##### `dispose(): Promise<void>`

清理 SDK 资源。用完 SDK 后调用。

```typescript
await sdk.dispose()
```

---

### Storage Manager

底层存储操作。通过 SDK 访问或直接实例化。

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

#### 方法

| 方法 | 描述 |
|--------|-------------|
| `read(id, options?)` | 按 ID 读取 Idiomark 文件 |
| `create(file)` | 创建新的 Idiomark 文件 |
| `update(file)` | 更新已有文件 |
| `save(file)` | 创建或更新（智能保存） |
| `delete(id)` | 删除文件 |
| `list(options?)` | 带过滤条件列出文件 |
| `validate(file)` | 校验 Idiomark 文件结构 |
| `clearCache()` | 清空内存缓存 |
| `getCacheStats()` | 获取缓存统计信息 |

#### 读取选项

```typescript
interface ReadOptions {
  /** Use cached version if available (default: true) */
  useCache?: boolean
  /** Specific version to retrieve */
  version?: string
}
```

#### 列表选项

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

### Sync Manager

实时 WebSocket 同步。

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

#### 方法

| 方法 | 描述 |
|--------|-------------|
| `connect()` | 连接同步服务器 |
| `disconnect()` | 断开服务器连接 |
| `subscribe(fileId)` | 订阅文件更新 |
| `unsubscribe(fileId)` | 取消订阅更新 |
| `updatePresence(status)` | 更新在线状态 |
| `sync(file)` | 推送文件更新 |
| `getState()` | 获取当前同步状态 |
| `onStateChange(callback)` | 监听状态变更 |
| `on(eventType, callback)` | 监听同步事件 |
| `isConnected()` | 检查连接状态 |
| `getPendingEventsCount()` | 获取排队事件数 |

#### 同步事件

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

### Inference Manager

带人格注入的 AI 推理。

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

#### 方法

| 方法 | 描述 |
|--------|-------------|
| `respond(options)` | 以人格生成回复 |
| `respondWithSystemPrompt(message, personality, model?, temp?, tokens?)` | 使用系统提示词格式 |
| `generateSimulatedResponse(message)` | API 不可用时的兜底 |
| `listModels()` | 列出可用模型 |
| `setPersonality(personality)` | 设置活跃人格 |
| `clearPersonality()` | 清除活跃人格 |
| `getActivePersonality()` | 获取当前活跃人格 |
| `validatePersonality(personality)` | 校验人格结构 |

#### 生成选项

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

#### 生成响应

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

### 提示词生成工具

用于生成人格增强提示词的独立函数。

```typescript
import { generatePrompt, generateSystemPrompt } from '@idiomark/sdk'
```

#### `generatePrompt(userQuery: string, idiomarkData: IdiomarkFile): string`

生成带人格注入的完整提示词。

```typescript
const prompt = generatePrompt("What's the best way to learn React?", personality)
// 返回包含语气、模式、领域、价值观的详细提示词
```

#### `generateSystemPrompt(idiomarkData: IdiomarkFile): string`

为聊天补全 API 生成简洁的系统提示词。

```typescript
const systemPrompt = generateSystemPrompt(personality)
// 返回："You are an AI with a friendly tone. You communicate casually..."
```

---

### 旧版 IdiomarkClient

> **已弃用**：请改用 `IdiomarkSDK`。此类仅为向后兼容而保留。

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

用于提取、校验和分析的核心功能。

### 提取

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

| 导出 | 描述 |
|--------|-------------|
| `IdiomarkExtractor` | 主提取器类 |
| `extractFromTextString(text)` | 从单个文本提取 |
| `extractFromTextStrings(texts)` | 从多个文本提取 |
| `extractFromPlatforms(platforms, options)` | 从平台提取 |
| `getSupportedPlatforms()` | 列出支持的平台 |
| `isPlatformSupported(platform)` | 检查平台是否受支持 |
| `getAdapterPackage(platform)` | 获取适配器包名 |

### 校验

```typescript
import { IdiomarkValidator, IdiomarkDValidator, validateIdiomarkD } from '@idiomark/core'

const validator = new IdiomarkValidator()
const result = validator.validate(idiomarkFile)

if (!result.valid) {
  console.log('Errors:', result.errors)
}
```

### 分析

```typescript
import {
  PersonalityAnalyzer,
  analyzeText,
  createTextSamples,
  DeveloperBehaviorAnalyzer,
  analyzeDeveloperBehavior
} from '@idiomark/core'

// 文本分析
const result = await analyzeText(textSamples)
console.log(result.personality)

// 开发者行为分析
const devResult = await analyzeDeveloperBehavior(codeSamples)
```

### AST 分析

```typescript
import { ASTAnalyzer, analyzeCodeAST } from '@idiomark/core'

const astResult = await analyzeCodeAST(sourceCode)
console.log(astResult.metrics)
```

### Idiomark 文件加载

```typescript
import {
  loadIdiomarkFile,
  loadIdiomarkById,
  listIdiomarkFiles,
  loadAllIdiomarkFiles,
  writeIdiomarkFile,
  deleteIdiomarkFile
} from '@idiomark/core'

// 从文件路径加载
const file = await loadIdiomarkFile('./personality.idiomark')

// 按 ID 从存储加载
const file = await loadIdiomarkById('personality-123')

// 列出所有文件
const files = await listIdiomarkFiles('./personalities')

// 写入文件
await writeIdiomarkFile('./output.idiomark', idiomarkFile)
```

### 回复生成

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

### Idiomark Reader

```typescript
import { IdiomarkReader, loadReader, createReader } from '@idiomark/core'

const reader = await loadReader('./personality.idiomark')
const response = await reader.respond('What do you think?')
```

### 人格提示词构建

```typescript
import {
  buildSystemPrompt,
  buildResponsePrompt,
  buildChatHistoryPrompt,
  buildSystemPromptV2,
  buildResponsePromptV2,
  buildResponsePromptFromIdiomarkFile
} from '@idiomark/core'

// V1 提示词
const system = buildSystemPrompt(personality)
const response = buildResponsePrompt(personality, userQuery)

// V2 增强提示词
const v2System = buildSystemPromptV2(personalityV2)
const v2Response = buildResponsePromptFromIdiomarkFile(idiomarkFile)
```

### 推理服务器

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

用于数据提取的平台适配器框架。

### 基础适配器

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

### 适配器配置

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

### 创建自定义适配器

```typescript
import { BaseAdapter, type NormalizedContent, type FetchOptions } from '@idiomark/core/adapters'

class MyPlatformAdapter extends BaseAdapter {
  constructor(config: AdapterConfig) {
    super(config)
  }

  async fetchContent(options: FetchOptions): Promise<NormalizedContent[]> {
    // 实现平台特定的抓取逻辑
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

### 适配器注册表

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

// 注册适配器
registerAdapter('twitter', TwitterAdapter)

// 获取适配器实例
const adapter = await getAdapter('twitter', config)

// 列出所有已注册的适配器
const adapters = listAdapters()

// 按品类搜索适配器
const socialAdapters = searchAdapters({ category: 'social' })

// 检查适配器健康状态
const health = await checkAdapterHealth('twitter')

// 一次从多个平台提取
const results = await extractFromMultiple(['twitter', 'github'], {
  limit: 100
})
```

### REST 适配器模板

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

### 适配器测试工具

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

// 创建测试用的 mock 服务器
const mockServer = await createMockServer({
  port: 9999,
  routes: [
    { method: 'GET', path: '/posts', response: mockPosts }
  ]
})

// 运行测试套件
const testSuite = createAdapterTestSuite(adapter, {
  mockServer,
  timeout: 5000
})

await testSuite.runAll()

// 性能基准测试
const benchmark = await benchmarkAdapter(adapter, {
  iterations: 100,
  concurrency: 10
})

console.log(benchmark.avgLatency, benchmark.throughput)
```

---

# 类型定义

## 核心类型

### IdiomarkFile

Idiomark 文件的主结构。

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

### Personality（V1）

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
  // 大五人格 / OCEAN 特质（可选）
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

### Domain、Value、Knowledge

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

## V2 实验性类型

```typescript
interface PersonalityV2 extends Personality {
  // 大五人格特质（OCEAN 模型）
  big_five?: BigFiveTraits

  // 来自心理语言学的语言标记
  linguistic_markers?: LinguisticMarkers

  // 沟通风格模式
  communication_style?: CommunicationStyle

  // 认知模式与思考风格
  cognitive_patterns?: CognitivePatterns

  // 情绪模式
  emotional_patterns?: EmotionalPatterns

  // 社交动态与交互模式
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

## 错误类型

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

## 适配器类型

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

# 错误处理

## 基本错误处理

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

## 错误回调模式

```typescript
const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

sdk.onError = (error) => {
  // 全局错误处理器
  console.error('SDK Error:', error)
}

await sdk.initialize()
```

## 重试逻辑

SDK 对可重试错误内置了指数退避的自动重试：

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  maxRetries: 5,        // 最大重试次数
  timeout: 60000,       // 60 秒超时
  enableReconnect: true // WebSocket 自动重连
})
```

## 检查是否可重试

```typescript
try {
  const response = await sdk.respond({ message: 'Hi', personalityId: '123' })
} catch (error) {
  if (error instanceof IdiomarkError) {
    if (error.retryable) {
      // 此操作可以安全重试
      console.log('Operation can be retried')
    }
  }
}
```

---

# 高级用法模式

## 单例模式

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

// 使用
import { getSDK } from './lib/idiomark'

const sdk = await getSDK()
const response = await sdk.respond({ message: 'Hello', personalityId: '123' })
```

## 连接状态管理

```typescript
const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

await sdk.initialize()

// 监控连接状态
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

// 之后：unsubscribe()
```

## 实时文件同步

```typescript
const sdk = new IdiomarkSDK({ enableSync: true })
await sdk.initialize()

// 监听文件变更
sdk.onFileChanged = (file) => {
  console.log('File changed:', file.id)
  // 更新本地缓存/UI
}

// 订阅特定文件
await sdk.startSync()
sdk.subscribe('personality-123')

// 完成后取消订阅
sdk.unsubscribe('personality-123')
```

## 批量操作

```typescript
const sdk = new IdiomarkSDK()
await sdk.initialize()

// 批量加载多个人格
const ids = ['id1', 'id2', 'id3', 'id4', 'id5']
const personalities = await Promise.all(
  ids.map(id => sdk.load(id))
)

// 批量生成回复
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

## 自定义模型配置

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  inferenceURL: 'https://custom-inference.example.com',
  timeout: 60000,
  maxRetries: 5
})

// 列出可用模型
const inference = new Inference({
  baseURL: 'https://api.idiomark.org/inference',
  apiKey: process.env.IDIOMARK_API_KEY
})

const models = await inference.listModels()
for (const model of models) {
  console.log(model.id, model.name, model.maxContext)
}
```

## 流式响应（已规划）

```typescript
// 将在未来的版本中提供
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

# 最佳实践

## 1. 缓存人格文件

```typescript
// 错误做法：每次请求都重新加载
async function handleRequest(message: string) {
  const personality = await loadPersonalityFile() // 很慢！
  return await sdk.respond({ message, personality })
}

// 正确做法：加载一次，重复使用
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

## 2. 复用 SDK 实例

```typescript
// 错误做法：每次都创建新客户端
async function chat(message: string) {
  const client = new IdiomarkClient() // 很慢！
  return await client.generate({ message, personality })
}

// 正确做法：单一实例
const client = new IdiomarkClient()

async function chat(message: string) {
  return await client.generate({ message, personality })
}
```

## 3. 设置合适的 Temperature

```typescript
// 客服场景：调低以保证一致性
const csResponse = await sdk.respond({
  message,
  personalityId: 'support-bot',
  temperature: 0.3  // 更一致、更可预测
})

// 创意写作：调高以激发创意
const creativeResponse = await sdk.respond({
  message,
  personalityId: 'creative-writer',
  temperature: 0.9  // 更有创意、更多样
})
```

## 4. 优雅地处理错误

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
        // 记录日志并可以重试
        console.warn('Retryable error:', error.message)
        // 可以在这里实现自定义重试逻辑
      }
    }
    // 返回兜底回复
    return 'I apologize, but I encountered an error. Please try again.'
  }
}
```

## 5. 校验输入

```typescript
async function generateWithValidation(
  message: string,
  personalityId: string
): Promise<GenerateResponse> {
  // 校验消息
  if (!message || message.trim().length === 0) {
    throw new Error('Message cannot be empty')
  }

  if (message.length > 10000) {
    throw new Error('Message too long (max 10000 characters)')
  }

  // 校验人格存在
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

## 6. 清理资源

```typescript
// 在长期运行的应用中
class IdiomarkService {
  private sdk: IdiomarkSDK

  async initialize() {
    this.sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })
    await this.sdk.initialize()
  }

  async shutdown() {
    // 完成后务必 dispose
    await this.sdk.dispose()
  }
}
```

---

# 框架集成

## Next.js

### API Route

```typescript
// app/api/chat/route.ts
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

// 在首次请求时初始化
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

### 使用单例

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
    // 注意：在应用启动时初始化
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

// 只初始化一次 SDK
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

// 优雅关停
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

# 迁移指南

## 从 IdiomarkClient 迁移到 IdiomarkSDK

新的 `IdiomarkSDK` 类比旧版 `IdiomarkClient` 提供更多功能：

### 之前（IdiomarkClient）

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

### 之后（IdiomarkSDK）

```typescript
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY
})

await sdk.initialize()

const result = await sdk.respond({
  message: 'Hello',
  personalityId: 'personality-123',
  // 或者直接传入人格：
  // personality: personalityFile.personality
})
```

### 关键差异

| 特性 | IdiomarkClient | IdiomarkSDK |
|---------|-----------|--------|
| 初始化 | 自动 | 需要调用 `initialize()` |
| 存储 | 无 | 有 |
| 同步 | 无 | 有（WebSocket） |
| 状态管理 | 无 | 有 |
| 文件操作 | 无 | load、save、delete、list |
| 回调 | 无 | 有 |
| 清理 | 无 | `dispose()` |

---

# 性能建议

## 内存管理

```typescript
// 需要时清空缓存
const storage = new Storage(config)
storage.clearCache()

// 查看缓存统计
const stats = storage.getCacheStats()
console.log(`Cache has ${stats.size} entries`)
```

## 连接池

```typescript
// SDK 自动处理连接池
// 只需复用同一个实例
const sdk = new IdiomarkSDK({ maxRetries: 5 })
await sdk.initialize()

// 所有操作使用相同的连接
await sdk.load('id1')
await sdk.load('id2')
await sdk.respond({ message: 'Hi', personalityId: 'id1' })
```

## 并行请求

```typescript
// 并行加载多个文件
const [p1, p2, p3] = await Promise.all([
  sdk.load('personality-1'),
  sdk.load('personality-2'),
  sdk.load('personality-3')
])
```

## 调试模式

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  debug: true  // 启用日志
})

// 日志会显示：
// [Idiomark SDK] Loading file: personality-123
// [Idiomark Storage] Fetching file: personality-123
// [Idiomark Sync] WebSocket connected
```

---

# 示例

完整可运行的示例见 [examples](https://github.com/idiomark/idiomarkengine/tree/main/examples) 目录。

## 完整应用示例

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

    // 设置错误处理
    this.sdk.onError = (error) => {
      console.error('SDK Error:', error)
    }

    // 处理文件更新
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

// 使用
async function main() {
  const bot = new ChatBot('brand-personality')
  await bot.start()

  const response = await bot.chat('Hello!')
  console.log(response)

  await bot.stop()
}

main()
```
