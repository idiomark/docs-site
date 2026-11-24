# IdiomarkD - 面向开发者的 Idiomark

IdiomarkD（面向开发者的 Idiomark）是一项 **PEP（Idiomark 增强提案）**，用于从代码样本中分析开发者行为模式。

## v1：静态行为分析

从静态代码样本中分析开发者行为模式 — 无需 git 历史。

### 分析什么

| 维度 | 分析内容 | 示例 |
|-----------|----------|--------|
| **认知风格** | 循环模式、注释、迭代方式 | `for` 循环 vs `.map()`，TODO/FIXME 频率 |
| **代码结构** | 函数长度、嵌套深度、组织方式 | 3 层嵌套 = 高复杂度容忍度 |
| **命名** | 变量约定、缩写习惯 | `camelCase` vs `UPPER_SNAKE` |
| **错误处理** | try/catch 模式、日志 | 优雅降级 vs 快速失败 |
| **测试** | 测试代码比、mock 策略 | TDD 狂热 vs 探索式 |
| **代码评审** | 评论、文档风格 | 协作式 vs 直接式 |

---

## API 端点

### POST /api/v1/analyze

分析代码样本中的开发者行为模式。

**Base URL：** `http://localhost:4000`

#### 请求

```json
{
  "code_samples": [
    {
      "filePath": "src/components/Button.tsx",
      "content": "export function Button() {\n  return <button>Click</button>\n}",
      "language": "typescript"
    },
    {
      "filePath": "src/utils/helpers.ts",
      "content": "export const formatDate = (date: Date) => {...}",
      "language": "typescript"
    }
  ]
}
```

**限制：**
- 每次请求最多 100 个样本
- 每个样本最大 100KB
- 速率限制为每分钟 100 次请求

#### 响应

```json
{
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimentation",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.65,
      "max_function_length": 18,
      "complexity_tolerance": "moderate",
      "file_organization": "co_located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
      },
      "abbreviations": ["ctx", "fmt", "cfg"],
      "anti_patterns": ["data", "temp", "obj"]
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "always_include_trace",
      "logging_level": "info"
    },
    "testing": {
      "temperament": "pragmatic_not_zealous",
      "coverage_threshold": 0.72,
      "test_external_dependencies": true,
      "mock_strategy": "mixed"
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["asynchronous_patterns", "error_handling", "logging"],
      "nit_picks": ["console_logs", "magic_numbers"]
    }
  },
  "confidence": {
    "overall": 0.82,
    "cognitive_style": 0.85,
    "code_structure": 0.78,
    "naming": 0.88,
    "error_handling": 0.75,
    "testing": 0.80,
    "code_review": 0.76
  },
  "sampleCount": 42,
  "analyzedAt": "2026-02-14T12:00:00.000Z",
  "meta": {
    "processedAt": "2026-02-14T12:00:05.123Z",
    "processingTimeMs": 123,
    "apiVersion": "1.0.0"
  }
}
```

---

## CLI 用法

```bash
# Analyze local codebase
npx @idiomark/core analyze-code ./src --format=idiomarkd

# Analyze specific file
npx @idiomark/core analyze-code ./src/components/Button.tsx --format=idiomarkd

# Save to file
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd
```

---

## v2：演化模式（规划中）

未来工作 — git 历史与提交模式分析。

**规划中的功能：**
- 提交模式检测（渐进式 vs 一次性大提交）
- 变更度分析（每次提交改动的文件数）
- PR/issue 协作风格
- 修复周转时间
- 代码评审响应速度

参见：[v2 未来工作](/idiomarkd/v2-future)

---

## 健康检查

### GET /health

```bash
curl http://localhost:4000/health
```

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-14T12:00:00.000Z"
}
```

---

## 环境变量

| 变量 | 说明 | 默认值 |
|----------|-------------|---------|
| `PORT` | 服务端口 | 4000 |
| `HOST` | 服务主机 | 0.0.0.0 |
| `GITHUB_TOKEN` | GitHub API token（预留） | - |
| `RATE_LIMIT_PER_MIN` | 每分钟请求数 | 100 |
| `LOG_LEVEL` | 日志详细程度 | info |

---

## TypeScript 类型

```typescript
import type { CodeSample, BehavioralAnalysisResult } from '@idiomark/core/types-dev'

const samples: CodeSample[] = [
  {
    filePath: 'src/index.ts',
    content: 'export function main() {}',
    language: 'typescript',
    metadata: {
      commitHash: 'abc123',
      timestamp: '2026-02-14T12:00:00Z',
      author: 'developer'
    }
  }
]

const result: BehavioralAnalysisResult = await analyzeDeveloperBehavior(samples)
```

---

## 架构

IdiomarkD v1 作为独立服务运行在 **端口 4000**：

| 服务 | 端口 | 用途 |
|---------|------|---------|
| **主 API** | 3000 | 面向社交媒体档案的 Idiomark |
| **IdiomarkD API** | 4000 | 面向开发者的静态行为分析 |

**为什么要分开？**
- IdiomarkD 是 CPU 密集型（代码解析）
- GitHub API 速率限制不影响主 API
- 可独立部署/回滚
- 可独立扩容

---

## 另请参阅

- [SDK 指南](../sdk.md) - 编程方式使用 Idiomark
- [CLI 参考](../cli.md) - 命令行工具
