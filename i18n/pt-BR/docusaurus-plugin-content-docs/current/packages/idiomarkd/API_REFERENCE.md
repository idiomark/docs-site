# Referência da API do IdiomarkD

Referência completa da API para implementação e uso do IdiomarkD (Idiomark para Desenvolvedores).

## API HTTP

O IdiomarkD v1 roda como um servidor HTTP autônomo na porta 4000.

### URL base

```
http://localhost:4000
```

### Endpoints

| Método | Caminho | Descrição |
|--------|------|-------------|
| POST | `/api/v1/analyze` | Analisa amostras de código |
| GET | `/health` | Verificação de integridade |
| GET | `/` | Informações da API |

### POST /api/v1/analyze

Analisa amostras de código em busca de padrões comportamentais.

**Requisição:**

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

**Corpo da requisição:**

```typescript
interface AnalyzeRequest {
  code_samples: CodeSample[]  // Obrigatório, máximo de 100 amostras
}

interface CodeSample {
  filePath: string    // Obrigatório - caminho do arquivo
  content: string     // Obrigatório - máximo de 100KB por amostra
  language?: string   // Opcional - typescript, javascript, python, rust, etc.
}
```

**Resposta:**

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

Endpoint de verificação de integridade.

```bash
curl http://localhost:4000/health
```

**Resposta:**

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-15T12:00:00.000Z"
}
```

### Limites de taxa

- 100 requisições por minuto por IP
- Resposta 429 quando excedido

### Respostas de erro

```json
{
  "error": "code_samples array required",
  "statusCode": 400
}
```

## Pacote Core

### Instalação

```bash
npm install @idiomark/core
```

### Exports

```typescript
// Tipos
import type {
  IdiomarkDFile,
  DeveloperBehavior,
  DeveloperAIPersonality,
  DeveloperEnvironment,
  CodeSample
} from '@idiomark/core'

// Análise
import {
  DeveloperBehaviorAnalyzer,
  analyzeDeveloperBehavior
} from '@idiomark/core'

// Validação
import {
  IdiomarkDValidator,
  validateIdiomarkD
} from '@idiomark/core'

// Integração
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

## APIs principais

### DeveloperBehaviorAnalyzer

Analisa amostras de código para extrair padrões comportamentais do desenvolvedor.

```typescript
import { DeveloperBehaviorAnalyzer, type CodeSample } from '@idiomark/core'

const analyzer = new DeveloperBehaviorAnalyzer()

// Adiciona amostras de código
analyzer.addSamples([
  {
    filePath: 'src/utils.ts',
    content: '...',
    language: 'typescript'
  }
])

// Executa a análise
const result = await analyzer.analyze()

console.log('Cognitive Style:', result.behavioral.cognitive_style)
console.log('Confidence:', result.confidence.cognitive_style)
```

**Métodos:**
- `addSamples(samples: CodeSample[])` - Adiciona amostras de código para análise
- `analyze(): Promise<BehavioralAnalysisResult>` - Executa a análise comportamental completa

**Retorna:**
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

Valida arquivos IdiomarkD contra os requisitos do schema.

```typescript
import { IdiomarkDValidator } from '@idiomark/core'

const validator = new IdiomarkDValidator({ strict: false })

// Valida o arquivo IdiomarkD
const result = await validator.validate(idiomarkdData)

if (result.valid) {
  console.log('Valid IdiomarkD file')
} else {
  console.error('Validation failed:', result.errors)
}
```

**Opções:**
- `strict: boolean` - Ativa o modo de validação estrita

**Métodos:**
- `validate(data: any): Promise<ValidationResult>` - Valida os dados IdiomarkD

**Retorna:**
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

Interface agnóstica de plataforma para ferramentas de IA consumirem perfis IdiomarkD.

```typescript
import { createIntegration, type DevBehavior, type CodeTransformation } from '@idiomark/core'

const integration = createIntegration({
  name: 'my-tool'
})

// Carrega o perfil
const behavior = await integration.loadBehavior('/path/to/profile.idiomarkd.json')

// Aplica a transformação de código
const result = integration.applyBehavior('const x = 1', behavior)

console.log('Transformed:', result.transformed)
```

**Métodos:**
- `loadBehavior(profilePath: string): Promise<DevBehavior>` - Carrega o perfil IdiomarkD
- `applyBehavior(code: string, behavior: DevBehavior): CodeTransformation` - Aplica o perfil ao código
- `generateComment(options: CommentGenerationOptions): string` - Gera comentário
- `isAvailable(): Promise<boolean>` - Verifica se está disponível

### validateIdiomarkD

Função de conveniência para validar arquivos IdiomarkD.

