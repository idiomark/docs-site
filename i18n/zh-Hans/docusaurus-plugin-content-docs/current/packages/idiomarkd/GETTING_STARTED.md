# IdiomarkD 上手指南

使用 IdiomarkD（面向开发者的 Idiomark）捕获并应用开发者行为档案的快速上手指南。

## 什么是 IdiomarkD？

IdiomarkD 专门面向开发者扩展了 Idiomark。它捕获：

- **行为层**：你如何解决问题、组织代码、命名、处理错误、测试以及评审代码
- **AI 人格层**：AI 工具应如何代表你、如何为你生成代码
- **环境层**（可选）：主题、字号等编辑器偏好

## 为什么需要 IdiomarkD？

AI 生成的代码常常"不像你写的"，原因在于：

1. **风格不一致**：命名混杂、注释模式多变
2. **方法不对路**：你偏好命令式时它用函数式，你偏好递归时它用迭代
3. **缺少上下文**：AI 不了解你的错误处理哲学
4. **注释千篇一律**：你偏好简短时它长篇解释，你偏好详细时它一笔带过

IdiomarkD 通过提供 **机器可读的行为档案** 来解决这些问题，AI 工具可以直接消费。

## 快速开始

### 方式一：Web Playground（最简单）

1. 启动 IdiomarkD API 服务：
   ```bash
   cd packages/idiomarkd-api
   pnpm dev
   ```

2. 访问 [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

3. 粘贴代码样本并点击 "Analyze"

### 方式二：HTTP API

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

### 方式三：创建 IdiomarkD 档案

**方式 A：手动创建**

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "id": "my-developer-profile",
  "metadata": {
    "identity": {
      "name": "Your Name"
    },
    "created": "2026-02-13T00:00:00Z",
    "updated": "2026-02-13T00:00:00Z",
    "sources": ["manual"]
  },
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.8,
      "max_function_length": 30,
      "complexity_tolerance": "moderate",
      "file_organization": "co-located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
      }
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "on_error_only",
      "logging_level": "warn"
    },
    "testing": {
      "temperament": "pragmatic_not_zealous",
      "coverage_threshold": 0.7,
      "test_external_dependencies": true,
      "mock_strategy": "external_only"
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["architecture", "maintainability", "security"],
      "nit_picks": ["inconsistency", "no_tests", "silent_failures"]
    }
  },
  "ai_personality": {
    "voice": {
      "tone": {
        "primary": "professional_but_casual",
        "certainty": "confident_with_edges"
      },
      "formality": 0.6,
      "humor": 0.3,
      "enthusiasm": 0.7,
      "directness": 0.5
    },
    "code_generation": {
      "prefer_patterns_over_raw_code": true,
      "include_explanations": "selective",
      "comment_style": "why_not_what",
      "docstring_preference": "jsdoc"
    },
    "interaction": {
      "question_response_style": "direct_with_options",
      "error_communication": "explain_then_fix",
      "suggestion_openness": "high_but_skeptical"
    }
  }
}
```

**方式 B：从你的代码中提取**

```bash
# Using the CLI
idiomark extract:developer --github -u <your-username> -t <your-token> --output my-profile.idiomarkd.json
```

### 2. 校验你的档案

```bash
idiomark validate my-profile.idiomarkd.json
```

### 3. 使用你的档案

**VS Code 扩展**（参见 [VS Code 扩展](/vscode-extension)）

1. 打开命令面板（`Ctrl+Shift+P` 或 `Cmd+Shift+P`）
2. 选择 "IdiomarkD: Load Profile"
3. 选择你的 `my-profile.idiomarkd.json` 文件
4. 档案加载完成，状态栏随之更新

**Cursor 集成**（参见 [Cursor 集成](/ide-integrations)）

```bash
export IdiomarkD_PROFILE=/path/to/my-profile.idiomarkd.json
cursor .
```

## 理解你的档案

### 认知风格

| 值 | 说明 | 示例 |
|-------|-------------|---------|
| `iterative_refinement` | 通过迭代循环逐步构建方案 | 在测试中逐步改进代码 |
| `divide_conquer` | 将问题拆分为小模块 | 关注点清晰分离 |
| `mvp_first` | 先让基本功能跑起来 | 先快速原型再打磨 |
| `spike_first` | 实现之前先做实验性原型 | 概念验证式探索 |

### 代码结构

| 字段 | 范围 | 说明 |
|-------|-------|-------------|
| `functional_preference` | 0.0-1.0 | 越高越偏函数式（map/filter/reduce） |
| `max_function_length` | 任意 | 函数平均行数 |
| `complexity_tolerance` | `minimal`、`moderate`、`high` | 对嵌套深度的容忍度 |
| `file_organization` | `co-located`、`domain_driven`、`layered` | 代码文件的组织方式 |

### 错误处理

| 哲学 | 说明 |
|----------|-------------|
| `graceful_degradation` | try-catch 并返回错误 | 优雅降级，继续执行 |
| `fail_fast` | 立即抛出错误 | 校验输入，尽早失败 |
| `defensive` | 大量校验 | 空值检查、防御性拷贝 |

## 行为维度

### 1. 认知风格
- **问题解决**：你如何应对复杂问题？
- **学习风格**：你如何学习新技术？
- **文档**：代码优先还是注释优先？

### 2. 代码结构
- **函数式偏好**：命令式 vs 函数式
- **函数长度**：每个函数的平均行数
- **复杂度**：最小、适中还是高嵌套容忍
- **组织方式**：同址存放、按领域分层还是按层组织

### 3. 命名
- **哲学**：描述性还是高效？
- **变量**：camelCase、PascalCase 还是 UPPER_SNAKE？
- **类型**：类型命名约定
- **常量**：常量命名约定

### 4. 错误处理
- **哲学**：对待错误的方式
- **快速失败**：立即抛出还是先校验？
- **错误上下文**：带堆栈跟踪还是仅在出错时记录？
- **日志**：silent、fatal、error、warn、info、debug？

### 5. 测试
- **性情**：务实、TDD 狂热还是探索式？
- **覆盖率**：目标覆盖率阈值（0.0-1.0）
- **外部依赖**：对真实 API 测试还是全部 mock？
- **Mock 策略**：仅外部、混合还是最少化？

### 6. 代码评审
- **风格**：协作、直接还是导师式？
- **关注点**：评审中最看重什么？
- **挑剔点**：最容易触发评论意见的常见问题

## AI 人格层

### 语气
- **基调**：专业、随意、技术、友好
- **确定性**：自信带保留、非常确定还是不确定
- **正式度**：0.0（随意）到 1.0（正式）
- **幽默感**：0.0 到 1.0
- **热情度**：0.0 到 1.0
- **直接度**：0.0 到 1.0

### 代码生成
- **偏好模式**：使用库还是原始代码？
- **是否附带解释**：总是、按需还是从不？
- **注释风格**：侧重 why、只写 what，还是 how 与 why 并重？
- **Docstring**：JSDoc、TSDoc 还是不用？

### 交互
- **提问**：直接给出选项、启发式还是解释式？
- **错误**：先解释再修复、直接修复还是仅确认？
- **建议**：开放但存疑、平衡还是保守？

## 校验

有效的 IdiomarkD 文件必须包含：

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer"
}
```

