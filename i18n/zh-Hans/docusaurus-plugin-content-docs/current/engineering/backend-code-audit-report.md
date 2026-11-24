# Idiomark 后端代码审计报告

**日期：** 2026-02-12
**审计方：** 自动化代码审计
**范围：** `packages/core/` 与 `packages/cli/` 中的后端实现

---

## 执行摘要 {#executive-summary}

| 类别 | 状态 | 备注 |
|-----------|--------|-------|
| **核心包** | 结构良好、功能全面 | 18 个源文件，约 5,500 行代码 |
| **文档** | 部分覆盖 | ARCHITECTURE.md 很好，但缺少 API 参考 |
| **TypeScript 覆盖** | 优秀 | 类型定义全面 |
| **未记录的功能** | 数量可观 | 约 40% 的代码缺少明确文档 |
| **CLI 覆盖** | 完整 | 所有命令均已实现 |

**关键发现：** 后端代码质量高、架构良好，但已实现的功能与已记录的功能之间存在显著差距。

---

## 1. 核心包：源文件清单 {#1-core-package-source-file-inventory}

### 已实现的源文件 {#implemented-source-files}

| 文件 | 代码行数 | 用途 | 有文档？ |
|-------|------|----------|--------------|
| [index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/index.ts) | 约 105 | 公共 API 导出 | 部分 |
| [types.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) | 约 235 | 核心 TypeScript 接口 | 是 |
| [schema.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/schema.ts) | ？ | Zod 校验 schema | 否 |
| [validator.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/validator.ts) | ？ | Idiomark 文件校验 | 否 |
| [analyzer.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/analyzer.ts) | 约 705 | 人格分析 LLM 封装 | 否 |
| [generator.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/generator.ts) | 约 495 | 带人格的回复生成 | 否 |
| [reader.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/reader.ts) | 约 275 | 高层 Idiomark 文件消费类 | 否 |
| [loader.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/loader.ts) | 约 167 | 文件 I/O 操作 | 否 |
| [extractor.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/extractor.ts) | 约 570 | 平台数据提取编排 | 否 |
| [personality-prompt.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/personality-prompt.ts) | ？ | 系统/回复提示词构建器 | 部分 |
| [prompts.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/prompts.ts) | 约 269 | LLM 分析提示词 | 否 |
| [inference.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/inference.ts) | 约 262 | HTTP 推理服务器 | 部分 |
| [adapters/base.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/base.ts) | 约 1033 | 带限流、缓存、重试的基类适配器 | 否 |
| [adapters/index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/index.ts) | ？ | 适配器注册表 | 否 |
| [adapters/testing/index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/testing/index.ts) | ？ | 测试工具 | 否 |
| [adapters/rest.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/templates/rest.ts) | ？ | REST API 模板 | 否 |
| [adapters/registry.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/registry.ts) | ？ | 适配器动态加载 | 否 |
| [types-v2.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types-v2.ts) | ？ | V2 实验类型 | 部分 |
| [all-types.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/all-types.ts) | ？ | 类型聚合 | 否 |

---

## 2. 未记录的 API 与功能 {#2-undocumented-apis-and-features}

### 2.1 PersonalityAnalyzer（`packages/core/src/analyzer.ts`） {#2-1-personalityanalyzer}

**未记录的功能：**

| API/功能 | 类型 | 描述 |
|-------------|------|-------------|
| `AnalysisOptions` | 接口 | LLM 服务商、模型、分块、缓存的配置 |
| `AnalysisResult` | 接口 | 包含人格、置信度、元数据 |
| `LLMResponse` | 接口 | 带 token 用量的原始 LLM 响应 |
| `PersonalityAnalyzer.analyze()` | 方法 | 主分析入口 |
| `PersonalityAnalyzer.refine()` | 方法 | 用新上下文完善现有分析 |
| `PersonalityAnalyzer.validate()` | 方法 | 校验分析质量 |
| `PersonalityAnalyzer.clearCache()` | 方法 | 清空分析缓存 |
| `analyzeText()` | 函数 | 直接文本分析的便捷函数 |
| 分块策略 | 功能 | 对大输入自动分块 |
| Mock LLM 模式 | 功能 | `provider: 'mock'` 用于测试 |

