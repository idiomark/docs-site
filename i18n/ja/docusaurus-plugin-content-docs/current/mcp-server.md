# Idiomark MCP Server

Idiomark MCP（Model Context Protocol）サーバーは、Claude などの AI アシスタントがパーソナリティコンテキストを理解し適用できるようにします。**パーソナリティ版の Context7** と考えてください — Context7 がコードドキュメントを提供するのに対し、これはパーソナリティのドキュメントを提供します。

## 概要 {#overview}

MCP サーバーは 2 つの異なるモードで動作します:

```
+-------------------------------------------------------------+
|                    Idiomark MCP Server                          |
|                                                             |
|  +-------------------+       +-------------------+         |
|  |   Context Mode    |       |   Engine Mode      |         |
|  |    (Read-Only)    |       |   (Generative)     |         |
|  +-------------------+       +-------------------+         |
|                                                             |
|  Context: Like Context7 serves code,                        |
|           this serves personality "documentation"            |
|                                                             |
|  Engine:   Generates responses with personality              |
|           applied (local LLM or user's API key)             |
+-------------------------------------------------------------+
```

### Context Mode

**読み取り専用のパーソナリティデータアクセス。** 外部 API 呼び出しはなく、すべてのデータはローカルに留まります。LLM 設定がない場合はこれがデフォルトモードです。

**利用可能なツール:**
- `query_domain` - パーソナリティからドメインの専門性を照会
- `check_value_conflict` - テキストがパーソナリティの価値観と矛盾していないか確認
- `get_voice` - Voice パラメータ（トーン、フォーマルさ、ユーモアなど）を取得
- `get_system_prompt` - このパーソナリティのシステムプロンプトを取得

**利用可能なリソース:**
- `idiomark:///personality` - Idiomark パーソナリティファイル全体
- `idiomark:///metadata` - Idiomark ファイルのメタデータ
- `idiomark:///voice` - Voice の特徴
- `idiomark:///values` - 核心的な価値観と原則
- `idiomark:///domains` - ドメインの専門分野
- `idiomark:///knowledge` - ナレッジグラフ
- `idiomark:///patterns` - コミュニケーションパターン

### Engine Mode

**パーソナリティを適用する生成モード。** LLM（ローカルまたはクラウド）が必要です。Context のツールすべてに加えて生成ツールが使えます。

**追加ツール:**
- `generate_response` - パーソナリティを適用して AI 応答を生成
- `apply_voice` - パーソナリティの voice に合わせてテキストを変換
- `suggest_actions` - パーソナリティの価値観に基づいてアクションを提案
- `evaluate_alignment` - テキストがパーソナリティにどれだけ合致しているか評価

:::tip プライバシーファースト
最大限のプライバシーのためには、Ollama のようなローカル LLM で Engine モードを使ってください。パーソナリティデータはマシンの外に出ません。
:::

## インストール

```bash
npm install @idiomark/mcp
```

または npx で直接使います（インストール不要）:

```bash
npx @idiomark/mcp --file ./me.idiomark
```

### 要件

- Node.js 18.0.0 以上
- Idiomark ファイル（パーソナリティ設計図）

## クイックスタート

### Context Mode（デフォルト）

最もシンプルなセットアップ — LLM 不要でパーソナリティデータへの読み取り専用アクセス:

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark'
  // No llm config = Context mode
})

await server.start()
```

### ローカル LLM での Engine Mode

データをデバイス上に留めつつ生成機能を使う場合:

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  mode: {
    mode: 'engine',
    llm: {
      type: 'ollama',
      model: 'llama3.2'
    }
  }
})

await server.start()
```

### クラウド LLM での Engine Mode

自分の API キーで生成機能を使う場合:

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  mode: {
    mode: 'engine',
    llm: {
      type: 'anthropic',
      apiKey: process.env.ANTHROPIC_API_KEY
    }
  }
})

await server.start()
```

:::warning データ送信について
クラウド LLM（Anthropic、OpenAI）を使う場合、パーソナリティデータは LLM プロバイダーに送信されます。このデータ送信を受け入れられる場合のみ、このオプションを使用してください。
:::

## CLI の利用

MCP サーバーには、クイックセットアップとテストのための CLI が含まれています。

### 基本コマンド

```bash
# Context mode (automatic)
npx @idiomark/mcp --file ./me.idiomark

