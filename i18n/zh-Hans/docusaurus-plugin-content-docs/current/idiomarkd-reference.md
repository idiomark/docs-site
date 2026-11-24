# IdiomarkD - 面向开发者的 Idiomark

IdiomarkD（面向开发者的 Idiomark）是一项 PEP（Idiomark 增强提案），用于从代码样本中分析开发者的行为模式。

## 什么是 IdiomarkD？

IdiomarkD 捕捉开发者如何写代码，而不仅仅是写了什么。它分析：

| 维度 | 分析内容 | 检测示例 |
|------|----------|----------|
| **认知风格** | 循环模式、注释、迭代方式 | `for` 循环 vs `.map()`、TODO/FIXME 频率 |
| **代码结构** | 函数长度、嵌套深度、组织方式 | 三层嵌套 = 高复杂度容忍度 |
| **命名** | 变量命名规范、缩写习惯 | `camelCase` vs `UPPER_SNAKE` |
| **错误处理** | try/catch 模式、日志记录 | 优雅降级 vs 快速失败 |
| **测试** | 测试代码比、mock 策略 | TDD 狂热者 vs 探索型 |
| **代码评审** | 评论、文档风格 | 协作型 vs 直接型 |

## 架构 {#architecture}

IdiomarkD 作为独立 API 服务器运行以实现隔离：

```
Main API (3000)    → Social media personality extraction
Idiomark-Fun API (3002) → Social media personality roasts
IdiomarkD API (4000)    → Developer code analysis ← YOU ARE HERE
```

## 快速入门

### 方式 1：Web Playground

访问 [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

### 方式 2：直接调用 API

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a: number, b: number) {\n  return a + b\n}",
        "language": "typescript"
      }
    ]
  }'
```

### 方式 3：编程方式

```typescript
import { analyzeDeveloperBehavior, type CodeSample } from '@idiomark/core/analyzer-dev'

const samples: CodeSample[] = [
  {
    filePath: 'src/utils.ts',
    content: '...',
    language: 'typescript'
  }
]

const result = await analyzeDeveloperBehavior(samples)
console.log(result.behavioral.cognitive_style.problem_solving)
```

## API 参考

### POST /api/v1/analyze

分析代码样本中的行为模式。

**请求：**

```json
{
  "code_samples": [
    {
      "filePath": "src/components/Button.tsx",
      "content": "export function Button() { ... }",
      "language": "typescript"
    }
  ]
}
```

**响应：**

```json
{
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "function_length_preference": "short",
      "nesting_tolerance": "moderate",
      "organization_style": "co-located"
    },
    "naming": {
      "variable_style": "camelCase",
      "function_style": "camelCase",
      "constant_style": "UPPER_SNAKE"
    },
    "error_handling": {
      "approach": "graceful_degradation",
      "logging_style": "warn",
      "recovery_pattern": "try_catch"
    },
    "testing": {
      "strategy": "pragmatic",
      "coverage_preference": "moderate",
      "mock_usage": "external_only"
    },
    "code_review": {
      "comment_frequency": "selective",
      "documentation_style": "brief",
      "collaboration_style": "collaborative"
    }
  },
  "confidence": {
    "overall": 0.85,
    "cognitive_style": 0.9,
    "code_structure": 0.8,
    "naming": 0.95,
    "error_handling": 0.7,
    "testing": 0.75,
    "code_review": 0.6
  },
  "sampleCount": 42,
  "meta": {
    "processedAt": "2026-02-15T12:00:00Z",
    "processingTimeMs": 150,
    "apiVersion": "1.0.0"
  }
}
```

## 行为维度

### 认知风格

开发者解决问题的方式：

| 取值 | 说明 |
|------|------|
| `iterative_refinement` | 通过循环与逐步打磨增量构建 |
| `divide_conquer` | 将问题拆分为小的独立模块 |
| `mvp_first` | 先让基础功能跑起来 |
| `spike_first` | 在正式实现前先做实验性原型 |

### 代码结构

开发者组织代码的方式：

| 字段 | 取值 |
|------|------|
| `function_length_preference` | `short`（&lt;10 行）、`medium`（10-30）、`long`（&gt;30） |
| `nesting_tolerance` | `minimal`（1-2）、`moderate`（3-4）、`high`（5+） |
| `organization_style` | `co-located`、`domain_driven`、`layered` |

### 命名规范

变量与函数的命名模式：

| 规范 | 示例 |
|------|------|
| `camelCase` | `userName`、`getUserById` |
| `PascalCase` | `UserName`、`GetUserById` |
| `UPPER_SNAKE` | `USER_NAME`、`MAX_RETRIES` |
| `kebab-case` | `user-name`（文件名） |

### 错误处理

对错误与失败的处置方式：

| 方式 | 说明 |
|------|------|
| `graceful_degradation` | 使用 try-catch 与回退方案，继续执行 |
| `fail_fast` | 遇到无效输入立即抛出 |
| `defensive` | 大量校验与空值检查 |

### 测试策略

| 策略 | 说明 |
|------|------|
| `tdd_zealot` | 测试先行，目标 100% 覆盖 |
| `pragmatic` | 为关键路径编写测试，70% 覆盖 |
| `exploratory` | 手动测试，极少自动化测试 |

### 代码评审风格

| 风格 | 说明 |
|------|------|
| `collaborative` | 建议、解释、教学 |
| `direct` | 简洁反馈，聚焦问题 |
| `mentoring` | 详细讲解、代码示例 |

## 置信度分数

所有分析都附带置信度分数（0.0-1.0）：

| 分数 | 解读 |
|------|------|
| 0.9-1.0 | 非常确信 - 模式清晰，证据充分 |
| 0.7-0.8 | 确信 - 模式明显，证据良好 |
| 0.5-0.6 | 中等 - 存在一些模式，证据有限 |
| 0.3-0.4 | 较低 - 模式微弱，证据极少 |
| 0.0-0.2 | 极低 - 没有清晰模式，数据不足 |

## 限制

| 限制 | 数值 |
|------|------|
| 每次请求的最大样本数 | 100 |
| 最大样本大小 | 100KB |
| 速率限制 | 100 请求/分钟/IP |

## 运行服务器

```bash
# From repository root
cd packages/idiomarkd-api
pnpm install
pnpm dev

# Server runs on http://localhost:4000
```

## v1 与 v2

| 版本 | 内容 | 状态 |
|------|------|------|
| **v1** | 静态代码分析（当前） | ✅ 已实现 |
| **v2** | Git 历史/演进模式 | 📋 规划中 |

IdiomarkD v2 将分析：
- 提交模式（迭代式 vs 一次性大提交）
- 变更率分析（每次提交改动的文件数）
- PR/issue 协作风格
- 修复周转时间

## 相关文档

- [IdiomarkD 文档](/idiomarkd) - 完整的 IdiomarkD 参考
- [核心包](https://github.com/idiomark/idiomarkengine/tree/main/packages/core)
- [Web Playground](http://localhost:3000/playground/idiomarkd)