```typescript
import { validateIdiomarkD } from '@idiomark/core'

// Valida o arquivo IdiomarkD
const result = await validateIdiomarkD(idiomarkdData)

if (result.valid) {
  console.log('Valid IdiomarkD file')
} else {
  console.error('Validation failed:', result.errors)
}
```

## Pacote CLI

### Instalação

```bash
npm install @idiomark/cli
```

### Comandos

```bash
# Extrai o perfil do desenvolvedor do GitHub
idiomark extract:developer --github -u <username> -t <token> --output profile.idiomarkd.json

# Valida o arquivo IdiomarkD
idiomark validate profile.idiomarkd.json
```

## Adaptador GitHub

### Instalação

```bash
npm install @idiomark/adapter-github
```

### DeveloperExtractor

Busca amostras de código em repositórios do GitHub para análise comportamental.

```typescript
import { DeveloperExtractor, type DeveloperExtractionOptions } from '@idiomark/adapter-github'

const extractor = new DeveloperExtractor({ token: '...' })

// Busca amostras de código
const result = await extractor.fetchCodeSamples({
  sampleSize: 100,
  extensions: ['.ts', '.tsx', '.js'],
  includeTests: true
})

console.log('Samples:', result.samples.length)
console.log('Repositories:', result.metadata.repositories)
```

**Métodos:**
- `fetchCodeSamples(options): Promise<DeveloperExtractionResult>` - Busca arquivos de código nos repositórios
- `fetchCommitsWithDiff(): Promise<CodeSample[]>` - Busca commits com diffs
- `fetchPullRequestReviews(): Promise<CodeSample[]>` - Busca revisões de PRs
- `fetchIssuesAndDiscussions(): Promise<CodeSample[]>` - Busca issues e discussões
- `extractDeveloperBehavior(): Promise<CodeSample[]>` - Orquestra todos os métodos de extração

**Opções:**
```typescript
interface DeveloperExtractionOptions {
  sampleSize?: number              // Padrão: 100
  extensions?: string[]            // Padrão: ['.ts', '.tsx', '.js', '.jsx']
  maxFileSize?: number            // Padrão: 100KB
  includeTests?: boolean          // Padrão: true
  startDate?: Date
  endDate?: Date
  repos?: string[]               // Repositórios específicos
}
```

## Tipos

### IdiomarkDFile

Estrutura completa de um arquivo IdiomarkD.

```typescript
interface IdiomarkDFile {
  idiomark: string                           // Versão: "1.1.0"
  profile_type: "developer"             // Deve ser "developer"
  id?: string                           // Identificador único
  metadata: IdiomarkDMetadata
  behavioral: DeveloperBehavior         // Obrigatório
  ai_personality?: DeveloperAIPersonality  // Opcional
  environmental?: DeveloperEnvironment  // Opcional
}
```

### DeveloperBehavior

Todas as 6 dimensões comportamentais.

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

Amostra de código para análise.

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

Perfil do desenvolvedor para integração.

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

## Exemplos

### Validar arquivo IdiomarkD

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

### Extrair comportamento do desenvolvedor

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

## Tratamento de erros

### ValidationError

Erro de validação com informação do campo.

```typescript
interface ValidationError {
  field: string        // Caminho com pontos para o campo (ex.: "behavioral.naming")
  message: string     // Mensagem de erro legível para humanos
  code: string        // Código de erro legível por máquina
}
```

**Códigos de erro:**
- `INVALID_PROFILE_TYPE` - Valor de profile_type incorreto
- `MISSING_BEHAVIORAL` - Camada comportamental obrigatória ausente
- `MISSING_AI_PERSONALITY` - Camada de personalidade de IA obrigatória ausente
- `INVALID_RANGE` - Número fora do intervalo válido (0-1)
- `INVALID_ENUM_VALUE` - Valor de enum inválido
- `FULL_SCHEMA_ERROR` - Falha na validação do schema completo

## Suporte a TypeScript

Todos os tipos exportados de `@idiomark/core` incluem definições completas de TypeScript.

## Suporte a versões

O IdiomarkD estende o Idiomark versão 1.0.0.

| Versão do Idiomark | Recursos do IdiomarkD | Status |
|-------------|----------------|----------|
| 1.0.0 | Protocolo base | ✅ Suportado |
| 1.1.0 | IdiomarkD para Desenvolvedores | ✅ Suportado |

## Veja também

- [Guia de Primeiros Passos](GETTING_STARTED.md) - Documentação para usuários
- Field Definitions - Explicações detalhadas dos campos
- Integration Guide - Integração com ferramentas
- [Guia de Testes](TESTING.md) - Procedimentos de teste
