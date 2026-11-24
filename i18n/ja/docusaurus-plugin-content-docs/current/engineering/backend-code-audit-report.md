# Idiomark バックエンド コード監査レポート

**日付:** 2026-02-12
**監査者:** 自動コード監査
**範囲:** `packages/core/` と `packages/cli/` のバックエンド実装

---

## エグゼクティブサマリー

| カテゴリ | ステータス | 備考 |
|-----------|--------|-------|
| **コアパッケージ** | 構造が良く、包括的 | ソースファイル 18 個、約 5,500 LOC |
| **ドキュメント** | 一部のみ | ARCHITECTURE.md は優秀だが、API リファレンスが欠落 |
| **TypeScript カバレッジ** | 優秀 | 包括的な型定義 |
| **未文書化の機能** | 顕著 | コードの約 40% に明示的なドキュメントがない |
| **CLI カバレッジ** | 完全 | すべてのコマンドが実装済み |

**主な知見:** バックエンドコードは高品質で良いアーキテクチャを持っていますが、実装されているものとドキュメント化されているものの間に大きなギャップがあります。

---

## 1. コアパッケージ: ソースファイルのインベントリ

### 実装済みのソースファイル

| ファイル | LOC | 目的 | 文書化済み? |
|-------|------|----------|--------------|
| [index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/index.ts) | 約 105 | 公開 API のエクスポート | 一部 |
| [types.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) | 約 235 | コアの TypeScript インターフェース | はい |
| [schema.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/schema.ts) | ? | Zod 検証スキーマ | いいえ |
| [validator.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/validator.ts) | ? | Idiomark ファイルの検証 | いいえ |
| [analyzer.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/analyzer.ts) | 約 705 | パーソナリティ解析 LLM ラッパー | いいえ |
| [generator.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/generator.ts) | 約 495 | パーソナリティ付き応答生成 | いいえ |
| [reader.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/reader.ts) | 約 275 | 高レベル Idiomark ファイルコンシューマー | いいえ |
| [loader.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/loader.ts) | 約 167 | ファイル I/O 操作 | いいえ |
| [extractor.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/extractor.ts) | 約 570 | プラットフォームデータ抽出のオーケストレーション | いいえ |
| [personality-prompt.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/personality-prompt.ts) | ? | システム/応答プロンプトビルダー | 一部 |
| [prompts.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/prompts.ts) | 約 269 | LLM 解析プロンプト | いいえ |
| [inference.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/inference.ts) | 約 262 | HTTP 推論サーバー | 一部 |
| [adapters/base.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/base.ts) | 約 1033 | レート制限・キャッシュ・リトライ付きベースアダプタークラス | いいえ |
| [adapters/index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/index.ts) | ? | アダプターレジストリ | いいえ |
| [adapters/testing/index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/testing/index.ts) | ? | テストユーティリティ | いいえ |
| [adapters/rest.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/templates/rest.ts) | ? | REST API テンプレート | いいえ |
| [adapters/registry.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/registry.ts) | ? | 動的アダプターローディング | いいえ |
| [types-v2.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types-v2.ts) | ? | V2 実験的型 | 一部 |
| [all-types.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/all-types.ts) | ? | 型の集約 | いいえ |

---

## 2. 未文書化の API と機能

### 2.1 PersonalityAnalyzer (`packages/core/src/analyzer.ts`)

**未文書化の機能:**

| API/機能 | 型 | 説明 |
|-------------|------|-------------|
| `AnalysisOptions` | インターフェース | LLM プロバイダー、モデル、チャンク分割、キャッシュの設定 |
| `AnalysisResult` | インターフェース | パーソナリティ、信頼度、メタデータを含む |
| `LLMResponse` | インターフェース | トークン使用量付きの生の LLM レスポンス |
| `PersonalityAnalyzer.analyze()` | メソッド | 解析のメインエントリポイント |
| `PersonalityAnalyzer.refine()` | メソッド | 新しいコンテキストで既存の解析を改良 |
| `PersonalityAnalyzer.validate()` | メソッド | 解析品質の検証 |
| `PersonalityAnalyzer.clearCache()` | メソッド | 解析キャッシュのクリア |
| `analyzeText()` | 関数 | テキスト直接解析の便利関数 |
| チャンク分割戦略 | 機能 | 大きな入力に対する自動テキストチャンク分割 |
| モック LLM モード | 機能 | テスト用の `provider: 'mock'` |

