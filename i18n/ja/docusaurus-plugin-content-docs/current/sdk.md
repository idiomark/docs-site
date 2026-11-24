# Idiomark SDK ガイド

アプリケーションに Idiomark を統合するための開発者ガイドです。

## インストール

```bash
npm install @idiomark/sdk
# or
pnpm add @idiomark/sdk
# or
yarn add @idiomark/sdk
```

## クイックスタート

### 基本的な使い方

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

// クライアントを初期化
const client = new IdiomarkClient({
  apiKey: process.env.IDIOMARK_API_KEY,
  model: 'gpt-4'
})

// パーソナリティファイルを読み込む
const personality = require('./demo.idiomark')

// 応答を生成
const result = await client.generate({
  message: "What's the best way to learn React?",
  personality: personality
})

console.log(result.response)
```

### 環境変数を使う

```bash
# .env
IDIOMARK_API_KEY=your-key-here
Idiomark_MODEL=gpt-4
```

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient() // 環境変数を使用
```

---

# 完全な API リファレンス

## パッケージ

Idiomark は、さまざまなユースケースに対応した複数の npm パッケージを提供しています:

| パッケージ | 説明 |
|---------|-------------|
| `@idiomark/sdk` | ストレージ、同期、推論を備えたフル機能 SDK |
| `@idiomark/core` | コア機能: 抽出、検証、分析 |
| `@idiomark/core/adapters` | データ抽出のためのプラットフォームアダプターフレームワーク |

---

## @idiomark/sdk

すべての Idiomark 機能への統一されたアクセスを提供するメイン SDK パッケージです。

### IdiomarkSDK クラス

ストレージ、同期、推論への統一されたアクセスを提供するメインの SDK クラスです。

```typescript
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY
})

await sdk.initialize()
```

#### コンストラクター

```typescript
new IdiomarkSDK(config?: IdiomarkConfig)
```

#### 設定オプション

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

#### メソッド

##### `initialize(): Promise<void>`

SDK を初期化します。他のメソッドを使う前に必ず呼び出す必要があります。

```typescript
await sdk.initialize()
```

##### `load(id: string): Promise<IdiomarkFile>`

ID で Idiomark ファイルを読み込みます。

```typescript
const file = await sdk.load('personality-123')
console.log(file.personality.voice.tone.primary)
```

##### `save(file: IdiomarkFile): Promise<SaveResult>`

Idiomark ファイルを保存します。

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

Idiomark ファイルを削除します。

```typescript
await sdk.delete('personality-123')
```

##### `list(options?: ListOptions): Promise<ListResult>`

オプションのフィルター付きで Idiomark ファイル一覧を取得します。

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

パーソナリティを適用した応答を生成します。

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

以降の応答に使うアクティブなパーソナリティを設定します。

```typescript
sdk.setPersonality(file.personality)
```

##### `clearPersonality(): void`

アクティブなパーソナリティを解除します。

```typescript
sdk.clearPersonality()
```

##### `startSync(): Promise<void>`

リアルタイム同期を開始します。

```typescript
await sdk.startSync()
```

##### `stopSync(): Promise<void>`

同期を停止します。

```typescript
await sdk.stopSync()
```

##### `subscribe(fileId: string): void`

WebSocket 経由でファイルの更新を購読します。

```typescript
sdk.subscribe('personality-123')
```

##### `unsubscribe(fileId: string): void`

ファイルの更新の購読を解除します。

```typescript
sdk.unsubscribe('personality-123')
```

##### `getState(): SDKState`

現在の SDK の状態を取得します。

```typescript
const state = sdk.getState()
console.log(state.ready, state.connected, state.pendingEvents)
```

##### `isReady(): boolean`

SDK が初期化済みで使用可能かを確認します。

```typescript
if (sdk.isReady()) {
  // SDK のメソッドを安全に使える
}
```

##### `isConnected(): boolean`

同期サーバーに接続しているかを確認します。

```typescript
if (sdk.isConnected()) {
  // リアルタイム同期が有効
}
```

##### `onStateChange(callback): () => void`

状態の変化を待ち受けます。購読解除用の関数を返します。

