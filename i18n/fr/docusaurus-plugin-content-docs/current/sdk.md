# Guide du SDK Idiomark

Guide développeur pour intégrer Idiomark dans vos applications.

## Installation

```bash
npm install @idiomark/sdk
# or
pnpm add @idiomark/sdk
# or
yarn add @idiomark/sdk
```

## Démarrage rapide

### Utilisation basique

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

// Initialize the client
const client = new IdiomarkClient({
  apiKey: process.env.IDIOMARK_API_KEY,
  model: 'gpt-4'
})

// Load a personality file
const personality = require('./demo.idiomark')

// Generate a response
const result = await client.generate({
  message: "What's the best way to learn React?",
  personality: personality
})

console.log(result.response)
```

### Avec des variables d'environnement

```bash
# .env
IDIOMARK_API_KEY=your-key-here
Idiomark_MODEL=gpt-4
```

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient() // Uses env vars
```

---

# Référence API complète

## Paquets

Idiomark fournit plusieurs paquets npm pour différents cas d'usage :

| Paquet | Description |
|---------|-------------|
| `@idiomark/sdk` | SDK complet avec stockage, synchronisation et inférence |
| `@idiomark/core` | Fonctionnalités cœur : extraction, validation, analyse |
| `@idiomark/core/adapters` | Framework d'adaptateurs de plateforme pour l'extraction de données |

---

## @idiomark/sdk

Le paquet SDK principal fournissant un accès unifié à toutes les fonctionnalités d'Idiomark.

### Classe IdiomarkSDK

La classe SDK principale fournissant un accès unifié au stockage, à la synchronisation et à l'inférence.

```typescript
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY
})

await sdk.initialize()
```

#### Constructeur

```typescript
new IdiomarkSDK(config?: IdiomarkConfig)
```

#### Options de configuration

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

#### Méthodes

##### `initialize(): Promise<void>`

Initialise le SDK. Doit être appelé avant d'utiliser les autres méthodes.

```typescript
await sdk.initialize()
```

##### `load(id: string): Promise<IdiomarkFile>`

Charge un fichier Idiomark par ID.

```typescript
const file = await sdk.load('personality-123')
console.log(file.personality.voice.tone.primary)
```

##### `save(file: IdiomarkFile): Promise<SaveResult>`

Enregistre un fichier Idiomark.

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

Supprime un fichier Idiomark.

```typescript
await sdk.delete('personality-123')
```

##### `list(options?: ListOptions): Promise<ListResult>`

Liste les fichiers Idiomark avec des filtres facultatifs.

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

Génère une réponse avec personnalité.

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

Définit la personnalité active pour les réponses suivantes.

```typescript
sdk.setPersonality(file.personality)
```

##### `clearPersonality(): void`

Efface la personnalité active.

```typescript
sdk.clearPersonality()
```

##### `startSync(): Promise<void>`

Démarre la synchronisation en temps réel.

```typescript
await sdk.startSync()
```

##### `stopSync(): Promise<void>`

Arrête la synchronisation.

```typescript
await sdk.stopSync()
```

##### `subscribe(fileId: string): void`

S'abonne aux mises à jour d'un fichier via WebSocket.

```typescript
sdk.subscribe('personality-123')
```

##### `unsubscribe(fileId: string): void`

Se désabonne des mises à jour d'un fichier.

```typescript
sdk.unsubscribe('personality-123')
```

##### `getState(): SDKState`

Obtient l'état actuel du SDK.

```typescript
const state = sdk.getState()
console.log(state.ready, state.connected, state.pendingEvents)
```

##### `isReady(): boolean`

Vérifie si le SDK est initialisé et prêt.

```typescript
if (sdk.isReady()) {
  // Safe to use SDK methods
}
```

##### `isConnected(): boolean`

Vérifie la connexion au serveur de synchronisation.

```typescript
if (sdk.isConnected()) {
  // Real-time sync is active
}
```

##### `onStateChange(callback): () => void`

Écoute les changements d'état. Renvoie une fonction de désabonnement.

```typescript
const unsubscribe = sdk.onStateChange((state) => {
  console.log('State changed:', state)
})

// Later: unsubscribe()
```

##### `onFileChanged` (setter)