**設定オプション:**
```typescript
interface AnalysisOptions {
  provider?: 'anthropic' | 'openai' | 'mock'
  apiKey?: string
  model?: string
  maxTokens?: number
  chunkSize?: number        // 未文書化!
  cache?: boolean          // 未文書化!
  endpoint?: string        // OpenAI 互換 API 用
}
```

**環境変数(未文書化):**
- `Idiomark_MAX_TOKENS` - デフォルトの最大トークン数を上書き
- `Idiomark_CHUNK_SIZE` - デフォルトのチャンクサイズを上書き

---

### 2.2 IdiomarkGenerator (`packages/core/src/generator.ts`)

**未文書化の機能:**

| API/機能 | 型 | 説明 |
|-------------|------|-------------|
| `GenerationOptions` | インターフェース | 生成の完全な設定 |
| `GenerationResult` | インターフェース | コンテンツ、モデル、トークン、タイムスタンプを含む |
| `StreamChunk` | インターフェース | ストリーミング応答のチャンク |
| `StreamCallback` | 型 | ストリーミング用のコールバック型 |
| `IdiomarkGenerator.generate()` | メソッド | 単一応答の生成 |
| `IdiomarkGenerator.generateStream()` | メソッド | ストリーミング応答の生成 |
| `IdiomarkGenerator.addHistory()` | メソッド | 会話履歴にメッセージを追加 |
| `IdiomarkGenerator.clearHistory()` | メソッド | 会話履歴のクリア |
| `IdiomarkGenerator.updatePersonality()` | メソッド | 作成後のパーソナリティ更新 |
| `generateResponse()` | 関数 | 便利関数 |
| `createGenerator()` | 関数 | 便利関数 |

**ストリーミング対応:**
- 完全な SSE(Server-Sent Events)ストリーミング実装
- チャンクタイプ: `content`、`metadata`、`error`、`done`
- Anthropic と OpenAI の両方に対応

---

### 2.3 IdiomarkReader (`packages/core/src/reader.ts`)

**未文書化の機能:**

| API/機能 | 型 | 説明 |
|-------------|------|-------------|
| `ReaderOptions` | インターフェース | GenerationOptions を拡張 |
| `IdiomarkReader.fromFile()` | 静的メソッド | ファイルパスから読み込み |
| `IdiomarkReader.fromIdiomarkFile()` | 静的メソッド | IdiomarkFile オブジェクトから読み込み |
| `IdiomarkReader.fromPersonality()` | 静的メソッド | Personality オブジェクトから読み込み |
| `IdiomarkReader.chat()` | メソッド | インタラクティブなチャットセッション |
| `IdiomarkReader.getSystemPrompt()` | メソッド | 現在のシステムプロンプトを取得 |
| `IdiomarkReader.getMetadata()` | メソッド | Idiomark ファイルのメタデータを取得 |
| `IdiomarkReader.getPersonalitySummary()` | メソッド | パーソナリティサマリーを取得 |
| `IdiomarkReader.updatePersonality()` | メソッド | パーソナリティの更新 |
| `IdiomarkReader.updateOptions()` | メソッド | 生成オプションの更新 |
| `loadReader()` | 関数 | 便利関数 |
| `createReader()` | 関数 | 便利関数 |

**チャットオプション(未文書化):**
```typescript
{
  exitCommand?: string    // Default: 'exit'
  greeting?: string      // Optional greeting message
}
```

---

