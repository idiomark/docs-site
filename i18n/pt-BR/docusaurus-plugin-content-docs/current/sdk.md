# Guia do SDK Idiomark

Guia do desenvolvedor para integrar o Idiomark às suas aplicações.

## Instalação

```bash
npm install @idiomark/sdk
# ou
pnpm add @idiomark/sdk
# ou
yarn add @idiomark/sdk
```

## Início rápido

### Uso básico

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

// Inicializa o cliente
const client = new IdiomarkClient({
  apiKey: process.env.IDIOMARK_API_KEY,
  model: 'gpt-4'
})

// Carrega um arquivo de personalidade
const personality = require('./demo.idiomark')

// Gera uma resposta
const result = await client.generate({
  message: "What's the best way to learn React?",
  personality: personality
})

console.log(result.response)
```

### Com variáveis de ambiente

```bash
# .env
IDIOMARK_API_KEY=your-key-here
Idiomark_MODEL=gpt-4
```

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient() // Usa as variáveis de ambiente
```

---

# Referência completa da API

## Pacotes

O Idiomark oferece vários pacotes npm para diferentes casos de uso:

| Pacote | Descrição |
|---------|-------------|
| `@idiomark/sdk` | SDK completo com storage, sync e inferência |
| `@idiomark/core` | Funcionalidades centrais: extração, validação, análise |
| `@idiomark/core/adapters` | Framework de adaptadores de plataforma para extração de dados |

---

## @idiomark/sdk

O pacote principal do SDK, oferecendo acesso unificado a todas as funcionalidades do Idiomark.

### Classe IdiomarkSDK

A classe principal do SDK, oferecendo acesso unificado a storage, sync e inferência.

```typescript
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY
})

await sdk.initialize()
```

#### Construtor

```typescript
new IdiomarkSDK(config?: IdiomarkConfig)
```

#### Opções de configuração

```typescript
interface IdiomarkConfig {
  /** URL base da Storage API (padrão: https://api.idiomark.org/storage) */
  baseURL?: string

  /** URL base da Inference API (padrão: derivada da baseURL) */
  inferenceURL?: string

  /** URL WebSocket de sync (padrão: wss://api.idiomark.org/ws) */
  syncURL?: string

  /** Chave de API para autenticação (ou defina a variável IDIOMARK_API_KEY) */
  apiKey?: string

  /** Caminho local para caching (padrão: ./idiomark-cache) */
  storagePath?: string

  /** Habilita sincronização automática (padrão: true) */
  enableSync?: boolean

  /** Habilita criptografia no cliente (padrão: true) */
  enableEncryption?: boolean

  /** Habilita caching (padrão: true) */
  enableCache?: boolean

  /** Intervalo de sync em milissegundos (padrão: 300000 / 5 min) */
  syncInterval?: number

  /** Intervalo de heartbeat em milissegundos (padrão: 60000 / 1 min) */
  heartbeatInterval?: number

  /** Timeout de conexão em milissegundos (padrão: 30000) */
  timeout?: number

  /** Máximo de tentativas (padrão: 3) */
  maxRetries?: number

  /** Habilita reconexão automática (padrão: true) */
  enableReconnect?: boolean

  /** Habilita fila offline de eventos (padrão: true) */
  enableOfflineQueue?: boolean

  /** Habilita logging de debug (padrão: false) */
  debug?: boolean
}
```

#### Métodos

##### `initialize(): Promise<void>`

Inicializa o SDK. Deve ser chamado antes de usar os outros métodos.

```typescript
await sdk.initialize()
```

##### `load(id: string): Promise<IdiomarkFile>`

Carrega um arquivo Idiomark por ID.

```typescript
const file = await sdk.load('personality-123')
console.log(file.personality.voice.tone.primary)
```

##### `save(file: IdiomarkFile): Promise<SaveResult>`

Salva um arquivo Idiomark.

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

Exclui um arquivo Idiomark.

```typescript
await sdk.delete('personality-123')
```

##### `list(options?: ListOptions): Promise<ListResult>`

Lista arquivos Idiomark com filtros opcionais.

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

Gera uma resposta com personalidade.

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

Define a personalidade ativa para as respostas seguintes.

```typescript
sdk.setPersonality(file.personality)
```

