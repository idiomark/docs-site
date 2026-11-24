# 投影器（Projectors）

将 Idiomark 人格应用到外部系统 —— MCP 服务器、购物代理、HTTP API、游戏机器人等等。

## 概述

**投影器（Projectors）** 是把 Idiomark 人格**投射（project）**到外部系统上的适配器（与从平台**提取**人格的适配器正好相反）。

```
┌─────────────────────┐         ┌──────────────────────┐
│  Idiomark Personality    │────────▶│  External System     │
│  (voice, values)    │  Apply  │  (MCP, UCP, Games)   │
└─────────────────────┘         └──────────────────────┘
```

## 可用的投影器

| 投影器          | 描述                                                             | 包                        |
| --------------- | ---------------------------------------------------------------- | ------------------------ |
| **MCP Server**  | 带人格驱动工具的 Model Context Protocol 服务器                    | `@idiomark/projectors/mcp`    |
| **UCP Adapter** | Universal Commerce Protocol 购物代理                             | `@idiomark/projectors/ucp`    |
| **HTTP Server** | 以人格回应的 REST API                                            | `@idiomark/projectors/http`   |
| **Gaming**      | 游戏内 NPC 和聊天机器人（Minecraft、Roblox、VRChat、Fortnite）    | `@idiomark/projectors/gaming` |

## 架构

所有投影器都继承自 `BaseProjectionAdapter`，它提供：

| 功能          | 描述                                     |
| ------------- | ---------------------------------------- |
| 速率限制      | 可配置的请求节流                         |
| 缓存          | 缓存人格应用结果                         |
| 重试逻辑      | 指数退避的自动重试                       |
| 指标          | 请求计数、延迟追踪                       |
| 事件          | 面向可观测性的事件发射                   |

### 人格模式

所有投影器支持三种人格应用模式：

| 模式       | 描述                            |
| ---------- | ------------------------------- |
| `strict`   | 最大程度应用人格                |
| `balanced` | 均衡的人格（默认）              |
| `subtle`   | 微妙的人格暗示                  |

---

## MCP Server

创建一个把你的人格暴露为工具和资源的 MCP 服务器。

### 暴露的工具

| 工具                | 描述                                                           |
| ------------------- | -------------------------------------------------------------- |
| `generate_response` | 以你的人格生成回复                                             |
| `get_personality`   | 查询人格元数据（语气、价值观、领域、知识）                     |
| `get_system_prompt` | 获取编码后的系统提示词                                         |
| `get_health`        | 带指标的健康检查                                               |

### 暴露的资源

| 资源                      | 描述                                          |
| -------------------- | -------------------------------------------- |
| `idiomark:///personality` | 完整的 Idiomark 文件                         |
| `idiomark:///voice`       | 语气档案（tone、正式度、幽默等）             |
| `idiomark:///values`      | 核心价值观与原则                             |
| `idiomark:///domains`     | 专长与兴趣领域                               |

### 用法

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

### 配置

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

## UCP Adapter

创建一个注入了你人格的 Universal Commerce Protocol 购物代理。

### 功能

- **人格集成**：交互风格（tone、正式度、幽默）
- **价值观对齐**：符合你价值观的商品推荐
- **领域匹配**：优先推荐你感兴趣领域内的商品
- **语气匹配**：以你的沟通风格撰写商品描述

### 用法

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

### UCP 档案字段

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

## HTTP Server

将你的人格应用于传入请求的简单 REST API。

### 端点

| 端点             | 方法   | 描述                               |
| ---------------- | ------ | ---------------------------------- |
| `/generate`      | POST   | 以人格生成回复                     |
| `/stream`        | POST   | 流式回复（SSE）                    |
| `/personality`   | GET    | 查看人格 JSON                      |
| `/system-prompt` | GET    | 查看系统提示词                     |
| `/health`        | GET    | 带指标的健康检查                   |

### 用法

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

### 请求示例

```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello!", "mode": "balanced"}'
```

---

## 游戏适配器

创建由人格驱动的游戏内机器人和 NPC。

### 支持的游戏

| 游戏          | 适配器             | 功能                                |
| ------------- | ------------------ | ----------------------------------- |
| **Minecraft** | `MinecraftAdapter` | 聊天回复、命令处理                  |
| **Roblox**    | `RobloxAdapter`    | 游戏交互、社交功能                  |
| **VRChat**    | `VRChatAdapter`    | 世界交互、Avatar 行为               |
| **Fortnite**  | `FortniteAdapter`  | 大逃杀聊天与命令                    |