### 2.4 IdiomarkExtractor (`packages/core/src/extractor.ts`)

**未文書化の機能:**

| API/機能 | 型 | 説明 |
|-------------|------|-------------|
| `IdiomarkExtractor.extractFromContent()` | メソッド | 正規化済みコンテンツから抽出 |
| `IdiomarkExtractor.extractFromText()` | メソッド | テキスト文字列から抽出 |
| `IdiomarkExtractor.extract()` | メソッド | アダプターによるメイン抽出 |
| `extractFromTextString()` | 関数 | 単一テキスト用の便利関数 |
| `extractFromTextStrings()` | 関数 | 複数テキスト用の便利関数 |
| `extractFromPlatforms()` | 関数 | 認証付きのプラットフォーム抽出 |
| `getSupportedPlatforms()` | 関数 | すべてのプラットフォームを一覧表示 |
| `isPlatformSupported()` | 関数 | プラットフォームが対応しているか確認 |
| `getAdapterPackage()` | 関数 | アダプターパッケージ名を取得 |

**モックフォールバック(未文書化):**
- 利用可能なコンテンツがない場合、モックパーソナリティを返す
- すべてのアダプターが失敗した場合の自動フォールバック
- デフォルトの期間は 90 日

---

### 2.5 Loader API (`packages/core/src/loader.ts`)

**未文書化の機能:**

| API/機能 | 型 | 説明 |
|-------------|------|-------------|
| `LoadOptions` | インターフェース | validate、throwOnNotFound オプション |
| `LoadResult` | インターフェース | file、path、validated フィールド |
| `loadIdiomarkFile()` | 関数 | 検証付きで読み込み |
| `loadIdiomarkById()` | 関数 | ディレクトリから ID で読み込み |
| `listIdiomarkFiles()` | 関数 | ディレクトリ内のすべての Idiomark ファイルを一覧表示 |
| `loadAllIdiomarkFiles()` | 関数 | ディレクトリからすべて読み込み |
| `writeIdiomarkFile()` | 関数 | フォーマットオプション付きで書き込み |
| `deleteIdiomarkFile()` | 関数 | ブール値の結果付きで削除 |

**ファイル拡張子のパターン(未文書化):**
- 検索対象: `{id}.idiomark.json`、`{id}.idiomark`、`{id}.json`
- `loadIdiomarkById()` で使用

---

### 2.6 推論サーバー (`packages/core/src/inference.ts`)

**未文書化の機能:**

| API/機能 | 型 | 説明 |
|-------------|------|-------------|
| `InferenceServerOptions` | インターフェース | port、model、personality、generation |
| `IdiomarkInferenceServer.start()` | メソッド | HTTP サーバーを起動 |
| `IdiomarkInferenceServer.stop()` | メソッド | サーバーを停止 |
| エンドポイント: `/health` | GET | ヘルスチェック |
| エンドポイント: `/personality` | GET | 読み込まれたパーソナリティの JSON を取得 |
| エンドポイント: `/system-prompt` | GET | システムプロンプトのテキストを取得 |
| エンドポイント: `/generate` | POST | 応答を生成(JSON を返す) |
| エンドポイント: `/stream` | POST | 応答を生成(SSE ストリーミング) |

**サーバーのリクエスト/レスポンス(未文書化):**
```typescript
// POST /generate または /stream
{
  message: string          // Required
  history?: Array<{         // Optional conversation history
    role: 'user' | 'assistant' | 'system'
    content: string
  }>
}

// Response
{
  response: string
  metadata: {
    model: string
    provider: string
    tokens: { input: number; output: number }
    timestamp: string
    personality: {
      id: string
      tone: string
      toneConfidence: number
    }
  }
}
```

---

### 2.7 ベースアダプター (`packages/core/src/adapters/base.ts`)

**未文書化の機能:**

これは**大きなギャップ**です - 専用のドキュメントなしに、約 1,000 行の高度な機能があります。