**配置选项：**
```typescript
interface AnalysisOptions {
  provider?: 'anthropic' | 'openai' | 'mock'
  apiKey?: string
  model?: string
  maxTokens?: number
  chunkSize?: number        // Undocumented!
  cache?: boolean          // Undocumented!
  endpoint?: string        // For OpenAI-compatible APIs
}
```

**环境变量（未记录）：**
- `Idiomark_MAX_TOKENS` - 覆盖默认最大 token 数
- `Idiomark_CHUNK_SIZE` - 覆盖默认分块大小

---

### 2.2 IdiomarkGenerator（`packages/core/src/generator.ts`） {#2-2-idiomarkgenerator}

**未记录的功能：**

| API/功能 | 类型 | 描述 |
|-------------|------|-------------|
| `GenerationOptions` | 接口 | 生成的完整配置 |
| `GenerationResult` | 接口 | 包含内容、模型、token、时间戳 |
| `StreamChunk` | 接口 | 流式响应分块 |
| `StreamCallback` | 类型 | 流式处理的回调类型 |
| `IdiomarkGenerator.generate()` | 方法 | 单次回复生成 |
| `IdiomarkGenerator.generateStream()` | 方法 | 流式回复生成 |
| `IdiomarkGenerator.addHistory()` | 方法 | 向会话历史添加消息 |
| `IdiomarkGenerator.clearHistory()` | 方法 | 清空会话历史 |
| `IdiomarkGenerator.updatePersonality()` | 方法 | 创建后更新人格 |
| `generateResponse()` | 函数 | 便捷函数 |
| `createGenerator()` | 函数 | 便捷函数 |

**流式支持：**
- 完整的 SSE（Server-Sent Events）流式实现
- 分块类型：`content`、`metadata`、`error`、`done`
- 同时支持 Anthropic 与 OpenAI

---

### 2.3 IdiomarkReader（`packages/core/src/reader.ts`） {#2-3-idiomarkreader}

**未记录的功能：**

| API/功能 | 类型 | 描述 |
|-------------|------|-------------|
| `ReaderOptions` | 接口 | 继承 GenerationOptions |
| `IdiomarkReader.fromFile()` | 静态方法 | 从文件路径加载 |
| `IdiomarkReader.fromIdiomarkFile()` | 静态方法 | 从 IdiomarkFile 对象加载 |
| `IdiomarkReader.fromPersonality()` | 静态方法 | 从 Personality 对象加载 |
| `IdiomarkReader.chat()` | 方法 | 交互式会话 |
| `IdiomarkReader.getSystemPrompt()` | 方法 | 获取当前系统提示词 |
| `IdiomarkReader.getMetadata()` | 方法 | 获取 Idiomark 文件元数据 |
| `IdiomarkReader.getPersonalitySummary()` | 方法 | 获取人格摘要 |
| `IdiomarkReader.updatePersonality()` | 方法 | 更新人格 |
| `IdiomarkReader.updateOptions()` | 方法 | 更新生成选项 |
| `loadReader()` | 函数 | 便捷函数 |
| `createReader()` | 函数 | 便捷函数 |

**会话选项（未记录）：**
```typescript
{
  exitCommand?: string    // Default: 'exit'
  greeting?: string      // Optional greeting message
}
```

---

### 2.4 IdiomarkExtractor（`packages/core/src/extractor.ts`） {#2-4-idiomarkextractor}

**未记录的功能：**