```typescript
const unsubscribe = sdk.onStateChange((state) => {
  console.log('State changed:', state)
})

// 後で: unsubscribe()
```

##### `onFileChanged`(セッター)

ファイル変更イベントのコールバックを設定します。

```typescript
sdk.onFileChanged = (file) => {
  console.log('File updated:', file.id)
}
```

##### `onSyncComplete`(セッター)

同期完了イベントのコールバックを設定します。

```typescript
sdk.onSyncComplete = (result) => {
  console.log(`Synced ${result.fileCount} files in ${result.duration}ms`)
}
```

##### `onError`(セッター)

エラーイベントのコールバックを設定します。

```typescript
sdk.onError = (error) => {
  console.error('SDK error:', error)
}
```

##### `dispose(): Promise<void>`

SDK のリソースをクリーンアップします。SDK の使用が終わったら呼び出してください。

```typescript
await sdk.dispose()
```

---

### ストレージマネージャー

低レベルのストレージ操作です。SDK 経由でアクセスするか、直接インスタンス化します。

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

#### メソッド

| メソッド | 説明 |
|--------|-------------|
| `read(id, options?)` | ID で Idiomark ファイルを読み込む |
| `create(file)` | 新しい Idiomark ファイルを作成する |
| `update(file)` | 既存のファイルを更新する |
| `save(file)` | 作成または更新(スマート保存) |
| `delete(id)` | ファイルを削除する |
| `list(options?)` | フィルター付きでファイル一覧を取得する |
| `validate(file)` | Idiomark ファイルの構造を検証する |
| `clearCache()` | インメモリキャッシュをクリアする |
| `getCacheStats()` | キャッシュの統計を取得する |

#### 読み込みオプション

```typescript
interface ReadOptions {
  /** Use cached version if available (default: true) */
  useCache?: boolean
  /** Specific version to retrieve */
  version?: string
}
```

#### 一覧取得オプション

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

### 同期マネージャー

リアルタイムの WebSocket 同期です。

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

#### メソッド

| メソッド | 説明 |
|--------|-------------|
| `connect()` | 同期サーバーに接続する |
| `disconnect()` | サーバーから切断する |
| `subscribe(fileId)` | ファイルの更新を購読する |
| `unsubscribe(fileId)` | 更新の購読を解除する |
| `updatePresence(status)` | プレゼンスステータスを更新する |
| `sync(file)` | ファイルの更新をプッシュする |
| `getState()` | 現在の同期状態を取得する |
| `onStateChange(callback)` | 状態の変化を待ち受ける |
| `on(eventType, callback)` | 同期イベントを待ち受ける |
| `isConnected()` | 接続状態を確認する |
| `getPendingEventsCount()` | キューにあるイベント数を取得する |

#### 同期イベント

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

### 推論マネージャー

パーソナリティ注入付きの AI 推論です。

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

#### メソッド

| メソッド | 説明 |
|--------|-------------|
| `respond(options)` | パーソナリティを適用した応答を生成する |
| `respondWithSystemPrompt(message, personality, model?, temp?, tokens?)` | システムプロンプト形式を使用する |
| `generateSimulatedResponse(message)` | API が利用不可のときのフォールバック |
| `listModels()` | 利用可能なモデル一覧を取得する |
| `setPersonality(personality)` | アクティブなパーソナリティを設定する |
| `clearPersonality()` | アクティブなパーソナリティを解除する |
| `getActivePersonality()` | 現在のアクティブなパーソナリティを取得する |
| `validatePersonality(personality)` | パーソナリティの構造を検証する |

#### Generate オプション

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

#### Generate レスポンス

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

### プロンプト生成ユーティリティ

パーソナリティ強化プロンプトを生成するスタンドアロンの関数群です。

```typescript
import { generatePrompt, generateSystemPrompt } from '@idiomark/sdk'
```

#### `generatePrompt(userQuery: string, idiomarkData: IdiomarkFile): string`

パーソナリティ注入付きの完全なプロンプトを生成します。

```typescript
const prompt = generatePrompt("What's the best way to learn React?", personality)
// voice、patterns、domains、values を含む詳細なプロンプトを返す
```

#### `generateSystemPrompt(idiomarkData: IdiomarkFile): string`