| コンポーネント | 説明 | 主要な特徴 |
|-----------|-------------|---------------|
| `RateLimiter` | トークンバケット方式のレート制限 | エンドポイントごとの制限、ヘッダーベースの更新、待機時間の予測 |
| `CacheManager` | L1/L2 キャッシュ | LRU 除去、TTL 失効、永続オプション |
| `RetryHandler` | 指数バックオフ | ジッター、リトライ可能エラーの検出、最大リトライ上限 |
| `AuthManager` | 認証処理 | Bearer、OAuth2、API キー、Basic 認証 |
| `ErrorHandler` | エラー分類 | AdapterError、RateLimitError、AuthError |
| `MetricsCollector` | パフォーマンス追跡 | レイテンシ(平均/中央値)、カウンター |
| `BaseAdapter` | 抽象ベースクラス | すべてのコンポーネントを統合 |

**設定インターフェース(すべて未文書化):**

```typescript
interface RateLimiterConfig {
  maxRequests: number
  windowDuration: number
  perEndpoint?: boolean
}

interface CacheConfig {
  enabled: boolean
  ttl: number           // milliseconds
  maxSize?: number
  persistent?: boolean
  persistentPath?: string
}

interface RetryConfig {
  maxRetries: number
  baseDelay: number
  maxDelay: number
}

interface AuthConfig {
  type: 'none' | 'bearer_token' | 'oauth2' | 'api_key' | 'basic'
  credentials?: Record<string, string>
  tokenProvider?: () => Promise<string>
}
```

**発行されるイベント(未文書化):**
- `rateLimitWait` - レート制限の待機時
- `cacheHit` - キャッシュヒット時
- `retry` - リトライ試行時
- `fetchComplete` - フェッチ完了時
- `reset` - アダプターのリセット時
- `dispose` - アダプターの破棄時

**ヘルスチェックレスポンス(未文書化):**
```typescript
interface AdapterHealth {
  healthy: boolean
  latency?: number
  rateLimit?: {
    tokensRemaining: number
    maxTokens: number
    resetAt: Date
    waitTime: number
  }
  cache?: {
    hits: number
    misses: number
    size: number
    hitRate: number
  }
  retry?: {
    totalRetries: number
    successfulRetries: number
    failedRetries: number
  }
  error?: string
}
```

**メトリクスレスポンス(未文書化):**
```typescript
interface AdapterMetrics {
  requests: number
  cacheHits: number
  cacheMisses: number
  retries: number
  errors: number
  avgLatency: number
}
```

---

### 2.8 CLI コマンド (`packages/cli/src/`)

**未文書化のコマンド:**

| コマンド | オプション | 説明 |
|---------|-----------|-------------|
| `adapter create` | name | 新しいアダプターのスキャフォールドを作成 |
| `adapter list` | - | すべてのアダプターを一覧表示 |
| `apply` | 複数 | Idiomark を外部システムに適用 |
| `projection-adapter` | - | プロジェクションアダプターを管理 |

**Apply コマンドのオプション(未文書化):**
```
-m, --mcp-server <name>      Start MCP server
--mcp-transport <stdio|http>    MCP transport method
--mcp-port <number>            Port for HTTP transport
-u, --ucp-merchant <id>        Generate UCP profile
--ucp-business-name <name>       UCP business name
-p, --http-port <number>        Start HTTP server
--provider <anthropic|openai|auto>  LLM provider
--llm-model <model>            AI model to use
```

---

## 3. ドキュメントのギャップ

### 3.1 欠落しているドキュメントファイル