Définit le callback pour les événements de modification de fichier.

```typescript
sdk.onFileChanged = (file) => {
  console.log('File updated:', file.id)
}
```

##### `onSyncComplete` (setter)

Définit le callback pour les événements de fin de synchronisation.

```typescript
sdk.onSyncComplete = (result) => {
  console.log(`Synced ${result.fileCount} files in ${result.duration}ms`)
}
```

##### `onError` (setter)

Définit le callback pour les événements d'erreur.

```typescript
sdk.onError = (error) => {
  console.error('SDK error:', error)
}
```

##### `dispose(): Promise<void>`

Nettoie les ressources du SDK. À appeler quand vous avez fini d'utiliser le SDK.

```typescript
await sdk.dispose()
```

---

### Gestionnaire de stockage

Opérations de stockage de bas niveau. Accessible via le SDK ou instanciable directement.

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

#### Méthodes

| Méthode | Description |
|--------|-------------|
| `read(id, options?)` | Lire un fichier Idiomark par ID |
| `create(file)` | Créer un nouveau fichier Idiomark |
| `update(file)` | Mettre à jour un fichier existant |
| `save(file)` | Créer ou mettre à jour (sauvegarde intelligente) |
| `delete(id)` | Supprimer un fichier |
| `list(options?)` | Lister les fichiers avec filtres |
| `validate(file)` | Valider la structure d'un fichier Idiomark |
| `clearCache()` | Vider le cache en mémoire |
| `getCacheStats()` | Obtenir les statistiques du cache |

#### Options de lecture

```typescript
interface ReadOptions {
  /** Use cached version if available (default: true) */
  useCache?: boolean
  /** Specific version to retrieve */
  version?: string
}
```

#### Options de liste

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

### Gestionnaire de synchronisation

Synchronisation WebSocket en temps réel.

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

#### Méthodes

| Méthode | Description |
|--------|-------------|
| `connect()` | Se connecter au serveur de synchronisation |
| `disconnect()` | Se déconnecter du serveur |
| `subscribe(fileId)` | S'abonner aux mises à jour d'un fichier |
| `unsubscribe(fileId)` | Se désabonner des mises à jour |
| `updatePresence(status)` | Mettre à jour le statut de présence |
| `sync(file)` | Pousser une mise à jour de fichier |
| `getState()` | Obtenir l'état actuel de synchronisation |
| `onStateChange(callback)` | Écouter les changements d'état |
| `on(eventType, callback)` | Écouter les événements de synchronisation |
| `isConnected()` | Vérifier l'état de la connexion |
| `getPendingEventsCount()` | Obtenir le nombre d'événements en file |

#### Événements de synchronisation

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

### Gestionnaire d'inférence

Inférence IA avec injection de personnalité.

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

#### Méthodes

| Méthode | Description |
|--------|-------------|
| `respond(options)` | Générer une réponse avec personnalité |
| `respondWithSystemPrompt(message, personality, model?, temp?, tokens?)` | Utiliser le format prompt système |
| `generateSimulatedResponse(message)` | Repli quand l'API est indisponible |
| `listModels()` | Lister les modèles disponibles |
| `setPersonality(personality)` | Définir la personnalité active |
| `clearPersonality()` | Effacer la personnalité active |
| `getActivePersonality()` | Obtenir la personnalité active |
| `validatePersonality(personality)` | Valider la structure de la personnalité |

#### Options de génération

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

#### Réponse de génération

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

### Utilitaires de génération de prompts

Fonctions autonomes pour générer des prompts enrichis de personnalité.

```typescript
import { generatePrompt, generateSystemPrompt } from '@idiomark/sdk'
```

#### `generatePrompt(userQuery: string, idiomarkData: IdiomarkFile): string`

Génère un prompt complet avec injection de personnalité.

```typescript
const prompt = generatePrompt("What's the best way to learn React?", personality)
// Returns detailed prompt with voice, patterns, domains, values
```

#### `generateSystemPrompt(idiomarkData: IdiomarkFile): string`

Génère un prompt système concis pour les API de complétion de chat.

```typescript
const systemPrompt = generateSystemPrompt(personality)
// Returns: "You are an AI with a friendly tone. You communicate casually..."
```

---