チャット補完 API 向けの簡潔なシステムプロンプトを生成します。

```typescript
const systemPrompt = generateSystemPrompt(personality)
// Returns: "You are an AI with a friendly tone. You communicate casually..."
```

---

### レガシーの IdiomarkClient

> **非推奨**: 代わりに `IdiomarkSDK` を使用してください。このクラスは後方互換のために残されています。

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

抽出、検証、分析のコア機能です。

### 抽出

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

| エクスポート | 説明 |
|--------|-------------|
| `IdiomarkExtractor` | メインのエクストラクタークラス |
| `extractFromTextString(text)` | 単一のテキストから抽出する |
| `extractFromTextStrings(texts)` | 複数のテキストから抽出する |
| `extractFromPlatforms(platforms, options)` | プラットフォームから抽出する |
| `getSupportedPlatforms()` | 対応プラットフォームの一覧を取得する |
| `isPlatformSupported(platform)` | プラットフォームが対応しているか確認する |
| `getAdapterPackage(platform)` | アダプターパッケージ名を取得する |

### 検証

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

// テキスト分析
const result = await analyzeText(textSamples)
console.log(result.personality)

// 開発者行動分析
const devResult = await analyzeDeveloperBehavior(codeSamples)
```

### AST 分析

```typescript
import { ASTAnalyzer, analyzeCodeAST } from '@idiomark/core'

const astResult = await analyzeCodeAST(sourceCode)
console.log(astResult.metrics)
```

### Idiomark ファイルの読み込み

```typescript
import {
  loadIdiomarkFile,
  loadIdiomarkById,
  listIdiomarkFiles,
  loadAllIdiomarkFiles,
  writeIdiomarkFile,
  deleteIdiomarkFile
} from '@idiomark/core'

// ファイルパスから読み込む
const file = await loadIdiomarkFile('./personality.idiomark')

// ストレージから ID で読み込む
const file = await loadIdiomarkById('personality-123')

// すべてのファイル一覧を取得
const files = await listIdiomarkFiles('./personalities')

// ファイルに書き込む
await writeIdiomarkFile('./output.idiomark', idiomarkFile)
```

### 応答生成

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

### パーソナリティプロンプト構築

```typescript
import {
  buildSystemPrompt,
  buildResponsePrompt,
  buildChatHistoryPrompt,
  buildSystemPromptV2,
  buildResponsePromptV2,
  buildResponsePromptFromIdiomarkFile
} from '@idiomark/core'

// V1 プロンプト
const system = buildSystemPrompt(personality)
const response = buildResponsePrompt(personality, userQuery)

// V2 拡張プロンプト
const v2System = buildSystemPromptV2(personalityV2)
const v2Response = buildResponsePromptFromIdiomarkFile(idiomarkFile)
```

### 推論サーバー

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

データ抽出のためのプラットフォームアダプターフレームワークです。

### ベースアダプター {#base-adapter-class}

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

### アダプターの設定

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

### カスタムアダプターの作成

```typescript
import { BaseAdapter, type NormalizedContent, type FetchOptions } from '@idiomark/core/adapters'

class MyPlatformAdapter extends BaseAdapter {
  constructor(config: AdapterConfig) {
    super(config)
  }