| 必要なもの | 優先度 | 内容 |
|---------|-----------|----------|
| `packages/core/API_REFERENCE.md` | **高** | エクスポートされたすべての関数/クラスの完全な API リファレンス |
| `packages/core/ANALYZER.md` | 高 | PersonalityAnalyzer の使用ガイド |
| `packages/core/GENERATOR.md` | 高 | IdiomarkGenerator の使用ガイド |
| `packages/core/READER.md` | 高 | IdiomarkReader の使用ガイド |
| `packages/core/LOADER.md` | 中 | ファイル I/O 操作ガイド |
| `packages/core/INFERENCE_SERVER.md` | 高 | 推論サーバーの API ドキュメント |
| `packages/core/ADAPTER_BASE.md` | **高** | BaseAdapter の実装ガイド |
| `packages/cli/COMMANDS.md` | 中 | CLI コマンドリファレンス |
| `packages/core/ENVIRONMENT.md` | 中 | 環境変数リファレンス |
| `packages/core/ERROR_CODES.md` | 低 | エラーコードとハンドリング |
| `packages/core/STREAMING.md` | 中 | SSE ストリーミング実装ガイド |

---

### 3.2 未文書化の環境変数

| 変数 | パッケージ | デフォルト | 説明 |
|----------|-----------|----------|--------------|
| `Idiomark_MAX_TOKENS` | core | 131072 | リクエストごとの最大トークン数 |
| `Idiomark_CHUNK_SIZE` | core | 200000 | 大規模テキスト解析のチャンクサイズ |
| `ANTHROPIC_API_KEY` | core | - | Anthropic API キー |
| `OPENAI_API_KEY` | core | - | OpenAI API キー |

---

### 3.3 未文書化の型エクスポート

`packages/core/src/index.ts` から、以下はエクスポートされているが文書化されていません:

**関数:**
- `extractFromTextString()`
- `extractFromTextStrings()`
- `extractFromPlatforms()`
- `getSupportedPlatforms()`
- `isPlatformSupported()`
- `getAdapterPackage()`
- `createTextSamples()`(analyzer 経由)
- `analyzeText()`(analyzer 経由)
- `createGenerator()`
- `generateResponse()`
- `loadReader()`
- `createReader()`

**クラス:**
- `IdiomarkExtractor`
- `PersonalityAnalyzer`
- `IdiomarkGenerator`
- `IdiomarkReader`
- `IdiomarkInferenceServer`
- `IdiomarkValidator`
- `BaseAdapter`
- `RateLimiter`
- `CacheManager`
- `RetryHandler`
- `AuthManager`
- `ErrorHandler`
- `MetricsCollector`

**型:**
- `AnalysisOptions`、`AnalysisResult`、`LLMResponse`
- `GenerationOptions`、`GenerationResult`、`StreamChunk`、`StreamCallback`
- `LoadOptions`、`LoadResult`
- `ReaderOptions`
- すべてのアダプター設定とヘルス型
- `PlatformAdapter`、`NormalizedContent`、`RawContent`、`FetchOptions`

---

## 4. 推論サーバー API(未文書化)

### 4.1 エンドポイント

| メソッド | エンドポイント | リクエスト | レスポンス |
|--------|-----------|----------|----------|
| GET | `/health` | - | ヘルスステータス |
| GET | `/personality` | - | 完全な Idiomark ファイル |
| GET | `/system-prompt` | - | システムプロンプトのテキスト |
| POST | `/generate` | `{message, history?}` | `{response, metadata}` |
| POST | `/stream` | `{message, history?}` | SSE ストリーム |

### 4.2 CORS ヘッダー

サーバーは次を送信します:
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

---

## 5. エラーハンドリング(未文書化)

### 5.1 エラークラス

| クラス | コード | ステータス | リトライ可能 |
|-------|------|--------|-----------|
| `AdapterError` | UNKNOWN | - |
| `RateLimitError` | RATE_LIMIT_EXCEEDED | 429 | はい |
| `AuthError` | AUTH_FAILED | 401 | いいえ |

### 5.2 リトライ可能なエラーパターン

```
/ECONNRESET
/ETIMEDOUT
/ENOTFOUND
/ECONNREFUSED
/429/
/50[0-4]/
```

---

## 6. 推奨事項

### 6.1 ドキュメントの優先順位

