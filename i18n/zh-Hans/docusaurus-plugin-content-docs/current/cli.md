# Idiomark CLI 参考

全部 Idiomark CLI 命令的完整参考。

## 安装

```bash
npm install -g @idiomark/cli
```

## 命令

### `idiomark extract` {#idiomark-extract}

从已连接的平台提取个性数据。

```bash
idiomark extract [options]
```

**选项：**

| 标志 | 别名 | 说明 | 默认值 |
|------|------|------|--------|
| `--twitter` | `-t` | 包含 Twitter 数据 | - |
| `--github` | `-g` | 包含 GitHub 数据 | - |
| `--reddit` | `-r` | 包含 Reddit 数据 | - |
| `--output` | `-o` | 输出文件路径 | `entity.idiomark` |
| `--sample-size` | `-s` | 要分析的帖子数量 | `1000` |
| `--verbose` | `-v` | 详细输出 | `false` |

**示例：**

```bash
# Extract from Twitter only
idiomark extract --twitter -o me.idiomark

# Extract from multiple sources
idiomark extract -t -g -r -o me.idiomark

# Custom sample size
idiomark extract --github --sample-size 5000 -o me.idiomark

# Verbose output for debugging
idiomark extract -t -v -o me.idiomark
```

**输出：**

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

对照协议 schema 验证 Idiomark 文件。

```bash
idiomark validate <file> [options]
```

**参数：**

| 参数 | 说明 |
|------|------|
| `file` | 要验证的 .idiomark 文件路径 |

**选项：**

| 标志 | 别名 | 说明 | 默认值 |
|------|------|------|--------|
| `--strict` | `-s` | 启用严格验证模式 | `false` |

**示例：**

```bash
# Basic validation
idiomark validate me.idiomark

# Strict validation (checks all fields)
idiomark validate me.idiomark --strict
```

**输出：**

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

**错误输出：**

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

启动一个带个性的本地推理服务器。

```bash
idiomark serve <file> [options]
```

**参数：**

| 参数 | 说明 |
|------|------|
| `file` | 要运行的 .idiomark 文件路径 |

**选项：**

| 标志 | 别名 | 说明 | 默认值 |
|------|------|------|--------|
| `--port` | `-p` | 监听端口 | `3000` |
| `--model` | `-m` | 使用的 AI 模型 | `gpt-4` |

**示例：**

```bash
# Start server on default port
idiomark serve me.idiomark

# Custom port
idiomark serve me.idiomark --port 8080

# Use different model
idiomark serve me.idiomark --model claude-3-opus
```

**输出：**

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

显示 Idiomark 文件的详细信息。

```bash
idiomark info <file>
```

**参数：**

| 参数 | 说明 |
|------|------|
| `file` | 要查看的 .idiomark 文件路径 |

**示例：**

```bash
idiomark info me.idiomark
```

**输出：**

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

创建和管理将 Idiomark 个性应用到外部系统的投影适配器。

```bash
idiomark projection-adapter <subcommand> [options]
```

**子命令：**
- `create` - 从模板创建新适配器
- `validate` - 验证适配器（TypeScript、导入、schema）
- `test` - 带覆盖率测试适配器
- `list` - 列出所有适配器
- `info` - 显示适配器信息
- `add-tools` - 向 MCP 适配器添加工具
- `add-resources` - 向 MCP 适配器添加资源

**示例：**

```bash
# Create an MCP server adapter
idiomark projection-adapter create my-server --type mcp --personality me.idiomark

# Validate an adapter
idiomark projection-adapter validate ./my-server

# Test with coverage
idiomark projection-adapter test ./my-server --coverage

# List all adapters
idiomark projection-adapter list --type mcp
```

📖 **完整文档：** 完整参考请参见[投影器](./projectors)。

---

## 全局选项

| 标志 | 说明 |
|------|------|
| `--version`, `-V` | 显示版本号 |
| `--help`, `-h` | 显示帮助 |

## 退出码

| 退出码 | 含义 |
|--------|------|
| `0` | 成功 |
| `1` | 错误 |
| `2` | 验证失败 |

## 配置

Idiomark 可以通过环境变量配置：

```bash
# API key for inference
export IDIOMARK_API_KEY="your-key-here"

# Default model
export Idiomark_MODEL="gpt-4"

# Default port for serve command
export Idiomark_PORT="3000"
```

或通过 `~/.idiomarkrc` 配置文件：

```json
{
  "model": "gpt-4",
  "port": 3000,
  "outputDir": "~/.idiomark"
}
```
