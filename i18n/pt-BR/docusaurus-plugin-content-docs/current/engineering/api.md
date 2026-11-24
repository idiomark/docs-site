# Idiomark - Documentação da API

> **Versão**: 1.0.0
> **Última atualização**: 2026-02-11
> **Mantenedor**: Equipe Central de Engenharia

## Sumário

1. [Visão geral](#overview)
2. [API Core](#core-api)
3. [API de adapters](#adapter-api)
4. [API da CLI](#cli-api)
5. [API web](#web-api)
6. [Definições de tipos](#type-definitions)
7. [Exemplos](#examples)

---

## Visão geral {#overview}

A Idiomark expõe três APIs principais:

1. **API da biblioteca core** - Biblioteca TypeScript/JavaScript para acesso programático
2. **API de adapters** - Interface de adapters de plataforma para estender o suporte
3. **API da CLI** - Interface de linha de comando para uso no terminal
4. **API web** - Endpoints HTTP para aplicações web

### URL base

- **Produção**: `https://api.idiomark.org`
- **Staging**: `https://staging-api.idiomark.org`
- **Desenvolvimento**: `http://localhost:3000`

### Autenticação

A maioria dos endpoints exige autenticação:

```bash
# Bearer token authentication
curl -H "Authorization: Bearer YOUR_TOKEN" https://api.idiomark.org/v1/extract

# API key in query string (not recommended for production)
curl https://api.idiomark.org/v1/extract?apiKey=YOUR_TOKEN
```

---

## API Core {#core-api}

A biblioteca core (`@idiomark/core`) fornece a funcionalidade principal de extração e análise.

### Instalação

```bash
npm install @idiomark/core
pnpm add @idiomark/core
yarn add @idiomark/core
```

### IdiomarkExtractor

Classe principal para extrair personalidade de plataformas.

#### Construtor

```typescript
import { IdiomarkExtractor } from '@idiomark/core';

const extractor = new IdiomarkExtractor(
  options: ExtractionOptions,
  analysisOptions?: AnalysisOptions
);
```

**Parâmetros**:

| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-----------|-------------|
| `options` | `ExtractionOptions` | Sim | Configuração de extração |
| `analysisOptions` | `AnalysisOptions` | Não | Configuração da análise por LLM |

**ExtractionOptions**:

```typescript
interface ExtractionOptions {
  sources: string[];              // Platform names to extract from
  sampleSize: number;            // Number of items to fetch per platform
  verbose?: boolean;              // Enable verbose logging (default: false)
  auth?: Record<string, any>;     // Platform-specific authentication
  startDate?: Date;               // Start of date range
  endDate?: Date;                 // End of date range
}
```

**AnalysisOptions**:

```typescript
interface AnalysisOptions {
  provider?: 'anthropic' | 'openai' | 'mock';  // LLM provider (default: 'mock')
  apiKey?: string;                 // API key (or use ANTHROPIC_API_KEY / OPENAI_API_KEY)
  model?: string;                  // Model name (default: auto-detected)
  maxTokens?: number;              // Max tokens in response (default: 8192)
  chunkSize?: number;              // Chunk size for large texts (default: 15000)
  cache?: boolean;                 // Enable caching (default: true)
  endpoint?: string;               // Custom API endpoint for OpenAI-compatible APIs
}
```

#### Métodos

##### `extract()`

Método principal de extração - busca nas plataformas e analisa.

```typescript
async extract(): Promise<IdiomarkResult>
```

**Retorno**: `IdiomarkResult` contendo o perfil de personalidade e metadados.

**Exemplo**:

```typescript
const extractor = new IdiomarkExtractor({
  sources: ['github', 'twitter'],
  sampleSize: 500,
  verbose: true,
  auth: {
    github: { token: process.env.GITHUB_TOKEN },
    twitter: { bearerToken: process.env.TWITTER_BEARER_TOKEN }
  }
}, {
  provider: 'anthropic',
  model: 'claude-3-5-sonnet-20241022'
});

const result = await extractor.extract();
console.log(result.personality);
// Save to file
await result.save('./output');
```

**Tratamento de erros**:

```typescript
try {
  const result = await extractor.extract();
} catch (error) {
  if (error.message.includes('Authentication failed')) {
    console.error('Invalid credentials');
  } else if (error.message.includes('rate limit')) {
    console.error('Rate limit exceeded');
  }
}
```

##### `extractFromContent()`

Extrai personalidade de conteúdo pré-normalizado.

```typescript
async extractFromContent(content: NormalizedContent[]): Promise<IdiomarkResult>
```

**Parâmetros**:

| Parâmetro | Tipo | Descrição |
|-----------|------|-------------|
| `content` | `NormalizedContent[]` | Itens de conteúdo pré-normalizados |

**Exemplo**:

```typescript
const content = [
  {
    id: '1',
    platform: 'github',
    type: 'post',
    text: 'This is a sample message.',
    timestamp: '2025-01-15T10:00:00Z',
    author: { id: '123', username: 'user', name: 'User' }
  }
];

const result = await extractor.extractFromContent(content);
```

##### `extractFromText()`

Extrai personalidade de strings de texto brutas.

```typescript
async extractFromText(
  texts: string[],
  metadata?: {
    platform?: string;
    timestamps?: string[];
  }
): Promise<IdiomarkResult>
```

**Exemplo**:

```typescript
const texts = [
  'I love open source software!',
  'TypeScript is my favorite language.',
  'Check out this cool project.'
];

const result = await extractor.extractFromText(texts, {
  platform: 'github',
  timestamps: [
    '2025-01-01T10:00:00Z',
    '2025-01-02T10:00:00Z',
    '2025-01-03T10:00:00Z'
  ]
});
```

### PersonalityAnalyzer

Classe de nível mais baixo para analisar texto diretamente.

#### Construtor

```typescript
import { PersonalityAnalyzer } from '@idiomark/core';

const analyzer = new PersonalityAnalyzer(options?: AnalysisOptions);
```

#### Métodos

##### `analyze()`

Analisa amostras de texto para extrair personalidade.

```typescript
async analyze(samples: TextSample[]): Promise<AnalysisResult>
```

**TextSample**:

```typescript
interface TextSample {
  id: string;
  text: string;
  timestamp?: string;
  platform?: string;
}
```

**Exemplo**:

```typescript
const samples = [
  { id: '1', text: 'Hello world!', platform: 'github' },
  { id: '2', text: 'How are you?', platform: 'twitter' }
];

const result = await analyzer.analyze(samples);

console.log(result.personality);
console.log(result.confidence);
console.log(result.metadata);
```

##### `refine()`

Refina uma personalidade existente com contexto adicional.

```typescript
async refine(
  currentPersonality: Personality,
  additionalContext: string
): Promise<Personality>
```

**Exemplo**:

```typescript
const refined = await analyzer.refine(
  result.personality,
  'User recently became very interested in AI and machine learning.'
);
```

##### `validate()`

Valida uma análise quanto à qualidade.

```typescript
async validate(personality: Personality): Promise<{
  valid: boolean;
  issues: string[];
  confidence: number;
  recommendations: string[];
}>
```

**Exemplo**:

```typescript
const validation = await analyzer.validate(result.personality);

if (!validation.valid) {
  console.error('Issues:', validation.issues);
}
console.log('Recommendations:', validation.recommendations);
```

##### `clearCache()`

Limpa o cache interno de análises.

```typescript
clearCache(): void
```

### Funções de conveniência

#### `extractFromTextString()`

Extrai a partir de uma única string de texto.

```typescript
import { extractFromTextString } from '@idiomark/core';

const result = await extractFromTextString(
  'This is a sample text to analyze.',
  { verbose: true }
);
```

#### `extractFromTextStrings()`

Extrai a partir de múltiplas strings de texto.

```typescript
import { extractFromTextStrings } from '@idiomark/core';

const result = await extractFromTextStrings(
  ['Text 1', 'Text 2', 'Text 3'],
  { timestamps: ['2025-01-01', '2025-01-02', '2025-01-03'] }
);
```

#### `extractFromPlatforms()`

Extrai de múltiplas plataformas com configuração automática.

```typescript
import { extractFromPlatforms } from '@idiomark/core';

const result = await extractFromPlatforms({
  sources: ['github', 'twitter'],
  auth: {
    github: { token: process.env.GITHUB_TOKEN },
    twitter: { bearerToken: process.env.TWITTER_TOKEN }
  },
  sampleSize: 1000,
  startDate: new Date('2025-01-01'),
  endDate: new Date('2025-02-01'),
  verbose: true
});
```

#### `analyzeText()`

Utilitário de análise direta de texto.

```typescript
import { analyzeText } from '@idiomark/core';

// Single text
const result1 = await analyzeText('Sample text to analyze');

// Multiple texts
const result2 = await analyzeText(['Text 1', 'Text 2']);
```

#### Utilitários de plataforma

```typescript
import { getSupportedPlatforms, isPlatformSupported, getAdapterPackage } from '@idiomark/core';

// Get all supported platforms
const platforms = getSupportedPlatforms();
// { github: '@idiomark/adapter-github', twitter: '@idiomark/adapter-twitter', ... }

// Check if platform is supported
if (isPlatformSupported('github')) {
  // ...
}

// Get adapter package name
const packageName = getAdapterPackage('github');
// '@idiomark/adapter-github'
```

---

## API de adapters {#adapter-api}

Os adapters de plataforma estendem a classe `BaseAdapter` para fornecer funcionalidade específica de cada plataforma.

### BaseAdapter

Classe base abstrata que fornece infraestrutura comum.

### Métodos abstratos (implementação obrigatória)

#### `fetchContent()`

Busca conteúdo bruto na plataforma.

```typescript
protected abstract fetchContent(
  options: FetchOptions
): Promise<RawContent[]>
```

**FetchOptions**:

```typescript
interface FetchOptions {
  limit?: number;           // Max items to fetch
  startDate?: Date;         // Start of date range
  endDate?: Date;           // End of date range
  includeReplies?: boolean; // Include reply content
  includeReactions?: boolean; // Include reaction/like data
}
```

**RawContent**:

```typescript
interface RawContent {
  id: string;              // Unique identifier
  type: string;            // Content type (platform-specific)
  text: string;            // Main text content
  created_at: string;       // ISO timestamp
  author: {
    id: string;
    username: string;
    name: string;
  };
  [key: string]: any;       // Additional platform-specific fields
}
```

**Exemplo**:

```typescript
class GitHubAdapter extends BaseAdapter {
  protected async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const response = await fetch(
      `https://api.github.com/users/${this.username}/events`
    );
    const events = await response.json();

    return events.map(event => ({
      id: event.id,
      type: event.type,
      text: event.payload?.commit?.message || '',
      created_at: event.created_at,
      author: {
        id: event.actor.id.toString(),
        username: event.actor.login,
        name: event.actor.display_login
      }
    }));
  }
}
```

#### `normalize()`

Transforma conteúdo bruto no formato normalizado.

```typescript
protected abstract normalize(raw: RawContent): NormalizedContent;
```

**NormalizedContent**:

```typescript
interface NormalizedContent {
  id: string;              // Unique identifier
  platform: string;         // Platform name (e.g., 'github')
  type: 'post' | 'comment' | 'reply';  // Content type
  text: string;            // Main text content
  timestamp: string;        // ISO timestamp
  author: {
    id: string;
    username: string;
    name: string;
  };
  metrics?: {              // Optional engagement metrics
    likes?: number;
    shares?: number;
    replies?: number;
  };
  metadata?: Record<string, any>;  // Additional metadata
  raw: any;                // Original raw data
}
```

**Exemplo**:

```typescript
protected normalize(raw: RawContent): NormalizedContent {
  return {
    id: raw.id,
    platform: 'github',
    type: 'post',
    text: raw.text,
    timestamp: raw.created_at,
    author: raw.author,
    metrics: {
      likes: raw.reactions?.total_count || 0
    },
    metadata: {
      repo: raw.repo?.name,
      eventType: raw.type
    },
    raw
  };
}
```

### Métodos de alto nível (embutidos)

#### `extract()`

Pipeline completo de extração com cache, rate limiting e retry.

```typescript
async extract(options: FetchOptions): Promise<NormalizedContent[]>
```

**Pipeline**:

1. Validar autenticação
2. Verificar cache
3. Rate limiting (throttle)
4. Buscar com retry
5. Normalizar
6. Cachear resultado
7. Emitir evento de conclusão

**Uso**: chame este método em vez de `fetchContent()` para obter toda a infraestrutura automaticamente.

#### `authenticate()`

Verifica as credenciais de autenticação.

```typescript
async authenticate(): Promise<boolean>
```

#### `healthCheck()`

Verifica o estado de saúde do adapter.

```typescript
async healthCheck(): Promise<{
  healthy: boolean;
  latency?: number;
  error?: string;
}>
```

#### `getMetrics()`

Obtém métricas de desempenho do adapter.

```typescript
getMetrics(): {
  requests: number;
  cacheHits: number;
  cacheMisses: number;
  retries: number;
  errors: number;
  avgLatency: number;
}
```

#### `reset()`

Redefine o estado do adapter (limpa caches e contadores).

```typescript
async reset(): Promise<void>
```

#### `dispose()`

Libera recursos (fecha conexões etc.).

```typescript
async dispose(): Promise<void>
```

### Configuração

```typescript
interface AdapterConfig {
  name: string;              // Adapter name
  auth?: AuthConfig;         // Authentication configuration
  cache?: {
    enabled: boolean;
    ttl: number;            // Time-to-live in ms
    maxSize: number;         // Max cache entries
  };
  rateLimit?: {
    requests: number;        // Max requests
    window: number;          // Time window in ms
  };
  retry?: {
    maxAttempts: number;
    baseDelay: number;       // Base delay in ms
    maxDelay: number;       // Max delay in ms
  };
}
```

### Event Emitter

Os adapters emitem eventos durante a operação:

```typescript
adapter.on('fetch:start', (options) => {});
adapter.on('fetch:complete', (content) => {});
adapter.on('fetch:error', (error) => {});
adapter.on('cache:hit', (key) => {});
adapter.on('cache:miss', (key) => {});
adapter.on('rate-limit', (info) => {});
adapter.on('retry', (attempt) => {});
```

---

## API da CLI {#cli-api}

Interface de linha de comando para uso no terminal.

### Instalação

```bash
npm install -g @idiomark/cli
pnpm add -g @idiomark/cli
```

### Comandos

#### `idiomark extract`

Extrai personalidade das plataformas.

```bash
idiomark extract [options]
```

**Opções**:

| Opção | Curta | Descrição | Padrão |
|--------|--------|-------------|----------|
| `--github` | `-g` | Incluir GitHub | false |
| `--twitter` | `-t` | Incluir Twitter | false |
| `--reddit` | `-r` | Incluir Reddit | false |
| `--sample-size` | `-n` | Número de itens | 100 |
| `--output` | `-o` | Diretório de saída | `./idiomark-output` |
| `--verbose` | `-v` | Log detalhado | false |
| `--start-date` | | Data inicial | - |
| `--end-date` | | Data final | - |

**Exemplos**:

```bash
# Extract from GitHub
idiomark extract --github --sample-size 500 --output ./profiles

# Extract from multiple sources
idiomark extract --github --twitter --sample-size 1000

# With date range
idiomark extract --github --start-date 2025-01-01 --end-date 2025-02-01

# Verbose mode
idiomark extract --github --verbose
```

#### `idiomark validate`

Valida um arquivo Idiomark.

```bash
idiomark validate <file> [options]
```

**Opções**:

| Opção | Curta | Descrição |
|--------|--------|-------------|
| `--strict` | `-s` | Ativa validação estrita |
| `--format` | `-f` | Formato de saída (json, text) |

**Exemplos**:

```bash
# Validate file
idiomark validate profile.idiomark.json

# Strict validation with JSON output
idiomark validate profile.idiomark.json --strict --format json
```

**Códigos de saída**:

- `0` - Válido
- `1` - Inválido
- `2` - Erro

#### `idiomark serve`

Serve um arquivo Idiomark via HTTP para inferência.

```bash
idiomark serve <file> [options]
```

**Opções**:

| Opção | Curta | Descrição | Padrão |
|--------|--------|-------------|----------|
| `--port` | `-p` | Número da porta | 3000 |
| `--model` | `-m` | Modelo de LLM | gpt-4 |
| `--host` | `-h` | Endereço do host | localhost |

**Exemplos**:

```bash
# Serve on default port
idiomark serve profile.idiomark.json

# Custom port and model
idiomark serve profile.idiomark.json --port 8080 --model claude-3-5-sonnet
```

#### `idiomark info`

Exibe informações sobre um arquivo Idiomark.

```bash
idiomark info <file>
```

**Exemplo**:

```bash
idiomark info profile.idiomark.json
# Output:
# ID: idiomark_abc123...
# Version: 1.0.0
# Created: 2025-02-11T10:00:00Z
# Sample Size: 500
# Sources: github, twitter
# Confidence: 0.87
```

#### `idiomark adapter`

Gerencia adapters.

```bash
idiomark adapter <command> [options]
```

**Comandos**:

- `create` - Cria um novo adapter
- `validate` - Valida um adapter
- `test` - Testa um adapter
- `list` - Lista os adapters disponíveis
- `info` - Mostra informações do adapter

**Exemplos**:

```bash
# List adapters
idiomark adapter list

# Create new adapter
idiomark adapter create reddit --template rest --auth oauth2

# Validate adapter
idiomark adapter validate ./my-adapter

# Test adapter
idiomark adapter test ./my-adapter --auth token=xxx
```

### Variáveis de ambiente

```bash
# LLM Provider Keys
export ANTHROPIC_API_KEY="sk-ant-..."
export OPENAI_API_KEY="sk-..."

# Platform Keys
export GITHUB_TOKEN="ghp_..."
export TWITTER_BEARER_TOKEN="AAAAA..."
export REDDIT_CLIENT_ID="..."
export REDDIT_CLIENT_SECRET="..."

# Idiomark Configuration
export Idiomark_CACHE_DIR="~/.idiomark/cache"
export Idiomark_LOG_LEVEL="debug"
```

---

## API web {#web-api}

Endpoints HTTP para aplicações web.

### URL base

```
https://api.idiomark.org/v1
```

### Autenticação

Todos os endpoints exigem autenticação por token Bearer:

```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  https://api.idiomark.org/v1/extract
```

### Endpoints

#### POST /extract

Inicia um trabalho de extração.

```bash
POST /v1/extract
```

**Corpo da requisição**:

```json
{
  "sources": ["github", "twitter"],
  "sampleSize": 500,
  "auth": {
    "github": { "token": "ghp_xxx" },
    "twitter": { "bearerToken": "AAAAA..." }
  },
  "startDate": "2025-01-01T00:00:00Z",
  "endDate": "2025-02-01T00:00:00Z"
}
```

**Resposta**:

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "estimatedTime": 45
}
```

#### GET /extract/:jobId

Obtém o status do trabalho de extração.

```bash
GET /v1/extract/:jobId
```

**Resposta (em processamento)**:

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "progress": 0.6,
  "currentStep": "Analyzing content...",
  " ETA": 18
}
```

**Resposta (concluído)**:

```json
{
  "jobId": "job_abc123...",
  "status": "complete",
  "result": {
    "file": { /* IdiomarkFile */ },
    "confidence": 0.87
  }
}
```

#### POST /analyze

Analisa texto diretamente.

```bash
POST /v1/analyze
```

**Corpo da requisição**:

```json
{
  "texts": ["Sample text 1", "Sample text 2"],
  "provider": "anthropic",
  "model": "claude-3-5-sonnet-20241022"
}
```

**Resposta**:

```json
{
  "personality": { /* Personality */ },
  "confidence": 0.85,
  "metadata": {
    "samplesAnalyzed": 2,
    "totalWords": 15,
    "provider": "anthropic",
    "model": "claude-3-5-sonnet-20241022"
  }
}
```

#### POST /validate

Valida um arquivo Idiomark.

```bash
POST /v1/validate
```

**Corpo da requisição**:

```json
{
  "file": { /* IdiomarkFile */ },
  "strict": true
}
```

**Resposta**:

```json
{
  "valid": true,
  "version": "1.0.0",
  "id": "idiomark_abc123...",
  "created": "2025-02-11T10:00:00Z",
  "sources": ["github"],
  "errors": []
}
```

#### GET /adapters

Lista os adapters disponíveis.

```bash
GET /v1/adapters
```

**Resposta**:

```json
{
  "adapters": [
    {
      "name": "github",
      "version": "1.0.0",
      "status": "stable",
      "category": "development",
      "platform": "github.com"
    }
  ]
}
```

#### GET /adapters/:name

Obtém informações de um adapter.

```bash
GET /v1/adapters/:name
```

**Resposta**:

```json
{
  "name": "github",
  "version": "1.0.0",
  "package": "@idiomark/adapter-github",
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
  "category": "development",
  "tags": ["git", "code", "development"]
}
```

### Respostas de erro

Todos os endpoints retornam respostas de erro consistentes:

```json
{
  "error": {
    "code": "INVALID_AUTH",
    "message": "Invalid authentication credentials",
    "details": {}
  }
}
```

**Códigos de erro**:

| Código | Descrição |
|------|-------------|
| `INVALID_AUTH` | Autenticação inválida ou ausente |
| `RATE_LIMITED` | Limite de taxa excedido |
| `INVALID_REQUEST` | Parâmetros de requisição inválidos |
| `PLATFORM_ERROR` | Erro na API da plataforma |
| `EXTRACTION_FAILED` | Falha na extração |
| `VALIDATION_ERROR` | Falha na validação |

---

## Definições de tipos {#type-definitions}

### IdiomarkFile

Arquivo completo de perfil de personalidade.

```typescript
interface IdiomarkFile {
  idiomark: string;              // Version (semver)
  id: string;               // Unique identifier (idiomark_*)
  created: string;           // ISO timestamp
  updated: string;           // ISO timestamp
  metadata: IdiomarkMetadata;
  personality: Personality;
  signature?: string;         // Digital signature
}
```

### IdiomarkMetadata

Metadados sobre o perfil.

```typescript
interface IdiomarkMetadata {
  entity: {
    name?: string;
    type: 'human' | 'brand' | 'bot' | 'fictional';
    sources: string[];
  };
  extraction: {
    date: string;
    sample_size: number;
    timeframe: {
      from: string;
      to: string;
    };
  };
  validator?: string;
}
```

### Personality

Análise central de personalidade.

```typescript
interface Personality {
  voice: Voice;
  patterns: Patterns;
  domains: Domain[];
  values: Value[];
  knowledge: Knowledge;
}
```

### Voice

Características de voz.

```typescript
interface Voice {
  tone: {
    primary: string;
    secondary?: string;
    confidence: number;      // 0.0 - 1.0
  };
  formality: number;         // 0.0 - 1.0
  humor: number;            // 0.0 - 1.0
  sarcasm: number;          // 0.0 - 1.0
  enthusiasm: number;       // 0.0 - 1.0
  directness: number;        // 0.0 - 1.0
}
```

### Patterns

Padrões de comunicação.

```typescript
interface Patterns {
  sentence_length: {
    mean: number;
    stddev: number;
  };
  paragraph_length?: {
    mean: number;
    stddev: number;
  };
  emoji_usage: {
    frequency: 'none' | 'low' | 'medium' | 'high';
    top_emojis: string[];
    position?: 'start' | 'end' | 'mixed';
  };
  punctuation: {
    exclamation_frequency: number;
    question_frequency: number;
    ellipsis_usage: 'none' | 'low' | 'medium' | 'high';
  };
  capitalization?: {
    all_caps_frequency: number;
    random_caps: boolean;
  };
}
```

### Domain

Expertise em domínios.

```typescript
interface Domain {
  name: string;
  confidence: number;       // 0.0 - 1.0
  evidence?: string[];      // Supporting quotes
}
```

### Value

Valores e crenças.

```typescript
interface Value {
  name: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;       // 0.0 - 1.0
}
```

### Knowledge

Conhecimento e tópicos.

```typescript
interface Knowledge {
  frequent_terms: string[];
  mentions: {
    people?: string[];
    projects?: string[];
    organizations?: string[];
  };
  topics: {
    primary: string[];
    secondary?: string[];
  };
}
```

---

## Exemplos {#examples}

### Fluxo de trabalho completo

```typescript
import {
  IdiomarkExtractor,
  extractFromTextString,
  analyzeText
} from '@idiomark/core';

// 1. Extract from platforms
const extractor = new IdiomarkExtractor({
  sources: ['github', 'twitter'],
  sampleSize: 500,
  auth: {
    github: { token: process.env.GITHUB_TOKEN },
    twitter: { bearerToken: process.env.TWITTER_TOKEN }
  }
}, {
  provider: 'anthropic',
  cache: true
});

const result = await extractor.extract();

// 2. Save result
await result.save('./profiles');

// 3. Use personality
console.log(result.personality.voice.tone.primary);
console.log(result.personality.domains);

// 4. Quick analysis from text
const quickResult = await extractFromTextString(
  'I love building open source software!'
);

// 5. Direct analysis
const analysis = await analyzeText([
  'Text sample 1',
  'Text sample 2'
]);
```

### Adapter customizado

```typescript
import { BaseAdapter, AdapterConfig } from '@idiomark/core';

class MyPlatformAdapter extends BaseAdapter {
  constructor(config: AdapterConfig) {
    super(config);
  }

  protected async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    // Fetch from your platform
    const response = await fetch('https://api.myplatform.com/posts', {
      headers: this.getAuthHeaders()
    });

    const data = await response.json();

    return data.posts.map(post => ({
      id: post.id,
      type: 'post',
      text: post.content,
      created_at: post.created_at,
      author: {
        id: post.author.id,
        username: post.author.username,
        name: post.author.name
      }
    }));
  }

  protected normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: 'myplatform',
      type: 'post',
      text: raw.text,
      timestamp: raw.created_at,
      author: raw.author,
      raw
    };
  }
}

// Use the adapter
const adapter = new MyPlatformAdapter({
  name: 'myplatform',
  auth: { apiKey: 'xxx' }
});

const content = await adapter.extract({ limit: 100 });
```

---

**Para mais informações, consulte:**

- [Padrões de Engenharia](./standards.md)
- [Registros de Decisões de Arquitetura](./adr.md)
- [Runbook de Operações](./operations.md)
- [Onboarding de Desenvolvedores](./onboarding.md)
