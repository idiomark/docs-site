# IdiomarkD API-Referenz

Vollständige API-Referenz für die Implementierung und Nutzung von IdiomarkD (Idiomark für Entwickler).

## HTTP-API

IdiomarkD v1 läuft als eigenständiger HTTP-Server auf Port 4000.

### Basis-URL

```
http://localhost:4000
```

### Endpunkte

| Methode | Pfad | Beschreibung |
|--------|------|-------------|
| POST | `/api/v1/analyze` | Analysiert Codebeispiele |
| GET | `/health` | Health Check |
| GET | `/` | API-Informationen |

### POST /api/v1/analyze

Analysiert Codebeispiele auf verhaltensbezogene Muster.

**Anfrage:**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a: number, b: number) {\n  return a + b\n}",
        "language": "typescript"
      }
    ]
  }'
```

**Anfragekörper:**

```typescript
interface AnalyzeRequest {
  code_samples: CodeSample[]  // Required, max 100 samples
}

interface CodeSample {
  filePath: string    // Required - file path
  content: string     // Required - max 100KB per sample
  language?: string   // Optional - typescript, javascript, python, rust, etc.
}
```

**Antwort:**

```typescript
interface AnalyzeResponse {
  behavioral: DeveloperBehavior
  confidence: {
    overall: number
    cognitive_style: number
    code_structure: number
    naming: number
    error_handling: number
    testing: number
    code_review: number
  }
  sampleCount: number
  meta: {
    processedAt: string
    processingTimeMs: number
    apiVersion: string
  }
}
```

### GET /health

Health-Check-Endpunkt.

```bash
curl http://localhost:4000/health
```

**Antwort:**

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-15T12:00:00.000Z"
}
```

### Rate Limits

- 100 Anfragen pro Minute pro IP
- 429-Antwort bei Überschreitung

### Fehlerantworten

```json
{
  "error": "code_samples array required",
  "statusCode": 400
}
```

## Core-Paket

### Installation

```bash
npm install @idiomark/core
```

### Exporte

```typescript
// Types
import type {
  IdiomarkDFile,
  DeveloperBehavior,
  DeveloperAIPersonality,
  DeveloperEnvironment,
  CodeSample
} from '@idiomark/core'

// Analysis
import {
  DeveloperBehaviorAnalyzer,
  analyzeDeveloperBehavior
} from '@idiomark/core'

// Validation
import {
  IdiomarkDValidator,
  validateIdiomarkD
} from '@idiomark/core'

// Integration
import {
  EditorIntegration,
  DevBehavior,
  CodeTransformation,
  CommentGenerationOptions,
  createIntegration,
  applyCodeStyle,
  generateComment
} from '@idiomark/core'
```

## Core-APIs

### DeveloperBehaviorAnalyzer

Analysiert Codebeispiele, um verhaltensbezogene Muster von Entwicklern zu extrahieren.

```typescript
import { DeveloperBehaviorAnalyzer, type CodeSample } from '@idiomark/core'

const analyzer = new DeveloperBehaviorAnalyzer()

// Add code samples
analyzer.addSamples([
  {
    filePath: 'src/utils.ts',
    content: '...',
    language: 'typescript'
  }
])

// Run analysis
const result = await analyzer.analyze()

console.log('Cognitive Style:', result.behavioral.cognitive_style)
console.log('Confidence:', result.confidence.cognitive_style)
```

**Methoden:**
- `addSamples(samples: CodeSample[])` - Fügt Codebeispiele für die Analyse hinzu
- `analyze(): Promise<BehavioralAnalysisResult>` - Führt die vollständige Verhaltensanalyse durch

**Rückgabe:**
```typescript
interface BehavioralAnalysisResult {
  behavioral: DeveloperBehavior
  confidence: {
    overall: number
    cognitive_style: number
    code_structure: number
    naming: number
    error_handling: number
    testing: number
    code_review: number
  }
  sampleCount: number
  analyzedAt: string
}
```

### IdiomarkDValidator

Validiert IdiomarkD-Dateien gegen die Schemata-Anforderungen.

```typescript
import { IdiomarkDValidator } from '@idiomark/core'

const validator = new IdiomarkDValidator({ strict: false })

// Validate IdiomarkD file
const result = await validator.validate(idiomarkdData)

if (result.valid) {
  console.log('Valid IdiomarkD file')
} else {
  console.error('Validation failed:', result.errors)
}
```

**Optionen:**
- `strict: boolean` - Aktiviert den strikten Validierungsmodus

**Methoden:**
- `validate(data: any): Promise<ValidationResult>` - Validiert IdiomarkD-Daten

