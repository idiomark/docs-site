# Idiomark - API 문서

> **버전**: 1.0.0
> **마지막 업데이트**: 2026-02-11
> **유지보수**: 코어 엔지니어링 팀

## 목차

1. [개요](#overview)
2. [코어 API](#core-api)
3. [어댑터 API](#adapter-api)
4. [CLI API](#cli-api)
5. [웹 API](#web-api)
6. [타입 정의](#type-definitions)
7. [예제](#examples)

---

## 개요 {#overview}

Idiomark는 세 가지 기본 API를 제공합니다:

1. **코어 라이브러리 API** - 프로그래매틱 접근을 위한 TypeScript/JavaScript 라이브러리
2. **어댑터 API** - 지원 확장을 위한 플랫폼 어댑터 인터페이스
3. **CLI API** - 터미널 사용을 위한 명령줄 인터페이스
4. **웹 API** - 웹 애플리케이션을 위한 HTTP 엔드포인트

### 기본 URL

- **프로덕션**: `https://api.idiomark.org`
- **스테이징**: `https://staging-api.idiomark.org`
- **개발**: `http://localhost:3000`

### 인증

대부분의 엔드포인트는 인증이 필요합니다:

```bash
# Bearer token authentication
curl -H "Authorization: Bearer YOUR_TOKEN" https://api.idiomark.org/v1/extract

# API key in query string (not recommended for production)
curl https://api.idiomark.org/v1/extract?apiKey=YOUR_TOKEN
```

---

## 코어 API {#core-api}

코어 라이브러리(`@idiomark/core`)는 주요 추출 및 분석 기능을 제공합니다.

### 설치

```bash
npm install @idiomark/core
pnpm add @idiomark/core
yarn add @idiomark/core
```

### IdiomarkExtractor

플랫폼에서 성격을 추출하는 메인 클래스입니다.

#### 생성자

```typescript
import { IdiomarkExtractor } from '@idiomark/core';

const extractor = new IdiomarkExtractor(
  options: ExtractionOptions,
  analysisOptions?: AnalysisOptions
);
```

**매개변수**:

| 매개변수 | 타입 | 필수 | 설명 |
|-----------|------|-----------|-------------|
| `options` | `ExtractionOptions` | 예 | 추출 구성 |
| `analysisOptions` | `AnalysisOptions` | 아니오 | LLM 분석 구성 |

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

#### 메서드

##### `extract()`

메인 추출 메서드 - 플랫폼에서 페치하고 분석합니다.

```typescript
async extract(): Promise<IdiomarkResult>
```

**반환**: 성격 프로필과 메타데이터가 담긴 `IdiomarkResult`.

**예제**:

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

**에러 처리**:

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

사전 정규화된 콘텐츠에서 성격을 추출합니다.

```typescript
async extractFromContent(content: NormalizedContent[]): Promise<IdiomarkResult>
```

**매개변수**:

| 매개변수 | 타입 | 설명 |
|-----------|------|-------------|
| `content` | `NormalizedContent[]` | 사전 정규화된 콘텐츠 항목 |

**예제**:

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

원시 텍스트 문자열에서 성격을 추출합니다.

```typescript
async extractFromText(
  texts: string[],
  metadata?: {
    platform?: string;
    timestamps?: string[];
  }
): Promise<IdiomarkResult>
```

**예제**:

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

텍스트를 직접 분석하는 저수준 클래스입니다.

#### 생성자

```typescript
import { PersonalityAnalyzer } from '@idiomark/core';

const analyzer = new PersonalityAnalyzer(options?: AnalysisOptions);
```

#### 메서드

##### `analyze()`

텍스트 샘플을 분석하여 성격을 추출합니다.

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

**예제**:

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

기존 성격을 추가 컨텍스트로 보정합니다.

```typescript
async refine(
  currentPersonality: Personality,
  additionalContext: string
): Promise<Personality>
```

**예제**:

```typescript
const refined = await analyzer.refine(
  result.personality,
  'User recently became very interested in AI and machine learning.'
);
```

##### `validate()`

분석의 품질을 검증합니다.

```typescript
async validate(personality: Personality): Promise<{
  valid: boolean;
  issues: string[];
  confidence: number;
  recommendations: string[];
}>
```

**예제**:

```typescript
const validation = await analyzer.validate(result.personality);

if (!validation.valid) {
  console.error('Issues:', validation.issues);
}
console.log('Recommendations:', validation.recommendations);
```

##### `clearCache()`

내부 분석 캐시를 비웁니다.

```typescript
clearCache(): void
```

### 편의 함수

#### `extractFromTextString()`

단일 텍스트 문자열에서 추출합니다.

```typescript
import { extractFromTextString } from '@idiomark/core';

const result = await extractFromTextString(
  'This is a sample text to analyze.',
  { verbose: true }
);
```

#### `extractFromTextStrings()`

여러 텍스트 문자열에서 추출합니다.

```typescript
import { extractFromTextStrings } from '@idiomark/core';

const result = await extractFromTextStrings(
  ['Text 1', 'Text 2', 'Text 3'],
  { timestamps: ['2025-01-01', '2025-01-02', '2025-01-03'] }
);
```

#### `extractFromPlatforms()`

자동 구성으로 여러 플랫폼에서 추출합니다.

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

직접 텍스트 분석 유틸리티입니다.

```typescript
import { analyzeText } from '@idiomark/core';

// Single text
const result1 = await analyzeText('Sample text to analyze');

// Multiple texts
const result2 = await analyzeText(['Text 1', 'Text 2']);
```

#### 플랫폼 유틸리티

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

## 어댑터 API {#adapter-api}

플랫폼 어댑터는 `BaseAdapter` 클래스를 확장하여 플랫폼별 기능을 제공합니다.

### BaseAdapter

공통 인프라를 제공하는 추상 베이스 클래스입니다.

### 추상 메서드 (반드시 구현)

#### `fetchContent()`

플랫폼에서 원시 콘텐츠를 페치합니다.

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

**예제**:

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

원시 콘텐츠를 정규화된 형식으로 변환합니다.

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

**예제**:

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

### 고수준 메서드 (내장)

#### `extract()`

캐싱, rate limiting, 재시도가 포함된 완전한 추출 파이프라인입니다.

```typescript
async extract(options: FetchOptions): Promise<NormalizedContent[]>
```

**파이프라인**:

1. 인증 검증
2. 캐시 확인
3. Rate limit (스로틀)
4. 재시도를 적용한 페치
5. 정규화
6. 결과 캐시
7. 완료 이벤트 발생

**사용**: 모든 인프라를 자동으로 얻으려면 `fetchContent()` 대신 이 메서드를 호출하세요.

#### `authenticate()`

인증 자격 증명을 검증합니다.

```typescript
async authenticate(): Promise<boolean>
```

#### `healthCheck()`

어댑터 헬스 상태를 확인합니다.

```typescript
async healthCheck(): Promise<{
  healthy: boolean;
  latency?: number;
  error?: string;
}>
```

#### `getMetrics()`

어댑터 성능 메트릭을 가져옵니다.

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

어댑터 상태를 초기화합니다 (캐시, 카운터 클리어).

```typescript
async reset(): Promise<void>
```

#### `dispose()`

리소스를 정리합니다 (연결 종료 등).

```typescript
async dispose(): Promise<void>
```

### 구성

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

### 이벤트 이미터

어댑터는 작동 중 이벤트를 발생시킵니다:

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

## CLI API {#cli-api}

터미널 사용을 위한 명령줄 인터페이스입니다.

### 설치

```bash
npm install -g @idiomark/cli
pnpm add -g @idiomark/cli
```

### 명령어

#### `idiomark extract`

플랫폼에서 성격을 추출합니다.

```bash
idiomark extract [options]
```

**옵션**:

| 옵션 | 단축 | 설명 | 기본값 |
|--------|--------|-------------|----------|
| `--github` | `-g` | GitHub 포함 | false |
| `--twitter` | `-t` | Twitter 포함 | false |
| `--reddit` | `-r` | Reddit 포함 | false |
| `--sample-size` | `-n` | 항목 수 | 100 |
| `--output` | `-o` | 출력 디렉터리 | `./idiomark-output` |
| `--verbose` | `-v` | 상세 로깅 | false |
| `--start-date` | | 시작 날짜 | - |
| `--end-date` | | 종료 날짜 | - |

**예제**:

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

Idiomark 파일을 검증합니다.

```bash
idiomark validate <file> [options]
```

**옵션**:

| 옵션 | 단축 | 설명 |
|--------|--------|-------------|
| `--strict` | `-s` | 엄격한 검증 활성화 |
| `--format` | `-f` | 출력 형식 (json, text) |

**예제**:

```bash
# Validate file
idiomark validate profile.idiomark.json

# Strict validation with JSON output
idiomark validate profile.idiomark.json --strict --format json
```

**종료 코드**:

- `0` - 유효
- `1` - 유효하지 않음
- `2` - 에러

#### `idiomark serve`

추론을 위해 Idiomark 파일을 HTTP로 서빙합니다.

```bash
idiomark serve <file> [options]
```

**옵션**:

| 옵션 | 단축 | 설명 | 기본값 |
|--------|--------|-------------|----------|
| `--port` | `-p` | 포트 번호 | 3000 |
| `--model` | `-m` | LLM 모델 | gpt-4 |
| `--host` | `-h` | 호스트 주소 | localhost |

**예제**:

```bash
# Serve on default port
idiomark serve profile.idiomark.json

# Custom port and model
idiomark serve profile.idiomark.json --port 8080 --model claude-3-5-sonnet
```

#### `idiomark info`

Idiomark 파일에 대한 정보를 표시합니다.

```bash
idiomark info <file>
```

**예제**:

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

어댑터를 관리합니다.

```bash
idiomark adapter <command> [options]
```

**명령어**:

- `create` - 새 어댑터 생성
- `validate` - 어댑터 검증
- `test` - 어댑터 테스트
- `list` - 사용 가능한 어댑터 목록
- `info` - 어댑터 정보 표시

**예제**:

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

### 환경 변수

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

## 웹 API {#web-api}

웹 애플리케이션을 위한 HTTP 엔드포인트입니다.

### 기본 URL

```
https://api.idiomark.org/v1
```

### 인증

모든 엔드포인트는 Bearer 토큰 인증이 필요합니다:

```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  https://api.idiomark.org/v1/extract
```

### 엔드포인트

#### POST /extract

추출 작업을 시작합니다.

```bash
POST /v1/extract
```

**요청 본문**:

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

**응답**:

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "estimatedTime": 45
}
```

#### GET /extract/:jobId

추출 작업 상태를 조회합니다.

```bash
GET /v1/extract/:jobId
```

**응답 (처리 중)**:

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "progress": 0.6,
  "currentStep": "Analyzing content...",
  " ETA": 18
}
```

**응답 (완료)**:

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

텍스트를 직접 분석합니다.

```bash
POST /v1/analyze
```

**요청 본문**:

```json
{
  "texts": ["Sample text 1", "Sample text 2"],
  "provider": "anthropic",
  "model": "claude-3-5-sonnet-20241022"
}
```

**응답**:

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

Idiomark 파일을 검증합니다.

```bash
POST /v1/validate
```

**요청 본문**:

```json
{
  "file": { /* IdiomarkFile */ },
  "strict": true
}
```

**응답**:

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

사용 가능한 어댑터를 나열합니다.

```bash
GET /v1/adapters
```

**응답**:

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

어댑터 정보를 가져옵니다.

```bash
GET /v1/adapters/:name
```

**응답**:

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

### 에러 응답

모든 엔드포인트는 일관된 에러 응답을 반환합니다:

```json
{
  "error": {
    "code": "INVALID_AUTH",
    "message": "Invalid authentication credentials",
    "details": {}
  }
}
```

**에러 코드**:

| 코드 | 설명 |
|------|-------------|
| `INVALID_AUTH` | 유효하지 않거나 누락된 인증 |
| `RATE_LIMITED` | rate limit 초과 |
| `INVALID_REQUEST` | 유효하지 않은 요청 매개변수 |
| `PLATFORM_ERROR` | 플랫폼 API 에러 |
| `EXTRACTION_FAILED` | 추출 실패 |
| `VALIDATION_ERROR` | 검증 실패 |

---

## 타입 정의 {#type-definitions}

### IdiomarkFile

완전한 성격 프로필 파일입니다.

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

프로필에 대한 메타데이터입니다.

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

핵심 성격 분석입니다.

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

음성(보이스) 특성입니다.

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

커뮤니케이션 패턴입니다.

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

도메인 전문성입니다.

```typescript
interface Domain {
  name: string;
  confidence: number;       // 0.0 - 1.0
  evidence?: string[];      // Supporting quotes
}
```

### Value

가치관과 신념입니다.

```typescript
interface Value {
  name: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;       // 0.0 - 1.0
}
```

### Knowledge

지식과 주제입니다.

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

## 예제 {#examples}

### 완전한 워크플로우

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

### 커스텀 어댑터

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

**자세한 정보는 다음을 참조하세요:**

- [엔지니어링 표준](./standards.md)
- [아키텍처 결정 기록](./adr.md)
- [운영 런북](./operations.md)
- [개발자 온보딩](./onboarding.md)