### IdiomarkClient hérité (legacy)

> **Déprécié** : utilisez `IdiomarkSDK` à la place. Cette classe est conservée pour la rétrocompatibilité.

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

Fonctionnalités cœur pour l'extraction, la validation et l'analyse.

### Extraction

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

| Export | Description |
|--------|-------------|
| `IdiomarkExtractor` | Classe d'extraction principale |
| `extractFromTextString(text)` | Extraire d'un texte unique |
| `extractFromTextStrings(texts)` | Extraire de plusieurs textes |
| `extractFromPlatforms(platforms, options)` | Extraire de plateformes |
| `getSupportedPlatforms()` | Lister les plateformes prises en charge |
| `isPlatformSupported(platform)` | Vérifier si une plateforme est prise en charge |
| `getAdapterPackage(platform)` | Obtenir le nom du paquet d'adaptateur |

### Validation

```typescript
import { IdiomarkValidator, IdiomarkDValidator, validateIdiomarkD } from '@idiomark/core'

const validator = new IdiomarkValidator()
const result = validator.validate(idiomarkFile)

if (!result.valid) {
  console.log('Errors:', result.errors)
}
```

### Analyse

```typescript
import {
  PersonalityAnalyzer,
  analyzeText,
  createTextSamples,
  DeveloperBehaviorAnalyzer,
  analyzeDeveloperBehavior
} from '@idiomark/core'

// Text analysis
const result = await analyzeText(textSamples)
console.log(result.personality)

// Developer behavior analysis
const devResult = await analyzeDeveloperBehavior(codeSamples)
```

### Analyse AST

```typescript
import { ASTAnalyzer, analyzeCodeAST } from '@idiomark/core'

const astResult = await analyzeCodeAST(sourceCode)
console.log(astResult.metrics)
```

### Chargement de fichiers Idiomark

```typescript
import {
  loadIdiomarkFile,
  loadIdiomarkById,
  listIdiomarkFiles,
  loadAllIdiomarkFiles,
  writeIdiomarkFile,
  deleteIdiomarkFile
} from '@idiomark/core'

// Load from file path
const file = await loadIdiomarkFile('./personality.idiomark')

// Load by ID from storage
const file = await loadIdiomarkById('personality-123')

// List all files
const files = await listIdiomarkFiles('./personalities')

// Write to file
await writeIdiomarkFile('./output.idiomark', idiomarkFile)
```

### Génération de réponses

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

### Lecteur Idiomark

```typescript
import { IdiomarkReader, loadReader, createReader } from '@idiomark/core'

const reader = await loadReader('./personality.idiomark')
const response = await reader.respond('What do you think?')
```

### Construction de prompts de personnalité

```typescript
import {
  buildSystemPrompt,
  buildResponsePrompt,
  buildChatHistoryPrompt,
  buildSystemPromptV2,
  buildResponsePromptV2,
  buildResponsePromptFromIdiomarkFile
} from '@idiomark/core'

// V1 prompts
const system = buildSystemPrompt(personality)
const response = buildResponsePrompt(personality, userQuery)

// V2 enhanced prompts
const v2System = buildSystemPromptV2(personalityV2)
const v2Response = buildResponsePromptFromIdiomarkFile(idiomarkFile)
```

### Serveur d'inférence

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

Framework d'adaptateurs de plateforme pour l'extraction de données.

### Adaptateur de base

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

### Configuration d'un adaptateur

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

### Créer un adaptateur personnalisé

```typescript
import { BaseAdapter, type NormalizedContent, type FetchOptions } from '@idiomark/core/adapters'

class MyPlatformAdapter extends BaseAdapter {
  constructor(config: AdapterConfig) {
    super(config)
  }

  async fetchContent(options: FetchOptions): Promise<NormalizedContent[]> {
    // Implement platform-specific fetching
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

### Registre des adaptateurs {#adapter-registry}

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

// Register an adapter
registerAdapter('twitter', TwitterAdapter)

// Get an adapter instance
const adapter = await getAdapter('twitter', config)

// List all registered adapters
const adapters = listAdapters()

// Search adapters by category
const socialAdapters = searchAdapters({ category: 'social' })

// Check adapter health
const health = await checkAdapterHealth('twitter')

// Extract from multiple platforms at once
const results = await extractFromMultiple(['twitter', 'github'], {
  limit: 100
})
```