# Engine mode (local LLM)
npx @idiomark/mcp --file ./me.idiomark --llm-type ollama

# Engine mode (API key)
npx @idiomark/mcp --file ./me.idiomark --llm-type anthropic --api-key $ANTHROPIC_API_KEY

# HTTP transport
npx @idiomark/mcp --file ./me.idiomark --transport http --port 3000
```

### CLI オプション

| フラグ | エイリアス | 説明 | デフォルト |
|------|-------|-------------|---------|
| `--file` | `-f` | Idiomark ファイルのパス（必須） | - |
| `--transport` | `-t` | トランスポートタイプ: stdio または http | `stdio` |
| `--port` | `-p` | HTTP トランスポートのポート | `3000` |
| `--llm-type` | | LLM プロバイダー | - |
| `--llm-model` | `-m` | モデル名 | `llama3.2`（ollama の場合） |
| `--api-key` | `-k` | クラウド LLM 用の API キー | - |
| `--llm-base-url` | | LLM API のカスタムベース URL | - |
| `--accept-data-upload` | | クラウド LLM へのデータ送信を受け入れる | `false` |
| `--help` | `-h` | ヘルプメッセージを表示 | - |

### 対応 LLM プロバイダー

#### ローカル LLM（プライバシーファースト）

| プロバイダー | タイプ | プライバシー | API キー |
|----------|------|---------|---------|
| **Ollama** | `ollama` | 完全 — データはローカルに留まる | 不要 |
| **LM Studio** | `lmstudio` | 完全 — データはローカルに留まる | 不要 |
| **LocalAI** | `localai` | 完全 — データはローカルに留まる | 不要 |
| **Jan** | `jan` | 完全 — データはローカルに留まる | 不要 |

#### クラウド LLM（ユーザーの API キー）

| プロバイダー | タイプ | プライバシー | API キー |
|----------|------|---------|---------|
| **Anthropic** | `anthropic` | データはプロバイダーに送信される | 必須 |
| **OpenAI** | `openai` | データはプロバイダーに送信される | 必須 |

## Claude Desktop 統合

MCP サーバーは Claude Desktop とシームレスに統合されます。

### シンプルな設定

Claude Desktop の設定ファイル（macOS では `~/Library/Application Support/Claude/claude_desktop_config.json`）に以下を追加します:

```json
{
  "mcpServers": {
    "my-personality": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark"
      ]
    }
  }
}
```

### ローカル LLM（Ollama）と組み合わせる

プライバシーを保ちながら生成機能を使う場合:

```json
{
  "mcpServers": {
    "my-personality-engine": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark",
        "--llm-type",
        "ollama",
        "--llm-model",
        "llama3.2"
      ]
    }
  }
}
```

### クラウド API キーと組み合わせる

最大限の機能のためには:

```json
{
  "mcpServers": {
    "my-personality-api": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark",
        "--llm-type",
        "anthropic",
        "--api-key",
        "${ANTHROPIC_API_KEY}"
      ],
      "env": {
        "ANTHROPIC_API_KEY": "${ANTHROPIC_API_KEY}"
      }
    }
  }
}
```

:::info 設定ファイルの場所
- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
- **Linux**: `~/.config/Claude/claude_desktop_config.json`
:::

## API リファレンス

### IdiomarkMCPServer クラス

MCP サーバーを作成するためのメインサーバークラスです。

#### コンストラクタ

```typescript
new IdiomarkMCPServer(config: IdiomarkMCPServerConfig)
```

#### 設定オプション

```typescript
interface IdiomarkMCPServerConfig {
  // Path to Idiomark file or IdiomarkFile object
  idiomarkFile: string | IdiomarkFile

  // Transport type (default: 'stdio')
  transport?: 'stdio' | 'http'

  // Port for HTTP transport (default: 3000)
  port?: number

  // Server mode configuration
  mode?: ServerModeConfig