| API/功能 | 类型 | 描述 |
|-------------|------|-------------|
| `IdiomarkExtractor.extractFromContent()` | 方法 | 从预先规范化的内容提取 |
| `IdiomarkExtractor.extractFromText()` | 方法 | 从文本字符串提取 |
| `IdiomarkExtractor.extract()` | 方法 | 经由适配器的主提取流程 |
| `extractFromTextString()` | 函数 | 单段文本的便捷函数 |
| `extractFromTextStrings()` | 函数 | 多段文本的便捷函数 |
| `extractFromPlatforms()` | 函数 | 带认证的平台提取 |
| `getSupportedPlatforms()` | 函数 | 列出全部平台 |
| `isPlatformSupported()` | 函数 | 检查平台是否受支持 |
| `getAdapterPackage()` | 函数 | 获取适配器包名 |

**Mock 回退（未记录）：**
- 无内容可用时返回 mock 人格
- 所有适配器失败时自动回退
- 默认时间范围为 90 天

---

### 2.5 Loader API（`packages/core/src/loader.ts`） {#2-5-loader-api}

**未记录的功能：**

| API/功能 | 类型 | 描述 |
|-------------|------|-------------|
| `LoadOptions` | 接口 | validate、throwOnNotFound 选项 |
| `LoadResult` | 接口 | file、path、validated 字段 |
| `loadIdiomarkFile()` | 函数 | 带校验的加载 |
| `loadIdiomarkById()` | 函数 | 按ID从目录加载 |
| `listIdiomarkFiles()` | 函数 | 列出目录中全部 Idiomark 文件 |
| `loadAllIdiomarkFiles()` | 函数 | 从目录加载全部 |
| `writeIdiomarkFile()` | 函数 | 带格式化选项的写入 |
| `deleteIdiomarkFile()` | 函数 | 删除并返回布尔结果 |

**文件扩展名模式（未记录）：**
- 查找：`{id}.idiomark.json`、`{id}.idiomark`、`{id}.json`
- 由 `loadIdiomarkById()` 使用

---

### 2.6 推理服务器（`packages/core/src/inference.ts`） {#2-6-inference-server}

**未记录的功能：**

| API/功能 | 类型 | 描述 |
|-------------|------|-------------|
| `InferenceServerOptions` | 接口 | port、model、personality、generation |
| `IdiomarkInferenceServer.start()` | 方法 | 启动 HTTP 服务器 |
| `IdiomarkInferenceServer.stop()` | 方法 | 停止服务器 |
| 端点：`/health` | GET | 健康检查 |
| 端点：`/personality` | GET | 获取已加载的人格 JSON |
| 端点：`/system-prompt` | GET | 获取系统提示词文本 |
| 端点：`/generate` | POST | 生成回复（返回 JSON） |
| 端点：`/stream` | POST | 生成回复（SSE 流式） |