##### `clearPersonality(): void`

Limpa a personalidade ativa.

```typescript
sdk.clearPersonality()
```

##### `startSync(): Promise<void>`

Inicia a sincronização em tempo real.

```typescript
await sdk.startSync()
```

##### `stopSync(): Promise<void>`

Interrompe a sincronização.

```typescript
await sdk.stopSync()
```

##### `subscribe(fileId: string): void`

Assina atualizações de arquivo via WebSocket.

```typescript
sdk.subscribe('personality-123')
```

##### `unsubscribe(fileId: string): void`

Cancela a assinatura de atualizações de arquivo.

```typescript
sdk.unsubscribe('personality-123')
```

##### `getState(): SDKState`

Obtém o estado atual do SDK.

```typescript
const state = sdk.getState()
console.log(state.ready, state.connected, state.pendingEvents)
```

##### `isReady(): boolean`

Verifica se o SDK está inicializado e pronto.

```typescript
if (sdk.isReady()) {
  // Seguro usar os métodos do SDK
}
```

##### `isConnected(): boolean`

Verifica se está conectado ao servidor de sync.

```typescript
if (sdk.isConnected()) {
  // O sync em tempo real está ativo
}
```

##### `onStateChange(callback): () => void`

Escuta mudanças de estado. Retorna a função de unsubscribe.

```typescript
const unsubscribe = sdk.onStateChange((state) => {
  console.log('State changed:', state)
})

// Depois: unsubscribe()
```

##### `onFileChanged` (setter)

Define o callback para eventos de mudança de arquivo.

```typescript
sdk.onFileChanged = (file) => {
  console.log('File updated:', file.id)
}
```

##### `onSyncComplete` (setter)

Define o callback para eventos de conclusão de sincronização.

```typescript
sdk.onSyncComplete = (result) => {
  console.log(`Synced ${result.fileCount} files in ${result.duration}ms`)
}
```

##### `onError` (setter)

Define o callback para eventos de erro.

```typescript
sdk.onError = (error) => {
  console.error('SDK error:', error)
}
```

##### `dispose(): Promise<void>`

Libera os recursos do SDK. Chame quando terminar de usar o SDK.

```typescript
await sdk.dispose()
```

---

### Storage Manager

Operações de armazenamento de baixo nível. Acesse via SDK ou instancie diretamente.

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

#### Métodos

| Método | Descrição |
|--------|-------------|
| `read(id, options?)` | Lê um arquivo Idiomark por ID |
| `create(file)` | Cria um novo arquivo Idiomark |
| `update(file)` | Atualiza um arquivo existente |
| `save(file)` | Cria ou atualiza (save inteligente) |
| `delete(id)` | Exclui um arquivo |
| `list(options?)` | Lista arquivos com filtros |
| `validate(file)` | Valida a estrutura de um arquivo Idiomark |
| `clearCache()` | Limpa o cache em memória |
| `getCacheStats()` | Obtém estatísticas do cache |

#### Opções de leitura

```typescript
interface ReadOptions {
  /** Usa a versão em cache se disponível (padrão: true) */
  useCache?: boolean
  /** Versão específica a recuperar */
  version?: string
}
```

#### Opções de listagem

```typescript
interface ListOptions {
  /** Filtra pela plataforma de origem */
  source?: string
  /** Filtra pelo tipo de entidade */
  entityType?: 'human' | 'brand' | 'bot' | 'fictional'
  /** Máximo de resultados (padrão: 50) */
  limit?: number
  /** Cursor de paginação */
  cursor?: string
}
```

---

### Sync Manager

Sincronização em tempo real via WebSocket.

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

#### Métodos

| Método | Descrição |
|--------|-------------|
| `connect()` | Conecta ao servidor de sync |
| `disconnect()` | Desconecta do servidor |
| `subscribe(fileId)` | Assina atualizações de arquivo |
| `unsubscribe(fileId)` | Cancela a assinatura de atualizações |
| `updatePresence(status)` | Atualiza o status de presença |
| `sync(file)` | Envia atualização de arquivo |
| `getState()` | Obtém o estado atual do sync |
| `onStateChange(callback)` | Escuta mudanças de estado |
| `on(eventType, callback)` | Escuta eventos de sync |
| `isConnected()` | Verifica o status da conexão |
| `getPendingEventsCount()` | Obtém a contagem de eventos na fila |

