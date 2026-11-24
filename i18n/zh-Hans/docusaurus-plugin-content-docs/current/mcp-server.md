# Idiomark MCP Server

Idiomark MCP（Model Context Protocol）Server 让 Claude 等 AI 助手能够理解并应用个性上下文。可以把它理解为**个性领域的 Context7** —— Context7 提供代码文档，而这个 Server 提供个性文档。

## 概述 {#overview}

MCP Server 以两种截然不同的模式运行：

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

**对个性数据的只读访问。** 不发起任何外部 API 调用，所有数据留在本地。在未提供 LLM 配置时，这是默认模式。

**可用工具：**
- `query_domain` - 从个性中查询某领域的专业能力
- `check_value_conflict` - 检查文本是否与个性价值观冲突
- `get_voice` - 获取语气参数（语气、正式度、幽默感等）
- `get_system_prompt` - 获取该个性对应的 system prompt

**可用资源：**
- `idiomark:///personality` - 完整的 Idiomark 个性文件
- `idiomark:///metadata` - Idiomark 文件元数据
- `idiomark:///voice` - 语气特征
- `idiomark:///values` - 核心价值观与原则
- `idiomark:///domains` - 专业领域
- `idiomark:///knowledge` - 知识图谱
- `idiomark:///patterns` - 沟通模式

### Engine Mode

**应用个性后的生成模式。** 需要一个 LLM（本地或云端）。在 Context 工具之外额外启用生成类工具。

**额外的工具：**
- `generate_response` - 应用个性生成 AI 回复
- `apply_voice` - 将文本转换为目标个性的语气
- `suggest_actions` - 基于个性价值观建议行动
- `evaluate_alignment` - 评估文本与个性的契合程度

:::tip Privacy First
为了最大程度的隐私，请使用 Engine Mode 配合 Ollama 等本地 LLM。你的个性数据永远不会离开你的机器。
:::

## 安装

```bash
npm install @idiomark/mcp
```

或者直接通过 npx 使用（无需安装）：

```bash
npx @idiomark/mcp --file ./me.idiomark
```

### 系统要求

- Node.js 18.0.0 或更高版本
- 一个 Idiomark 文件（个性蓝图）

## 快速开始

### Context Mode（默认）

最简单的配置 —— 对个性数据的只读访问，无需 LLM：

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark'
  // 不配置 llm = Context mode
})

await server.start()
```

### Engine Mode 配合本地 LLM

在数据不出设备的前提下获得生成能力：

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

### Engine Mode 配合云端 LLM

使用你自己的 API key 获得生成能力：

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

:::warning Data Transmission
使用云端 LLM（Anthropic、OpenAI）时，你的个性数据会被发送给 LLM 提供商。只有在接受这种数据传输的前提下才使用该选项。
:::

## CLI 用法

MCP Server 内置了用于快速配置和测试的 CLI。

### 基本命令

```bash
# Context mode（自动）
npx @idiomark/mcp --file ./me.idiomark

# Engine mode（本地 LLM）
npx @idiomark/mcp --file ./me.idiomark --llm-type ollama

# Engine mode（API key）
npx @idiomark/mcp --file ./me.idiomark --llm-type anthropic --api-key $ANTHROPIC_API_KEY

