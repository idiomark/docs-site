# Idiomark - Documentation API

> **Version** : 1.0.0
> **Dernière mise à jour** : 11/02/2026
> **Mainteneur** : Core Engineering Team

## Table des matières

1. [Vue d'ensemble](#overview)
2. [API Core](#core-api)
3. [API Adapter](#adapter-api)
4. [API CLI](#cli-api)
5. [API Web](#web-api)
6. [Définitions de types](#type-definitions)
7. [Exemples](#examples)

---

## Vue d'ensemble {#overview}

Idiomark expose trois API principales :

1. **API de la bibliothèque Core** - Bibliothèque TypeScript/JavaScript pour un accès programmatique
2. **API Adapter** - Interface d'adapter de plateforme pour étendre le support
3. **API CLI** - Interface en ligne de commande pour l'usage en terminal
4. **API Web** - Points de terminaison HTTP pour les applications web

### URL de base

- **Production** : `https://api.idiomark.org`
- **Staging** : `https://staging-api.idiomark.org`
- **Développement** : `http://localhost:3000`

### Authentification

La plupart des points de terminaison requièrent une authentification :

```bash
# Bearer token authentication
curl -H "Authorization: Bearer YOUR_TOKEN" https://api.idiomark.org/v1/extract

# API key in query string (not recommended for production)
curl https://api.idiomark.org/v1/extract?apiKey=YOUR_TOKEN
```

---

## API Core {#core-api}

La bibliothèque core (`@idiomark/core`) fournit les fonctionnalités principales d'extraction et d'analyse.

### Installation

```bash
npm install @idiomark/core
pnpm add @idiomark/core
yarn add @idiomark/core
```

### IdiomarkExtractor

Classe principale pour extraire la personnalité des plateformes.

#### Constructeur

```typescript
import { IdiomarkExtractor } from '@idiomark/core';

const extractor = new IdiomarkExtractor(
  options: ExtractionOptions,
  analysisOptions?: AnalysisOptions
);
```

**Paramètres** :

| Paramètre | Type | Requis | Description |
|-----------|------|-----------|-------------|
| `options` | `ExtractionOptions` | Oui | Configuration d'extraction |
| `analysisOptions` | `AnalysisOptions` | Non | Configuration de l'analyse LLM |

**ExtractionOptions** :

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

**AnalysisOptions** :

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

#### Méthodes

##### `extract()`

Méthode d'extraction principale - récupère depuis les plateformes et analyse.

```typescript
async extract(): Promise<IdiomarkResult>
```

**Retourne** : `IdiomarkResult` contenant le profil de personnalité et les métadonnées.

**Exemple** :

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

**Gestion des erreurs** :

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

Extraire la personnalité à partir de contenu pré-normalisé.

```typescript
async extractFromContent(content: NormalizedContent[]): Promise<IdiomarkResult>
```

**Paramètres** :

| Paramètre | Type | Description |
|-----------|------|-------------|
| `content` | `NormalizedContent[]` | Éléments de contenu pré-normalisés |

**Exemple** :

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

Extraire la personnalité à partir de chaînes de texte brutes.

```typescript
async extractFromText(
  texts: string[],
  metadata?: {
    platform?: string;
    timestamps?: string[];
  }
): Promise<IdiomarkResult>
```

**Exemple** :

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

Classe de plus bas niveau pour analyser directement du texte.

#### Constructeur

```typescript
import { PersonalityAnalyzer } from '@idiomark/core';

const analyzer = new PersonalityAnalyzer(options?: AnalysisOptions);
```

#### Méthodes

##### `analyze()`

Analyser des échantillons de texte pour en extraire la personnalité.

```typescript
async analyze(samples: TextSample[]): Promise<AnalysisResult>
```

**TextSample** :

```typescript
interface TextSample {
  id: string;
  text: string;
  timestamp?: string;
  platform?: string;
}
```

**Exemple** :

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

Affiner une personnalité existante avec du contexte supplémentaire.

```typescript
async refine(
  currentPersonality: Personality,
  additionalContext: string
): Promise<Personality>
```

**Exemple** :

```typescript
const refined = await analyzer.refine(
  result.personality,
  'User recently became very interested in AI and machine learning.'
);
```

##### `validate()`

Valider une analyse pour en vérifier la qualité.

```typescript
async validate(personality: Personality): Promise<{
  valid: boolean;
  issues: string[];
  confidence: number;
  recommendations: string[];
}>
```

**Exemple** :

```typescript
const validation = await analyzer.validate(result.personality);

if (!validation.valid) {
  console.error('Issues:', validation.issues);
}
console.log('Recommendations:', validation.recommendations);
```

##### `clearCache()`

Vider le cache d'analyse interne.

```typescript
clearCache(): void
```

### Fonctions utilitaires

#### `extractFromTextString()`

Extraire à partir d'une seule chaîne de texte.

```typescript
import { extractFromTextString } from '@idiomark/core';

const result = await extractFromTextString(
  'This is a sample text to analyze.',
  { verbose: true }
);
```

#### `extractFromTextStrings()`

Extraire à partir de plusieurs chaînes de texte.

```typescript
import { extractFromTextStrings } from '@idiomark/core';

const result = await extractFromTextStrings(
  ['Text 1', 'Text 2', 'Text 3'],
  { timestamps: ['2025-01-01', '2025-01-02', '2025-01-03'] }
);
```

#### `extractFromPlatforms()`

Extraire depuis plusieurs plateformes avec configuration automatique.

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

Utilitaire d'analyse directe de texte.

```typescript
import { analyzeText } from '@idiomark/core';

// Single text
const result1 = await analyzeText('Sample text to analyze');

// Multiple texts
const result2 = await analyzeText(['Text 1', 'Text 2']);
```

#### Utilitaires de plateformes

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

## API Adapter {#adapter-api}

Les adapters de plateforme étendent la classe `BaseAdapter` pour fournir des fonctionnalités spécifiques à chaque plateforme.

### BaseAdapter

Classe de base abstraite fournissant l'infrastructure commune.

### Méthodes abstraites (à implémenter obligatoirement)

#### `fetchContent()`

Récupérer le contenu brut depuis la plateforme.

```typescript
protected abstract fetchContent(
  options: FetchOptions
): Promise<RawContent[]>
```

**FetchOptions** :

```typescript
interface FetchOptions {
  limit?: number;           // Max items to fetch
  startDate?: Date;         // Start of date range
  endDate?: Date;           // End of date range
  includeReplies?: boolean; // Include reply content
  includeReactions?: boolean; // Include reaction/like data
}
```

**RawContent** :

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

**Exemple** :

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

Transformer le contenu brut au format normalisé.

```typescript
protected abstract normalize(raw: RawContent): NormalizedContent;
```

**NormalizedContent** :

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

**Exemple** :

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

### Méthodes de haut niveau (intégrées)

#### `extract()`

Pipeline d'extraction complet avec cache, limitation de débit et retry.

```typescript
async extract(options: FetchOptions): Promise<NormalizedContent[]>
```

**Pipeline** :

1. Valider l'authentification
2. Consulter le cache
3. Limiter le débit (throttle)
4. Récupérer avec retry
5. Normaliser
6. Mettre en cache le résultat
7. Émettre l'événement de fin

**Utilisation** : appelez cette méthode plutôt que `fetchContent()` pour bénéficier automatiquement de toute l'infrastructure.

#### `authenticate()`

Vérifier les identifiants d'authentification.

```typescript
async authenticate(): Promise<boolean>
```

#### `healthCheck()`

Vérifier l'état de santé de l'adapter.

```typescript
async healthCheck(): Promise<{
  healthy: boolean;
  latency?: number;
  error?: string;
}>
```

#### `getMetrics()`

Obtenir les métriques de performance de l'adapter.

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

Réinitialiser l'état de l'adapter (vide les caches et compteurs).

```typescript
async reset(): Promise<void>
```

#### `dispose()`

Libérer les ressources (fermer les connexions, etc.).

```typescript
async dispose(): Promise<void>
```

### Configuration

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

### Émetteur d'événements

Les adapters émettent des événements pendant leur fonctionnement :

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

## API CLI {#cli-api}

Interface en ligne de commande pour l'usage en terminal.

### Installation

```bash
npm install -g @idiomark/cli
pnpm add -g @idiomark/cli
```

### Commandes

#### `idiomark extract`

Extraire la personnalité depuis les plateformes.

```bash
idiomark extract [options]
```

**Options** :

| Option | Raccourci | Description | Défaut |
|--------|--------|-------------|----------|
| `--github` | `-g` | Inclure GitHub | false |
| `--twitter` | `-t` | Inclure Twitter | false |
| `--reddit` | `-r` | Inclure Reddit | false |
| `--sample-size` | `-n` | Nombre d'éléments | 100 |
| `--output` | `-o` | Répertoire de sortie | `./idiomark-output` |
| `--verbose` | `-v` | Journalisation verbeuse | false |
| `--start-date` | | Date de début | - |
| `--end-date` | | Date de fin | - |

**Exemples** :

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

Valider un fichier Idiomark.

```bash
idiomark validate <file> [options]
```

**Options** :

| Option | Raccourci | Description |
|--------|--------|-------------|
| `--strict` | `-s` | Activer la validation stricte |
| `--format` | `-f` | Format de sortie (json, text) |

**Exemples** :

```bash
# Validate file
idiomark validate profile.idiomark.json

# Strict validation with JSON output
idiomark validate profile.idiomark.json --strict --format json
```

**Codes de sortie** :

- `0` - Valide
- `1` - Invalide
- `2` - Erreur

#### `idiomark serve`

Servir un fichier Idiomark via HTTP pour l'inférence.

```bash
idiomark serve <file> [options]
```

**Options** :

| Option | Raccourci | Description | Défaut |
|--------|--------|-------------|----------|
| `--port` | `-p` | Numéro de port | 3000 |
| `--model` | `-m` | Modèle LLM | gpt-4 |
| `--host` | `-h` | Adresse d'hôte | localhost |

**Exemples** :

```bash
# Serve on default port
idiomark serve profile.idiomark.json

# Custom port and model
idiomark serve profile.idiomark.json --port 8080 --model claude-3-5-sonnet
```

#### `idiomark info`

Afficher des informations sur un fichier Idiomark.

```bash
idiomark info <file>
```

**Exemple** :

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

Gérer les adapters.

```bash
idiomark adapter <command> [options]
```

**Commandes** :

- `create` - Créer un nouvel adapter
- `validate` - Valider un adapter
- `test` - Tester un adapter
- `list` - Lister les adapters disponibles
- `info` - Afficher les informations d'un adapter

**Exemples** :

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

### Variables d'environnement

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

## API Web {#web-api}

Points de terminaison HTTP pour les applications web.

### URL de base

```
https://api.idiomark.org/v1
```

### Authentification

Tous les points de terminaison requièrent une authentification par token Bearer :

```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  https://api.idiomark.org/v1/extract
```

### Points de terminaison

#### POST /extract

Démarrer une tâche d'extraction.

```bash
POST /v1/extract
```

**Corps de la requête** :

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

**Réponse** :

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "estimatedTime": 45
}
```

#### GET /extract/:jobId

Obtenir le statut d'une tâche d'extraction.

```bash
GET /v1/extract/:jobId
```

**Réponse (en cours)** :

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "progress": 0.6,
  "currentStep": "Analyzing content...",
  " ETA": 18
}
```

**Réponse (terminée)** :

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

Analyser directement du texte.

```bash
POST /v1/analyze
```

**Corps de la requête** :

```json
{
  "texts": ["Sample text 1", "Sample text 2"],
  "provider": "anthropic",
  "model": "claude-3-5-sonnet-20241022"
}
```

**Réponse** :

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

Valider un fichier Idiomark.

```bash
POST /v1/validate
```

**Corps de la requête** :

```json
{
  "file": { /* IdiomarkFile */ },
  "strict": true
}
```

**Réponse** :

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

Lister les adapters disponibles.

```bash
GET /v1/adapters
```

**Réponse** :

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

Obtenir les informations d'un adapter.

```bash
GET /v1/adapters/:name
```

**Réponse** :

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

### Réponses d'erreur

Tous les points de terminaison renvoient des réponses d'erreur cohérentes :

```json
{
  "error": {
    "code": "INVALID_AUTH",
    "message": "Invalid authentication credentials",
    "details": {}
  }
}
```

**Codes d'erreur** :

| Code | Description |
|------|-------------|
| `INVALID_AUTH` | Authentification invalide ou manquante |
| `RATE_LIMITED` | Limite de débit dépassée |
| `INVALID_REQUEST` | Paramètres de requête invalides |
| `PLATFORM_ERROR` | Erreur de l'API de la plateforme |
| `EXTRACTION_FAILED` | Échec de l'extraction |
| `VALIDATION_ERROR` | Échec de la validation |

---

## Définitions de types {#type-definitions}

### IdiomarkFile

Fichier de profil de personnalité complet.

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

Métadonnées relatives au profil.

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

Analyse de personnalité centrale.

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

Caractéristiques de la voix.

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

Patterns de communication.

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

Domaine d'expertise.

```typescript
interface Domain {
  name: string;
  confidence: number;       // 0.0 - 1.0
  evidence?: string[];      // Supporting quotes
}
```

### Value

Valeurs et convictions.

```typescript
interface Value {
  name: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;       // 0.0 - 1.0
}
```

### Knowledge

Connaissances et sujets.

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

## Exemples {#examples}

### Flux de travail complet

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

### Adapter personnalisé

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

**Pour plus d'informations, consultez :**

- [Standards d'ingénierie](./standards.md)
- [Architecture Decision Records](./adr.md)
- [Runbook des opérations](./operations.md)
- [Intégration des développeurs](./onboarding.md)