### Modèle d'adaptateur REST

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

### Utilitaires de test d'adaptateurs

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

// Create a mock server for testing
const mockServer = await createMockServer({
  port: 9999,
  routes: [
    { method: 'GET', path: '/posts', response: mockPosts }
  ]
})

// Run test suite
const testSuite = createAdapterTestSuite(adapter, {
  mockServer,
  timeout: 5000
})

await testSuite.runAll()

// Benchmark performance
const benchmark = await benchmarkAdapter(adapter, {
  iterations: 100,
  concurrency: 10
})

console.log(benchmark.avgLatency, benchmark.throughput)
```

---

# Définitions de types {#type-definitions}

## Types cœur

### IdiomarkFile

La structure principale d'un fichier Idiomark.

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

## Types expérimentaux V2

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

## Types d'erreurs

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

## Types d'adaptateurs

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

# Gestion des erreurs

## Gestion basique des erreurs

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

## Motif de callback d'erreur

```typescript
const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

sdk.onError = (error) => {
  // Global error handler
  console.error('SDK Error:', error)
}

await sdk.initialize()
```

## Logique de réessai

Le SDK inclut un réessai automatique avec backoff exponentiel pour les erreurs réessayables :

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  maxRetries: 5,        // Maximum retry attempts
  timeout: 60000,       // 60 second timeout
  enableReconnect: true // Auto-reconnect WebSocket
})
```

## Vérifier la réessayabilité

```typescript
try {
  const response = await sdk.respond({ message: 'Hi', personalityId: '123' })
} catch (error) {
  if (error instanceof IdiomarkError) {
    if (error.retryable) {
      // Safe to retry this operation
      console.log('Operation can be retried')
    }
  }
}
```

---

# Modèles d'utilisation avancés

## Motif singleton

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

// Usage
import { getSDK } from './lib/idiomark'

const sdk = await getSDK()
const response = await sdk.respond({ message: 'Hello', personalityId: '123' })
```

## Gestion de l'état de connexion

```typescript
const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

await sdk.initialize()

// Monitor connection state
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

// Later: unsubscribe()
```

## Synchronisation de fichiers en temps réel

```typescript
const sdk = new IdiomarkSDK({ enableSync: true })
await sdk.initialize()

// Listen for file changes
sdk.onFileChanged = (file) => {
  console.log('File changed:', file.id)
  // Update local cache/UI
}

// Subscribe to specific files
await sdk.startSync()
sdk.subscribe('personality-123')

// Unsubscribe when done
sdk.unsubscribe('personality-123')
```

## Opérations par lot

```typescript
const sdk = new IdiomarkSDK()
await sdk.initialize()

// Batch load multiple personalities
const ids = ['id1', 'id2', 'id3', 'id4', 'id5']
const personalities = await Promise.all(
  ids.map(id => sdk.load(id))
)

// Batch generate responses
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

## Configuration de modèle personnalisée

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  inferenceURL: 'https://custom-inference.example.com',
  timeout: 60000,
  maxRetries: 5
})

// List available models
const inference = new Inference({
  baseURL: 'https://api.idiomark.org/inference',
  apiKey: process.env.IDIOMARK_API_KEY
})

const models = await inference.listModels()
for (const model of models) {
  console.log(model.id, model.name, model.maxContext)
}
```

## Réponses en streaming (prévu)

```typescript
// Coming in future version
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

# Bonnes pratiques

## 1. Mettre les fichiers de personnalité en cache

```typescript
// BAD: Reload on every request
async function handleRequest(message: string) {
  const personality = await loadPersonalityFile() // Slow!
  return await sdk.respond({ message, personality })
}

// GOOD: Load once, reuse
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

## 2. Réutiliser l'instance du SDK

```typescript
// BAD: Create new client each time
async function chat(message: string) {
  const client = new IdiomarkClient() // Slow!
  return await client.generate({ message, personality })
}

// GOOD: Single instance
const client = new IdiomarkClient()

async function chat(message: string) {
  return await client.generate({ message, personality })
}
```

## 3. Définir une température appropriée

```typescript
// Customer service: Lower for consistency
const csResponse = await sdk.respond({
  message,
  personalityId: 'support-bot',
  temperature: 0.3  // More consistent, predictable
})

