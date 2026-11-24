# Référence API d'IdiomarkD

Référence API complète pour l'implémentation et l'utilisation d'IdiomarkD (Idiomark for Developers).

## API HTTP

IdiomarkD v1 fonctionne comme un serveur HTTP autonome sur le port 4000.

### URL de base

```
http://localhost:4000
```

### Endpoints

| Méthode | Chemin | Description |
|--------|------|-------------|
| POST | `/api/v1/analyze` | Analyser des échantillons de code |
| GET | `/health` | Vérification de l'état de santé |
| GET | `/` | Informations sur l'API |

### POST /api/v1/analyze

Analyse les échantillons de code à la recherche de schémas comportementaux.

**Requête :**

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

**Corps de la requête :**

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

**Réponse :**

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

Endpoint de vérification de l'état de santé.

```bash
curl http://localhost:4000/health
```

**Réponse :**

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-15T12:00:00.000Z"
}
```

### Limites de débit

- 100 requêtes par minute et par IP
- Réponse 429 en cas de dépassement

### Réponses d'erreur

```json
{
  "error": "code_samples array required",
  "statusCode": 400
}
```

## Package Core

### Installation

```bash
npm install @idiomark/core
```

### Exports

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

## API principales

### DeveloperBehaviorAnalyzer

Analyse des échantillons de code pour en extraire les schémas comportementaux du développeur.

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

**Méthodes :**
- `addSamples(samples: CodeSample[])` - Ajouter des échantillons de code pour l'analyse
- `analyze(): Promise<BehavioralAnalysisResult>` - Exécuter l'analyse comportementale complète

**Résultat :**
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

Valide les fichiers IdiomarkD par rapport aux exigences du schéma.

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

**Options :**
- `strict: boolean` - Activer le mode de validation strict

**Méthodes :**
- `validate(data: any): Promise<ValidationResult>` - Valider les données IdiomarkD

**Résultat :**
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

Interface indépendante de la plateforme permettant aux outils d'IA de consommer les profils IdiomarkD.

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

**Méthodes :**
- `loadBehavior(profilePath: string): Promise<DevBehavior>` - Charger un profil IdiomarkD
- `applyBehavior(code: string, behavior: DevBehavior): CodeTransformation` - Appliquer un profil à du code
- `generateComment(options: CommentGenerationOptions): string` - Générer un commentaire
- `isAvailable(): Promise<boolean>` - Vérifier la disponibilité

### validateIdiomarkD

Fonction utilitaire pour valider les fichiers IdiomarkD.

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

## Package CLI

### Installation

```bash
npm install @idiomark/cli
```

### Commandes

```bash
# Extract developer profile from GitHub
idiomark extract:developer --github -u <username> -t <token> --output profile.idiomarkd.json

# Validate IdiomarkD file
idiomark validate profile.idiomarkd.json
```

## Adaptateur GitHub

### Installation

```bash
npm install @idiomark/adapter-github
```

### DeveloperExtractor

Récupère des échantillons de code depuis des dépôts GitHub pour l'analyse comportementale.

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

**Méthodes :**
- `fetchCodeSamples(options): Promise<DeveloperExtractionResult>` - Récupérer des fichiers de code depuis les dépôts
- `fetchCommitsWithDiff(): Promise<CodeSample[]>` - Récupérer les commits avec leurs diffs
- `fetchPullRequestReviews(): Promise<CodeSample[]>` - Récupérer les revues de PR
- `fetchIssuesAndDiscussions(): Promise<CodeSample[]>` - Récupérer les issues et discussions
- `extractDeveloperBehavior(): Promise<CodeSample[]>` - Orchestrer toutes les méthodes d'extraction

**Options :**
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

## Types

### IdiomarkDFile

Structure complète d'un fichier IdiomarkD.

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

Les 6 dimensions comportementales.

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

Échantillon de code destiné à l'analyse.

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

Profil de développeur pour l'intégration.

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

## Exemples

### Valider un fichier IdiomarkD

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

### Extraire le comportement d'un développeur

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

### Appliquer un style de code

```typescript
import { applyCodeStyle, type DevBehavior } from '@idiomark/core'

const behavior: DevBehavior = { ... }
const code = 'const x = 1'

const result = applyCodeStyle(code, behavior)

console.log('Original:', result.original)
console.log('Transformed:', result.transformed)
console.log('Confidence:', result.confidence)
```

## Gestion des erreurs

### ValidationError

Erreur de validation avec des informations sur le champ concerné.

```typescript
interface ValidationError {
  field: string        // Dot path to field (e.g., "behavioral.naming")
  message: string     // Human-readable error message
  code: string        // Machine-readable error code
}
```

**Codes d'erreur :**
- `INVALID_PROFILE_TYPE` - Valeur de profile_type incorrecte
- `MISSING_BEHAVIORAL` - Couche behavioral obligatoire manquante
- `MISSING_AI_PERSONALITY` - Couche personnalité IA obligatoire manquante
- `INVALID_RANGE` - Nombre hors de la plage valide (0-1)
- `INVALID_ENUM_VALUE` - Valeur d'énumération invalide
- `FULL_SCHEMA_ERROR` - Échec de la validation du schéma complet

## Prise en charge de TypeScript

Tous les types exportés depuis `@idiomark/core` incluent des définitions TypeScript complètes.

## Versions prises en charge

IdiomarkD étend Idiomark version 1.0.0.

| Version Idiomark | Fonctionnalités IdiomarkD | Statut |
|-------------|----------------|----------|
| 1.0.0 | Protocole de base | ✅ Pris en charge |
| 1.1.0 | IdiomarkD for Developers | ✅ Pris en charge |

## Voir aussi

- [Guide de démarrage](GETTING_STARTED.md) - Documentation utilisateur
- Field Definitions - Explications détaillées des champs
- Integration Guide - Intégration des outils
- [Guide de test](TESTING.md) - Procédures de test