**Rückgabe:**
```typescript
interface ValidationResult {
  valid: boolean
  version: string
  id: string
  created: string
  sources: string[]
  profile_type?: string
  errors: ValidationError[]
}
```

### EditorIntegration

Plattformagnostische Schnittstelle für KI-Tools zum Konsumieren von IdiomarkD-Profilen.

```typescript
import { createIntegration, type DevBehavior, type CodeTransformation } from '@idiomark/core'

const integration = createIntegration({
  name: 'my-tool'
})

// Load profile
const behavior = await integration.loadBehavior('/path/to/profile.idiomarkd.json')

// Apply code transformation
const result = integration.applyBehavior('const x = 1', behavior)

console.log('Transformed:', result.transformed)
```

**Methoden:**
- `loadBehavior(profilePath: string): Promise<DevBehavior>` - Lädt ein IdiomarkD-Profil
- `applyBehavior(code: string, behavior: DevBehavior): CodeTransformation` - Wendet das Profil auf Code an
- `generateComment(options: CommentGenerationOptions): string` - Erzeugt einen Kommentar
- `isAvailable(): Promise<boolean>` - Prüft, ob die Integration verfügbar ist

### validateIdiomarkD

Komfortfunktion zum Validieren von IdiomarkD-Dateien.

```typescript
import { validateIdiomarkD } from '@idiomark/core'

// Validate IdiomarkD file
const result = await validateIdiomarkD(idiomarkdData)

if (result.valid) {
  console.log('Valid IdiomarkD file')
} else {
  console.error('Validation failed:', result.errors)
}
```

## CLI-Paket

### Installation

```bash
npm install @idiomark/cli
```

### Befehle

```bash
# Extract developer profile from GitHub
idiomark extract:developer --github -u <username> -t <token> --output profile.idiomarkd.json

# Validate IdiomarkD file
idiomark validate profile.idiomarkd.json
```

## GitHub-Adapter

### Installation

```bash
npm install @idiomark/adapter-github
```

### DeveloperExtractor

Ruft Codebeispiele aus GitHub-Repositories für die Verhaltensanalyse ab.

```typescript
import { DeveloperExtractor, type DeveloperExtractionOptions } from '@idiomark/adapter-github'

const extractor = new DeveloperExtractor({ token: '...' })

// Fetch code samples
const result = await extractor.fetchCodeSamples({
  sampleSize: 100,
  extensions: ['.ts', '.tsx', '.js'],
  includeTests: true
})

console.log('Samples:', result.samples.length)
console.log('Repositories:', result.metadata.repositories)
```

**Methoden:**
- `fetchCodeSamples(options): Promise<DeveloperExtractionResult>` - Ruft Codedateien aus Repositories ab
- `fetchCommitsWithDiff(): Promise<CodeSample[]>` - Ruft Commits mit Diffs ab
- `fetchPullRequestReviews(): Promise<CodeSample[]>` - Ruft PR-Reviews ab
- `fetchIssuesAndDiscussions(): Promise<CodeSample[]>` - Ruft Issues und Discussions ab
- `extractDeveloperBehavior(): Promise<CodeSample[]>` - Orchestriert alle Extraktionsmethoden

**Optionen:**
```typescript
interface DeveloperExtractionOptions {
  sampleSize?: number              // Default: 100
  extensions?: string[]            // Default: ['.ts', '.tsx', '.js', '.jsx']
  maxFileSize?: number            // Default: 100KB
  includeTests?: boolean          // Default: true
  startDate?: Date
  endDate?: Date
  repos?: string[]               // Specific repositories
}
```

## Typen

### IdiomarkDFile

Vollständige IdiomarkD-Dateistruktur.

```typescript
interface IdiomarkDFile {
  idiomark: string                           // Version: "1.1.0"
  profile_type: "developer"             // Must be "developer"
  id?: string                           // Unique identifier
  metadata: IdiomarkDMetadata
  behavioral: DeveloperBehavior         // Required
  ai_personality?: DeveloperAIPersonality  // Optional
  environmental?: DeveloperEnvironment  // Optional
}
```

### DeveloperBehavior

Alle 6 Verhaltensdimensionen.