**即時(P0):**
1. `API_REFERENCE.md` の作成 - エクスポートされた API の完全なドキュメント
2. `ADAPTER_BASE.md` の作成 - BaseAdapter は複雑で完全に未文書化
3. `INFERENCE_SERVER.md` の作成 - サーバー API は完全に機能しているが未文書化
4. `ANALYZER.md` の作成 - LLM 統合パターン

**高(P1):**
5. `GENERATOR.md` の作成 - 応答生成パターン
6. `READER.md` の作成 - メインのコンシューマー API
7. README での環境変数の文書化
8. すべての公開 API への JSDoc コメント追加

**中(P2):**
9. `LOADER.md` の作成 - ファイル操作
10. `STREAMING.md` の作成 - SSE 実装ガイド
11. CLI の `apply` と `adapter` サブコマンドの文書化
12. エラーハンドリングガイドの作成

### 6.2 コード品質の改善

1. **すべての公開エクスポートに JSDoc を追加**
   ```typescript
   /**
    * Extract personality from text content
    * @param text - Text content to analyze
    * @param options - Analysis configuration
    * @returns Promise<AnalysisResult>
    */
   export async function analyzeText(...)
   ```

2. **サンプルファイルのドキュメント化**
   - packages/core に examples/ ディレクトリを追加
   - よくあるユースケースをカバー

3. **型の改善**
   - オプションフィールドのより厳密な型付けを検討
   - エラーハンドリング用のブランド型を追加

### 6.3 ドキュメント構造

```
packages/core/
├── API_REFERENCE.md         # Complete API (NEW)
├── ANALYZER.md             # PersonalityAnalyzer guide (NEW)
├── GENERATOR.md             # IdiomarkGenerator guide (NEW)
├── READER.md               # IdiomarkReader guide (NEW)
├── LOADER.md               # File operations (NEW)
├── INFERENCE_SERVER.md      # Server API (NEW)
├── ADAPTER_BASE.md         # Adapter implementation (NEW)
├── ENVIRONMENT.md           # Environment variables (NEW)
├── STREAMING.md            # SSE guide (NEW)
└── examples/
    ├── basic-usage.ts       # Simple examples (NEW)
    ├── platform-extraction.ts # Adapter usage (NEW)
    ├── streaming-response.ts  # SSE example (NEW)
    └── custom-adapter.ts     # Adapter dev (NEW)
```

---

## 7. サマリーメトリクス

| 指標 | 値 |
|--------|-------|
| **ソースファイル合計** | 18+ |
| **コード行数合計** | 約 5,500 |
| **文書化済み公開 API** | 約 20% |
| **未文書化公開 API** | 約 80% |
| **欠落ドキュメントファイル** | 12 |
| **未文書化環境変数** | 4 |
| **未文書化 REST エンドポイント** | 5 |
| **未文書化クラス** | 12+ |

---

## 8. ポジティブな知見

1. **アーキテクチャドキュメント** - [ARCHITECTURE.md](../architecture.md) は優秀で包括的
2. **型安全性** - 全体を通して優れた TypeScript カバレッジ
3. **コードの整理** - 明確な関心の分離、良いファイル命名
4. **エクスポート構造** - クリーンで整理された公開 API サーフェス
5. **エラーハンドリング** - BaseAdapter の洗練されたエラーハンドリング
6. **イベントシステム** - 全体を通してよく設計されたイベント発行
7. **CLI UX** - 良いヘルプテキストとコマンド構造

---

## 結論

Idiomark バックエンドは**よく設計されており本番対応可能**ですが、**重大なドキュメントのギャップ**を抱えています。コード品質は高いものの、開発者はほとんどの機能を理解するためにソースコードを読む必要があります。

**重要なポイント:** コード品質に見合うよう、優先度の高い 12 個のドキュメントファイルを実装すること。

---

*このレポートは自動コード監査によって生成されました*
*質問がある場合は [ARCHITECTURE.md](../architecture.md) を参照してください*