必需字段：
- ✅ `metadata`（含 `identity`）
- ✅ `behavioral`（含全部 6 个子维度）

可选字段：
- ⭕ `ai_personality` 层
- ⭕ `environmental` 层

## 置信度分数

所有分析结果都带有置信度分数（0.0-1.0）：

- **总体**：所有维度的平均值
- **分维度**：每个行为维度各自的置信度

**分数解读：**
- **0.9-1.0**：非常自信 — 模式清晰、证据充分
- **0.7-0.8**：自信 — 模式明显、证据良好
- **0.5-0.6**：中等 — 有一定模式、证据有限
- **0.3-0.4**：置信度低 — 模式较弱、证据很少
- **0.0-0.2**：置信度极低 — 无清晰模式、数据不足

## 文件结构

```
your-project/
├── docs/
│   └── idiomarkd/
│       ├── GETTING_STARTED.md (this file)
│       ├── API_REFERENCE.md
│       ├── FIELD_DEFINITIONS.md
│       └── ...
├── packages/
│   ├── core/
│   │   └── src/
│   │       ├── types-dev.ts (type definitions)
│   │       ├── schemas-dev.ts (Zod schemas)
│   │       ├── validator-dev.ts (validation logic)
│   │       ├── analyzer-dev.ts (behavioral analysis)
│   │       └── integration-dev.ts (platform-agnostic API)
│   ├── cli/
│   │   └── src/
│   │       └── commands/
│   │           └── extract-developer.ts (CLI extraction)
│   ├── adapters/
│   │   └── github/
│   │       └── src/
│   │           ├── index.ts (GitHub adapter)
│   │           └── developer-extractor.ts (code sample fetcher)
│   └── vscode-extension/
│       └── src/
│           └── extension.ts (VS Code extension)
```

## 下一步

1. **创建档案** — 使用提取或手动创建
2. **校验** — 用 CLI 验证结构
3. **集成** — 在你的编辑器中使用（VS Code、Cursor 等）
4. **迭代** — 在使用过程中不断完善

## 故障排查

### 提取失败

**问题**："No code samples found"
- **原因**：私有仓库，或没有 TypeScript/JavaScript 文件
- **解决**：为 token 添加 `repo` scope，确认仓库中有代码文件

**问题**："GitHub authentication failed"
- **原因**：token 无效或已过期
- **解决**：生成新 token，核对权限

### 校验错误

**问题**："Invalid IdiomarkD file"
- **原因**：缺少必需字段、枚举值错误
- **解决**：对照 schema 检查档案，修正错误

### 集成问题

**问题**："Profile not applying in Cursor"
- **原因**：环境变量设置不正确
- **解决**：将 `IdiomarkD_PROFILE` 设置为完整路径，重启 Cursor

**问题**："Copilot not recognizing profile"
- **原因**：仅支持配置类 API，Copilot 可用功能有限
- **解决**：在代码注释中加入提示，使用自定义代码片段

## 资源

- [安装指南](/installation) — Idiomark 协议完整安装说明
- [测试指南](TESTING.md) — 如何测试 IdiomarkD
- [API 参考](API_REFERENCE.md) — 完整 API 文档
- 集成指南 — 如何与工具集成
- 字段定义 — 详细的字段说明

## 支持

- **GitHub Issues**：https://github.com/idiomark/idiomarkengine/issues
- **Discussions**：https://github.com/orgs/idiomark-community/discussions
