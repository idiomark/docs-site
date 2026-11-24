# Referencia de API de IdiomarkD

Referencia completa de la API para la implementación y el uso de IdiomarkD (Idiomark para Desarrolladores).

## API HTTP

IdiomarkD v1 se ejecuta como un servidor HTTP independiente en el puerto 4000.

### URL base

```
http://localhost:4000
```

### Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/v1/analyze` | Analiza muestras de código |
| GET | `/health` | Comprobación de salud |
| GET | `/` | Información de la API |

### POST /api/v1/analyze

Analiza muestras de código en busca de patrones de comportamiento.

**Solicitud:**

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

**Cuerpo de la solicitud:**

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

**Respuesta:**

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

Endpoint de comprobación de salud.

```bash
curl http://localhost:4000/health
```

**Respuesta:**

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-15T12:00:00.000Z"
}
```

### Límites de tasa

- 100 solicitudes por minuto por IP
- Respuesta 429 cuando se supera el límite

### Respuestas de error

```json
{
  "error": "code_samples array required",
  "statusCode": 400
}
```

## Paquete Core

### Instalación

```bash
npm install @idiomark/core
```

### Exportaciones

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

## APIs principales

### DeveloperBehaviorAnalyzer

Analiza muestras de código para extraer patrones de comportamiento del desarrollador.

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

**Métodos:**
- `addSamples(samples: CodeSample[])` - Añade muestras de código para el análisis
- `analyze(): Promise<BehavioralAnalysisResult>` - Ejecuta el análisis de comportamiento completo

**Devuelve:**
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

Valida archivos IdiomarkD contra los requisitos del esquema.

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

**Opciones:**
- `strict: boolean` - Habilita el modo de validación estricta

**Métodos:**
- `validate(data: any): Promise<ValidationResult>` - Valida los datos de IdiomarkD

**Devuelve:**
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

Interfaz agnóstica de plataforma para que las herramientas de IA consuman perfiles IdiomarkD.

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

**Métodos:**
- `loadBehavior(profilePath: string): Promise<DevBehavior>` - Carga un perfil IdiomarkD
- `applyBehavior(code: string, behavior: DevBehavior): CodeTransformation` - Aplica el perfil al código
- `generateComment(options: CommentGenerationOptions): string` - Genera un comentario
- `isAvailable(): Promise<boolean>` - Comprueba si está disponible

### validateIdiomarkD

Función de conveniencia para validar archivos IdiomarkD.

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

## Paquete CLI

### Instalación

```bash
npm install @idiomark/cli
```

### Comandos

```bash
# Extract developer profile from GitHub
idiomark extract:developer --github -u <username> -t <token> --output profile.idiomarkd.json

# Validate IdiomarkD file
idiomark validate profile.idiomarkd.json
```

## Adaptador de GitHub

### Instalación

```bash
npm install @idiomark/adapter-github
```

### DeveloperExtractor

Obtiene muestras de código de repositorios de GitHub para el análisis de comportamiento.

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

**Métodos:**
- `fetchCodeSamples(options): Promise<DeveloperExtractionResult>` - Obtiene archivos de código de los repositorios
- `fetchCommitsWithDiff(): Promise<CodeSample[]>` - Obtiene commits con sus diffs
- `fetchPullRequestReviews(): Promise<CodeSample[]>` - Obtiene revisiones de PRs
- `fetchIssuesAndDiscussions(): Promise<CodeSample[]>` - Obtiene issues y discusiones
- `extractDeveloperBehavior(): Promise<CodeSample[]>` - Orquesta todos los métodos de extracción

**Opciones:**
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

## Tipos

### IdiomarkDFile

Estructura completa de un archivo IdiomarkD.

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

Las 6 dimensiones de comportamiento.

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

Muestra de código para el análisis.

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

Perfil de desarrollador para la integración.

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

## Ejemplos

### Validar un archivo IdiomarkD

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

### Extraer el comportamiento del desarrollador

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

### Aplicar estilo de código

```typescript
import { applyCodeStyle, type DevBehavior } from '@idiomark/core'

const behavior: DevBehavior = { ... }
const code = 'const x = 1'

const result = applyCodeStyle(code, behavior)

console.log('Original:', result.original)
console.log('Transformed:', result.transformed)
console.log('Confidence:', result.confidence)
```

## Manejo de errores

### ValidationError

Error de validación con información del campo.

```typescript
interface ValidationError {
  field: string        // Dot path to field (e.g., "behavioral.naming")
  message: string     // Human-readable error message
  code: string        // Machine-readable error code
}
```

**Códigos de error:**
- `INVALID_PROFILE_TYPE` - Valor de profile_type incorrecto
- `MISSING_BEHAVIORAL` - Falta la capa de comportamiento requerida
- `MISSING_AI_PERSONALITY` - Falta la capa de personalidad de IA requerida
- `INVALID_RANGE` - Número fuera del rango válido (0-1)
- `INVALID_ENUM_VALUE` - Valor de enum inválido
- `FULL_SCHEMA_ERROR` - Falló la validación del esquema completo

## Soporte de TypeScript

Todos los tipos exportados desde `@idiomark/core` incluyen definiciones completas de TypeScript.

## Soporte de versiones

IdiomarkD extiende Idiomark versión 1.0.0.

| Versión de Idiomark | Características de IdiomarkD | Estado |
|-------------|----------------|----------|
| 1.0.0 | Protocolo base | ✅ Soportado |
| 1.1.0 | IdiomarkD para Desarrolladores | ✅ Soportado |

## Ver también

- [Guía de inicio](GETTING_STARTED.md) - Documentación de usuario
- Field Definitions - Explicación detallada de los campos
- Integration Guide - Integración con herramientas
- [Guía de pruebas](TESTING.md) - Procedimientos de prueba