  async fetchContent(options: FetchOptions): Promise<NormalizedContent[]> {
    // プラットフォーム固有の取得を実装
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

### アダプターレジストリ {#adapter-registry}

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

// アダプターを登録
registerAdapter('twitter', TwitterAdapter)

// アダプターのインスタンスを取得
const adapter = await getAdapter('twitter', config)

// 登録済みのすべてのアダプター一覧を取得
const adapters = listAdapters()

// カテゴリでアダプターを検索
const socialAdapters = searchAdapters({ category: 'social' })

// アダプターのヘルスを確認
const health = await checkAdapterHealth('twitter')

// 複数のプラットフォームから一度に抽出
const results = await extractFromMultiple(['twitter', 'github'], {
  limit: 100
})
```

### REST アダプターテンプレート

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

### アダプターテストユーティリティ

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

// テスト用のモックサーバーを作成
const mockServer = await createMockServer({
  port: 9999,
  routes: [
    { method: 'GET', path: '/posts', response: mockPosts }
  ]
})

// テストスイートを実行
const testSuite = createAdapterTestSuite(adapter, {
  mockServer,
  timeout: 5000
})

await testSuite.runAll()

// パフォーマンスをベンチマーク
const benchmark = await benchmarkAdapter(adapter, {
  iterations: 100,
  concurrency: 10
})

console.log(benchmark.avgLatency, benchmark.throughput)
```

---

# 型定義 {#type-definitions}

## コア型

### IdiomarkFile

Idiomark ファイルのメイン構造です。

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

### Personality(V1)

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

## V2 実験的型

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

## エラー型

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

## アダプター型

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

# エラーハンドリング

## 基本的なエラーハンドリング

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

## エラーコールバックパターン

```typescript
const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

sdk.onError = (error) => {
  // グローバルエラーハンドラー
  console.error('SDK Error:', error)
}

await sdk.initialize()
```

## リトライロジック

SDK には、リトライ可能なエラーに対する指数バックオフ付きの自動リトライが組み込まれています:

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  maxRetries: 5,        // Maximum retry attempts
  timeout: 60000,       // 60 second timeout
  enableReconnect: true // Auto-reconnect WebSocket
})
```

## リトライ可否の確認

```typescript
try {
  const response = await sdk.respond({ message: 'Hi', personalityId: '123' })
} catch (error) {
  if (error instanceof IdiomarkError) {
    if (error.retryable) {
      // この操作はリトライしても安全
      console.log('Operation can be retried')
    }
  }
}
```

---

# 高度な使用パターン

## シングルトンパターン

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

// 使用例
import { getSDK } from './lib/idiomark'

const sdk = await getSDK()
const response = await sdk.respond({ message: 'Hello', personalityId: '123' })
```

## 接続状態の管理

```typescript
const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

await sdk.initialize()

// 接続状態を監視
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

// 後で: unsubscribe()
```

## リアルタイムファイル同期

```typescript
const sdk = new IdiomarkSDK({ enableSync: true })
await sdk.initialize()

// ファイルの変更を待ち受ける
sdk.onFileChanged = (file) => {
  console.log('File changed:', file.id)
  // ローカルのキャッシュ/UI を更新
}

// 特定のファイルを購読
await sdk.startSync()
sdk.subscribe('personality-123')

// 終わったら購読解除
sdk.unsubscribe('personality-123')
```

## バッチ操作

```typescript
const sdk = new IdiomarkSDK()
await sdk.initialize()

// 複数のパーソナリティを一括読み込み
const ids = ['id1', 'id2', 'id3', 'id4', 'id5']
const personalities = await Promise.all(
  ids.map(id => sdk.load(id))
)

// 応答を一括生成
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

## カスタムモデルの設定

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  inferenceURL: 'https://custom-inference.example.com',
  timeout: 60000,
  maxRetries: 5
})

// 利用可能なモデル一覧を取得
const inference = new Inference({
  baseURL: 'https://api.idiomark.org/inference',
  apiKey: process.env.IDIOMARK_API_KEY
})

const models = await inference.listModels()
for (const model of models) {
  console.log(model.id, model.name, model.maxContext)
}
```

## ストリーミング応答(計画中)

```typescript
// 将来のバージョンで提供予定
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

# ベストプラクティス

## 1. パーソナリティファイルをキャッシュする

```typescript
// BAD: リクエストごとに再読み込みしている
async function handleRequest(message: string) {
  const personality = await loadPersonalityFile() // Slow!
  return await sdk.respond({ message, personality })
}

// GOOD: 一度読み込んで再利用する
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

## 2. SDK インスタンスを再利用する

```typescript
// BAD: 毎回新しいクライアントを作成している
async function chat(message: string) {
  const client = new IdiomarkClient() // Slow!
  return await client.generate({ message, personality })
}

// GOOD: 単一のインスタンスを使う
const client = new IdiomarkClient()

async function chat(message: string) {
  return await client.generate({ message, personality })
}
```

## 3. 適切な temperature を設定する