#### Eventos de sync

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

Inferência de IA com injeção de personalidade.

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

#### Métodos

| Método | Descrição |
|--------|-------------|
| `respond(options)` | Gera resposta com personalidade |
| `respondWithSystemPrompt(message, personality, model?, temp?, tokens?)` | Usa o formato de system prompt |
| `generateSimulatedResponse(message)` | Fallback quando a API está indisponível |
| `listModels()` | Lista os modelos disponíveis |
| `setPersonality(personality)` | Define a personalidade ativa |
| `clearPersonality()` | Limpa a personalidade ativa |
| `getActivePersonality()` | Obtém a personalidade ativa atual |
| `validatePersonality(personality)` | Valida a estrutura da personalidade |

#### Generate Options

```typescript
interface GenerateOptions {
  /** Mensagem do usuário para responder */
  message: string
  /** ID da personalidade a usar */
  personalityId?: string
  /** Arquivo de personalidade (sobrepõe personalityId) */
  personality?: Personality
  /** Temperatura: 0.0 - 1.0 (padrão: 0.7) */
  temperature?: number
  /** Máximo de tokens (padrão: 500) */
  maxTokens?: number
  /** Estratégia de amostragem */
  sampling?: 'temperature' | 'top_k' | 'top_p'
  /** Inclui os dados brutos da resposta */
  includeRaw?: boolean
}
```

#### Generate Response

```typescript
interface GenerateResponse {
  /** Texto da resposta gerada */
  response: string
  /** Tom usado */
  tone: string
  /** Pontuação de confiança (0.0 - 1.0) */
  confidence: number
  /** Modelo usado na geração */
  model: string
  /** Tokens utilizados */
  tokensUsed?: number
  /** Tempo de geração em ms */
  duration?: number
  /** Resposta bruta da API (se includeRaw=true) */
  raw?: unknown
}
```

---

### Utilitários de geração de prompts

Funções independentes para gerar prompts enriquecidos com personalidade.

```typescript
import { generatePrompt, generateSystemPrompt } from '@idiomark/sdk'
```

#### `generatePrompt(userQuery: string, idiomarkData: IdiomarkFile): string`

Gera um prompt completo com injeção de personalidade.

```typescript
const prompt = generatePrompt("What's the best way to learn React?", personality)
// Retorna um prompt detalhado com voice, patterns, domains, values
```

#### `generateSystemPrompt(idiomarkData: IdiomarkFile): string`

Gera um system prompt conciso para APIs de chat completion.

```typescript
const systemPrompt = generateSystemPrompt(personality)
// Retorna: "You are an AI with a friendly tone. You communicate casually..."
```

---

### IdiomarkClient legado

> **Descontinuado**: use `IdiomarkSDK` em vez disso. Esta classe é mantida por compatibilidade retroativa.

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

Funcionalidades centrais para extração, validação e análise.

### Extração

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

| Export | Descrição |
|--------|-------------|
| `IdiomarkExtractor` | Classe principal do extrator |
| `extractFromTextString(text)` | Extrai de um único texto |
| `extractFromTextStrings(texts)` | Extrai de vários textos |
| `extractFromPlatforms(platforms, options)` | Extrai das plataformas |
| `getSupportedPlatforms()` | Lista as plataformas suportadas |
| `isPlatformSupported(platform)` | Verifica se a plataforma é suportada |
| `getAdapterPackage(platform)` | Obtém o nome do pacote do adaptador |

### Validação

```typescript
import { IdiomarkValidator, IdiomarkDValidator, validateIdiomarkD } from '@idiomark/core'

const validator = new IdiomarkValidator()
const result = validator.validate(idiomarkFile)

if (!result.valid) {
  console.log('Errors:', result.errors)
}
```

### Análise

```typescript
import {
  PersonalityAnalyzer,
  analyzeText,
  createTextSamples,
  DeveloperBehaviorAnalyzer,
  analyzeDeveloperBehavior
} from '@idiomark/core'

// Análise de texto
const result = await analyzeText(textSamples)
console.log(result.personality)

// Análise de comportamento de desenvolvedor
const devResult = await analyzeDeveloperBehavior(codeSamples)
```