**服务器请求/响应（未记录）：**
```typescript
// POST /generate or /stream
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

### 2.7 Base Adapter（`packages/core/src/adapters/base.ts`） {#2-7-base-adapter}

**未记录的功能：**

这是一个**重大缺口**——约 1000 行的复杂功能完全没有专门文档。

| 组件 | 描述 | 关键特性 |
|-----------|-------------|---------------|
| `RateLimiter` | 令牌桶限流 | 按端点限额、基于响应头更新、等待时间预测 |
| `CacheManager` | L1/L2 缓存 | LRU 淘汰、TTL 过期、可选持久化 |
| `RetryHandler` | 指数退避 | 抖动、可重试错误检测、最大重试上限 |
| `AuthManager` | 认证处理 | Bearer、OAuth2、API key、Basic 认证 |
| `ErrorHandler` | 错误分类 | AdapterError、RateLimitError、AuthError |
| `MetricsCollector` | 性能追踪 | 延迟（均值/中位数）、计数器 |
| `BaseAdapter` | 抽象基类 | 组合全部组件 |

**配置接口（全部未记录）：**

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

**触发的事件（未记录）：**
- `rateLimitWait` - 等待限流时
- `cacheHit` - 缓存命中时
- `retry` - 尝试重试时
- `fetchComplete` - 抓取完成时
- `reset` - 适配器重置时
- `dispose` - 适配器销毁时

**健康检查响应（未记录）：**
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

**指标响应（未记录）：**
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

### 2.8 CLI 命令（`packages/cli/src/`） {#2-8-cli-commands}

**未记录的命令：**

| 命令 | 选项 | 描述 |
|---------|-----------|-------------|
| `adapter create` | name | 创建新适配器脚手架 |
| `adapter list` | - | 列出全部适配器 |
| `apply` | 多个 | 将 Idiomark 应用到外部系统 |
| `projection-adapter` | - | 管理 projection 适配器 |

**apply 命令选项（未记录）：**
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

## 3. 文档缺口 {#3-documentation-gaps}

### 3.1 缺失的文档文件 {#missing-documentation-files}

| 需要创建 | 优先级 | 内容 |
|---------|-----------|----------|
| `packages/core/API_REFERENCE.md` | **高** | 所有导出函数/类的完整 API 参考 |
| `packages/core/ANALYZER.md` | 高 | PersonalityAnalyzer 使用指南 |
| `packages/core/GENERATOR.md` | 高 | IdiomarkGenerator 使用指南 |
| `packages/core/READER.md` | 高 | IdiomarkReader 使用指南 |
| `packages/core/LOADER.md` | 中 | 文件 I/O 操作指南 |
| `packages/core/INFERENCE_SERVER.md` | 高 | 推理服务器 API 文档 |
| `packages/core/ADAPTER_BASE.md` | **高** | BaseAdapter 实现指南 |
| `packages/cli/COMMANDS.md` | 中 | CLI 命令参考 |
| `packages/core/ENVIRONMENT.md` | 中 | 环境变量参考 |
| `packages/core/ERROR_CODES.md` | 低 | 错误码与处理 |
| `packages/core/STREAMING.md` | 中 | SSE 流式实现指南 |

---

### 3.2 未记录的环境变量 {#undocumented-environment-variables}

| 变量 | 包 | 默认值 | 描述 |
|----------|-----------|----------|--------------|
| `Idiomark_MAX_TOKENS` | core | 131072 | 每次请求的最大 token 数 |
| `Idiomark_CHUNK_SIZE` | core | 200000 | 大文本分析的分块大小 |
| `ANTHROPIC_API_KEY` | core | - | Anthropic API 密钥 |
| `OPENAI_API_KEY` | core | - | OpenAI API 密钥 |

---

### 3.3 未记录的类型导出 {#undocumented-type-exports}

`packages/core/src/index.ts` 中以下内容已导出但未记录：

**函数：**
- `extractFromTextString()`
- `extractFromTextStrings()`
- `extractFromPlatforms()`
- `getSupportedPlatforms()`
- `isPlatformSupported()`
- `getAdapterPackage()`
- `createTextSamples()`（经 analyzer）
- `analyzeText()`（经 analyzer）
- `createGenerator()`
- `generateResponse()`
- `loadReader()`
- `createReader()`

**类：**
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

**类型：**
- `AnalysisOptions`、`AnalysisResult`、`LLMResponse`
- `GenerationOptions`、`GenerationResult`、`StreamChunk`、`StreamCallback`
- `LoadOptions`、`LoadResult`
- `ReaderOptions`
- 全部适配器配置与健康状态类型
- `PlatformAdapter`、`NormalizedContent`、`RawContent`、`FetchOptions`

---

## 4. 推理服务器 API（未记录） {#4-inference-server-api}

### 4.1 端点 {#endpoints}

| 方法 | 端点 | 请求 | 响应 |
|--------|-----------|----------|----------|
| GET | `/health` | - | 健康状态 |
| GET | `/personality` | - | 完整 Idiomark 文件 |
| GET | `/system-prompt` | - | 系统提示词文本 |
| POST | `/generate` | `{message, history?}` | `{response, metadata}` |
| POST | `/stream` | `{message, history?}` | SSE 流 |

### 4.2 CORS 响应头 {#cors-headers}

服务器发送：
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

---

## 5. 错误处理（未记录） {#5-error-handling}

### 5.1 错误类 {#error-classes}

| 类 | 错误码 | 状态码 | 可重试 |
|-------|------|--------|-----------|
| `AdapterError` | UNKNOWN | - |
| `RateLimitError` | RATE_LIMIT_EXCEEDED | 429 | 是 |
| `AuthError` | AUTH_FAILED | 401 | 否 |

### 5.2 可重试错误模式 {#retryable-error-patterns}

```
/ECONNRESET
/ETIMEDOUT
/ENOTFOUND
/ECONNREFUSED
/429/
/50[0-4]/
```

---

## 6. 建议 {#6-recommendations}

### 6.1 文档优先级 {#documentation-priorities}

**立即（P0）：**
1. 创建 `API_REFERENCE.md` - 完整的导出 API 文档
2. 创建 `ADAPTER_BASE.md` - BaseAdapter 复杂且完全无文档
3. 创建 `INFERENCE_SERVER.md` - 服务器 API 功能完整但无文档
4. 创建 `ANALYZER.md` - LLM 集成模式

**高（P1）：**
5. 创建 `GENERATOR.md` - 回复生成模式
6. 创建 `READER.md` - 主消费 API
7. 在 README 中记录环境变量
8. 为所有公共 API 添加 JSDoc 注释

**中（P2）：**
9. 创建 `LOADER.md` - 文件操作
10. 创建 `STREAMING.md` - SSE 实现指南
11. 记录 CLI 的 `apply` 与 `adapter` 子命令
12. 创建错误处理指南

### 6.2 代码质量改进 {#code-quality-improvements}

1. **为所有公共导出添加 JSDoc**
   ```typescript
   /**
    * Extract personality from text content
    * @param text - Text content to analyze
    * @param options - Analysis configuration
    * @returns Promise<AnalysisResult>
    */
   export async function analyzeText(...)
   ```

2. **记录示例文件**
   - 在 packages/core 中添加 examples/ 目录
   - 覆盖常见用例

3. **类型改进**
   - 考虑对可选字段使用更严格的类型
   - 为错误处理添加 branded types

### 6.3 文档结构 {#documentation-structure}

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

## 7. 总结指标 {#7-summary-metrics}

| 指标 | 数值 |
|--------|-------|
| **源文件总数** | 18+ |
| **代码总行数** | 约 5,500 |
| **有文档的公共 API** | 约 20% |
| **无文档的公共 API** | 约 80% |
| **缺失的文档文件** | 12 |
| **未记录的环境变量** | 4 |
| **未记录的 REST 端点** | 5 |
| **未记录的类** | 12+ |

---

## 8. 正面发现 {#8-positive-findings}

1. **架构文档** - [ARCHITECTURE.md](../architecture.md) 优秀且全面
2. **类型安全** - 整体 TypeScript 覆盖优秀
3. **代码组织** - 关注点分离清晰，文件命名良好
4. **导出结构** - 公共 API 面干净、组织有序
5. **错误处理** - BaseAdapter 中错误处理精巧
6. **事件系统** - 事件触发设计良好、贯穿全局
7. **CLI 体验** - 帮助文本与命令结构良好

---

## 结论 {#conclusion}

Idiomark 后端**架构良好、生产就绪**，但存在**显著的文档缺口**。代码质量很高，但开发者必须阅读源码才能理解大部分功能。

**核心要点：** 实施这 12 份优先文档，让文档水平与代码质量看齐。

---

*报告由自动化代码审计生成*
*疑问请参见 [ARCHITECTURE.md](../architecture.md)*