### 用法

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

### 游戏功能

- **聊天人格**：以你的语气进行游戏内聊天
- **NPC 行为**：由人格驱动的角色回应
- **命令处理**：带人格的自定义命令
- **Avatar 定制**：通过外观表达人格

---

## CLI 快速上手

```bash
# 创建一个新的 MCP 服务器适配器
idiomark projector create my-server --type mcp --personality me.idiomark

# 为 Minecraft 创建游戏适配器
idiomark projector create my-mc-bot --type minecraft --personality me.idiomark

# 校验适配器
idiomark projector validate ./my-server

# 测试适配器
idiomark projector test ./my-server

# 列出所有适配器
idiomark projector list
```

---

## `idiomark projector create`

从模板创建新的投影适配器。

```bash
idiomark projector create <name> [options]
```

### 参数

| 参数     | 描述                              |
| -------- | --------------------------------- |
| `name`   | 适配器名称（kebab-case）          |

### 选项

| 标志            | 别名  | 描述                                | 默认值         |
| --------------- | ----- | ----------------------------------- | -------------- |
| `--type`        | `-t`  | 适配器类型                          | `mcp`          |
| `--personality` | `-p`  | Idiomark 文件路径                   | 必填           |
| `--output`      | `-o`  | 输出目录                            | `./<name>`     |
| `--description` | `-d`  | 适配器描述                          | 自动生成       |
| `--port`        |       | HTTP 适配器端口                     | `3000`         |
| `--transport`   |       | MCP 传输方式（`stdio`\|`http`）     | `stdio`        |
| `--game`        |       | 游戏适配器的游戏类型                | -              |
| `--template`    |       | 自定义模板路径                      | -              |
| `--minimal`     |       | 生成最小模板                        | `false`        |
| `--force`       | `-f`  | 覆盖已有目录                        | `false`        |
| `--dry-run`     |       | 只展示文件而不创建                  | `false`        |

### 适配器类型

| 类型        | 描述                                |
| ----------- | ----------------------------------- |
| `mcp`       | Model Context Protocol 服务器       |
| `ucp`       | Universal Commerce Protocol 适配器  |
| `http`      | HTTP REST API 服务器                |
| `minecraft` | Minecraft 服务器机器人              |
| `roblox`    | Roblox 游戏适配器                   |
| `vrchat`    | VRChat 世界适配器                   |
| `fortnite`  | Fortnite 游戏适配器                 |

### 示例

```bash
# 创建 MCP 服务器
idiomark projector create my-assistant \
  --type mcp \
  --personality me.idiomark

# 创建 Minecraft 机器人
idiomark projector create mc-server-bot \
  --type minecraft \
  --personality gamer.idiomark \
  --game minecraft

# 创建自定义端口的 HTTP 服务器
idiomark projector create personality-api \
  --type http \
  --personality me.idiomark \
  --port 8080

# 使用自定义模板创建
idiomark projector create custom-server \
  --type mcp \
  --template ./my-template \
  --personality me.idiomark

# 预演以预览文件
idiomark projector create test-server \
  --type mcp \
  --personality me.idiomark \
  --dry-run

# 强制覆盖已有目录
idiomark projector create my-server \
  --type mcp \
  --personality me.idiomark \
  --force
```

### 输出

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

校验投影适配器（TypeScript、导入、Idiomark schema）。

```bash
idiomark projector validate <path> [options]
```

### 参数

| 参数     | 描述                      |
| -------- | ------------------------- |
| `path`   | 适配器目录路径            |

### 选项

| 标志           | 别名  | 描述                         | 默认值  |
| -------------- | ----- | ---------------------------- | ------- |
| `--typescript` | `-t`  | 检查 TypeScript 编译         | `true`  |
| `--imports`    | `-i`  | 验证导入可解析               | `true`  |
| `--schema`     | `-s`  | 校验 Idiomark schema         | `true`  |
| `--strict`     |       | 启用严格模式                 | `false` |
| `--fix`        |       | 自动修复问题                 | `false` |

### 示例

```bash
# 基本校验
idiomark projector validate ./my-server

# 跳过 TypeScript 编译
idiomark projector validate ./my-server --no-typescript

# 严格校验并自动修复
idiomark projector validate ./my-server --strict --fix
```

### 输出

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

以多种测试模式测试投影适配器。

```bash
idiomark projector test <path> [options]
```

### 参数

| 参数     | 描述                      |
| -------- | ------------------------- |
| `path`   | 适配器目录路径            |

### 选项