  // Key provider for encrypted Idiomark files
  keyProvider?: () => string | Promise<string>
}
```

#### メソッド

##### `start()`

MCP サーバーを起動します。

```typescript
await server.start()
```

##### `stop()`

MCP サーバーを停止します。

```typescript
await server.stop()
```

##### `getTools()`

現在のモードに応じた利用可能な MCP ツールを取得します。

```typescript
const tools = server.getTools()
```

##### `getResources()`

利用可能な MCP リソースを取得します。

```typescript
const resources = server.getResources()
```

### モード設定の型

#### ContextModeConfig

```typescript
interface ContextModeConfig {
  mode: 'context'
  // Context mode is read-only - no LLM config needed
}
```

#### EngineModeConfig

```typescript
interface EngineModeConfig {
  mode: 'engine'
  llm: LLMConfig
  acceptDataUpload?: boolean // For cloud LLMs
}
```

#### LLM 設定の型

**ローカル LLM:**

```typescript
interface LocalLLMConfig {
  type: 'ollama' | 'lmstudio' | 'localai' | 'jan'
  model: string
  baseUrl?: string
}
```

**クラウド LLM:**

```typescript
interface CloudLLMConfig {
  type: 'anthropic' | 'openai'
  apiKey: string
  model?: string
  baseUrl?: string
}
```

## ツールリファレンス

### Context Mode のツール

#### query_domain

パーソナリティからドメインの専門性を照会します。信頼度スコアと証拠を返します。

```typescript
// Input
{
  domain: string // Domain name (e.g., "rust", "web-development")
}

// Output
{
  found: boolean,
  domain: { name: string, confidence: number, evidence: string[] } | null,
  message: string
}
```

#### check_value_conflict

テキストがパーソナリティの価値観と矛盾していないか確認します。

```typescript
// Input
{
  text: string // Text to check against values
}

// Output
{
  hasConflict: boolean,
  conflicts: Array<{ name: string, sentiment: string }>,
  message: string
}
```

#### get_voice

パーソナリティの voice パラメータを取得します。

```typescript
// Input
{} // No parameters required

// Output
{
  tone: { primary: string, confidence: number },
  formality: number,    // 0-1
  humor: number,        // 0-1
  sarcasm: number,      // 0-1
  enthusiasm: number,   // 0-1
  directness: number    // 0-1
}
```

#### get_system_prompt

このパーソナリティのシステムプロンプトを取得します。

```typescript
// Input
{
  mode?: 'strict' | 'balanced' | 'subtle',  // default: 'balanced'
  includeInstructions?: boolean              // default: true
}

// Output: string (system prompt)
```

### Engine Mode のツール（追加）

#### generate_response

パーソナリティを適用した AI 応答を生成します。

```typescript
// Input
{
  message: string,
  mode?: 'strict' | 'balanced' | 'subtle',
  context?: Array<{
    role: 'user' | 'assistant' | 'system',
    content: string
  }>
}

// Output: string (generated response)
```

#### apply_voice

意味を保ちながら、パーソナリティの voice に合わせてテキストを変換します。

```typescript
// Input
{
  text: string,
  strength?: number  // 0-1, default 1
}

// Output: string (transformed text)
```

#### suggest_actions

パーソナリティの価値観とドメインに基づいてアクションを提案します。

```typescript
// Input
{
  situation: string,
  options?: string[]  // Optional predefined options to consider
}

// Output: string (suggested actions with reasoning)
```

#### evaluate_alignment

テキストがパーソナリティにどれだけ合致しているか評価します。

```typescript
// Input
{
  text: string,
  aspect?: 'voice' | 'values' | 'overall'  // default: 'overall'
}

// Output: string (alignment score, strengths, weaknesses, suggestions)
```

## リソースリファレンス

MCP リソース経由でパーソナリティデータに直接アクセスできます:

| URI | 名前 | 説明 |
|-----|------|-------------|
| `idiomark:///personality` | Personality | Idiomark パーソナリティファイル全体 |
| `idiomark:///metadata` | Metadata | Idiomark ファイルのメタデータ（エンティティ情報、抽出の詳細） |
| `idiomark:///voice` | Voice Profile | Voice の特徴 |
| `idiomark:///values` | Core Values | 価値観と原則 |
| `idiomark:///domains` | Domain Knowledge | 信頼度スコア付きの専門分野 |
| `idiomark:///knowledge` | Knowledge Graph | 頻出用語、言及、トピック |
| `idiomark:///patterns` | Communication Patterns | 文章パターン（文の長さ、絵文字の使用） |

## HTTP トランスポート

