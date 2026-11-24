# IdiomarkD API 참조

IdiomarkD(Idiomark for Developers) 구현 및 사용을 위한 완전한 API 참조입니다.

## HTTP API

IdiomarkD v1은 포트 4000에서 독립 실행형 HTTP 서버로 실행됩니다.

### Base URL

```
http://localhost:4000
```

### Endpoints

| 메서드 | 경로 | 설명 |
|--------|------|-------------|
| POST | `/api/v1/analyze` | 코드 샘플 분석 |
| GET | `/health` | 헬스 체크 |
| GET | `/` | API 정보 |

### POST /api/v1/analyze

코드 샘플에서 행동 패턴을 분석합니다.

**요청:**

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

**요청 본문:**

```typescript
interface AnalyzeRequest {
  code_samples: CodeSample[]  // 필수, 최대 100개 샘플
}

interface CodeSample {
  filePath: string    // 필수 - 파일 경로
  content: string     // 필수 - 샘플당 최대 100KB
  language?: string   // 선택 - typescript, javascript, python, rust 등
}
```

**응답:**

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

헬스 체크 엔드포인트입니다.

```bash
curl http://localhost:4000/health
```

**응답:**

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-15T12:00:00.000Z"
}
```

### 속도 제한

- IP당 분당 100회 요청
- 초과 시 429 응답

### 오류 응답

```json
{
  "error": "code_samples array required",
  "statusCode": 400
}
```

## Core 패키지

### 설치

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

## Core API

### DeveloperBehaviorAnalyzer

코드 샘플을 분석하여 개발자의 행동 패턴을 추출합니다.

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

**메서드:**
- `addSamples(samples: CodeSample[])` - 분석할 코드 샘플 추가
- `analyze(): Promise<BehavioralAnalysisResult>` - 전체 행동 분석 실행

**반환값:**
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

스키마 요구사항에 따라 IdiomarkD 파일의 유효성을 검사합니다.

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

**옵션:**
- `strict: boolean` - 엄격한 검증 모드 활성화

**메서드:**
- `validate(data: any): Promise<ValidationResult>` - IdiomarkD 데이터 유효성 검사

**반환값:**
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

AI 도구가 IdiomarkD 프로필을 사용할 수 있도록 하는 플랫폼 독립적 인터페이스입니다.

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

**메서드:**
- `loadBehavior(profilePath: string): Promise<DevBehavior>` - IdiomarkD 프로필 로드
- `applyBehavior(code: string, behavior: DevBehavior): CodeTransformation` - 코드에 프로필 적용
- `generateComment(options: CommentGenerationOptions): string` - 주석 생성
- `isAvailable(): Promise<boolean>` - 사용 가능 여부 확인

### validateIdiomarkD

IdiomarkD 파일의 유효성을 검사하는 편의 함수입니다.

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

## CLI 패키지

### 설치

```bash
npm install @idiomark/cli
```

### 커맨드

```bash
# Extract developer profile from GitHub
idiomark extract:developer --github -u <username> -t <token> --output profile.idiomarkd.json

# Validate IdiomarkD file
idiomark validate profile.idiomarkd.json
```

## GitHub 어댑터

### 설치

```bash
npm install @idiomark/adapter-github
```

### DeveloperExtractor

행동 분석을 위해 GitHub 저장소에서 코드 샘플을 가져옵니다.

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

**메서드:**
- `fetchCodeSamples(options): Promise<DeveloperExtractionResult>` - 저장소에서 코드 파일 가져오기
- `fetchCommitsWithDiff(): Promise<CodeSample[]>` - diff와 함께 커밋 가져오기
- `fetchPullRequestReviews(): Promise<CodeSample[]>` - PR 리뷰 가져오기
- `fetchIssuesAndDiscussions(): Promise<CodeSample[]>` - 이슈와 토론 가져오기
- `extractDeveloperBehavior(): Promise<CodeSample[]>` - 모든 추출 메서드 오케스트레이션

**옵션:**
```typescript
interface DeveloperExtractionOptions {
  sampleSize?: number              // 기본값: 100
  extensions?: string[]            // 기본값: ['.ts', '.tsx', '.js', '.jsx']
  maxFileSize?: number            // 기본값: 100KB
  includeTests?: boolean          // 기본값: true
  startDate?: Date
  endDate?: Date
  repos?: string[]               // 특정 저장소
}
```

## 타입

### IdiomarkDFile

완전한 IdiomarkD 파일 구조입니다.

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

6개의 행동 차원 전체입니다.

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

분석에 사용되는 코드 샘플입니다.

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

통합에 사용되는 개발자 프로필입니다.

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

## 예제

### IdiomarkD 파일 유효성 검사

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

### 개발자 행동 추출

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

### 코드 스타일 적용

```typescript
import { applyCodeStyle, type DevBehavior } from '@idiomark/core'

const behavior: DevBehavior = { ... }
const code = 'const x = 1'

const result = applyCodeStyle(code, behavior)

console.log('Original:', result.original)
console.log('Transformed:', result.transformed)
console.log('Confidence:', result.confidence)
```

## 오류 처리

### ValidationError

필드 정보를 포함한 유효성 검사 오류입니다.

```typescript
interface ValidationError {
  field: string        // Dot path to field (e.g., "behavioral.naming")
  message: string     // Human-readable error message
  code: string        // Machine-readable error code
}
```

**오류 코드:**
- `INVALID_PROFILE_TYPE` - 잘못된 profile_type 값
- `MISSING_BEHAVIORAL` - 필수 behavioral 레이어 누락
- `MISSING_AI_PERSONALITY` - 필수 AI 성격 레이어 누락
- `INVALID_RANGE` - 유효 범위(0-1)를 벗어난 숫자
- `INVALID_ENUM_VALUE` - 잘못된 enum 값
- `FULL_SCHEMA_ERROR` - 전체 스키마 검증 실패

## TypeScript 지원

`@idiomark/core`에서 export되는 모든 타입은 완전한 TypeScript 정의를 포함합니다.

## 버전 지원

IdiomarkD는 Idiomark 버전 1.0.0을 확장합니다.

| Idiomark 버전 | IdiomarkD 기능 | 상태 |
|-------------|----------------|----------|
| 1.0.0 | 기본 프로토콜 | ✅ 지원됨 |
| 1.1.0 | IdiomarkD for Developers | ✅ 지원됨 |

## 함께 보기

- [시작하기 가이드](GETTING_STARTED.md) - 사용자 문서
- 필드 정의 - 상세 필드 설명
- 통합 가이드 - 도구 통합
- [테스팅 가이드](TESTING.md) - 테스팅 절차