| 标志            | 别名  | 描述                      | 默认值  |
| --------------- | ----- | ------------------------- | ------- |
| `--unit`        | `-u`  | 运行单元测试              | `true`  |
| `--integration` | `-I`  | 运行集成测试              | `false` |
| `--coverage`    | `-c`  | 生成覆盖率报告            | `false` |
| `--personality` | `-p`  | 使用指定 Idiomark 人格测试 | -       |
| `--watch`       | `-w`  | 监视模式                  | `false` |
| `--verbose`     | `-v`  | 详细输出                  | `false` |

### 示例

```bash
# 运行单元测试
idiomark projector test ./my-server

# 带覆盖率的完整测试套件
idiomark projector test ./my-server \
  --integration \
  --coverage

# 使用特定人格测试
idiomark projector test ./my-server \
  --personality ./test-personality.idiomark

# 开发用的监视模式
idiomark projector test ./my-server --watch
```

### 输出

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

列出工作区中的所有投影器。

```bash
idiomark projector list [options]
```

### 选项

| 标志       | 别名  | 描述             | 默认值  |
| ---------- | ----- | ---------------- | ------- |
| `--type`   | `-t`  | 按类型过滤       | 全部    |
| `--status` | `-s`  | 按状态过滤       | 全部    |
| `--search` |       | 按名称搜索       | -       |
| `--json`   | `-j`  | JSON 输出        | `false` |
| `--table`  |       | 表格格式         | `true`  |

### 示例

```bash
# 列出所有适配器
idiomark projector list

# 按类型过滤
idiomark projector list --type mcp

# 按状态过滤
idiomark projector list --status production

# 按名称搜索
idiomark projector list --search "bot"

# JSON 输出
idiomark projector list --json
```

### 输出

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

显示适配器的详细信息。

```bash
idiomark projector info <path> [options]
```

### 参数

| 参数     | 描述                      |
| -------- | ------------------------- |
| `path`   | 适配器目录路径            |

### 选项

| 标志             | 别名  | 描述              | 默认值  |
| ---------------- | ----- | ----------------- | ------- |
| `--json`         | `-j`  | JSON 输出         | `false` |
| `--dependencies` | `-d`  | 显示依赖          | `true`  |

### 示例

```bash
# 显示适配器信息
idiomark projector info ./my-server

# JSON 输出
idiomark projector info ./my-server --json
```

### 输出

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

为现有 MCP 适配器添加工具。

```bash
idiomark projector add-tools <path> [options]
```

### 参数

| 参数     | 描述                      |
| -------- | ------------------------- |
| `path`   | 适配器目录路径            |

### 选项

| 标志            | 别名  | 描述                | 默认值  |
| --------------- | ----- | ------------------- | ------- |
| `--interactive` | `-i`  | 交互模式            | `false` |
| `--tool`        | `-t`  | 要添加的工具名      | -       |

### 示例

```bash
# 交互模式
idiomark projector add-tools ./my-server --interactive

# 添加指定工具
idiomark projector add-tools ./my-server \
  --tool search \
  --tool calculate
```

---

## `idiomark projector add-resources`

为现有 MCP 适配器添加资源。

```bash
idiomark projector add-resources <path> [options]
```

### 参数

| 参数     | 描述                      |
| -------- | ------------------------- |
| `path`   | 适配器目录路径            |

### 选项

| 标志            | 别名  | 描述                  | 默认值  |
| --------------- | ----- | --------------------- | ------- |
| `--interactive` | `-i`  | 交互模式              | `false` |
| `--resource`    | `-r`  | 要添加的资源名        | -       |

### 示例

```bash
# 交互模式
idiomark projector add-resources ./my-server --interactive

# 添加指定资源
idiomark projector add-resources ./my-server \
  --resource config \
  --resource logs
```

---

## 生成的适配器结构

### MCP 适配器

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

### 游戏适配器（Minecraft）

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

### HTTP 适配器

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

## 环境变量

| 变量              | 描述                     | 默认值  |
| ----------------- | ------------------------ | ------- |
| `IDIOMARK_API_KEY`     | 推理用 API 密钥          | -       |
| `Idiomark_MODEL`       | 默认模型                 | `gpt-4` |
| `Idiomark_ADAPTER_DIR` | 默认输出目录             | `.`     |

## 相关命令

- [`idiomark extract`](./cli.md#idiomark-extract) - 从平台提取人格
- [`idiomark validate`](./cli.md#idiomark-validate) - 校验 Idiomark 文件
- [`idiomark serve`](./cli.md#idiomark-serve) - 启动推理服务器