# HTTP transport
npx @idiomark/mcp --file ./me.idiomark --transport http --port 3000
```

### CLI 选项

| 选项 | 别名 | 描述 | 默认值 |
|------|-------|-------------|---------|
| `--file` | `-f` | Idiomark 文件路径（必填） | - |
| `--transport` | `-t` | 传输类型：stdio 或 http | `stdio` |
| `--port` | `-p` | HTTP 传输使用的端口 | `3000` |
| `--llm-type` | | LLM 提供商 | - |
| `--llm-model` | `-m` | 模型名称 | `llama3.2`（ollama） |
| `--api-key` | `-k` | 云端 LLM 的 API key | - |
| `--llm-base-url` | | LLM API 的自定义 base URL | - |
| `--accept-data-upload` | | 同意向云端 LLM 发送数据 | `false` |
| `--help` | `-h` | 显示帮助信息 | - |

### 支持的 LLM 提供商

#### 本地 LLM（隐私优先）

| 提供商 | 类型 | 隐私 | API Key |
|----------|------|---------|---------|
| **Ollama** | `ollama` | 完全 —— 数据留在本地 | 不需要 |
| **LM Studio** | `lmstudio` | 完全 —— 数据留在本地 | 不需要 |
| **LocalAI** | `localai` | 完全 —— 数据留在本地 | 不需要 |
| **Jan** | `jan` | 完全 —— 数据留在本地 | 不需要 |

#### 云端 LLM（使用用户自己的 API Key）

| 提供商 | 类型 | 隐私 | API Key |
|----------|------|---------|---------|
| **Anthropic** | `anthropic` | 数据发送给提供商 | 需要 |
| **OpenAI** | `openai` | 数据发送给提供商 | 需要 |

## Claude Desktop 集成

MCP Server 可以与 Claude Desktop 无缝集成。

### 简单配置

将以下内容加入你的 Claude Desktop 配置文件（macOS 上为 `~/Library/Application Support/Claude/claude_desktop_config.json`）：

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

### 配合本地 LLM（Ollama）

在保护隐私的前提下获得生成能力：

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

### 配合云端 API Key

获得最大能力：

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

:::info Config File Locations
- **macOS**：`~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**：`%APPDATA%\Claude\claude_desktop_config.json`
- **Linux**：`~/.config/Claude/claude_desktop_config.json`
:::

## API 参考

### IdiomarkMCPServer 类

用于创建 MCP server 的主类。

#### 构造函数

```typescript
new IdiomarkMCPServer(config: IdiomarkMCPServerConfig)
```

#### 配置选项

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

#### 方法

##### `start()`

启动 MCP server。

```typescript
await server.start()
```

##### `stop()`

停止 MCP server。

```typescript
await server.stop()
```

##### `getTools()`

根据当前模式获取可用的 MCP 工具。

```typescript
const tools = server.getTools()
```

##### `getResources()`

获取可用的 MCP 资源。

```typescript
const resources = server.getResources()
```

### 模式配置类型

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

#### LLM 配置类型

**本地 LLM：**

```typescript
interface LocalLLMConfig {
  type: 'ollama' | 'lmstudio' | 'localai' | 'jan'
  model: string
  baseUrl?: string
}
```

**云端 LLM：**

```typescript
interface CloudLLMConfig {
  type: 'anthropic' | 'openai'
  apiKey: string
  model?: string
  baseUrl?: string
}
```

## 工具参考

### Context Mode 工具

#### query_domain

从个性中查询某领域的专业能力。返回置信度得分与依据。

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

检查文本是否与个性价值观冲突。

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

获取该个性的语气参数。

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

获取该个性对应的 system prompt。

```typescript
// Input
{
  mode?: 'strict' | 'balanced' | 'subtle',  // default: 'balanced'
  includeInstructions?: boolean              // default: true
}

// Output: string (system prompt)
```

### Engine Mode 工具（额外提供）

#### generate_response

应用个性生成 AI 回复。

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

在保留语义的前提下，将文本转换为该个性的语气。

```typescript
// Input
{
  text: string,
  strength?: number  // 0-1, default 1
}

// Output: string (transformed text)
```

#### suggest_actions

基于个性价值观与专业领域建议行动。

```typescript
// Input
{
  situation: string,
  options?: string[]  // Optional predefined options to consider
}

// Output: string (suggested actions with reasoning)
```

#### evaluate_alignment

评估文本与个性的契合程度。

```typescript
// Input
{
  text: string,
  aspect?: 'voice' | 'values' | 'overall'  // default: 'overall'
}

// Output: string (alignment score, strengths, weaknesses, suggestions)
```

## 资源参考

通过 MCP 资源直接访问个性数据：

