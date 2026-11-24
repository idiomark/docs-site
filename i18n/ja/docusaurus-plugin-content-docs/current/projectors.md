# プロジェクター

Idiomark のパーソナリティを外部システムに適用します — MCP サーバー、ショッピングエージェント、HTTP API、ゲームボットなど。

## 概要 {#overview}

**プロジェクター** は、Idiomark のパーソナリティを外部システムに **投影** するアダプターです(プラットフォームからパーソナリティを **抽出** するアダプターの逆です)。

```
┌─────────────────────┐         ┌──────────────────────┐
│  Idiomark Personality    │────────▶│  External System     │
│  (voice, values)    │  Apply  │  (MCP, UCP, Games)   │
└─────────────────────┘         └──────────────────────┘
```

## 利用可能なプロジェクター

| プロジェクター  | 説明                                                             | パッケージ               |
| --------------- | ---------------------------------------------------------------- | ------------------------ |
| **MCP Server**  | パーソナリティ駆動のツールを持つ Model Context Protocol サーバー | `@idiomark/projectors/mcp`    |
| **UCP Adapter** | Universal Commerce Protocol のショッピングエージェント           | `@idiomark/projectors/ucp`    |
| **HTTP Server** | パーソナリティで応答する REST API                                | `@idiomark/projectors/http`   |
| **Gaming**      | ゲーム内 NPC とチャットボット(Minecraft、Roblox、VRChat、Fortnite) | `@idiomark/projectors/gaming` |

## アーキテクチャ {#architecture}

すべてのプロジェクターは `BaseProjectionAdapter` を継承しており、次を提供します:

| 機能          | 説明                                     |
| ------------- | ---------------------------------------- |
| レート制限    | 設定可能なリクエストのスロットリング     |
| キャッシング  | パーソナリティ適用のキャッシュ           |
| リトライロジック | 指数バックオフ付きの自動リトライ        |
| メトリクス    | リクエストのカウント、レイテンシの追跡   |
| イベント      | オブザーバビリティのためのイベント発行   |

### パーソナリティモード

すべてのプロジェクターは 3 つのパーソナリティ適用モードをサポートします:

| モード     | 説明                            |
| ---------- | ------------------------------- |
| `strict`   | パーソナリティを最大限に適用    |
| `balanced` | バランスの取れたパーソナリティ(デフォルト) |
| `subtle`   | 控えめなパーソナリティのヒント  |

---

## MCP サーバー

パーソナリティをツールとリソースとして公開する MCP サーバーを作成します。

### 公開されるツール

| ツール              | 説明                                                           |
| ------------------- | -------------------------------------------------------------- |
| `generate_response` | パーソナリティを適用した応答を生成する                         |
| `get_personality`   | パーソナリティのメタデータを照会(voice、values、domains、knowledge) |
| `get_system_prompt` | システムプロンプトのエンコーディングを取得する                 |
| `get_health`        | メトリクス付きのヘルスチェック                                 |

### 公開されるリソース

| リソース             | 説明                                         |
| -------------------- | -------------------------------------------- |
| `idiomark:///personality` | Idiomark ファイル全体                        |
| `idiomark:///voice`       | Voice プロファイル(トーン、フォーマリティ、ユーモアなど) |
| `idiomark:///values`      | 中核となる価値観と原則                       |
| `idiomark:///domains`     | 専門性と関心の領域                           |

### 使い方

```typescript
import { MCPServer } from "@idiomark/projectors/mcp";
import myPersonality from "./my-personality.idiomark";

const server = new MCPServer({
  transport: "stdio", // or 'http'
  port: 3000, // required for http transport
  personality: myPersonality,
});

await server.start();
```

### 設定

```typescript
interface MCPServerConfig {
  transport: "stdio" | "http";
  port?: number;
  personality: IdiomarkFile;
  provider?: "anthropic" | "openai" | "auto";
  model?: string;
}
```

---

## UCP アダプター

パーソナリティを注入した Universal Commerce Protocol のショッピングエージェントを作成します。

### 機能

