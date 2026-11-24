# Idiomark – API-Dokumentation

> **Version**: 1.0.0
> **Last Updated**: 2026-02-11
> **Maintainer**: Core Engineering Team

## Inhaltsverzeichnis

1. [Überblick](#overview)
2. [Core-API](#core-api)
3. [Adapter-API](#adapter-api)
4. [CLI-API](#cli-api)
5. [Web-API](#web-api)
6. [Typdefinitionen](#type-definitions)
7. [Beispiele](#examples)

---

## Überblick {#overview}

Idiomark stellt drei primäre APIs bereit:

1. **Core-Bibliotheks-API** – TypeScript/JavaScript-Bibliothek für programmatischen Zugriff
2. **Adapter-API** – Plattform-Adapter-Interface zur Erweiterung der Unterstützung
3. **CLI-API** – Kommandozeilen-Interface für die Terminal-Nutzung
4. **Web-API** – HTTP-Endpunkte für Webanwendungen

### Basis-URL

- **Produktion**: `https://api.idiomark.org`
- **Staging**: `https://staging-api.idiomark.org`
- **Entwicklung**: `http://localhost:3000`

### Authentifizierung

Die meisten Endpunkte erfordern Authentifizierung:

```bash
# Bearer token authentication
curl -H "Authorization: Bearer YOUR_TOKEN" https://api.idiomark.org/v1/extract

# API key in query string (not recommended for production)
curl https://api.idiomark.org/v1/extract?apiKey=YOUR_TOKEN
```

---

## Core-API {#core-api}

Die Core-Bibliothek (`@idiomark/core`) stellt die Hauptfunktionen für Extraktion und Analyse bereit.

### Installation

```bash
npm install @idiomark/core
pnpm add @idiomark/core
yarn add @idiomark/core
```

### IdiomarkExtractor

Hauptklasse zum Extrahieren der Persönlichkeit von Plattformen.

#### Konstruktor

```typescript
import { IdiomarkExtractor } from '@idiomark/core';

const extractor = new IdiomarkExtractor(
  options: ExtractionOptions,
  analysisOptions?: AnalysisOptions
);
```

**Parameter**:

| Parameter | Typ | Erforderlich | Beschreibung |
|-----------|------|-----------|-------------|
| `options` | `ExtractionOptions` | Ja | Extraktionskonfiguration |
| `analysisOptions` | `AnalysisOptions` | Nein | LLM-Analysekonfiguration |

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

#### Methoden

##### `extract()`

Hauptextraktionsmethode – ruft Daten von Plattformen ab und analysiert sie.

```typescript
async extract(): Promise<IdiomarkResult>
```

**Rückgabe**: `IdiomarkResult` mit dem Persönlichkeitsprofil und Metadaten.

**Beispiel**:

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

**Fehlerbehandlung**:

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

Persönlichkeit aus vornormalisierten Inhalten extrahieren.

```typescript
async extractFromContent(content: NormalizedContent[]): Promise<IdiomarkResult>
```

**Parameter**:

| Parameter | Typ | Beschreibung |
|-----------|------|-------------|
| `content` | `NormalizedContent[]` | Vornormalisierte Inhaltselemente |

**Beispiel**:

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

Persönlichkeit aus rohen Textstrings extrahieren.

```typescript
async extractFromText(
  texts: string[],
  metadata?: {
    platform?: string;
    timestamps?: string[];
  }
): Promise<IdiomarkResult>
```

**Beispiel**:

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

Klasse auf niedrigerer Ebene zur direkten Textanalyse.

#### Konstruktor

```typescript
import { PersonalityAnalyzer } from '@idiomark/core';

const analyzer = new PersonalityAnalyzer(options?: AnalysisOptions);
```

#### Methoden

##### `analyze()`

Textproben analysieren, um die Persönlichkeit zu extrahieren.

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

**Beispiel**:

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

Ein bestehendes Persönlichkeitsprofil mit zusätzlichem Kontext verfeinern.

```typescript
async refine(
  currentPersonality: Personality,
  additionalContext: string
): Promise<Personality>
```

**Beispiel**:

```typescript
const refined = await analyzer.refine(
  result.personality,
  'User recently became very interested in AI and machine learning.'
);
```

##### `validate()`

Eine Analyse auf Qualität prüfen.

```typescript
async validate(personality: Personality): Promise<{
  valid: boolean;
  issues: string[];
  confidence: number;
  recommendations: string[];
}>
```

**Beispiel**:

```typescript
const validation = await analyzer.validate(result.personality);

if (!validation.valid) {
  console.error('Issues:', validation.issues);
}
console.log('Recommendations:', validation.recommendations);
```

##### `clearCache()`

Den internen Analyse-Cache leeren.

```typescript
clearCache(): void
```

### Hilfsfunktionen

#### `extractFromTextString()`

Aus einem einzelnen Textstring extrahieren.

```typescript
import { extractFromTextString } from '@idiomark/core';

const result = await extractFromTextString(
  'This is a sample text to analyze.',
  { verbose: true }
);
```

#### `extractFromTextStrings()`

Aus mehreren Textstrings extrahieren.

```typescript
import { extractFromTextStrings } from '@idiomark/core';

const result = await extractFromTextStrings(
  ['Text 1', 'Text 2', 'Text 3'],
  { timestamps: ['2025-01-01', '2025-01-02', '2025-01-03'] }
);
```

#### `extractFromPlatforms()`

Von mehreren Plattformen mit Auto-Konfiguration extrahieren.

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

Direktes Textanalysewerkzeug.

```typescript
import { analyzeText } from '@idiomark/core';

// Single text
const result1 = await analyzeText('Sample text to analyze');

// Multiple texts
const result2 = await analyzeText(['Text 1', 'Text 2']);
```

#### Plattform-Hilfsfunktionen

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

## Adapter-API {#adapter-api}

Plattform-Adapter erweitern die Klasse `BaseAdapter`, um plattformspezifische Funktionalität bereitzustellen.

### BaseAdapter

Abstrakte Basisklasse, die gemeinsame Infrastruktur bereitstellt.

### Abstrakte Methoden (müssen implementiert werden)

#### `fetchContent()`

Rohinhalte von der Plattform abrufen.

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

**Beispiel**:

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

Rohinhalte in das normalisierte Format transformieren.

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

**Beispiel**:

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

### Methoden auf hoher Ebene (integriert)

#### `extract()`

Vollständige Extraktionspipeline mit Caching, Rate Limiting und Retry.

```typescript
async extract(options: FetchOptions): Promise<NormalizedContent[]>
```

**Pipeline**:

1. Authentifizierung validieren
2. Cache prüfen
3. Rate Limit (Drosselung)
4. Abrufen mit Retry
5. Normalisieren
6. Ergebnis cachen
7. Abschlussereignis ausgeben

**Verwendung**: Diese Methode statt `fetchContent()` aufrufen, um die gesamte Infrastruktur automatisch zu erhalten.

#### `authenticate()`

Authentifizierungsdaten verifizieren.

```typescript
async authenticate(): Promise<boolean>
```

#### `healthCheck()`

Den Zustand des Adapters prüfen.

```typescript
async healthCheck(): Promise<{
  healthy: boolean;
  latency?: number;
  error?: string;
}>
```

#### `getMetrics()`

Performance-Metriken des Adapters abrufen.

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

Adapterzustand zurücksetzen (Caches und Zähler leeren).

```typescript
async reset(): Promise<void>
```

#### `dispose()`

Ressourcen freigeben (Verbindungen schließen usw.).

```typescript
async dispose(): Promise<void>
```

### Konfiguration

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

Adapter geben während des Betriebs Ereignisse aus:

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

## CLI-API {#cli-api}

Kommandozeilen-Interface für die Terminal-Nutzung.

### Installation

```bash
npm install -g @idiomark/cli
pnpm add -g @idiomark/cli
```

### Befehle

#### `idiomark extract`

Persönlichkeit von Plattformen extrahieren.

```bash
idiomark extract [options]
```

**Optionen**:

| Option | Kurz | Beschreibung | Standard |
|--------|--------|-------------|----------|
| `--github` | `-g` | GitHub einschließen | false |
| `--twitter` | `-t` | Twitter einschließen | false |
| `--reddit` | `-r` | Reddit einschließen | false |
| `--sample-size` | `-n` | Anzahl der Elemente | 100 |
| `--output` | `-o` | Ausgabeverzeichnis | `./idiomark-output` |
| `--verbose` | `-v` | Ausführliches Logging | false |
| `--start-date` | | Startdatum | - |
| `--end-date` | | Enddatum | - |

**Beispiele**:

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

Eine Idiomark-Datei validieren.

```bash
idiomark validate <file> [options]
```

**Optionen**:

| Option | Kurz | Beschreibung |
|--------|--------|-------------|
| `--strict` | `-s` | Strikte Validierung aktivieren |
| `--format` | `-f` | Ausgabeformat (json, text) |

**Beispiele**:

```bash
# Validate file
idiomark validate profile.idiomark.json

# Strict validation with JSON output
idiomark validate profile.idiomark.json --strict --format json
```

**Exit-Codes**:

- `0` – Gültig
- `1` – Ungültig
- `2` – Fehler

#### `idiomark serve`

Eine Idiomark-Datei per HTTP für Inferenz bereitstellen.

```bash
idiomark serve <file> [options]
```

**Optionen**:

| Option | Kurz | Beschreibung | Standard |
|--------|--------|-------------|----------|
| `--port` | `-p` | Portnummer | 3000 |
| `--model` | `-m` | LLM-Modell | gpt-4 |
| `--host` | `-h` | Hostadresse | localhost |

**Beispiele**:

```bash
# Serve on default port
idiomark serve profile.idiomark.json

# Custom port and model
idiomark serve profile.idiomark.json --port 8080 --model claude-3-5-sonnet
```

#### `idiomark info`

Informationen über eine Idiomark-Datei anzeigen.

```bash
idiomark info <file>
```

**Beispiel**:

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

Adapter verwalten.

```bash
idiomark adapter <command> [options]
```

**Befehle**:

- `create` – Einen neuen Adapter erstellen
- `validate` – Einen Adapter validieren
- `test` – Einen Adapter testen
- `list` – Verfügbare Adapter auflisten
- `info` – Adapterinformationen anzeigen

**Beispiele**:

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

### Umgebungsvariablen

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

## Web-API {#web-api}

HTTP-Endpunkte für Webanwendungen.

### Basis-URL

```
https://api.idiomark.org/v1
```

### Authentifizierung

Alle Endpunkte erfordern Bearer-Token-Authentifizierung:

```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  https://api.idiomark.org/v1/extract
```

### Endpunkte

#### POST /extract

Einen Extraktionsjob starten.

```bash
POST /v1/extract
```

**Request-Body**:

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

**Antwort**:

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "estimatedTime": 45
}
```

#### GET /extract/:jobId

Den Status eines Extraktionsjobs abrufen.

```bash
GET /v1/extract/:jobId
```

**Antwort (in Bearbeitung)**:

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "progress": 0.6,
  "currentStep": "Analyzing content...",
  " ETA": 18
}
```

**Antwort (abgeschlossen)**:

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

Text direkt analysieren.

```bash
POST /v1/analyze
```

**Request-Body**:

```json
{
  "texts": ["Sample text 1", "Sample text 2"],
  "provider": "anthropic",
  "model": "claude-3-5-sonnet-20241022"
}
```

**Antwort**:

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

Eine Idiomark-Datei validieren.

```bash
POST /v1/validate
```

**Request-Body**:

```json
{
  "file": { /* IdiomarkFile */ },
  "strict": true
}
```

**Antwort**:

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

Verfügbare Adapter auflisten.

```bash
GET /v1/adapters
```

**Antwort**:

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

Adapterinformationen abrufen.

```bash
GET /v1/adapters/:name
```

**Antwort**:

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

### Fehlerantworten

Alle Endpunkte liefern konsistente Fehlerantworten:

```json
{
  "error": {
    "code": "INVALID_AUTH",
    "message": "Invalid authentication credentials",
    "details": {}
  }
}
```

**Fehlercodes**:

| Code | Beschreibung |
|------|-------------|
| `INVALID_AUTH` | Ungültige oder fehlende Authentifizierung |
| `RATE_LIMITED` | Rate-Limit überschritten |
| `INVALID_REQUEST` | Ungültige Anfrageparameter |
| `PLATFORM_ERROR` | Plattform-API-Fehler |
| `EXTRACTION_FAILED` | Extraktion fehlgeschlagen |
| `VALIDATION_ERROR` | Validierung fehlgeschlagen |

---

## Typdefinitionen {#type-definitions}

### IdiomarkFile

Vollständige Persönlichkeitsprofildatei.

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

Metadaten zum Profil.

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

Zentrale Persönlichkeitsanalyse.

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

Stimmeigenschaften.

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

Kommunikationsmuster.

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

Fachgebietsexpertise.

```typescript
interface Domain {
  name: string;
  confidence: number;       // 0.0 - 1.0
  evidence?: string[];      // Supporting quotes
}
```

### Value

Werte und Überzeugungen.

```typescript
interface Value {
  name: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;       // 0.0 - 1.0
}
```

### Knowledge

Wissen und Themen.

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

## Beispiele {#examples}

### Vollständiger Workflow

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

### Benutzerdefinierter Adapter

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

**Weitere Informationen:**

- [Engineering-Standards](./standards.md)
- [Architecture Decision Records](./adr.md)
- [Operations-Runbook](./operations.md)
- [Developer-Onboarding](./onboarding.md)
