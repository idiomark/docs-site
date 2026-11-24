# Idiomark CLI リファレンス

Idiomark CLI の全コマンドに関する完全なリファレンスです。

## インストール

```bash
npm install -g @idiomark/cli
```

## コマンド

### `idiomark extract` {#idiomark-extract}

接続したプラットフォームからパーソナリティデータを抽出します。

```bash
idiomark extract [options]
```

**オプション:**

| フラグ | エイリアス | 説明 | デフォルト |
|------|-------|-------------|---------|
| `--twitter` | `-t` | Twitter のデータを含める | - |
| `--github` | `-g` | GitHub のデータを含める | - |
| `--reddit` | `-r` | Reddit のデータを含める | - |
| `--output` | `-o` | 出力ファイルのパス | `entity.idiomark` |
| `--sample-size` | `-s` | 分析する投稿数 | `1000` |
| `--verbose` | `-v` | 詳細出力 | `false` |

**例:**

```bash
# Twitter のみから抽出
idiomark extract --twitter -o me.idiomark

# 複数のソースから抽出
idiomark extract -t -g -r -o me.idiomark

# サンプルサイズを指定
idiomark extract --github --sample-size 5000 -o me.idiomark

# デバッグ用の詳細出力
idiomark extract -t -v -o me.idiomark
```

**出力:**

```
🎭 Idiomark Extractor

✅ Personality blueprint saved to me.idiomark

📊 Extraction Summary:
────────────────────────────────────
  Sources:        twitter, github
  Posts analyzed: 1000
  Timeframe:      90 days
  Confidence:     87.5%
────────────────────────────────────

🎭 Personality Preview:
────────────────────────────────────
  Primary tone:   casual
  Formality:      0.30
  Humor:          0.80
  Enthusiasm:     0.70
────────────────────────────────────
```

---

### `idiomark validate` {#idiomark-validate}

Idiomark ファイルをプロトコルスキーマに対して検証します。

```bash
idiomark validate <file> [options]
```

**引数:**

| 引数 | 説明 |
|----------|-------------|
| `file` | 検証する .idiomark ファイルのパス |

**オプション:**

| フラグ | エイリアス | 説明 | デフォルト |
|------|-------|-------------|---------|
| `--strict` | `-s` | 厳格な検証モードを有効化 | `false` |

**例:**

```bash
# 基本的な検証
idiomark validate me.idiomark

# 厳格な検証（全フィールドをチェック）
idiomark validate me.idiomark --strict
```

**出力:**

```
✓ Idiomark Validator

✅ Valid Idiomark file

📋 File Details:
────────────────────────────────────
  Version:     1.0.0
  Entity ID:   idiomark_abc123
  Created:     2026-02-10T00:00:00Z
  Sources:     twitter, github
────────────────────────────────────

✅ All checks passed!
```

**エラー出力:**

```
❌ Validation failed

Errors found:
────────────────────────────────────
  • Missing required field: personality.voice.tone
    Field: personality.voice.tone
  • Confidence must be between 0 and 1
    Field: personality.voice.tone.confidence
────────────────────────────────────
```

---

### `idiomark serve` {#idiomark-serve}

パーソナリティを持つローカル推論サーバーを起動します。

```bash
idiomark serve <file> [options]
```

**引数:**

| 引数 | 説明 |
|----------|-------------|
| `file` | サーブする .idiomark ファイルのパス |

**オプション:**

| フラグ | エイリアス | 説明 | デフォルト |
|------|-------|-------------|---------|
| `--port` | `-p` | リッスンするポート | `3000` |
| `--model` | `-m` | 使用する AI モデル | `gpt-4` |

**例:**

```bash
# デフォルトポートでサーバーを起動
idiomark serve me.idiomark

# ポートを指定
idiomark serve me.idiomark --port 8080

# 別のモデルを使用
idiomark serve me.idiomark --model claude-3-opus
```

**出力:**

