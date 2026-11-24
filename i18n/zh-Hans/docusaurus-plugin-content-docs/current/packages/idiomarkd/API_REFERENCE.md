# IdiomarkD API 参考

IdiomarkD（面向开发者的 Idiomark）实现与使用的完整 API 参考。

## HTTP API

IdiomarkD v1 作为独立 HTTP 服务运行在端口 4000。

### Base URL

```
http://localhost:4000
```

### 端点

| 方法 | 路径 | 说明 |
|--------|------|-------------|
| POST | `/api/v1/analyze` | 分析代码样本 |
| GET | `/health` | 健康检查 |
| GET | `/` | API 信息 |

### POST /api/v1/analyze

分析代码样本中的行为模式。

**请求：**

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

**请求体：**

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

**响应：**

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

健康检查端点。

```bash
curl http://localhost:4000/health
```

**响应：**

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-15T12:00:00.000Z"
}
```

### 速率限制

- 每个 IP 每分钟 100 次请求
- 超出后返回 429 响应

### 错误响应

```json
{
  "error": "code_samples array required",
  "statusCode": 400
}
```

## Core 包

### 安装

```bash
npm install @idiomark/core
```

### 导出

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

## 核心 API

### DeveloperBehaviorAnalyzer

分析代码样本，提取开发者行为模式。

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

**方法：**
- `addSamples(samples: CodeSample[])` — 添加用于分析的代码样本
- `analyze(): Promise<BehavioralAnalysisResult>` — 执行完整的行为分析

**返回：**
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

依据 schema 要求校验 IdiomarkD 文件。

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

**选项：**
- `strict: boolean` — 启用严格校验模式

**方法：**
- `validate(data: any): Promise<ValidationResult>` — 校验 IdiomarkD 数据

**返回：**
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

面向 AI 工具的平台无关接口，用于消费 IdiomarkD 档案。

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

**方法：**
- `loadBehavior(profilePath: string): Promise<DevBehavior>` — 加载 IdiomarkD 档案
- `applyBehavior(code: string, behavior: DevBehavior): CodeTransformation` — 将档案应用到代码
- `generateComment(options: CommentGenerationOptions): string` — 生成注释
- `isAvailable(): Promise<boolean>` — 检查是否可用

### validateIdiomarkD

用于校验 IdiomarkD 文件的便捷函数。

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

## CLI 包

### 安装

```bash
npm install @idiomark/cli
```

### 命令

```bash
# Extract developer profile from GitHub
idiomark extract:developer --github -u <username> -t <token> --output profile.idiomarkd.json

# Validate IdiomarkD file
idiomark validate profile.idiomarkd.json
```

## GitHub 适配器

### 安装

```bash
npm install @idiomark/adapter-github
```

### DeveloperExtractor

从 GitHub 仓库抓取代码样本，用于行为分析。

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

**方法：**
- `fetchCodeSamples(options): Promise<DeveloperExtractionResult>` — 从仓库抓取代码文件
- `fetchCommitsWithDiff(): Promise<CodeSample[]>` — 抓取带 diff 的提交
- `fetchPullRequestReviews(): Promise<CodeSample[]>` — 抓取 PR 评审
- `fetchIssuesAndDiscussions(): Promise<CodeSample[]>` — 抓取 issue 与讨论
- `extractDeveloperBehavior(): Promise<CodeSample[]>` — 编排所有提取方法

**选项：**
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

## 类型

### IdiomarkDFile

完整的 IdiomarkD 文件结构。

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

全部 6 个行为维度。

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

用于分析的代码样本。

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

供集成使用的开发者档案。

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

## 示例

### 校验 IdiomarkD 文件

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

### 提取开发者行为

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

### 应用代码风格

```typescript
import { applyCodeStyle, type DevBehavior } from '@idiomark/core'

const behavior: DevBehavior = { ... }
const code = 'const x = 1'

const result = applyCodeStyle(code, behavior)

console.log('Original:', result.original)
console.log('Transformed:', result.transformed)
console.log('Confidence:', result.confidence)
```

## 错误处理

### ValidationError

包含字段信息的校验错误。

```typescript
interface ValidationError {
  field: string        // Dot path to field (e.g., "behavioral.naming")
  message: string     // Human-readable error message
  code: string        // Machine-readable error code
}
```

**错误码：**
- `INVALID_PROFILE_TYPE` — profile_type 值错误
- `MISSING_BEHAVIORAL` — 缺少必需的 behavioral 层
- `MISSING_AI_PERSONALITY` — 缺少必需的 AI 人格层
- `INVALID_RANGE` — 数值超出有效范围（0-1）
- `INVALID_ENUM_VALUE` — 无效的枚举值
- `FULL_SCHEMA_ERROR` — 完整 schema 校验失败

## TypeScript 支持

从 `@idiomark/core` 导出的所有类型均包含完整的 TypeScript 定义。

## 版本支持

IdiomarkD 在 Idiomark 1.0.0 版本基础上扩展。

| Idiomark 版本 | IdiomarkD 特性 | 状态 |
|-------------|----------------|----------|
| 1.0.0 | 基础协议 | ✅ 支持 |
| 1.1.0 | 面向开发者的 IdiomarkD | ✅ 支持 |

## 另请参阅

- [上手指南](GETTING_STARTED.md) — 用户文档
- 字段定义 — 详细的字段说明
- 集成指南 — 工具集成
- [测试指南](TESTING.md) — 测试流程
