# IdiomarkD API リファレンス

IdiomarkD（Idiomark for Developers）の実装と利用に関する完全な API リファレンスです。

## HTTP API

IdiomarkD v1 はポート 4000 でスタンドアロンの HTTP サーバーとして動作します。

### ベース URL

```
http://localhost:4000
```

### エンドポイント

| メソッド | パス | 説明 |
|--------|------|-------------|
| POST | `/api/v1/analyze` | コードサンプルの分析 |
| GET | `/health` | ヘルスチェック |
| GET | `/` | API 情報 |

### POST /api/v1/analyze

コードサンプルから行動パターンを分析します。

**リクエスト:**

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

**リクエストボディ:**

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

**レスポンス:**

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

ヘルスチェックエンドポイントです。

```bash
curl http://localhost:4000/health
```

**レスポンス:**

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-15T12:00:00.000Z"
}
```

### レート制限

- IP ごとに毎分 100 リクエスト
- 超過すると 429 レスポンスを返します

### エラーレスポンス

```json
{
  "error": "code_samples array required",
  "statusCode": 400
}
```

## コアパッケージ

### インストール

```bash
npm install @idiomark/core
```

### エクスポート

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

## コア API

### DeveloperBehaviorAnalyzer

コードサンプルを分析して開発者の行動パターンを抽出します。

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

**メソッド:**
- `addSamples(samples: CodeSample[])` - 分析用にコードサンプルを追加する
- `analyze(): Promise<BehavioralAnalysisResult>` - 完全な行動分析を実行する

**戻り値:**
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

IdiomarkD ファイルをスキーマ要件に照らして検証します。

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

**オプション:**
- `strict: boolean` - 厳格な検証モードを有効にする

**メソッド:**
- `validate(data: any): Promise<ValidationResult>` - IdiomarkD データを検証する

**戻り値:**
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

AI ツールが IdiomarkD プロファイルを利用するためのプラットフォーム非依存のインターフェースです。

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

**メソッド:**
- `loadBehavior(profilePath: string): Promise<DevBehavior>` - IdiomarkD プロファイルを読み込む
- `applyBehavior(code: string, behavior: DevBehavior): CodeTransformation` - プロファイルをコードに適用する
- `generateComment(options: CommentGenerationOptions): string` - コメントを生成する
- `isAvailable(): Promise<boolean>` - 利用可能かどうかを確認する

### validateIdiomarkD

IdiomarkD ファイルを検証するための便利関数です。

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

## CLI パッケージ

### インストール

```bash
npm install @idiomark/cli
```

### コマンド

```bash
# Extract developer profile from GitHub
idiomark extract:developer --github -u <username> -t <token> --output profile.idiomarkd.json

# Validate IdiomarkD file
idiomark validate profile.idiomarkd.json
```

## GitHub アダプター

### インストール

```bash
npm install @idiomark/adapter-github
```

### DeveloperExtractor

行動分析のために GitHub リポジトリからコードサンプルを取得します。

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

**メソッド:**
- `fetchCodeSamples(options): Promise<DeveloperExtractionResult>` - リポジトリからコードファイルを取得する
- `fetchCommitsWithDiff(): Promise<CodeSample[]>` - diff 付きコミットを取得する
- `fetchPullRequestReviews(): Promise<CodeSample[]>` - PR レビューを取得する
- `fetchIssuesAndDiscussions(): Promise<CodeSample[]>` - issue とディスカッションを取得する
- `extractDeveloperBehavior(): Promise<CodeSample[]>` - すべての抽出方法を統括する

**オプション:**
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

## 型

### IdiomarkDFile

IdiomarkD ファイルの完全な構造です。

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

6 つの行動ディメンションすべてです。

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

分析対象のコードサンプルです。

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

統合用の開発者プロファイルです。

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

## 例

### IdiomarkD ファイルの検証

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

### 開発者行動の抽出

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

### コードスタイルの適用

```typescript
import { applyCodeStyle, type DevBehavior } from '@idiomark/core'

const behavior: DevBehavior = { ... }
const code = 'const x = 1'

const result = applyCodeStyle(code, behavior)

console.log('Original:', result.original)
console.log('Transformed:', result.transformed)
console.log('Confidence:', result.confidence)
```

## エラーハンドリング

### ValidationError

フィールド情報を含む検証エラーです。

```typescript
interface ValidationError {
  field: string        // Dot path to field (e.g., "behavioral.naming")
  message: string     // Human-readable error message
  code: string        // Machine-readable error code
}
```

**エラーコード:**
- `INVALID_PROFILE_TYPE` - profile_type の値が不正
- `MISSING_BEHAVIORAL` - 必須の behavioral レイヤーが欠落
- `MISSING_AI_PERSONALITY` - 必須の AI パーソナリティレイヤーが欠落
- `INVALID_RANGE` - 有効範囲（0-1）外の数値
- `INVALID_ENUM_VALUE` - 不正な enum 値
- `FULL_SCHEMA_ERROR` - 完全スキーマの検証に失敗

## TypeScript サポート

`@idiomark/core` からエクスポートされるすべての型には、完全な TypeScript 定義が含まれています。

## バージョンサポート

IdiomarkD は Idiomark バージョン 1.0.0 を拡張したものです。

| Idiomark バージョン | IdiomarkD 機能 | ステータス |
|-------------|----------------|----------|
| 1.0.0 | ベースプロトコル | ✅ サポート対象 |
| 1.1.0 | IdiomarkD for Developers | ✅ サポート対象 |

## 関連情報

- [スタートガイド](GETTING_STARTED.md) - ユーザー向けドキュメント
- フィールド定義 - フィールドの詳細な説明
- 統合ガイド - ツールとの統合
- [テストガイド](TESTING.md) - テスト手順
