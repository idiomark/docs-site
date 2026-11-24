# Idiomark - API 文档

> **版本**：1.0.0
> **最后更新**：2026-02-11
> **维护者**：核心工程团队

## 目录 {#table-of-contents}

1. [概述](#overview)
2. [Core API](#core-api)
3. [Adapter API](#adapter-api)
4. [CLI API](#cli-api)
5. [Web API](#web-api)
6. [类型定义](#type-definitions)
7. [示例](#examples)

---

## 概述 {#overview}

Idiomark 提供三套主要 API：

1. **核心库 API** - 供编程访问的 TypeScript/JavaScript 库
2. **Adapter API** - 用于扩展平台支持的平台适配器接口
3. **CLI API** - 供终端使用的命令行接口
4. **Web API** - 供 Web 应用使用的 HTTP 端点

### 基础 URL {#base-url}

- **生产环境**：`https://api.idiomark.org`
- **预发环境**：`https://staging-api.idiomark.org`
- **开发环境**：`http://localhost:3000`

### 认证 {#authentication}

大多数端点需要认证：

```bash
# Bearer token authentication
curl -H "Authorization: Bearer YOUR_TOKEN" https://api.idiomark.org/v1/extract

# API key in query string (not recommended for production)
curl https://api.idiomark.org/v1/extract?apiKey=YOUR_TOKEN
```

---

## Core API {#core-api}

核心库（`@idiomark/core`）提供主要的提取与分析功能。

### 安装 {#installation}

```bash
npm install @idiomark/core
pnpm add @idiomark/core
yarn add @idiomark/core
```

### IdiomarkExtractor {#idiomarkextractor}

从平台提取人格的主类。

#### 构造函数 {#constructor}

```typescript
import { IdiomarkExtractor } from '@idiomark/core';

const extractor = new IdiomarkExtractor(
  options: ExtractionOptions,
  analysisOptions?: AnalysisOptions
);
```

**参数**：

| 参数 | 类型 | 必填 | 说明 |
|-----------|------|-----------|-------------|
| `options` | `ExtractionOptions` | 是 | 提取配置 |
| `analysisOptions` | `AnalysisOptions` | 否 | LLM 分析配置 |

**ExtractionOptions**：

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

**AnalysisOptions**：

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

#### 方法 {#methods}

##### `extract()` {#extract}

主提取方法 - 从平台抓取并分析。

```typescript
async extract(): Promise<IdiomarkResult>
```

**返回**：包含人格档案与元数据的 `IdiomarkResult`。

**示例**：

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

**错误处理**：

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

##### `extractFromContent()` {#extractfromcontent}

从预先规范化的内容中提取人格。

```typescript
async extractFromContent(content: NormalizedContent[]): Promise<IdiomarkResult>
```

**参数**：

| 参数 | 类型 | 说明 |
|-----------|------|-------------|
| `content` | `NormalizedContent[]` | 预先规范化的内容条目 |

**示例**：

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

##### `extractFromText()` {#extractfromtext}

从原始文本字符串提取人格。

```typescript
async extractFromText(
  texts: string[],
  metadata?: {
    platform?: string;
    timestamps?: string[];
  }
): Promise<IdiomarkResult>
```

**示例**：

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

### PersonalityAnalyzer {#personalityanalyzer}

用于直接分析文本的较低层级类。

#### 构造函数 {#constructor-1}

```typescript
import { PersonalityAnalyzer } from '@idiomark/core';

const analyzer = new PersonalityAnalyzer(options?: AnalysisOptions);
```

#### 方法 {#methods-1}

##### `analyze()` {#analyze}

分析文本样本以提取人格。

```typescript
async analyze(samples: TextSample[]): Promise<AnalysisResult>
```

**TextSample**：

```typescript
interface TextSample {
  id: string;
  text: string;
  timestamp?: string;
  platform?: string;
}
```

**示例**：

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

##### `refine()` {#refine}

用补充上下文完善现有人格。

```typescript
async refine(
  currentPersonality: Personality,
  additionalContext: string
): Promise<Personality>
```

**示例**：

```typescript
const refined = await analyzer.refine(
  result.personality,
  'User recently became very interested in AI and machine learning.'
);
```

##### `validate()` {#validate}

校验分析结果的质量。

```typescript
async validate(personality: Personality): Promise<{
  valid: boolean;
  issues: string[];
  confidence: number;
  recommendations: string[];
}>
```

**示例**：

```typescript
const validation = await analyzer.validate(result.personality);

if (!validation.valid) {
  console.error('Issues:', validation.issues);
}
console.log('Recommendations:', validation.recommendations);
```

##### `clearCache()` {#clearcache}

清空内部分析缓存。

```typescript
clearCache(): void
```

### 便捷函数 {#convenience-functions}

#### `extractFromTextString()` {#extractfromtextstring}

从单个文本字符串提取。

```typescript
import { extractFromTextString } from '@idiomark/core';

const result = await extractFromTextString(
  'This is a sample text to analyze.',
  { verbose: true }
);
```

#### `extractFromTextStrings()` {#extractfromtextstrings}

从多个文本字符串提取。

```typescript
import { extractFromTextStrings } from '@idiomark/core';

const result = await extractFromTextStrings(
  ['Text 1', 'Text 2', 'Text 3'],
  { timestamps: ['2025-01-01', '2025-01-02', '2025-01-03'] }
);
```

#### `extractFromPlatforms()` {#extractfromplatforms}

自动配置并从多个平台提取。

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

#### `analyzeText()` {#analyzetext}

直接的文本分析工具。

```typescript
import { analyzeText } from '@idiomark/core';

// Single text
const result1 = await analyzeText('Sample text to analyze');

// Multiple texts
const result2 = await analyzeText(['Text 1', 'Text 2']);
```

#### 平台工具函数 {#platform-utilities}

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

## Adapter API {#adapter-api}

平台适配器继承 `BaseAdapter` 类以提供平台特定功能。

### BaseAdapter {#baseadapter}

提供公共基础设施的抽象基类。

### 抽象方法（必须实现） {#abstract-methods}

#### `fetchContent()` {#fetchcontent}

从平台抓取原始内容。

```typescript
protected abstract fetchContent(
  options: FetchOptions
): Promise<RawContent[]>
```

**FetchOptions**：

```typescript
interface FetchOptions {
  limit?: number;           // Max items to fetch
  startDate?: Date;         // Start of date range
  endDate?: Date;           // End of date range
  includeReplies?: boolean; // Include reply content
  includeReactions?: boolean; // Include reaction/like data
}
```

**RawContent**：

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

**示例**：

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

#### `normalize()` {#normalize}

将原始内容转换为规范化格式。

```typescript
protected abstract normalize(raw: RawContent): NormalizedContent;
```

**NormalizedContent**：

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

**示例**：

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

### 高层方法（内置） {#high-level-methods}

#### `extract()` {#extract-1}

带缓存、限流、重试的完整提取管线。

```typescript
async extract(options: FetchOptions): Promise<NormalizedContent[]>
```

**管线**：

1. 校验认证
2. 检查缓存
3. 限流（节流）
4. 带重试的抓取
5. 规范化
6. 缓存结果
7. 触发完成事件

**用法**：调用此方法而非 `fetchContent()`，即可自动获得全部基础设施。

#### `authenticate()` {#authenticate}

校验认证凭据。

```typescript
async authenticate(): Promise<boolean>
```

#### `healthCheck()` {#healthcheck}

检查适配器健康状态。

```typescript
async healthCheck(): Promise<{
  healthy: boolean;
  latency?: number;
  error?: string;
}>
```

#### `getMetrics()` {#getmetrics}

获取适配器性能指标。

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

#### `reset()` {#reset}

重置适配器状态（清空缓存与计数器）。

```typescript
async reset(): Promise<void>
```

#### `dispose()` {#dispose}

清理资源（关闭连接等）。

```typescript
async dispose(): Promise<void>
```

### 配置 {#configuration}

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

### 事件发射器 {#event-emitter}

适配器在运行过程中会触发事件：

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

供终端使用的命令行接口。

### 安装 {#installation-1}

```bash
npm install -g @idiomark/cli
pnpm add -g @idiomark/cli
```

### 命令 {#commands}

#### `idiomark extract` {#idiomark-extract}

从平台提取人格。

```bash
idiomark extract [options]
```

**选项**：

| 选项 | 简写 | 说明 | 默认值 |
|--------|--------|-------------|----------|
| `--github` | `-g` | 包含 GitHub | false |
| `--twitter` | `-t` | 包含 Twitter | false |
| `--reddit` | `-r` | 包含 Reddit | false |
| `--sample-size` | `-n` | 条目数量 | 100 |
| `--output` | `-o` | 输出目录 | `./idiomark-output` |
| `--verbose` | `-v` | 详细日志 | false |
| `--start-date` | | 起始日期 | - |
| `--end-date` | | 结束日期 | - |

**示例**：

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

#### `idiomark validate` {#idiomark-validate}

校验 Idiomark 文件。

```bash
idiomark validate <file> [options]
```

**选项**：

| 选项 | 简写 | 说明 |
|--------|--------|-------------|
| `--strict` | `-s` | 启用严格校验 |
| `--format` | `-f` | 输出格式（json、text） |

**示例**：

```bash
# Validate file
idiomark validate profile.idiomark.json

# Strict validation with JSON output
idiomark validate profile.idiomark.json --strict --format json
```

**退出码**：

- `0` - 有效
- `1` - 无效
- `2` - 出错

#### `idiomark serve` {#idiomark-serve}

通过 HTTP 提供 Idiomark 文件以供推理。

```bash
idiomark serve <file> [options]
```

**选项**：

| 选项 | 简写 | 说明 | 默认值 |
|--------|--------|-------------|----------|
| `--port` | `-p` | 端口号 | 3000 |
| `--model` | `-m` | LLM 模型 | gpt-4 |
| `--host` | `-h` | 主机地址 | localhost |

**示例**：

```bash
# Serve on default port
idiomark serve profile.idiomark.json

# Custom port and model
idiomark serve profile.idiomark.json --port 8080 --model claude-3-5-sonnet
```

#### `idiomark info` {#idiomark-info}

显示 Idiomark 文件的信息。

```bash
idiomark info <file>
```

**示例**：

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

#### `idiomark adapter` {#idiomark-adapter}

管理适配器。

```bash
idiomark adapter <command> [options]
```

**子命令**：

- `create` - 创建新适配器
- `validate` - 校验适配器
- `test` - 测试适配器
- `list` - 列出可用适配器
- `info` - 显示适配器信息

**示例**：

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

### 环境变量 {#environment-variables}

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

## Web API {#web-api}

供 Web 应用使用的 HTTP 端点。

### 基础 URL {#base-url-1}

```
https://api.idiomark.org/v1
```

### 认证 {#authentication-1}

所有端点均需要 Bearer token 认证：

```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  https://api.idiomark.org/v1/extract
```

### 端点 {#endpoints}

#### POST /extract {#post-extract}

启动一个提取任务。

```bash
POST /v1/extract
```

**请求体**：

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

**响应**：

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "estimatedTime": 45
}
```

#### GET /extract/:jobId {#get-extract-jobid}

查询提取任务状态。

```bash
GET /v1/extract/:jobId
```

**响应（处理中）**：

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "progress": 0.6,
  "currentStep": "Analyzing content...",
  " ETA": 18
}
```

**响应（已完成）**：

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

#### POST /analyze {#post-analyze}

直接分析文本。

```bash
POST /v1/analyze
```

**请求体**：

```json
{
  "texts": ["Sample text 1", "Sample text 2"],
  "provider": "anthropic",
  "model": "claude-3-5-sonnet-20241022"
}
```

**响应**：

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

#### POST /validate {#post-validate}

校验 Idiomark 文件。

```bash
POST /v1/validate
```

**请求体**：

```json
{
  "file": { /* IdiomarkFile */ },
  "strict": true
}
```

**响应**：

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

#### GET /adapters {#get-adapters}

列出可用适配器。

```bash
GET /v1/adapters
```

**响应**：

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

#### GET /adapters/:name {#get-adapters-name}

获取适配器信息。

```bash
GET /v1/adapters/:name
```

**响应**：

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

### 错误响应 {#error-responses}

所有端点返回一致的错误响应：

```json
{
  "error": {
    "code": "INVALID_AUTH",
    "message": "Invalid authentication credentials",
    "details": {}
  }
}
```

**错误码**：

| 错误码 | 说明 |
|------|-------------|
| `INVALID_AUTH` | 认证无效或缺失 |
| `RATE_LIMITED` | 超出限流 |
| `INVALID_REQUEST` | 请求参数无效 |
| `PLATFORM_ERROR` | 平台 API 出错 |
| `EXTRACTION_FAILED` | 提取失败 |
| `VALIDATION_ERROR` | 校验失败 |

---

## 类型定义 {#type-definitions}

### IdiomarkFile {#idiomarkfile}

完整的人格档案文件。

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

### IdiomarkMetadata {#idiomarkmetadata}

关于档案的元数据。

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

### Personality {#personality}

核心人格分析。

```typescript
interface Personality {
  voice: Voice;
  patterns: Patterns;
  domains: Domain[];
  values: Value[];
  knowledge: Knowledge;
}
```

### Voice {#voice}

语言风格特征。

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

### Patterns {#patterns}

沟通模式。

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

### Domain {#domain}

领域专长。

```typescript
interface Domain {
  name: string;
  confidence: number;       // 0.0 - 1.0
  evidence?: string[];      // Supporting quotes
}
```

### Value {#value}

价值观与信念。

```typescript
interface Value {
  name: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;       // 0.0 - 1.0
}
```

### Knowledge {#knowledge}

知识与话题。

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

## 示例 {#examples}

### 完整工作流 {#complete-workflow}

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

### 自定义适配器 {#custom-adapter}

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

**更多信息参见：**

- [工程标准](./standards.md)
- [架构决策记录](./adr.md)
- [运维手册](./operations.md)
- [开发者入职指南](./onboarding.md)