stdio 以外のシナリオでは HTTP トランスポートを使います:

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  transport: 'http',
  port: 3000
})

await server.start()
```

### HTTP エンドポイント

| メソッド | パス | 説明 |
|--------|------|-------------|
| `POST` | `/` | JSON-RPC メッセージハンドラー |
| `GET` | `/health` | ヘルスチェックエンドポイント |

### ヘルスチェックのレスポンス

```json
{
  "status": "ok",
  "server": "idiomark-mcp",
  "mode": "context"
}
```

## セキュリティ

### 暗号化された Idiomark ファイル

Idiomark ファイルは追加のセキュリティのために暗号化できます。鍵はローカルに留まり、データはマシンの外に出ません。

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark.enc',
  keyProvider: async () => {
    // Return decryption key
    return await getKeyFromUser()
  }
})
```

### クラウド LLM へのデータ同意

クラウド LLM の使用には明示的な同意が必要です:

```bash
npx @idiomark/mcp \
  --file ./me.idiomark \
  --llm-type anthropic \
  --api-key $ANTHROPIC_API_KEY \
  --accept-data-upload
```

:::caution 重要
クラウド LLM を使う場合、データ送信前に警告が表示されます。パーソナリティデータが LLM プロバイダーに送信されることを理解し、受け入れられる場合のみ進めてください。
:::

## モード比較

| 機能 | Context Mode | Engine Mode（ローカル） | Engine Mode（クラウド） |
|---------|-------------|---------------------|---------------------|
| **プライバシー** | 最大 — データはローカルに留まる | 最大 — データはローカルに留まる | データはプロバイダーに送信される |
| **照会ツール** | Yes | Yes | Yes |
| **生成ツール** | No | Yes | Yes |
| **LLM 必須** | No | Yes（ローカル） | Yes（API キー） |
| **応答生成** | No | Yes | Yes |
| **Voice 変換** | No | Yes | Yes |
| **アクション提案** | No | Yes | Yes |
| **整合性評価** | No | Yes | Yes |

## 類似ツールとの比較

| 機能 | @idiomark/mcp | Context7 | Clueo |
|---------|----------|----------|-------|
| **目的** | パーソナリティコンテキスト | コードコンテキスト | パーソナリティエンジン |
| **データ抽出** | 43+ プラットフォーム | コードベース | 手動設定 |
| **Source-Available** | Yes（BUSL 1.1） | Yes（BUSL 1.1） | Yes（BUSL 1.1） |
| **MCP サーバー** | Yes | Yes | Yes |
| **ローカル LLM** | Yes | No | Yes |
| **ユーザーの API キー** | Yes | No | No |

## アーキテクチャ {#architecture}

```
@idiomark/mcp/
+-- src/
|   +-- server.ts       # Main MCPServer class
|   +-- modes/
|   |   +-- context.ts  # Context mode implementation
|   |   +-- engine.ts   # Engine mode implementation
|   +-- types.ts        # TypeScript types
|   +-- cli.ts          # CLI entry point
|   +-- index.ts        # Main exports
+-- package.json
+-- tsconfig.json
+-- tsup.config.ts
+-- README.md
```

## トラブルシューティング {#troubleshooting}

### よくある問題

**サーバーが起動しない:**
- Node.js 18+ がインストールされているか確認
- Idiomark ファイルのパスが正しいか確認
- ファイルの権限を確認

**Ollama への接続が失敗する:**
- Ollama が動いているか確認: `ollama serve`
- モデルがインストールされているか確認: `ollama pull llama3.2`
- ベース URL を確認（デフォルト: `http://localhost:11434`）

**クラウド LLM の認証が失敗する:**
- API キーが有効か確認
- 環境変数が正しく設定されているか確認
- API クレジットが残っているか確認

### デバッグモード

デバッグ用に詳細なロギングを有効にします:

```bash
DEBUG=idiomark:* npx @idiomark/mcp --file ./me.idiomark
```

## リソース {#resources}

- [Idiomark GitHub](https://github.com/idiomark)
- [Context7](https://github.com/upstash/context7) - このプロジェクトのインスピレーション源
- [MCP Specification](https://spec.modelcontextprotocol.io/) - Model Context Protocol のドキュメント
- [Ollama](https://ollama.ai/) - ローカル LLM ランタイム