- **パーソナリティ統合**: 対話スタイル(トーン、フォーマリティ、ユーモア)
- **価値観の整合**: あなたの価値観に合う商品のレコメンド
- **ドメインマッチング**: 関心のあるドメインの商品を優先
- **Voice マッチング**: あなたのコミュニケーションスタイルでの商品説明

### 使い方

```typescript
import { UCPAdapter } from "@idiomark/projectors/ucp";
import myPersonality from "./my-personality.idiomark";

const adapter = new UCPAdapter({
  merchantId: "merchant-123",
  businessName: "My Store",
  personality: myPersonality,
  port: 3000,
});

const result = await adapter.start();
console.log(`Profile at: ${result.profileUrl}`);
```

### UCP プロファイルのフィールド

```typescript
interface UCPProfile {
  ucp_version: string;
  merchant_id: string;
  business_name: string;
  capabilities: UCPCapabilities;
  personality_integration: {
    interaction_style: {
      tone: string;
      formality: number;
      directness: number;
      humor: number;
      enthusiasm: number;
    };
    recommendation_strategy: {
      values_alignment: string[];
      domain_preferences: string[];
      voice_matching: boolean;
    };
    system_prompt: string;
  };
}
```

---

## HTTP サーバー

受信リクエストにパーソナリティを適用するシンプルな REST API です。

### エンドポイント

| エンドポイント   | メソッド | 説明                               |
| ---------------- | ------ | ---------------------------------- |
| `/generate`      | POST   | パーソナリティを適用した応答を生成 |
| `/stream`        | POST   | 応答のストリーミング(SSE)         |
| `/personality`   | GET    | パーソナリティの JSON を表示       |
| `/system-prompt` | GET    | システムプロンプトを表示           |
| `/health`        | GET    | メトリクス付きのヘルスチェック     |

### 使い方

```typescript
import { HTTPServerAdapter } from "@idiomark/projectors/http";
import myPersonality from "./my-personality.idiomark";

const server = new HTTPServerAdapter({
  port: 3000,
  personality: myPersonality,
  provider: "anthropic", // or 'openai'
  model: "claude-3-opus-20240229",
});

await server.start();
```

### リクエスト例

```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello!", "mode": "balanced"}'
```

---

## ゲーミングアダプター

パーソナリティを備えたゲーム内ボットと NPC を作成します。

### 対応ゲーム

| ゲーム        | アダプター         | 機能                                |
| ------------- | ------------------ | ----------------------------------- |
| **Minecraft** | `MinecraftAdapter` | チャット応答、コマンド処理          |
| **Roblox**    | `RobloxAdapter`    | ゲーム内インタラクション、ソーシャル機能 |
| **VRChat**    | `VRChatAdapter`    | ワールドでのインタラクション、アバターの振る舞い |
| **Fortnite**  | `FortniteAdapter`  | バトルロイヤルのチャットとコマンド  |

### 使い方

```typescript
import { MinecraftAdapter } from "@idiomark/projectors/gaming/minecraft";
import myPersonality from "./my-personality.idiomark";

const bot = new MinecraftAdapter({
  name: "MyBot",
  serverConfig: {
    host: "mc.hypixel.net",
    port: 25565,
  },
  personality: myPersonality,
});

await bot.connect();
```

### ゲーミングの機能

- **チャットパーソナリティ**: あなたの声でのゲーム内チャット
- **NPC の振る舞い**: パーソナリティ駆動のキャラクター応答
- **コマンド処理**: パーソナリティを備えたカスタムコマンド
- **アバターのカスタマイズ**: 外見を通じたパーソナリティの表現

---

## CLI クイックスタート

```bash
# 新しい MCP サーバーアダプターを作成
idiomark projector create my-server --type mcp --personality me.idiomark

# Minecraft 用のゲーミングアダプターを作成
idiomark projector create my-mc-bot --type minecraft --personality me.idiomark

# アダプターを検証
idiomark projector validate ./my-server

# アダプターをテスト
idiomark projector test ./my-server

# すべてのアダプター一覧を表示
idiomark projector list
```

---

## `idiomark projector create`

テンプレートから新しいプロジェクションアダプターを作成します。

```bash
idiomark projector create <name> [options]
```

### 引数