```typescript
interface DeveloperBehavior {
  cognitive_style: {
    problem_solving: 'iterative_refinement' | 'divide_conquer' | 'mvp_first' | 'spike_first'
    learning_style: 'experimental' | 'research_driven' | 'copy_existing_similar'
    documentation_preference: 'code_first_comments_selective' | 'comments_first_code_second' | 'docstring_driven'
  }
  code_structure: {
    functional_preference: number        // 0.0-1.0
    max_function_length: number
    complexity_tolerance: 'minimal' | 'moderate' | 'high'
    file_organization: 'co-located' | 'domain_driven' | 'layered'
  }
  naming: {
    philosophy: 'descriptive_over_brief' | 'efficient'
    conventions: {
      variables: 'camelCase' | 'PascalCase' | 'UPPER_SNAKE' | 'kebab-case'
      types: 'PascalCase' | 'camelCase' | 'UPPER_SNAKE' | 'kebab-case'
      constants: 'UPPER_SNAKE' | 'kebab-case'
      files: 'kebab-case' | 'camelCase' | 'PascalCase'
    }
    abbreviations: string[]
    anti_patterns: string[]
  }
  error_handling: {
    philosophy: 'graceful_degradation' | 'fail_fast' | 'defensive'
    fail_fast: boolean
    error_context: 'always_include_trace' | 'on_error_only'
    logging_level: 'silent' | 'fatal' | 'error' | 'warn' | 'info' | 'debug'
  }
  testing: {
    temperament: 'pragmatic_not_zealous' | 'tdd_zealot' | 'exploratory'
    coverage_threshold: number        // 0.0-1.0
    test_external_dependencies: boolean
    mock_strategy: 'external_only' | 'mixed' | 'minimal'
  }
  code_review: {
    style: 'collaborative_not_adversarial' | 'direct' | 'mentoring'
    focus_areas: string[]
    nit_picks: string[]
  }
}
```

### CodeSample

Codebeispiel für die Analyse.

```typescript
interface CodeSample {
  filePath: string
  content: string
  language: string
  metadata?: {
    commitHash?: string
    timestamp?: string
    author?: string
  }
}
```

### DevBehavior

Entwicklerprofil für die Integration.

```typescript
interface DevBehavior {
  behavioral: DeveloperBehavior
  ai_personality?: {
    voice?: { ... }
    code_generation?: { ... }
    interaction?: { ... }
  }
  sourceFile?: string
}
```

## Beispiele

### IdiomarkD-Datei validieren

```typescript
import { validateIdiomarkD } from '@idiomark/core'

const idiomarkdData = {
  idiomark: '1.1.0',
  profile_type: 'developer',
  metadata: { ... },
  behavioral: { ... }
}

const result = await validateIdiomarkD(idiomarkdData)

console.log('Valid:', result.valid)
console.log('Errors:', result.errors)
```

### Entwicklerverhalten extrahieren

```typescript
import { analyzeDeveloperBehavior, type CodeSample } from '@idiomark/core'

const samples: CodeSample[] = [
  {
    filePath: 'src/utils.ts',
    content: '...',
    language: 'typescript'
  }
]

const result = await analyzeDeveloperBehavior(samples)

console.log('Problem Solving:', result.behavioral.cognitive_style.problem_solving)
console.log('Confidence:', result.confidence.overall)
```

### Codestil anwenden

```typescript
import { applyCodeStyle, type DevBehavior } from '@idiomark/core'

const behavior: DevBehavior = { ... }
const code = 'const x = 1'

const result = applyCodeStyle(code, behavior)

console.log('Original:', result.original)
console.log('Transformed:', result.transformed)
console.log('Confidence:', result.confidence)
```

## Fehlerbehandlung

### ValidationError

Validierungsfehler mit Feldinformationen.

```typescript
interface ValidationError {
  field: string        // Dot path to field (e.g., "behavioral.naming")
  message: string     // Human-readable error message
  code: string        // Machine-readable error code
}
```

**Fehlercodes:**
- `INVALID_PROFILE_TYPE` - Falscher profile_type-Wert
- `MISSING_BEHAVIORAL` - Erforderliche Behavioral-Ebene fehlt
- `MISSING_AI_PERSONALITY` - Erforderliche KI-Persönlichkeits-Ebene fehlt
- `INVALID_RANGE` - Zahl außerhalb des gültigen Bereichs (0-1)
- `INVALID_ENUM_VALUE` - Ungültiger Enum-Wert
- `FULL_SCHEMA_ERROR` - Vollständige Schema-Validierung fehlgeschlagen

## TypeScript-Unterstützung

Alle aus `@idiomark/core` exportierten Typen enthalten vollständige TypeScript-Definitionen.

## Versionsunterstützung

IdiomarkD erweitert Idiomark Version 1.0.0.

| Idiomark-Version | IdiomarkD-Funktionen | Status |
|-------------|----------------|----------|
| 1.0.0 | Basisprotokoll | ✅ Unterstützt |
| 1.1.0 | IdiomarkD für Entwickler | ✅ Unterstützt |

## Siehe auch

- [Einführungshandbuch](GETTING_STARTED.md) - Benutzerdokumentation
- Field Definitions - Detaillierte Felderklärungen
- Integration Guide - Tool-Integration
- [Testhandbuch](TESTING.md) - Testverfahren
