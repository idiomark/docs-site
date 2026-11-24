---
title: IDE 集成 | Idiomark
description: 将 Idiomark 开发者档案与 GitHub Copilot 和 Cursor AI 集成，生成符合你个人编码风格的代码。
keywords: [idiomark, ide, copilot, cursor, github copilot, cursor ai, developer profile, code generation, idiomarkd]
sidebar_position: 15
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# IDE 集成

Idiomark 与主流 AI 驱动的 IDE 提供集成，帮助你生成符合你独特开发者风格的代码。借助 IdiomarkD（Idiomark for Developers）档案，你可以定制 AI 编码助手，使其遵循你的约定、偏好和模式。

## 总览 {#overview}

IdiomarkD 档案会捕捉你的行为化编码模式：

| 维度 | 捕获的内容 | 对 AI 的影响 |
|-----------|------------------|--------------|
| **认知风格** | 解决问题的方法、学习风格 | AI 解释方案的方式 |
| **代码结构** | 函数长度、复杂度容忍度、组织方式 | 代码结构方面的建议 |
| **命名约定** | 变量、类型、常量的命名 | 建议代码中的变量名 |
| **错误处理** | 快速失败 vs 优雅降级、日志级别 | 代码中的错误处理模式 |
| **测试** | 覆盖率阈值、mock 策略 | 测试生成风格 |
| **代码评审** | 关注领域、细节挑剔 | 评审意见的风格 |

:::info 什么是 IdiomarkD？
IdiomarkD（Idiomark for Developers）是 Idiomark 协议的扩展，专为开发者行为档案设计。它使用 `profile_type: "developer"` 来与一般的个性档案区分。详见 [IdiomarkD 文档](/idiomarkd)。
:::

---

## 选择你的 IDE

<Tabs>
  <TabItem value="copilot" label="GitHub Copilot" default>

## GitHub Copilot 集成

`@idiomark/copilot-integration` 包提供与 VS Code 中 GitHub Copilot 的集成。

### 安装

```bash
# From the monorepo
cd packages/copilot-integration
npm install
npm run build
```

### 配置

#### 1. 创建 IdiomarkD 档案

首先，使用 Idiomark CLI 创建你的开发者档案：

```bash
# Analyze your codebase to generate a IdiomarkD profile
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. 设置环境

```bash
# Set the profile path
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json
```

#### 3. VS Code 设置

添加到你的 `.vscode/settings.json`：

```json
{
  "github.copilot.inlineSuggest.count": 5,
  "github.copilot.enable": {
    "*": true
  }
}
```

### 以编程方式使用

```typescript
import { createCopilotIntegration, COPILOT_LIMITATIONS } from '@idiomark/copilot-integration'

// Initialize integration
const integration = createCopilotIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true
})

const result = await integration.init()

if (!result.success) {
  console.error('Failed to initialize:', result.error)
}

// Get the active profile
const profile = integration.getActiveProfile()
console.log('Profile loaded:', profile?.metadata?.identity?.name)

// Check limitations
console.log('Known limitations:', COPILOT_LIMITATIONS)
```

### Copilot 的档案结构

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Developer Name"
    }
  },
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.7,
      "max_function_length": 25,
      "complexity_tolerance": "moderate",
      "file_organization": "co-located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE"
      }
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "on_error_only",
      "logging_level": "warn"
    },
    "testing": {
      "temperament": "pragmatic_not_zealot",
      "coverage_threshold": 0.7,
      "test_external_dependencies": true,
      "mock_strategy": "external_only"
    }
  }
}
```

### 局限性

:::warning 重要局限性
GitHub Copilot 的公开 API 对自定义集成有明显的限制：

1. **不支持系统提示词**：Copilot Chat API 不支持自定义 system prompt
2. **仅限配置注入**：只能通过 VS Code 工作区配置进行注入
3. **无运行时上下文**：初始化后无法修改 Copilot 的上下文
4. **token 限制**：档案注入会占用补全建议的 token
:::

### 替代方案

由于 Copilot 的 API 有限，可以使用以下替代方法：

#### 配置注释

在代码中添加特殊注释，让 Copilot 识别：

```typescript
// @idiomarkd-config
// Developer: Senior Full Stack Developer
// Problem Solving: iterative_refinement
// Learning: experimental
// Functional: 0.7
// Naming: camelCase
```

#### 自定义代码片段

生成符合你风格的 VS Code 代码片段：

```json
// .vscode/snippets.code-snippets
{
  "Error Handler": {
    "prefix": "eh",
    "body": [
      "try {",
      "  $1",
      "} catch (error) {",
      "  console.warn('[${2:module}]', error)",
      "  $3",
      "}"
    ],
    "description": "Error handler with graceful degradation"
  }
}
```

  </TabItem>
  <TabItem value="cursor" label="Cursor AI">

## Cursor AI 集成

`@idiomark/cursor-integration` 包提供与 Cursor AI 编辑器的集成。

### 安装

```bash
# From the monorepo
cd packages/cursor-integration
npm install
npm run build
```

### 配置

#### 1. 创建 IdiomarkD 档案