| 引数     | 説明                              |
| -------- | --------------------------------- |
| `name`   | アダプター名(kebab-case)         |

### オプション

| フラグ          | エイリアス | 説明                                | デフォルト      |
| --------------- | ----- | ----------------------------------- | -------------- |
| `--type`        | `-t`  | アダプターのタイプ                  | `mcp`          |
| `--personality` | `-p`  | Idiomark ファイルのパス             | 必須           |
| `--output`      | `-o`  | 出力ディレクトリ                    | `./<name>`     |
| `--description` | `-d`  | アダプターの説明                    | 自動生成       |
| `--port`        |       | HTTP アダプターのポート             | `3000`         |
| `--transport`   |       | MCP のトランスポート(`stdio`\|`http`) | `stdio`        |
| `--game`        |       | ゲーミングアダプターのゲームタイプ  | -              |
| `--template`    |       | カスタムテンプレートのパス          | -              |
| `--minimal`     |       | 最小限のテンプレートを生成          | `false`        |
| `--force`       | `-f`  | 既存のディレクトリを上書き          | `false`        |
| `--dry-run`     |       | 作成せずにファイルを表示            | `false`        |

### アダプターのタイプ

| タイプ      | 説明                                |
| ----------- | ----------------------------------- |
| `mcp`       | Model Context Protocol サーバー     |
| `ucp`       | Universal Commerce Protocol アダプター |
| `http`      | HTTP REST API サーバー              |
| `minecraft` | Minecraft サーバーボット            |
| `roblox`    | Roblox ゲームアダプター             |
| `vrchat`    | VRChat ワールドアダプター           |
| `fortnite`  | Fortnite ゲームアダプター           |

### 例

```bash
# MCP サーバーを作成
idiomark projector create my-assistant \
  --type mcp \
  --personality me.idiomark

# Minecraft ボットを作成
idiomark projector create mc-server-bot \
  --type minecraft \
  --personality gamer.idiomark \
  --game minecraft

# カスタムポートで HTTP サーバーを作成
idiomark projector create personality-api \
  --type http \
  --personality me.idiomark \
  --port 8080

# カスタムテンプレートで作成
idiomark projector create custom-server \
  --type mcp \
  --template ./my-template \
  --personality me.idiomark

# ファイルをプレビューするドライラン
idiomark projector create test-server \
  --type mcp \
  --personality me.idiomark \
  --dry-run

# 既存を強制上書き
idiomark projector create my-server \
  --type mcp \
  --personality me.idiomark \
  --force
```

### 出力

```
🎭 Creating Projection Adapter

📦 Adapter Type: MCP Server
👤 Personality: me.idiomark (casual, 75% humor)

📁 Output Directory: ./my-server

📝 Files to create:
────────────────────────────────────
  ✓ src/index.ts          - Entry point
  ✓ src/tools.ts          - MCP tools
  ✓ src/resources.ts      - MCP resources
  ✓ src/handlers.ts       - Request handlers
  ✓ package.json          - Dependencies
  ✓ tsconfig.json         - TypeScript config
  ✓ tsup.config.ts        - Build config
  ✓ README.md             - Documentation
────────────────────────────────────

✅ Adapter created successfully!

🚀 Next steps:
  cd my-server
  npm install
  npm run dev
```

---

## `idiomark projector validate`

プロジェクションアダプター(TypeScript、インポート、Idiomark スキーマ)を検証します。

```bash
idiomark projector validate <path> [options]
```

### 引数

| 引数     | 説明                      |
| -------- | ------------------------- |
| `path`   | アダプターディレクトリのパス |

### オプション

| フラグ         | エイリアス | 説明                         | デフォルト |
| -------------- | ----- | ---------------------------- | ------- |
| `--typescript` | `-t`  | TypeScript のコンパイルをチェック | `true`  |
| `--imports`    | `-i`  | インポートの解決を検証       | `true`  |
| `--schema`     | `-s`  | Idiomark スキーマを検証      | `true`  |
| `--strict`     |       | 厳格モードを有効化           | `false` |
| `--fix`        |       | 問題を自動修正               | `false` |

### 例