### Análise de AST

```typescript
import { ASTAnalyzer, analyzeCodeAST } from '@idiomark/core'

const astResult = await analyzeCodeAST(sourceCode)
console.log(astResult.metrics)
```

### Carregamento de arquivos Idiomark

```typescript
import {
  loadIdiomarkFile,
  loadIdiomarkById,
  listIdiomarkFiles,
  loadAllIdiomarkFiles,
  writeIdiomarkFile,
  deleteIdiomarkFile
} from '@idiomark/core'

// Carrega pelo caminho do arquivo
const file = await loadIdiomarkFile('./personality.idiomark')

// Carrega por ID do storage
const file = await loadIdiomarkById('personality-123')

// Lista todos os arquivos
const files = await listIdiomarkFiles('./personalities')

// Escreve em arquivo
await writeIdiomarkFile('./output.idiomark', idiomarkFile)
```

### Geração de respostas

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

### Construção de prompts de personalidade

```typescript
import {
  buildSystemPrompt,
  buildResponsePrompt,
  buildChatHistoryPrompt,
  buildSystemPromptV2,
  buildResponsePromptV2,
  buildResponsePromptFromIdiomarkFile
} from '@idiomark/core'

// Prompts V1
const system = buildSystemPrompt(personality)
const response = buildResponsePrompt(personality, userQuery)

// Prompts V2 aprimorados
const v2System = buildSystemPromptV2(personalityV2)
const v2Response = buildResponsePromptFromIdiomarkFile(idiomarkFile)
```

### Servidor de inferência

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

Framework de adaptadores de plataforma para extração de dados.

### Adaptador base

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

### Configuração de adaptadores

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

### Criando um adaptador personalizado

```typescript
import { BaseAdapter, type NormalizedContent, type FetchOptions } from '@idiomark/core/adapters'

class MyPlatformAdapter extends BaseAdapter {
  constructor(config: AdapterConfig) {
    super(config)
  }

  async fetchContent(options: FetchOptions): Promise<NormalizedContent[]> {
    // Implementa a busca específica da plataforma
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

### Registry de adaptadores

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

// Registra um adaptador
registerAdapter('twitter', TwitterAdapter)

// Obtém uma instância de adaptador
const adapter = await getAdapter('twitter', config)

// Lista todos os adaptadores registrados
const adapters = listAdapters()

// Busca adaptadores por categoria
const socialAdapters = searchAdapters({ category: 'social' })

// Verifica a saúde de um adaptador
const health = await checkAdapterHealth('twitter')

// Extrai de várias plataformas de uma vez
const results = await extractFromMultiple(['twitter', 'github'], {
  limit: 100
})
```

### Template de adaptador REST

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

### Utilitários de teste de adaptadores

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

// Cria um mock server para testes
const mockServer = await createMockServer({
  port: 9999,
  routes: [
    { method: 'GET', path: '/posts', response: mockPosts }
  ]
})

// Executa a suíte de testes
const testSuite = createAdapterTestSuite(adapter, {
  mockServer,
  timeout: 5000
})

await testSuite.runAll()

// Faz benchmark de desempenho
const benchmark = await benchmarkAdapter(adapter, {
  iterations: 100,
  concurrency: 10
})