```bash
# Analyze your codebase to generate a IdiomarkD profile
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. 设置环境变量

```bash
# Set the profile path
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json

# Launch Cursor
cursor .
```

### 以编程方式使用

```typescript
import {
  initCursorIntegration,
  createCursorIntegration
} from '@idiomark/cursor-integration'

// Initialize with environment-based profile
const result = await initCursorIntegration()

if (result.success) {
  console.log('IdiomarkD loaded successfully')

  // Get the integration instance
  const integration = createCursorIntegration()

  // Get active profile
  const profile = integration.getActiveProfile()
  console.log('Profile loaded:', profile?.metadata?.identity?.name)

  // Generate prompt injection for Cursor
  const prompt = integration.getPromptInjection()
  console.log('Prompt injection:', prompt)
}
```

### 提示词注入格式

该集成会生成一个包含以下内容的 system prompt：

```markdown
## Developer Profile
**Name:** Senior Full Stack Developer
**Version:** 1.1.0

## Behavioral Preferences

### Cognitive Style
- **Problem Solving:** iterative_refinement
- **Learning Style:** experimental
- **Documentation:** code_first_comments_selective

### Code Structure
- **Functional Preference:** 0.7
- **Max Function Length:** 25
- **Complexity:** moderate
- **Organization:** co-located

### Naming Conventions
- **Philosophy:** descriptive_over_brief
- **Variables:** camelCase
- **Types:** PascalCase
- **Constants:** UPPER_SNAKE

### Error Handling
- **Philosophy:** graceful_degradation
- **Fail Fast:** No
- **Error Context:** on_error_only
- **Logging:** warn

### Testing
- **Temperament:** pragmatic_not_zealot
- **Coverage Target:** 0.7
- **Test External:** Yes
- **Mock Strategy:** external_only
```

### 结合 AI 个性层

可选地添加一个 AI 个性层以获得更强的控制：

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "behavioral": { ... },
  "ai_personality": {
    "voice": {
      "tone": {
        "primary": "professional_friendly",
        "certainty": 0.8
      },
      "formality": "semi_formal",
      "humor": "subtle"
    },
    "code_generation": {
      "prefer_patterns_over_raw_code": true,
      "include_explanations": "on_request",
      "comment_style": "minimal_but_meaningful"
    },
    "interaction": {
      "question_response_style": "direct_with_context",
      "error_communication": "suggestive_not_prescriptive",
      "suggestion_openness": "offers_alternatives"
    }
  }
}
```

### Cursor 规则文件

在项目根目录创建一个引用你档案的 `.cursorrules` 文件：

```
# IdiomarkD Integration

This project uses Idiomark for Developers for code generation consistency.

## Developer Profile

- **Problem Solving**: Iterative refinement - prefer incremental improvements
- **Code Structure**: Functional preference (0.7), max 25 lines per function
- **Naming**: Descriptive over brief, camelCase variables, PascalCase types
- **Error Handling**: Graceful degradation, warn-level logging
- **Testing**: Pragmatic (70% coverage), mock external dependencies only

## Code Review Focus Areas

- Architecture and maintainability
- Error handling patterns
- Asynchronous code patterns
```

  </TabItem>
</Tabs>

---

## 通用集成模式

### 档案加载模式

两个集成都采用类似的档案加载模式：

```typescript
interface IntegrationOptions {
  /** Path to IdiomarkD profile file */
  profilePath?: string
  /** Enable debug logging */
  debug?: boolean
}

interface IntegrationResult {
  success: boolean
  profile?: DevBehavior
  error?: string
}
```

### 环境检测

两个集成都会检测各自的运行环境：

```typescript
// Copilot environment detection
const isCopilot = typeof window !== 'undefined' && (
  'vscode' in (window as any).constructor.name ||
  'github.github' in (window as any).document.URL
)

// Cursor environment detection
const isCursor = !!process.env.CURSOR_VERSION ||
  (typeof window !== 'undefined' &&
   'cursor' in (window as any).navigator.userAgent.toLowerCase())
```

### 档案校验

所有档案在使用前都会经过校验：

```typescript
// Required fields for IdiomarkD profiles
const requiredFields = {
  idiomark: 'string',           // Version string
  profile_type: 'developer', // Must be "developer"
  behavioral: {
    cognitive_style: 'object',
    code_structure: 'object',
    naming: 'object',
    error_handling: 'object',
    testing: 'object'
  }
}
```

---

## 创建 IdiomarkD 档案

### 基于现有代码

```bash
# Analyze your local codebase
npx @idiomark/core analyze-code ./src --format=idiomarkd > profile.idiomarkd.json

# Analyze specific files
npx @idiomark/core analyze-code ./src/components/*.tsx --format=idiomarkd

# Analyze with sample size limit
npx @idiomark/core analyze-code ./src --samples=50 --format=idiomarkd
```

### 手动创建

根据你的偏好手动创建档案：