```bash
# 基本的な検証
idiomark projector validate ./my-server

# TypeScript のコンパイルをスキップ
idiomark projector validate ./my-server --no-typescript

# 自動修正付きの厳格な検証
idiomark projector validate ./my-server --strict --fix
```

### 出力

```
🔍 Validating Projection Adapter

📂 Path: ./my-server

🔎 Checks:
────────────────────────────────────
  ✓ TypeScript compilation
  ✓ Import resolution
  ✓ Idiomark schema validation
  ✓ File structure
────────────────────────────────────

✅ Adapter is valid!
```

---

## `idiomark projector test`

さまざまなテストモードでプロジェクションアダプターをテストします。

```bash
idiomark projector test <path> [options]
```

### 引数

| 引数     | 説明                      |
| -------- | ------------------------- |
| `path`   | アダプターディレクトリのパス |

### オプション

| フラグ          | エイリアス | 説明                     | デフォルト |
| --------------- | ----- | ------------------------- | ------- |
| `--unit`        | `-u`  | ユニットテストを実行      | `true`  |
| `--integration` | `-I`  | 統合テストを実行          | `false` |
| `--coverage`    | `-c`  | カバレッジレポートを生成  | `false` |
| `--personality` | `-p`  | Idiomark パーソナリティでテスト | -       |
| `--watch`       | `-w`  | ウォッチモード            | `false` |
| `--verbose`     | `-v`  | 詳細な出力                | `false` |

### 例

```bash
# ユニットテストを実行
idiomark projector test ./my-server

# カバレッジ付きのフルテストスイート
idiomark projector test ./my-server \
  --integration \
  --coverage

# 特定のパーソナリティでテスト
idiomark projector test ./my-server \
  --personality ./test-personality.idiomark

# 開発用のウォッチモード
idiomark projector test ./my-server --watch
```

### 出力

```
🧪 Testing Projection Adapter

📂 Path: ./my-server

🔬 Running tests...
────────────────────────────────────
  ✓ Unit tests (12/12 passed)
  ✓ Integration tests (5/5 passed)
  ✓ Personality application
────────────────────────────────────

📊 Coverage Report:
────────────────────────────────────
  Statements: 94.5%
  Branches:   89.2%
  Functions:  96.8%
  Lines:      94.5%
────────────────────────────────────

✅ All tests passed!
```

---

## `idiomark projector list`

ワークスペース内のすべてのプロジェクター一覧を表示します。

```bash
idiomark projector list [options]
```

### オプション

| フラグ     | エイリアス | 説明             | デフォルト |
| ---------- | ----- | ---------------- | ------- |
| `--type`   | `-t`  | タイプで絞り込み | すべて  |
| `--status` | `-s`  | ステータスで絞り込み | すべて  |
| `--search` |       | 名前で検索       | -       |
| `--json`   | `-j`  | JSON 出力        | `false` |
| `--table`  |       | テーブル形式     | `true`  |

### 例

```bash
# すべてのアダプター一覧を表示
idiomark projector list

# タイプで絞り込み
idiomark projector list --type mcp

# ステータスで絞り込み
idiomark projector list --status production

# 名前で検索
idiomark projector list --search "bot"

# JSON 出力
idiomark projector list --json
```

### 出力

```
📋 Projection Adapters

┏━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━┳━━━━━━━━━━━━━┳━━━━━━━━━━━━┓
┃ Name               ┃ Type    ┃ Status      ┃ Port       ┃
┡━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━╇━━━━━━━━━━━━━╇━━━━━━━━━━━━┩
│ my-assistant       │ MCP     │ production  │ -          │
│ mc-bot             │ Minecraft│ dev        │ 25565      │
│ personality-api    │ HTTP    │ staging     │ 8080       │
│ shopping-agent     │ UCP     │ experimental│ -          │
└────────────────────┴─────────┴─────────────┴────────────┘

Total: 4 adapters
```

---

## `idiomark projector info`

アダプターの詳細情報を表示します。

```bash
idiomark projector info <path> [options]
```

### 引数

| 引数     | 説明                      |
| -------- | ------------------------- |
| `path`   | アダプターディレクトリのパス |

### オプション

