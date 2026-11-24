# Idiomark - API ドキュメント

> **バージョン**: 1.0.0
> **最終更新**: 2026-02-11
> **管理者**: コアエンジニアリングチーム

## 目次

1. [概要](#overview)
2. [コア API](#core-api)
3. [アダプター API](#adapter-api)
4. [CLI API](#cli-api)
5. [Web API](#web-api)
6. [型定義](#type-definitions)
7. [例](#examples)

---

## 概要 {#overview}

Idiomark は 3 つの主要な API を公開しています:

1. **コアライブラリ API** - プログラムからのアクセス用 TypeScript/JavaScript ライブラリ
2. **アダプター API** - 対応拡張のためのプラットフォームアダプターインターフェース
3. **CLI API** - ターミナルで使うコマンドラインインターフェース
4. **Web API** - Web アプリケーション向けの HTTP エンドポイント

### ベース URL

- **本番環境**: `https://api.idiomark.org`
- **ステージング**: `https://staging-api.idiomark.org`
- **開発環境**: `http://localhost:3000`

### 認証

ほとんどのエンドポイントは認証を必要とします:

```bash
# Bearer トークン認証
curl -H "Authorization: Bearer YOUR_TOKEN" https://api.idiomark.org/v1/extract

# クエリ文字列での API キー(本番環境では非推奨)
curl https://api.idiomark.org/v1/extract?apiKey=YOUR_TOKEN
```

---

## コア API {#core-api}

コアライブラリ(`@idiomark/core`)は、抽出と解析の主要な機能を提供します。

### インストール

```bash
npm install @idiomark/core
pnpm add @idiomark/core
yarn add @idiomark/core
```

### IdiomarkExtractor

プラットフォームからパーソナリティを抽出するメインクラス。

#### コンストラクター

```typescript
import { IdiomarkExtractor } from '@idiomark/core';

const extractor = new IdiomarkExtractor(
  options: ExtractionOptions,
  analysisOptions?: AnalysisOptions
);
```

**パラメータ**:

| パラメータ | 型 | 必須 | 説明 |
|-----------|------|-----------|-------------|
| `options` | `ExtractionOptions` | はい | 抽出の設定 |
| `analysisOptions` | `AnalysisOptions` | いいえ | LLM 解析の設定 |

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

#### メソッド

##### `extract()`

メインの抽出メソッド - プラットフォームから取得して解析します。

```typescript
async extract(): Promise<IdiomarkResult>
```

**戻り値**: パーソナリティプロフィールとメタデータを含む `IdiomarkResult`。

**例**:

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
// ファイルに保存
await result.save('./output');
```

**エラーハンドリング**:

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

正規化済みコンテンツからパーソナリティを抽出します。

```typescript
async extractFromContent(content: NormalizedContent[]): Promise<IdiomarkResult>
```

**パラメータ**:

| パラメータ | 型 | 説明 |
|-----------|------|-------------|
| `content` | `NormalizedContent[]` | 正規化済みのコンテンツ項目 |

**例**:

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

生のテキスト文字列からパーソナリティを抽出します。

```typescript
async extractFromText(
  texts: string[],
  metadata?: {
    platform?: string;
    timestamps?: string[];
  }
): Promise<IdiomarkResult>
```

**例**:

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

テキストを直接解析する低レベルのクラス。

#### コンストラクター

```typescript
import { PersonalityAnalyzer } from '@idiomark/core';

const analyzer = new PersonalityAnalyzer(options?: AnalysisOptions);
```

#### メソッド

##### `analyze()`

テキストサンプルを解析してパーソナリティを抽出します。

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

**例**:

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

追加のコンテキストで既存のパーソナリティを改良します。

```typescript
async refine(
  currentPersonality: Personality,
  additionalContext: string
): Promise<Personality>
```

**例**:

```typescript
const refined = await analyzer.refine(
  result.personality,
  'User recently became very interested in AI and machine learning.'
);
```

##### `validate()`

解析の品質を検証します。

```typescript
async validate(personality: Personality): Promise<{
  valid: boolean;
  issues: string[];
  confidence: number;
  recommendations: string[];
}>
```

**例**:

```typescript
const validation = await analyzer.validate(result.personality);

if (!validation.valid) {
  console.error('Issues:', validation.issues);
}
console.log('Recommendations:', validation.recommendations);
```

##### `clearCache()`

内部の解析キャッシュをクリアします。

```typescript
clearCache(): void
```

### 便利関数

#### `extractFromTextString()`

単一のテキスト文字列から抽出します。

```typescript
import { extractFromTextString } from '@idiomark/core';

const result = await extractFromTextString(
  'This is a sample text to analyze.',
  { verbose: true }
);
```

#### `extractFromTextStrings()`

複数のテキスト文字列から抽出します。

```typescript
import { extractFromTextStrings } from '@idiomark/core';

const result = await extractFromTextStrings(
  ['Text 1', 'Text 2', 'Text 3'],
  { timestamps: ['2025-01-01', '2025-01-02', '2025-01-03'] }
);
```

#### `extractFromPlatforms()`

自動設定付きで複数のプラットフォームから抽出します。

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

テキストを直接解析するユーティリティ。

```typescript
import { analyzeText } from '@idiomark/core';

// 単一のテキスト
const result1 = await analyzeText('Sample text to analyze');

// 複数のテキスト
const result2 = await analyzeText(['Text 1', 'Text 2']);
```

#### プラットフォームユーティリティ

```typescript
import { getSupportedPlatforms, isPlatformSupported, getAdapterPackage } from '@idiomark/core';

// サポートされているすべてのプラットフォームを取得
const platforms = getSupportedPlatforms();
// { github: '@idiomark/adapter-github', twitter: '@idiomark/adapter-twitter', ... }

// プラットフォームがサポートされているか確認
if (isPlatformSupported('github')) {
  // ...
}

// アダプターパッケージ名を取得
const packageName = getAdapterPackage('github');
// '@idiomark/adapter-github'
```

---

## アダプター API {#adapter-api}

プラットフォームアダプターは `BaseAdapter` クラスを拡張して、プラットフォーム固有の機能を提供します。

### BaseAdapter

共通インフラを提供する抽象ベースクラス。

### 抽象メソッド(実装必須)

#### `fetchContent()`

プラットフォームから生のコンテンツを取得します。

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

**例**:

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

生のコンテンツを正規化フォーマットに変換します。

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

**例**:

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

### 高レベルメソッド(組み込み)

#### `extract()`

キャッシュ、レート制限、リトライを備えた完全な抽出パイプライン。

```typescript
async extract(options: FetchOptions): Promise<NormalizedContent[]>
```

**パイプライン**:

1. 認証の検証
2. キャッシュの確認
3. レート制限(スロットル)
4. リトライ付きフェッチ
5. 正規化
6. 結果のキャッシュ
7. 完了イベントの発行

**使用方法**: すべてのインフラを自動的に得るには、`fetchContent()` の代わりにこのメソッドを呼び出します。

#### `authenticate()`

認証情報を検証します。

```typescript
async authenticate(): Promise<boolean>
```

#### `healthCheck()`

アダプターの健全性ステータスを確認します。

```typescript
async healthCheck(): Promise<{
  healthy: boolean;
  latency?: number;
  error?: string;
}>
```

#### `getMetrics()`

アダプターのパフォーマンスメトリクスを取得します。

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

アダプターの状態をリセットします(キャッシュやカウンターのクリア)。

```typescript
async reset(): Promise<void>
```

#### `dispose()`

リソースをクリーンアップします(接続の切断など)。

```typescript
async dispose(): Promise<void>
```

### 設定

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

### イベントエミッター

アダプターは動作中にイベントを発行します:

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

ターミナルで使うコマンドラインインターフェース。

### インストール

```bash
npm install -g @idiomark/cli
pnpm add -g @idiomark/cli
```

### コマンド

#### `idiomark extract`

プラットフォームからパーソナリティを抽出します。

```bash
idiomark extract [options]
```

**オプション**:

| オプション | 短縮形 | 説明 | デフォルト |
|--------|--------|-------------|----------|
| `--github` | `-g` | GitHub を含める | false |
| `--twitter` | `-t` | Twitter を含める | false |
| `--reddit` | `-r` | Reddit を含める | false |
| `--sample-size` | `-n` | 取得する項目数 | 100 |
| `--output` | `-o` | 出力ディレクトリ | `./idiomark-output` |
| `--verbose` | `-v` | 詳細ロギング | false |
| `--start-date` | | 開始日 | - |
| `--end-date` | | 終了日 | - |

**例**:

```bash
# GitHub から抽出
idiomark extract --github --sample-size 500 --output ./profiles

# 複数のソースから抽出
idiomark extract --github --twitter --sample-size 1000

# 期間を指定
idiomark extract --github --start-date 2025-01-01 --end-date 2025-02-01

# 詳細モード
idiomark extract --github --verbose
```

#### `idiomark validate`

Idiomark ファイルを検証します。

```bash
idiomark validate <file> [options]
```

**オプション**:

| オプション | 短縮形 | 説明 |
|--------|--------|-------------|
| `--strict` | `-s` | 厳密な検証を有効化 |
| `--format` | `-f` | 出力フォーマット (json, text) |

**例**:

```bash
# ファイルを検証
idiomark validate profile.idiomark.json

# JSON 出力での厳密な検証
idiomark validate profile.idiomark.json --strict --format json
```

**終了コード**:

- `0` - 有効
- `1` - 無効
- `2` - エラー

#### `idiomark serve`

推論のために Idiomark ファイルを HTTP で提供します。

```bash
idiomark serve <file> [options]
```

**オプション**:

| オプション | 短縮形 | 説明 | デフォルト |
|--------|--------|-------------|----------|
| `--port` | `-p` | ポート番号 | 3000 |
| `--model` | `-m` | LLM モデル | gpt-4 |
| `--host` | `-h` | ホストアドレス | localhost |

**例**:

```bash
# デフォルトポートで提供
idiomark serve profile.idiomark.json

# カスタムポートとモデル
idiomark serve profile.idiomark.json --port 8080 --model claude-3-5-sonnet
```

#### `idiomark info`

Idiomark ファイルの情報を表示します。

```bash
idiomark info <file>
```

**例**:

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

アダプターを管理します。

```bash
idiomark adapter <command> [options]
```

**コマンド**:

- `create` - 新しいアダプターを作成
- `validate` - アダプターを検証
- `test` - アダプターをテスト
- `list` - 利用可能なアダプターを一覧表示
- `info` - アダプターの情報を表示

**例**:

```bash
# アダプターの一覧表示
idiomark adapter list

# 新しいアダプターを作成
idiomark adapter create reddit --template rest --auth oauth2

# アダプターを検証
idiomark adapter validate ./my-adapter

# アダプターをテスト
idiomark adapter test ./my-adapter --auth token=xxx
```

### 環境変数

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

Web アプリケーション向けの HTTP エンドポイント。

### ベース URL

```
https://api.idiomark.org/v1
```

### 認証

すべてのエンドポイントは Bearer トークン認証を必要とします:

```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  https://api.idiomark.org/v1/extract
```

### エンドポイント

#### POST /extract

抽出ジョブを開始します。

```bash
POST /v1/extract
```

**リクエストボディ**:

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

**レスポンス**:

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "estimatedTime": 45
}
```

#### GET /extract/:jobId

抽出ジョブのステータスを取得します。

```bash
GET /v1/extract/:jobId
```

**レスポンス(処理中)**:

```json
{
  "jobId": "job_abc123...",
  "status": "processing",
  "progress": 0.6,
  "currentStep": "Analyzing content...",
  " ETA": 18
}
```

**レスポンス(完了)**:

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

テキストを直接解析します。

```bash
POST /v1/analyze
```

**リクエストボディ**:

```json
{
  "texts": ["Sample text 1", "Sample text 2"],
  "provider": "anthropic",
  "model": "claude-3-5-sonnet-20241022"
}
```

**レスポンス**:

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

Idiomark ファイルを検証します。

```bash
POST /v1/validate
```

**リクエストボディ**:

```json
{
  "file": { /* IdiomarkFile */ },
  "strict": true
}
```

**レスポンス**:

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

利用可能なアダプターを一覧表示します。

```bash
GET /v1/adapters
```

**レスポンス**:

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

アダプターの情報を取得します。

```bash
GET /v1/adapters/:name
```

**レスポンス**:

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

### エラーレスポンス

すべてのエンドポイントは一貫したエラーレスポンスを返します:

```json
{
  "error": {
    "code": "INVALID_AUTH",
    "message": "Invalid authentication credentials",
    "details": {}
  }
}
```

**エラーコード**:

| コード | 説明 |
|------|-------------|
| `INVALID_AUTH` | 認証が無効または欠落 |
| `RATE_LIMITED` | レート制限を超過 |
| `INVALID_REQUEST` | リクエストパラメータが無効 |
| `PLATFORM_ERROR` | プラットフォーム API エラー |
| `EXTRACTION_FAILED` | 抽出に失敗 |
| `VALIDATION_ERROR` | 検証に失敗 |

---

## 型定義 {#type-definitions}

### IdiomarkFile

完全なパーソナリティプロフィールファイル。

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

プロフィールに関するメタデータ。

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

コアのパーソナリティ解析。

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

ボイスの特性。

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

コミュニケーションパターン。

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

ドメインの専門知識。

```typescript
interface Domain {
  name: string;
  confidence: number;       // 0.0 - 1.0
  evidence?: string[];      // Supporting quotes
}
```

### Value

価値観と信念。

```typescript
interface Value {
  name: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;       // 0.0 - 1.0
}
```

### Knowledge

知識とトピック。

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

## 例 {#examples}

### 完全なワークフロー

```typescript
import {
  IdiomarkExtractor,
  extractFromTextString,
  analyzeText
} from '@idiomark/core';

// 1. プラットフォームから抽出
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

// 2. 結果を保存
await result.save('./profiles');

// 3. パーソナリティを使用
console.log(result.personality.voice.tone.primary);
console.log(result.personality.domains);

// 4. テキストからのクイック解析
const quickResult = await extractFromTextString(
  'I love building open source software!'
);

// 5. 直接解析
const analysis = await analyzeText([
  'Text sample 1',
  'Text sample 2'
]);
```

### カスタムアダプター

```typescript
import { BaseAdapter, AdapterConfig } from '@idiomark/core';

class MyPlatformAdapter extends BaseAdapter {
  constructor(config: AdapterConfig) {
    super(config);
  }

  protected async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    // 自分のプラットフォームから取得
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

// アダプターを使用
const adapter = new MyPlatformAdapter({
  name: 'myplatform',
  auth: { apiKey: 'xxx' }
});

const content = await adapter.extract({ limit: 100 });
```

---

**詳細については以下を参照:**

- [エンジニアリング標準](./standards.md)
- [アーキテクチャ決定記録](./adr.md)
- [運用ランブック](./operations.md)
- [開発者オンボーディング](./onboarding.md)