```
🚀 Idiomark Inference Server

Server starting...

🌐 Server Details:
────────────────────────────────────
  URL:       http://localhost:3000
  Model:     gpt-4
  Personality: casual
────────────────────────────────────

📝 API Endpoints:
  POST   /generate          Generate response with personality
  GET    /health           Health check
  GET    /personality      View loaded personality

💡 Example:
  curl -X POST http://localhost:3000/generate \
    -H "Content-Type: application/json" \
    -d '{"message": "Hello!"}'

✅ Server ready at http://localhost:3000
```

---

### `idiomark info`

Idiomark ファイルの詳細情報を表示します。

```bash
idiomark info <file>
```

**引数:**

| 引数 | 説明 |
|----------|-------------|
| `file` | 調べる .idiomark ファイルのパス |

**例:**

```bash
idiomark info me.idiomark
```

**出力:**

```
📋 Idiomark File Info

📄 Metadata:
────────────────────────────────────
  Version:        1.0.0
  ID:            idiomark_demo_example
  Created:       2026-02-10T00:00:00Z
  Last Updated:  2026-02-10T00:00:00Z
────────────────────────────────────

👤 Entity:
────────────────────────────────────
  Name:         Demo Developer
  Type:         human
  Sources:      github, twitter, reddit
────────────────────────────────────

🎭 Personality:
────────────────────────────────────
  Voice:
    Tone:          casual (87%)
    Formality:     25%
    Humor:         75%
    Sarcasm:       55%
    Enthusiasm:    82%
    Directness:    65%

    Emoji Usage:   high
    Top Emojis:    🚀 💻 🔥 ✨ 👀
────────────────────────────────────

📚 Domains:
────────────────────────────────────
  • javascript (95%)
  • typescript (89%)
  • react (86%)
────────────────────────────────────

💭 Values:
────────────────────────────────────
  ✓ open_source (90%)
  ✓ developer_experience (88%)
  ✓ type_safety (82%)
  ✗ over_engineering (71%)
────────────────────────────────────
```

---

### `idiomark projection-adapter`

Idiomark のパーソナリティを外部システムに適用するプロジェクションアダプターを作成・管理します。

```bash
idiomark projection-adapter <subcommand> [options]
```

**サブコマンド:**
- `create` - テンプレートから新しいアダプターを作成
- `validate` - アダプターを検証（TypeScript、インポート、スキーマ）
- `test` - カバレッジ付きでアダプターをテスト
- `list` - すべてのアダプターを一覧表示
- `info` - アダプター情報を表示
- `add-tools` - MCP アダプターにツールを追加
- `add-resources` - MCP アダプターにリソースを追加

**例:**

```bash
# MCP サーバーアダプターを作成
idiomark projection-adapter create my-server --type mcp --personality me.idiomark

# アダプターを検証
idiomark projection-adapter validate ./my-server

# カバレッジ付きでテスト
idiomark projection-adapter test ./my-server --coverage

# すべてのアダプターを一覧表示
idiomark projection-adapter list --type mcp
```

📖 **完全なドキュメント:** 詳細なリファレンスは [Projectors](./projectors) を参照してください。

---

## グローバルオプション

| フラグ | 説明 |
|------|-------------|
| `--version`, `-V` | バージョン番号を表示 |
| `--help`, `-h` | ヘルプを表示 |

## 終了コード

| コード | 意味 |
|------|---------|
| `0` | 成功 |
| `1` | エラー |
| `2` | 検証失敗 |

## 設定

Idiomark は環境変数で設定できます:

```bash
# 推論用の API キー
export IDIOMARK_API_KEY="your-key-here"

# デフォルトのモデル
export Idiomark_MODEL="gpt-4"

# serve コマンドのデフォルトポート
export Idiomark_PORT="3000"
```

または `~/.idiomarkrc` の設定ファイルで設定できます:

```json
{
  "model": "gpt-4",
  "port": 3000,
  "outputDir": "~/.idiomark"
}
```