console.log(benchmark.avgLatency, benchmark.throughput)
```

---

# Definições de tipos

## Tipos centrais

### IdiomarkFile

A estrutura principal do arquivo Idiomark.

```typescript
interface IdiomarkFile {
  idiomark: string                     // Versão: "1.0.0", "2.0.0-beta"
  id: string
  created: string                 // Timestamp ISO
  updated: string                 // Timestamp ISO
  metadata: IdiomarkMetadata
  personality: Personality        // Núcleo V1 (estável)
  personality_v2?: PersonalityV2  // V2 experimental (opcional)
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
  // Traços Big Five / OCEAN (opcionais)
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

## Tipos experimentais V2

```typescript
interface PersonalityV2 extends Personality {
  // Traços de personalidade Big Five (modelo OCEAN)
  big_five?: BigFiveTraits

  // Marcadores linguísticos da psicolinguística
  linguistic_markers?: LinguisticMarkers

  // Padrões de estilo de comunicação
  communication_style?: CommunicationStyle

  // Padrões cognitivos e estilo de pensamento
  cognitive_patterns?: CognitivePatterns

  // Padrões emocionais
  emotional_patterns?: EmotionalPatterns

  // Dinâmicas sociais e padrões de interação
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
    score: number       // -1.0 (concreto) a 1.0 (abstrato)
    confidence: number
  }
}
```

### CommunicationStyle

```typescript
interface CommunicationStyle {
  question_frequency: number
  self_disclosure: number
  task_vs_social: number  // -1.0 (tarefa) a 1.0 (social)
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

## Tipos de erro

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

## Tipos de adaptadores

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

# Tratamento de erros

## Tratamento básico de erros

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

## Padrão de callback de erro

```typescript
const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

sdk.onError = (error) => {
  // Tratador global de erros
  console.error('SDK Error:', error)
}

await sdk.initialize()
```

## Lógica de retry

O SDK inclui retry automático com backoff exponencial para erros retentáveis:

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  maxRetries: 5,        // Máximo de tentativas
  timeout: 60000,       // Timeout de 60 segundos
  enableReconnect: true // Reconexão automática do WebSocket
})
```

## Verificando retentabilidade

```typescript
try {
  const response = await sdk.respond({ message: 'Hi', personalityId: '123' })
} catch (error) {
  if (error instanceof IdiomarkError) {
    if (error.retryable) {
      // Seguro repetir esta operação
      console.log('Operation can be retried')
    }
  }
}
```

---

# Padrões de uso avançado

## Padrão Singleton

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

// Uso
import { getSDK } from './lib/idiomark'

const sdk = await getSDK()
const response = await sdk.respond({ message: 'Hello', personalityId: '123' })
```

## Gerenciamento de estado de conexão

```typescript
const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

await sdk.initialize()

// Monitora o estado da conexão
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

// Depois: unsubscribe()
```

## Sync de arquivos em tempo real

```typescript
const sdk = new IdiomarkSDK({ enableSync: true })
await sdk.initialize()

// Escuta mudanças de arquivos
sdk.onFileChanged = (file) => {
  console.log('File changed:', file.id)
  // Atualiza o cache/UI local
}

// Assina arquivos específicos
await sdk.startSync()
sdk.subscribe('personality-123')

// Cancela a assinatura ao terminar
sdk.unsubscribe('personality-123')
```

## Operações em lote

```typescript
const sdk = new IdiomarkSDK()
await sdk.initialize()

// Carrega várias personalidades em lote
const ids = ['id1', 'id2', 'id3', 'id4', 'id5']
const personalities = await Promise.all(
  ids.map(id => sdk.load(id))
)

// Gera respostas em lote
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

## Configuração personalizada de modelo

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  inferenceURL: 'https://custom-inference.example.com',
  timeout: 60000,
  maxRetries: 5
})

// Lista os modelos disponíveis
const inference = new Inference({
  baseURL: 'https://api.idiomark.org/inference',
  apiKey: process.env.IDIOMARK_API_KEY
})

const models = await inference.listModels()
for (const model of models) {
  console.log(model.id, model.name, model.maxContext)
}
```

## Respostas em streaming (planejado)

```typescript
// Chegará em versão futura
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

# Boas práticas

## 1. Faça cache dos arquivos de personalidade

```typescript
// RUIM: recarrega a cada requisição
async function handleRequest(message: string) {
  const personality = await loadPersonalityFile() // Lento!
  return await sdk.respond({ message, personality })
}

// BOM: carrega uma vez, reutiliza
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

## 2. Reutilize a instância do SDK

```typescript
// RUIM: cria um novo cliente a cada vez
async function chat(message: string) {
  const client = new IdiomarkClient() // Lento!
  return await client.generate({ message, personality })
}

// BOM: instância única
const client = new IdiomarkClient()

async function chat(message: string) {
  return await client.generate({ message, personality })
}
```

## 3. Defina a temperatura adequada

```typescript
// Atendimento ao cliente: menor para consistência
const csResponse = await sdk.respond({
  message,
  personalityId: 'support-bot',
  temperature: 0.3  // Mais consistente e previsível
})