```typescript
const profile = {
  idiomark: "1.1.0",
  profile_type: "developer",
  metadata: {
    identity: {
      name: "Your Name"
    }
  },
  behavioral: {
    cognitive_style: {
      problem_solving: "iterative_refinement", // or: decomposition, pattern_matching
      learning_style: "experimental", // or: documentation_first, tutorial_based
      documentation_preference: "code_first_comments_selective" // or: comments_first, minimal
    },
    code_structure: {
      functional_preference: 0.7, // 0-1 scale
      max_function_length: 25,
      complexity_tolerance: "moderate", // low, moderate, high
      file_organization: "co-located" // or: feature_based, layer_based
    },
    naming: {
      philosophy: "descriptive_over_brief", // or: concise_practical
      conventions: {
        variables: "camelCase",
        types: "PascalCase",
        constants: "UPPER_SNAKE",
        files: "kebab-case"
      }
    },
    error_handling: {
      philosophy: "graceful_degradation", // or: fail_fast, defensive
      fail_fast: false,
      error_context: "on_error_only", // or: always_include_trace
      logging_level: "warn" // debug, info, warn, error
    },
    testing: {
      temperament: "pragmatic_not_zealot", // or: tdd_advocate, coverage_maximalist
      coverage_threshold: 0.7,
      test_external_dependencies: true,
      mock_strategy: "external_only" // or: none, all, mixed
    }
  }
}
```

---

## 故障排查 {#troubleshooting}

### 常见问题

<Tabs>
  <TabItem value="copilot-issues" label="Copilot">

#### "Copilot environment not detected"

请确保你在安装并启用了 Copilot 扩展的 VS Code 中运行。

**解决方案：**
```bash
# Verify VS Code is running
code --version

# Check Copilot extension is installed
code --list-extensions | grep copilot
```

#### "Failed to load profile"

档案文件可能无效或缺少必需字段。

**解决方案：**
```bash
# Validate the profile
idiomark validate profile.idiomarkd.json --strict

# Check file exists
ls -la $IdiomarkD_PROFILE
```

#### "No runtime context modification"

这是 Copilot API 的已知限制。

**解决方案：** 使用配置注释或自定义代码片段作为替代方案。

  </TabItem>
  <TabItem value="cursor-issues" label="Cursor">

#### "Not running in Cursor environment"

请确保 Cursor 已正确安装，并且你是从 Cursor 中启动的。

**解决方案：**
```bash
# Verify Cursor is installed
which cursor

# Launch from Cursor
cursor /path/to/project
```

#### "Profile not loading from environment"

环境变量可能未设置。

**解决方案：**
```bash
# Verify environment variable
echo $IdiomarkD_PROFILE

# Set it correctly
export IdiomarkD_PROFILE=/absolute/path/to/profile.idiomarkd.json
```

#### "Prompt injection not working"

请检查集成是否已正确初始化。

**解决方案：**
```typescript
const integration = createCursorIntegration({
  profilePath: '/absolute/path/to/profile.idiomarkd.json',
  debug: true
})

const result = await integration.init()
console.log('Init result:', result)
```

  </TabItem>
</Tabs>

### 调试模式

启用调试模式以获得详细的日志输出：

```typescript
const integration = createIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true // Enable debug logging
})
```

### 档案校验错误

| 错误 | 原因 | 解决方案 |
|-------|-------|----------|
| `Invalid IdiomarkD file: must have profile_type "developer"` | 档案类型错误 | 添加 `"profile_type": "developer"` |
| `Invalid IdiomarkD file: missing behavioral layer` | 缺少必需字段 | 添加 `behavioral` 对象 |
| `Failed to load profile: ENOENT` | 找不到文件 | 检查文件路径 |
| `Failed to load profile: Unexpected token` | JSON 无效 | 校验 JSON 语法 |

---

## API 参考

### Copilot 集成

```typescript
import {
  createCopilotIntegration,
  COPILOT_LIMITATIONS,
  COPILOT_WORKAROUNDS
} from '@idiomark/copilot-integration'

// Types
interface CopilotIntegrationOptions {
  profilePath?: string
  debug?: boolean
}

interface CopilotIntegrationResult {
  success: boolean
  profile?: DevBehavior
  method: 'config' | 'comment' | 'environment'
  error?: string
}

// Methods
const integration = createCopilotIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.isActive()
integration.dispose()
```

### Cursor 集成

```typescript
import {
  createCursorIntegration,
  initCursorIntegration
} from '@idiomark/cursor-integration'

// Types
interface CursorIntegrationOptions {
  profilePath?: string
  debug?: boolean
  maxTokens?: number
}

interface CursorIntegrationResult {
  success: boolean
  profile?: DevBehavior
  promptInjection?: string
  error?: string
}

// Methods
const integration = createCursorIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.getPromptInjection()
integration.isActive()
integration.dispose()

// Helper function
const result = await initCursorIntegration()
```

---

## 另请参阅

- [IdiomarkD 文档](/idiomarkd) - Idiomark for Developers 完整参考
- [SDK 指南](sdk.md) - 以编程方式使用 Idiomark
- [CLI 参考](cli.md) - 命令行工具
- [格式规范](format.md) - Idiomark 文件格式细节
- [浏览器扩展](browser-extension.md) - ChatGPT 与 Claude 集成