| URI | 名称 | 描述 |
|-----|------|-------------|
| `idiomark:///personality` | 个性 | 完整的 Idiomark 个性文件 |
| `idiomark:///metadata` | 元数据 | Idiomark 文件元数据（实体信息、提取详情） |
| `idiomark:///voice` | 语气档案 | 语气特征 |
| `idiomark:///values` | 核心价值观 | 价值观与原则 |
| `idiomark:///domains` | 领域知识 | 各专业领域及其置信度得分 |
| `idiomark:///knowledge` | 知识图谱 | 高频词条、提及、话题 |
| `idiomark:///patterns` | 沟通模式 | 写作模式（句子长度、emoji 使用） |

## HTTP 传输

对于非 stdio 场景，使用 HTTP 传输：

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  transport: 'http',
  port: 3000
})

await server.start()
```

### HTTP 端点

| 方法 | 路径 | 描述 |
|--------|------|-------------|
| `POST` | `/` | JSON-RPC 消息处理器 |
| `GET` | `/health` | 健康检查端点 |

### 健康检查响应

```json
{
  "status": "ok",
  "server": "idiomark-mcp",
  "mode": "context"
}
```

## 安全

### 加密的 Idiomark 文件

Idiomark 文件可以加密以获得额外安全性。密钥留在本地，数据永不离开你的机器。

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark.enc',
  keyProvider: async () => {
    // Return decryption key
    return await getKeyFromUser()
  }
})
```

### 云端 LLM 数据同意

使用云端 LLM 需要显式同意：

```bash
npx @idiomark/mcp \
  --file ./me.idiomark \
  --llm-type anthropic \
  --api-key $ANTHROPIC_API_KEY \
  --accept-data-upload
```

:::caution Important
使用云端 LLM 时，数据发送前会有警告提示。只有在理解并接受个性数据将被传输给 LLM 提供商后，才继续操作。
:::

## 模式对比

| 特性 | Context Mode | Engine Mode（本地） | Engine Mode（云端） |
|---------|-------------|---------------------|---------------------|
| **隐私** | 最大 —— 数据留在本地 | 最大 —— 数据留在本地 | 数据发送给提供商 |
| **查询工具** | 是 | 是 | 是 |
| **生成工具** | 否 | 是 | 是 |
| **需要 LLM** | 否 | 是（本地） | 是（API key） |
| **回复生成** | 否 | 是 | 是 |
| **语气转换** | 否 | 是 | 是 |
| **行动建议** | 否 | 是 | 是 |
| **契合度评估** | 否 | 是 | 是 |

## 与同类工具的对比

| 特性 | @idiomark/mcp | Context7 | Clueo |
|---------|----------|----------|-------|
| **用途** | 个性上下文 | 代码上下文 | 个性引擎 |
| **数据提取** | 43+ 平台 | 代码库 | 手动配置 |
| **Source-Available** | 是（BUSL 1.1） | 是（BUSL 1.1） | 是（BUSL 1.1） |
| **MCP Server** | 是 | 是 | 是 |
| **本地 LLM** | 是 | 否 | 是 |
| **用户自己的 API Key** | 是 | 否 | 否 |

## 架构 {#architecture}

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

## 故障排查 {#troubleshooting}

### 常见问题

**Server 无法启动：**
- 确认已安装 Node.js 18+
- 核对 Idiomark 文件路径是否正确
- 检查文件权限

**Ollama 连接失败：**
- 确认 Ollama 正在运行：`ollama serve`
- 确认模型已安装：`ollama pull llama3.2`
- 核对 base URL（默认：`http://localhost:11434`）

**云端 LLM 认证失败：**
- 确认你的 API key 有效
- 检查环境变量是否设置正确
- 确认账户仍有可用的 API 额度

### 调试模式

启用详细日志以便调试：

```bash
DEBUG=idiomark:* npx @idiomark/mcp --file ./me.idiomark
```

## 相关资源 {#resources}

- [Idiomark GitHub](https://github.com/idiomark)
- [Context7](https://github.com/upstash/context7) - 本项目的灵感来源
- [MCP 规范](https://spec.modelcontextprotocol.io/) - Model Context Protocol 文档
- [Ollama](https://ollama.ai/) - 本地 LLM 运行时
