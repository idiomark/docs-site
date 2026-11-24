# Idiomark - Documentación de la API

> **Versión**: 1.0.0
> **Última actualización**: 2026-02-11
> **Mantenedor**: Equipo Central de Ingeniería

## Tabla de contenidos

1. [Descripción general](#overview)
2. [API central](#core-api)
3. [API de adaptadores](#adapter-api)
4. [API de CLI](#cli-api)
5. [API web](#web-api)
6. [Definiciones de tipos](#type-definitions)
7. [Ejemplos](#examples)

---

## Descripción general {#overview}

Idiomark expone tres APIs principales:

1. **API de la librería central** - Librería TypeScript/JavaScript para acceso programático
2. **API de adaptadores** - Interfaz de adaptadores de plataforma para extender el soporte
3. **API de CLI** - Interfaz de línea de comandos para uso en terminal
4. **API web** - Endpoints HTTP para aplicaciones web

### URL base

- **Producción**: `https://api.idiomark.org`
- **Staging**: `https://staging-api.idiomark.org`
- **Desarrollo**: `http://localhost:3000`

### Autenticación

La mayoría de los endpoints requieren autenticación:

```bash
# Bearer token authentication
curl -H "Authorization: Bearer YOUR_TOKEN" https://api.idiomark.org/v1/extract

# API key in query string (not recommended for production)
curl https://api.idiomark.org/v1/extract?apiKey=YOUR_TOKEN
```

---

## API central {#core-api}

La librería central (`@idiomark/core`) proporciona la funcionalidad principal de extracción y análisis.

### Instalación

```bash
npm install @idiomark/core
pnpm add @idiomark/core
yarn add @idiomark/core
```

### IdiomarkExtractor

Clase principal para extraer personalidad de las plataformas.

#### Constructor

```typescript
import { IdiomarkExtractor } from '@idiomark/core';

const extractor = new IdiomarkExtractor(
  options: ExtractionOptions,
  analysisOptions?: AnalysisOptions
);
```

**Parámetros**:

| Parámetro | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `options` | `ExtractionOptions` | Sí | Configuración de extracción |
| `analysisOptions` | `AnalysisOptions` | No | Configuración del análisis con LLM |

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

Método principal de extracción: obtiene datos de las plataformas y los analiza.

```typescript
async extract(): Promise<IdiomarkResult>
```

**Devuelve**: `IdiomarkResult` que contiene el perfil de personalidad y los metadatos.

**Ejemplo**:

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

**Gestión de errores**:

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

Extraer personalidad de contenido pre-normalizado.

```typescript
async extractFromContent(content: NormalizedContent[]): Promise<IdiomarkResult>
```

**Parámetros**:

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `content` | `NormalizedContent[]` | Elementos de contenido pre-normalizados |

**Ejemplo**:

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

Extraer personalidad de cadenas de texto sin procesar.

```typescript
async extractFromText(
  texts: string[],
  metadata?: {
    platform?: string;
    timestamps?: string[];
  }
): Promise<IdiomarkResult>
```

**Ejemplo**:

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

Clase de nivel más bajo para analizar texto directamente.

#### Constructor

```typescript
import { PersonalityAnalyzer } from '@idiomark/core';

const analyzer = new PersonalityAnalyzer(options?: AnalysisOptions);
```

#### Métodos

##### `analyze()`

Analiza muestras de texto para extraer la personalidad.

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

**Ejemplo**:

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

Refina una personalidad existente con contexto adicional.

```typescript
async refine(
  currentPersonality: Personality,
  additionalContext: string
): Promise<Personality>
```

**Ejemplo**:

```typescript
const refined = await analyzer.refine(
  result.personality,
  'User recently became very interested in AI and machine learning.'
);
```

##### `validate()`

Valida la calidad de un análisis.

```typescript
async validate(personality: Personality): Promise<{
  valid: boolean;
  issues: string[];
  confidence: number;
  recommendations: string[];
}>
```

**Ejemplo**:

```typescript
const validation = await analyzer.validate(result.personality);

if (!validation.valid) {
  console.error('Issues:', validation.issues);
}
console.log('Recommendations:', validation.recommendations);
```

##### `clearCache()`

Vacía la caché interna de análisis.

```typescript
clearCache(): void
```

### Funciones de conveniencia

#### `extractFromTextString()`

Extraer desde una única cadena de texto.

```typescript
import { extractFromTextString } from '@idiomark/core';

const result = await extractFromTextString(
  'This is a sample text to analyze.',
  { verbose: true }
);
```

#### `extractFromTextStrings()`

Extraer desde varias cadenas de texto.

```typescript
import { extractFromTextStrings } from '@idiomark/core';

const result = await extractFromTextStrings(
  ['Text 1', 'Text 2', 'Text 3'],
  { timestamps: ['2025-01-01', '2025-01-02', '2025-01-03'] }
);
```

#### `extractFromPlatforms()`

Extraer de varias plataformas con configuración automática.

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

Utilidad de análisis de texto directo.

```typescript
import { analyzeText } from '@idiomark/core';

// Single text
const result1 = await analyzeText('Sample text to analyze');

// Multiple texts
const result2 = await analyzeText(['Text 1', 'Text 2']);
```

#### Utilidades de plataformas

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

## API de adaptadores {#adapter-api}

Los adaptadores de plataforma extienden la clase `BaseAdapter` para proporcionar funcionalidad específica de cada plataforma.

### BaseAdapter

Clase base abstracta que proporciona infraestructura común.

### Métodos abstractos (implementación obligatoria)

#### `fetchContent()`

Obtiene contenido sin procesar de la plataforma.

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

**Ejemplo**:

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

Transforma el contenido sin procesar al formato normalizado.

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

**Ejemplo**:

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

### Métodos de alto nivel (integrados)

#### `extract()`

Pipeline de extracción completo con caché, limitación de tasa y reintentos.

```typescript
async extract(options: FetchOptions): Promise<NormalizedContent[]>
```

**Pipeline**:

1. Validar la autenticación
2. Comprobar la caché
3. Limitar la tasa (throttle)
4. Obtener con reintentos
5. Normalizar
6. Cachear el resultado
7. Emitir el evento de finalización

**Uso**: llama a este método en lugar de `fetchContent()` para obtener toda la infraestructura automáticamente.

#### `authenticate()`

Verifica las credenciales de autenticación.

```typescript
async authenticate(): Promise<boolean>
```

#### `healthCheck()`

Comprueba el estado de salud del adaptador.

```typescript
async healthCheck(): Promise<{
  healthy: boolean;
  latency?: number;
  error?: string;
}>
```

#### `getMetrics()`

Obtiene las métricas de rendimiento del adaptador.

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

Reinicia el estado del adaptador (vacía cachés y contadores).

```typescript
async reset(): Promise<void>
```

#### `dispose()`

Libera los recursos (cierra conexiones, etc.).

```typescript
async dispose(): Promise<void>
```

### Configuración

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

Los adaptadores emiten eventos durante su operación:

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

## API de CLI {#cli-api}

Interfaz de línea de comandos para uso en terminal.

### Instalación

```bash
npm install -g @idiomark/cli
pnpm add -g @idiomark/cli
```

### Comandos

#### `idiomark extract`

Extrae la personalidad de las plataformas.

```bash
idiomark extract [options]
```

**Opciones**:

| Opción | Corta | Descripción | Por defecto |
|--------|--------|-------------|----------|
| `--github` | `-g` | Incluir GitHub | false |
| `--twitter` | `-t` | Incluir Twitter | false |
| `--reddit` | `-r` | Incluir Reddit | false |
| `--sample-size` | `-n` | Número de elementos | 100 |
| `--output` | `-o` | Directorio de salida | `./idiomark-output` |
| `--verbose` | `-v` | Registro detallado | false |
| `--start-date` | | Fecha de inicio | - |
| `--end-date` | | Fecha de fin | - |

**Ejemplos**:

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

Valida un archivo Idiomark.

```bash
idiomark validate <file> [options]
```

**Opciones**:

| Opción | Corta | Descripción |
|--------|--------|-------------|
| `--strict` | `-s` | Activar la validación estricta |
| `--format` | `-f` | Formato de salida (json, text) |

**Ejemplos**:

```bash
# Validate file
idiomark validate profile.idiomark.json

# Strict validation with JSON output
idiomark validate profile.idiomark.json --strict --format json
```

**Códigos de salida**:

- `0` - Válido
- `1` - Inválido
- `2` - Error

#### `idiomark serve`

Sirve un archivo Idiomark vía HTTP para inferencia.

```bash
idiomark serve <file> [options]
```

**Opciones**:

| Opción | Corta | Descripción | Por defecto |
|--------|--------|-------------|----------|
| `--port` | `-p` | Número de puerto | 3000 |
| `--model` | `-m` | Modelo LLM | gpt-4 |
| `--host` | `-h` | Dirección del host | localhost |

**Ejemplos**:

```bash
# Serve on default port
idiomark serve profile.idiomark.json

# Custom port and model
idiomark serve profile.idiomark.json --port 8080 --model claude-3-5-sonnet
```

#### `idiomark info`

Muestra información sobre un archivo Idiomark.

```bash
idiomark info <file>
```

**Ejemplo**:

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

Gestiona los adaptadores.

```bash
idiomark adapter <command> [options]
```

**Comandos**:

- `create` - Crear un adaptador nuevo
- `validate` - Validar un adaptador
- `test` - Probar un adaptador
- `list` - Listar los adaptadores disponibles
- `info` - Mostrar información del adaptador

**Ejemplos**:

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

### Variables de entorno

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

Endpoints HTTP para aplicaciones web.

### URL base

```
https://api.idiomark.org/v1
```

### Autenticación

Todos los endpoints requieren autenticación por token Bearer:

```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  https://api.idiomark.org/v1/extract
```

### Endpoints

#### POST /extract

Inicia un trabajo de extracción.

```bash
POST /v1/extract
```

**Cuerpo de la petición**:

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

**Respuesta**:

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "estimatedTime": 45
}
```

#### GET /extract/:jobId

Obtiene el estado del trabajo de extracción.

```bash
GET /v1/extract/:jobId
```

**Respuesta (procesando)**:

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "progress": 0.6,
  "currentStep": "Analyzing content...",
  " ETA": 18
}
```

**Respuesta (completado)**:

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

Analiza texto directamente.

```bash
POST /v1/analyze
```

**Cuerpo de la petición**:

```json
{
  "texts": ["Sample text 1", "Sample text 2"],
  "provider": "anthropic",
  "model": "claude-3-5-sonnet-20241022"
}
```

**Respuesta**:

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

Valida un archivo Idiomark.

```bash
POST /v1/validate
```

**Cuerpo de la petición**:

```json
{
  "file": { /* IdiomarkFile */ },
  "strict": true
}
```

**Respuesta**:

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

Lista los adaptadores disponibles.

```bash
GET /v1/adapters
```

**Respuesta**:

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

Obtiene información de un adaptador.

```bash
GET /v1/adapters/:name
```

**Respuesta**:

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

### Respuestas de error

Todos los endpoints devuelven respuestas de error consistentes:

```json
{
  "error": {
    "code": "INVALID_AUTH",
    "message": "Invalid authentication credentials",
    "details": {}
  }
}
```

**Códigos de error**:

| Código | Descripción |
|------|-------------|
| `INVALID_AUTH` | Autenticación inválida o ausente |
| `RATE_LIMITED` | Límite de tasa excedido |
| `INVALID_REQUEST` | Parámetros de la petición inválidos |
| `PLATFORM_ERROR` | Error de la API de la plataforma |
| `EXTRACTION_FAILED` | Falló la extracción |
| `VALIDATION_ERROR` | Falló la validación |

---

## Definiciones de tipos {#type-definitions}

### IdiomarkFile

Archivo completo de perfil de personalidad.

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

Metadatos sobre el perfil.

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

Análisis central de la personalidad.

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

Características de la voz.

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

Patrones de comunicación.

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

Área de experiencia.

```typescript
interface Domain {
  name: string;
  confidence: number;       // 0.0 - 1.0
  evidence?: string[];      // Supporting quotes
}
```

### Value

Valores y creencias.

```typescript
interface Value {
  name: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;       // 0.0 - 1.0
}
```

### Knowledge

Conocimientos y temas.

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

## Ejemplos {#examples}

### Flujo de trabajo completo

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

### Adaptador personalizado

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

**Para más información, consulta:**

- [Estándares de ingeniería](./standards.md)
- [Architecture Decision Records](./adr.md)
- [Manual de operaciones](./operations.md)
- [Onboarding de desarrolladores](./onboarding.md)