// Escrita criativa: maior para criatividade
const creativeResponse = await sdk.respond({
  message,
  personalityId: 'creative-writer',
  temperature: 0.9  // Mais criativo e variado
})
```

## 4. Trate erros com elegância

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
        // Registra e possivelmente tenta de novo
        console.warn('Retryable error:', error.message)
        // Poderia implementar lógica de retry personalizada aqui
      }
    }
    // Retorna uma resposta de fallback
    return 'I apologize, but I encountered an error. Please try again.'
  }
}
```

## 5. Valide a entrada

```typescript
async function generateWithValidation(
  message: string,
  personalityId: string
): Promise<GenerateResponse> {
  // Valida a mensagem
  if (!message || message.trim().length === 0) {
    throw new Error('Message cannot be empty')
  }

  if (message.length > 10000) {
    throw new Error('Message too long (max 10000 characters)')
  }

  // Valida se a personalidade existe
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

## 6. Libere os recursos

```typescript
// Em aplicações de longa duração
class IdiomarkService {
  private sdk: IdiomarkSDK

  async initialize() {
    this.sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })
    await this.sdk.initialize()
  }

  async shutdown() {
    // Sempre faça dispose ao terminar
    await this.sdk.dispose()
  }
}
```

---

# Integrações com frameworks

## Next.js

### API Route

```typescript
// app/api/chat/route.ts
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

// Inicializa na primeira requisição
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

### Com Singleton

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
    // Nota: inicialize no startup da sua aplicação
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

// Inicializa o SDK uma vez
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

// Shutdown gracioso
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

# Guia de migração

## De IdiomarkClient para IdiomarkSDK

A nova classe `IdiomarkSDK` oferece mais recursos do que a `IdiomarkClient` legada:

### Antes (IdiomarkClient)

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

### Depois (IdiomarkSDK)

```typescript
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY
})

await sdk.initialize()

const result = await sdk.respond({
  message: 'Hello',
  personalityId: 'personality-123',
  // OU passe a personalidade diretamente:
  // personality: personalityFile.personality
})
```

### Diferenças principais

| Recurso | IdiomarkClient | IdiomarkSDK |
|---------|-----------|--------|
| Inicialização | Automática | Exige `initialize()` |
| Storage | Não | Sim |
| Sync | Não | Sim (WebSocket) |
| Gerenciamento de estado | Não | Sim |
| Operações de arquivo | Não | load, save, delete, list |
| Callbacks | Não | Sim |
| Limpeza | Não | `dispose()` |

---

# Dicas de desempenho

## Gerenciamento de memória

```typescript
// Limpa o cache quando necessário
const storage = new Storage(config)
storage.clearCache()

// Verifica as estatísticas do cache
const stats = storage.getCacheStats()
console.log(`Cache has ${stats.size} entries`)
```

## Pool de conexões

```typescript
// O SDK cuida do pool de conexões automaticamente
// Apenas reutilize a mesma instância
const sdk = new IdiomarkSDK({ maxRetries: 5 })
await sdk.initialize()

// Todas as operações usam as mesmas conexões
await sdk.load('id1')
await sdk.load('id2')
await sdk.respond({ message: 'Hi', personalityId: 'id1' })
```

## Requisições paralelas

```typescript
// Carrega vários arquivos em paralelo
const [p1, p2, p3] = await Promise.all([
  sdk.load('personality-1'),
  sdk.load('personality-2'),
  sdk.load('personality-3')
])
```

## Modo debug

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  debug: true  // Habilita logging
})

// Os logs mostrarão:
// [Idiomark SDK] Loading file: personality-123
// [Idiomark Storage] Fetching file: personality-123
// [Idiomark Sync] WebSocket connected
```

---

# Exemplos

Veja o diretório de [exemplos](https://github.com/idiomark/idiomarkengine/tree/main/examples) para exemplos completos e funcionais.

## Exemplo de aplicação completa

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

    // Configura o tratamento de erros
    this.sdk.onError = (error) => {
      console.error('SDK Error:', error)
    }

    // Trata atualizações de arquivos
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

// Uso
async function main() {
  const bot = new ChatBot('brand-personality')
  await bot.start()

  const response = await bot.chat('Hello!')
  console.log(response)

  await bot.stop()
}

main()
```