| フラグ           | エイリアス | 説明              | デフォルト |
| ---------------- | ----- | ----------------- | ------- |
| `--json`         | `-j`  | JSON 出力         | `false` |
| `--dependencies` | `-d`  | 依存関係を表示    | `true`  |

### 例

```bash
# アダプター情報を表示
idiomark projector info ./my-server

# JSON 出力
idiomark projector info ./my-server --json
```

### 出力

```
📋 Adapter Information

📁 Path: ./my-server

📦 Metadata:
────────────────────────────────────
  Name:           my-assistant
  Type:           MCP Server
  Version:        1.0.0
  Status:         production
  Created:        2026-02-10
  Last Updated:   2026-02-11
────────────────────────────────────

👤 Personality:
────────────────────────────────────
  File:           me.idiomark
  Tone:           casual
  Formality:      0.30
  Humor:          0.75
────────────────────────────────────

📦 Dependencies:
────────────────────────────────────
  @idiomark/core           ^2.0.0
  @idiomark/inference      ^2.0.0
  @idiomark/projectors ^2.0.0
────────────────────────────────────

🔧 Configuration:
────────────────────────────────────
  Transport:      stdio
  Port:           -
  Build Target:   es2022
────────────────────────────────────
```

---

## `idiomark projector add-tools`

既存の MCP アダプターにツールを追加します。

```bash
idiomark projector add-tools <path> [options]
```

### 引数

| 引数     | 説明                      |
| -------- | ------------------------- |
| `path`   | アダプターディレクトリのパス |

### オプション

| フラグ          | エイリアス | 説明                | デフォルト |
| --------------- | ----- | ------------------- | ------- |
| `--interactive` | `-i`  | インタラクティブモード | `false` |
| `--tool`        | `-t`  | 追加するツール名    | -       |

### 例

```bash
# インタラクティブモード
idiomark projector add-tools ./my-server --interactive

# 特定のツールを追加
idiomark projector add-tools ./my-server \
  --tool search \
  --tool calculate
```

---

## `idiomark projector add-resources`

既存の MCP アダプターにリソースを追加します。

```bash
idiomark projector add-resources <path> [options]
```

### 引数

| 引数     | 説明                      |
| -------- | ------------------------- |
| `path`   | アダプターディレクトリのパス |

### オプション

| フラグ          | エイリアス | 説明                    | デフォルト |
| --------------- | ----- | ----------------------- | ------- |
| `--interactive` | `-i`  | インタラクティブモード  | `false` |
| `--resource`    | `-r`  | 追加するリソース名      | -       |

### 例

```bash
# インタラクティブモード
idiomark projector add-resources ./my-server --interactive

# 特定のリソースを追加
idiomark projector add-resources ./my-server \
  --resource config \
  --resource logs
```

---

## 生成されるアダプターの構造

### MCP アダプター

```
my-server/
├── src/
│   ├── index.ts          # Entry point
│   ├── tools.ts          # MCP tools definition
│   ├── resources.ts      # MCP resources
│   └── handlers.ts       # Request handlers
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

### ゲーミングアダプター(Minecraft)

```
mc-bot/
├── src/
│   ├── index.ts          # Entry point
│   ├── client.ts         # Game client
│   ├── chat.ts           # Chat handler
│   └── commands.ts       # Command handlers
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

### HTTP アダプター

```
personality-api/
├── src/
│   ├── index.ts          # Server setup
│   ├── routes.ts         # API routes
│   └── middleware.ts     # Middleware
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

---

## 環境変数

| 変数              | 説明                     | デフォルト |
| ----------------- | ------------------------ | ------- |
| `IDIOMARK_API_KEY`     | 推論用の API キー        | -       |
| `Idiomark_MODEL`       | デフォルトのモデル       | `gpt-4` |
| `Idiomark_ADAPTER_DIR` | デフォルトの出力ディレクトリ | `.`     |

## 関連コマンド

- [`idiomark extract`](./cli.md#idiomark-extract) - プラットフォームからパーソナリティを抽出
- [`idiomark validate`](./cli.md#idiomark-validate) - Idiomark ファイルを検証
- [`idiomark serve`](./cli.md#idiomark-serve) - 推論サーバーを起動