// Creative writing: Higher for creativity
const creativeResponse = await sdk.respond({
  message,
  personalityId: 'creative-writer',
  temperature: 0.9  // More creative, varied
})
```

## 4. Gérer les erreurs avec élégance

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
        // Log and potentially retry
        console.warn('Retryable error:', error.message)
        // Could implement custom retry logic here
      }
    }
    // Return fallback response
    return 'I apologize, but I encountered an error. Please try again.'
  }
}
```

## 5. Valider les entrées

```typescript
async function generateWithValidation(
  message: string,
  personalityId: string
): Promise<GenerateResponse> {
  // Validate message
  if (!message || message.trim().length === 0) {
    throw new Error('Message cannot be empty')
  }

  if (message.length > 10000) {
    throw new Error('Message too long (max 10000 characters)')
  }

  // Validate personality exists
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

## 6. Nettoyer les ressources

```typescript
// In long-running applications
class IdiomarkService {
  private sdk: IdiomarkSDK

  async initialize() {
    this.sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })
    await this.sdk.initialize()
  }

  async shutdown() {
    // Always dispose when done
    await this.sdk.dispose()
  }
}
```

---

# Intégrations de frameworks

## Next.js

### Route API

```typescript
// app/api/chat/route.ts
import { IdiomarkSDK } from '@idiomark/sdk'

const sdk = new IdiomarkSDK({ apiKey: process.env.IDIOMARK_API_KEY })

// Initialize on first request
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

### Avec un singleton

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

// Initialize SDK once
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

// Graceful shutdown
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

# Guide de migration {#migration-guide}

## D'IdiomarkClient vers IdiomarkSDK

La nouvelle classe `IdiomarkSDK` offre plus de fonctionnalités que l'ancienne `IdiomarkClient` :

### Avant (IdiomarkClient)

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

### Après (IdiomarkSDK)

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

### Différences clés

| Fonctionnalité | IdiomarkClient | IdiomarkSDK |
|---------|-----------|--------|
| Initialisation | Auto | Nécessite `initialize()` |
| Stockage | Non | Oui |
| Synchronisation | Non | Oui (WebSocket) |
| Gestion d'état | Non | Oui |
| Opérations sur fichiers | Non | load, save, delete, list |
| Callbacks | Non | Oui |
| Nettoyage | Non | `dispose()` |

---

# Conseils de performance

## Gestion de la mémoire

```typescript
// Clear cache when needed
const storage = new Storage(config)
storage.clearCache()

// Check cache stats
const stats = storage.getCacheStats()
console.log(`Cache has ${stats.size} entries`)
```

## Pooling de connexions

```typescript
// SDK handles connection pooling automatically
// Just reuse the same instance
const sdk = new IdiomarkSDK({ maxRetries: 5 })
await sdk.initialize()

// All operations use the same connections
await sdk.load('id1')
await sdk.load('id2')
await sdk.respond({ message: 'Hi', personalityId: 'id1' })
```

## Requêtes parallèles

```typescript
// Load multiple files in parallel
const [p1, p2, p3] = await Promise.all([
  sdk.load('personality-1'),
  sdk.load('personality-2'),
  sdk.load('personality-3')
])
```

## Mode débogage

```typescript
const sdk = new IdiomarkSDK({
  apiKey: process.env.IDIOMARK_API_KEY,
  debug: true  // Enable logging
})

// Logs will show:
// [Idiomark SDK] Loading file: personality-123
// [Idiomark Storage] Fetching file: personality-123
// [Idiomark Sync] WebSocket connected
```

---

# Exemples {#examples}

Consultez le répertoire [examples](https://github.com/idiomark/idiomarkengine/tree/main/examples) pour des exemples complets et fonctionnels.

## Exemple d'application complète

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

    // Set up error handling
    this.sdk.onError = (error) => {
      console.error('SDK Error:', error)
    }

    // Handle file updates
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

// Usage
async function main() {
  const bot = new ChatBot('brand-personality')
  await bot.start()

  const response = await bot.chat('Hello!')
  console.log(response)

  await bot.stop()
}

main()
```