```typescript
// カスタマーサービス: 一貫性のために低めに
const csResponse = await sdk.respond({
  message,
  personalityId: 'support-bot',
  temperature: 0.3  // More consistent, predictable
})

// クリエイティブな文章: 創造性のために高めに
const creativeResponse = await sdk.respond({
  message,
  personalityId: 'creative-writer',
  temperature: 0.9  // More creative, varied
})
```

## 4. エラーを丁寧に処理する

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
        // ログを取り、場合によってはリトライ
        console.warn('Retryable error:', error.message)
        // ここにカスタムのリトライロジックを実装できる
      }
    }
    // フォールバックの応答を返す
    return 'I apologize, but I encountered an error. Please try again.'
  }
}
```

## 5. 入力を検証する

```typescript
async function generateWithValidation(
  message: string,
  personalityId: string
): Promise<GenerateResponse> {
  // メッセージを検証
  if (!message || message.trim().length === 0) {
    throw new Error('Message cannot be empty')
  }

  if (message.length > 10000) {
    throw new Error('Message too long (max 10000 characters)')
  }

  // パーソナリティが存在するか検証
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

## 6. リソースをクリーンアップする

```typescript
// 長時間稼働するアプリケーションの場合
class IdiomarkService {
  private sdk: IdiomarkSDK

  async initialize() {
    this.sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })
    await this.sdk.initialize()
  }

  async shutdown() {
    // 終了時は必ず dispose する
    await this.sdk.dispose()
  }
}
```

---

# フレームワーク統合

## Next.js

### API ルート

```typescript
// app/api/chat/route.ts
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

// 最初のリクエストで初期化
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

### シングルトンを使う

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
    // Note: Initialize in your app startup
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

// SDK を一度だけ初期化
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

// グレースフルシャットダウン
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

# 移行ガイド {#migration-guide}

## IdiomarkClient から IdiomarkSDK へ

新しい `IdiomarkSDK` クラスは、レガシーの `IdiomarkClient` よりも多くの機能を提供します:

### Before(IdiomarkClient)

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

### After(IdiomarkSDK)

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

### 主な違い

| 機能 | IdiomarkClient | IdiomarkSDK |
|---------|-----------|--------|
| 初期化 | 自動 | `initialize()` が必要 |
| ストレージ | なし | あり |
| 同期 | なし | あり(WebSocket) |
| 状態管理 | なし | あり |
| ファイル操作 | なし | load、save、delete、list |
| コールバック | なし | あり |
| クリーンアップ | なし | `dispose()` |

---

# パフォーマンスのヒント

## メモリ管理

```typescript
// 必要に応じてキャッシュをクリア
const storage = new Storage(config)
storage.clearCache()

// キャッシュの統計を確認
const stats = storage.getCacheStats()
console.log(`Cache has ${stats.size} entries`)
```

## 接続プーリング

```typescript
// SDK は接続プーリングを自動的に処理する
// 同じインスタンスを再利用するだけ
const sdk = new IdiomarkSDK({ maxRetries: 5 })
await sdk.initialize()

// すべての操作は同じ接続を使用する
await sdk.load('id1')
await sdk.load('id2')
await sdk.respond({ message: 'Hi', personalityId: 'id1' })
```

## 並列リクエスト

```typescript
// 複数のファイルを並列に読み込む
const [p1, p2, p3] = await Promise.all([
  sdk.load('personality-1'),
  sdk.load('personality-2'),
  sdk.load('personality-3')
])
```

## デバッグモード

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  debug: true  // ロギングを有効化
})

// ログには次のように表示される:
// [Idiomark SDK] Loading file: personality-123
// [Idiomark Storage] Fetching file: personality-123
// [Idiomark Sync] WebSocket connected
```

---

# 例 {#examples}

動作する完全な例は [examples](https://github.com/idiomark/idiomarkengine/tree/main/examples) ディレクトリを参照してください。

## 完全なアプリケーション例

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

    // エラーハンドリングを設定
    this.sdk.onError = (error) => {
      console.error('SDK Error:', error)
    }

    // ファイルの更新を処理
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

// 使用例
async function main() {
  const bot = new ChatBot('brand-personality')
  await bot.start()

  const response = await bot.chat('Hello!')
  console.log(response)

  await bot.stop()
}

main()
```
