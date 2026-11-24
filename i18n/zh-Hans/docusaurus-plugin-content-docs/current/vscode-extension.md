---
title: VS Code 扩展 | IdiomarkD 开发者档案
description: 在 Visual Studio Code 中直接加载并应用 IdiomarkD（面向开发者的 Idiomark）档案。转换代码风格、生成注释，将开发者人格融入你的工作流。
keywords: [vscode, visual studio code, extension, idiomarkd, developer profile, code style, personality, copilot]
sidebar_position: 12
---

# IdiomarkD VS Code 扩展

在 Visual Studio Code 中加载并应用 IdiomarkD（面向开发者的 Idiomark）档案，转换代码风格、生成个性化注释，并把开发者人格特质融入你的编码工作流。

## 概述

IdiomarkD VS Code 扩展让开发者可以直接把人格档案加载进开发环境。加载后，档案可以把代码转换为你偏好的风格、生成符合你语气的注释，并提供一致的编码体验。

```mermaid
flowchart LR
    A[Load .idiomarkd.json] --> B[Profile Active]
    B --> C{Apply Profile}
    C --> D[Code Transformation]
    C --> E[Comment Generation]
    C --> F[Style Enforcement]
```

## 功能

| 功能 | 描述 |
|---------|-------------|
| **档案加载** | 从文件选择器或配置加载 IdiomarkD 档案 |
| **状态栏指示器** | 在状态栏显示活跃的开发者档案与状态 |
| **代码转换** | 应用代码风格偏好（命名、注释、错误处理） |
| **注释生成** | 生成符合你开发者风格的注释 |
| **配置** | 通过 VS Code 设置管理活跃档案与设置项 |
| **命令面板** | 通过 Ctrl+Shift+P 快速访问所有 IdiomarkD 命令 |

## 安装

### 从源码（开发构建）

扩展目前仍在开发中。请手动安装：

1. **构建扩展：**
   ```bash
   cd packages/vscode-extension
   pnpm install
   pnpm run build
   ```

2. **在 VS Code 中安装：**
   - 打开 VS Code
   - 按 `F5` 启动扩展开发宿主（Extension Development Host）
   - 或手动安装：
     - 在命令面板中选择 `Extensions: Install from VSIX...`
     - 选择构建好的扩展包

### 手动安装

```bash
# Clone the repository
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark/packages/vscode-extension

# Install dependencies
pnpm install

# Build the extension
pnpm run build

# Package as VSIX (optional)
pnpm run package
```

然后加载扩展：
1. 打开 VS Code
2. 进入扩展面板（`Ctrl+Shift+X` / `Cmd+Shift+X`）
3. 点击右上角的 "..." 菜单
4. 选择 "Install from VSIX..."
5. 选择生成的 `.vsix` 文件

:::note
扩展将在未来的版本中上架 Visual Studio Code 市场。
:::

## 用法

### 加载档案

加载 IdiomarkD 档案以在工作区中激活它：

1. 打开命令面板（`Ctrl+Shift+P` 或 `Cmd+Shift+P`）
2. 输入 `IdiomarkD: Load Profile` 并选中
3. 在文件选择器中选择一个 `.idiomarkd.json` 文件
4. 档案加载完成，状态栏更新以显示活跃档案

```
┌─────────────────────────────────────────────────┐
│ VS Code Status Bar                              │
│ ... | $(account) Your Name | ...                │
│      └── IdiomarkD Profile Indicator                 │
└─────────────────────────────────────────────────┘
```

### 应用档案

将已加载的档案应用到当前编辑器中的代码：

1. 在编辑器中打开一个文件
2. （可选）选中一段代码；不选则转换整个文件
3. 打开命令面板（`Ctrl+Shift+P` 或 `Cmd+Shift+P`）
4. 输入 `IdiomarkD: Apply Active Profile` 并选中
5. 代码将转换为符合档案风格偏好的样式

:::tip
如果没有选中任何内容，将转换整个文档。选中特定代码块可以只转换这些部分。
:::

### 查看档案信息

查看当前已加载档案的详细信息：

1. 打开命令面板（`Ctrl+Shift+P` 或 `Cmd+Shift+P`）
2. 输入 `IdiomarkD: Show Active Profile` 并选中
3. 会打开一个新的 Markdown 文档，展示档案详情：

```markdown
## IdiomarkD Profile

**Developer:** Your Name
**Version:** 1.1.0

### Cognitive Style
- **Problem Solving:** iterative_refinement
- **Learning Style:** experimental
- **Documentation:** code_first_comments_selective

### Code Structure
- **Functional Preference:** 0.7
- **Max Function Length:** 25
- **Complexity:** moderate
- **Organization:** co-located

### Naming
- **Philosophy:** descriptive_over_brief
- **Variables:** camelCase
- **Types:** PascalCase
- **Constants:** UPPER_SNAKE
```

### 清除档案

移除活跃档案：

1. 打开命令面板（`Ctrl+Shift+P` 或 `Cmd+Shift+P`）
2. 输入 `IdiomarkD: Clear Profile` 并选中
3. 档案被卸载，状态栏随之更新

## 命令参考

| 命令 | 描述 | 快捷键 |
|---------|-------------|-------------------|
| `IdiomarkD: Load Profile` | 从文件加载 IdiomarkD 档案 | - |
| `IdiomarkD: Apply Active Profile` | 将已加载档案应用到当前编辑器 | - |
| `IdiomarkD: Show Active Profile` | 在新文档中展示档案详情 | - |
| `IdiomarkD: Clear Profile` | 移除活跃档案 | - |

## 配置

在 VS Code 设置中配置扩展（`Ctrl+,` 或 `Cmd+,`）。搜索 "IdiomarkD" 可找到全部可用设置：

### 设置参考

| 设置项 | 类型 | 默认值 | 描述 |
|---------|------|---------|-------------|
| `idiomarkd.activeProfile` | `string` | `""` | 活跃 IdiomarkD 档案文件的路径。设置后启动时会自动加载该档案。 |
| `idiomarkd.showStatusBar` | `boolean` | `true` | 在状态栏显示 IdiomarkD 状态指示器 |
| `idiomarkd.autoApply` | `boolean` | `false` | 自动将档案应用到新代码（实验性） |

### 通过 JSON 设置

把这些加入你的 `settings.json`：

```json
{
  "idiomarkd.activeProfile": "/path/to/your/profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true,
  "idiomarkd.autoApply": false
}
```

### 工作区设置

为保持团队一致性，可把 IdiomarkD 设置加入 `.vscode/settings.json`：

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/team-profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true
}
```

## 档案结构

IdiomarkD 档案是带有 `profile_type: "developer"` 的 JSON 文件，用于捕捉你的编码风格、偏好和行为模式。

### 必需字段

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Your Name"
    }
  },
  "behavioral": {
    // ... behavioral traits
  }
}
```

### 完整档案示例

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Jane Developer",
      "handle": "@janedev"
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
      "temperament": "pragmatic_not_zealot",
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
    "code_generation": {
      "include_explanations": "always",
      "comment_style": "why_not_what"
    }
  }
}
```

### 行为特质参考

| 特质类别 | 属性 | 取值 |
|----------------|------------|--------|
| **认知风格** | `problem_solving` | `iterative_refinement`、`planned_architecture`、`exploratory` |
| | `learning_style` | `experimental`、`documentation_first`、`tutorial_based` |
| | `documentation_preference` | `code_first_comments_selective`、`document_everything`、`minimalist` |
| **代码结构** | `functional_preference` | `0.0` - `1.0`（命令式到函数式） |
| | `max_function_length` | 数字（行数） |
| | `complexity_tolerance` | `low`、`moderate`、`high` |
| | `file_organization` | `co-located`、`by-feature`、`by-layer` |
| **命名** | `philosophy` | `descriptive_over_brief`、`brief_over_descriptive`、`balanced` |
| | `conventions.variables` | `camelCase`、`snake_case`、`PascalCase` |
| | `conventions.types` | `PascalCase`、`camelCase`、`UPPER_SNAKE` |
| | `conventions.constants` | `UPPER_SNAKE`、`camelCase` |
| **错误处理** | `philosophy` | `graceful_degradation`、`fail_fast`、`defensive` |
| | `fail_fast` | `true`、`false` |
| | `error_context` | `always`、`on_error_only`、`minimal` |
| | `logging_level` | `debug`、`info`、`warn`、`error` |

## 键盘快捷键

扩展没有定义默认快捷键。你可以添加自定义键绑定：

1. 打开键盘快捷方式（`Ctrl+K Ctrl+S` 或 `Cmd+K Cmd+S`）
2. 搜索 "IdiomarkD"
3. 点击 + 按钮添加你偏好的快捷键

### 推荐快捷键

```json
// keybindings.json
[
  {
    "key": "ctrl+alt+l",
    "command": "idiomarkd.loadProfile"
  },
  {
    "key": "ctrl+alt+a",
    "command": "idiomarkd.applyProfile"
  },
  {
    "key": "ctrl+alt+s",
    "command": "idiomarkd.showActiveProfile"
  }
]
```

## 故障排查

### 档案无法加载

**症状：** 尝试加载档案时出现错误信息。

**解决方法：**
1. 确认文件是合法 JSON（用 JSON 校验器检查）
2. 检查 `profile_type` 是否为 `"developer"`
3. 确认所有必需字段都在
4. 查看 VS Code 输出面板中的详细错误信息

```
Error: Not a IdiomarkD (developer) profile
```

这个错误表示档案文件存在，但缺少 `profile_type: "developer"`。

### 代码转换不生效

**症状：** Apply Profile 命令没有转换代码。

**解决方法：**
1. 确认已加载档案（查看状态栏）
2. 确认编辑器中打开了活动文件
3. 检查控制台错误（`Help > Toggle Developer Tools`）
4. 尝试重新加载 VS Code 窗口（`Developer: Reload Window`）

### 状态栏不显示

**症状：** 状态栏中没有 IdiomarkD 指示器。

**解决方法：**
1. 检查 `idiomarkd.showStatusBar` 是否为 `true`
2. 重新加载 VS Code 窗口
3. 确认扩展已激活（查看扩展面板）

### 重启后档案被清除

**症状：** VS Code 重启后需要重新加载档案。

**解决方法：**
把 `idiomarkd.activeProfile` 设置指向你的档案路径：

```json
{
  "idiomarkd.activeProfile": "/absolute/path/to/your/profile.idiomarkd.json"
}
```

或使用相对于工作区的路径：

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/profile.idiomarkd.json"
}
```

## 架构

扩展使用来自 `@idiomark/core` 的平台无关集成接口：

```mermaid
graph TB
    A[VS Code Extension] --> B[IdiomarkDStateManager]
    B --> C[EditorIntegration Interface]
    C --> D[DevBehavior Type]
    C --> E[CodeTransformation Type]
    D --> F[Profile JSON]
    E --> G[Transformed Code]
```

### 关键组件

| 组件 | 描述 |
|-----------|-------------|
| `IdiomarkDStateManager` | 管理扩展状态、档案加载和状态栏 |
| `EditorIntegration` | 加载和应用档案的标准接口 |
| `DevBehavior` | 表示已加载开发者档案的 TypeScript 类型 |
| `CodeTransformation` | 代码风格转换的结果 |

### 扩展激活

扩展在 VS Code 启动时激活（`onStartup`）。激活时会：

1. 创建 `IdiomarkDStateManager` 实例
2. 注册全部命令
3. 创建状态栏条目
4. 加载配置中指定的档案（如有）

## 限制

:::warning 当前限制

- **代码转换**：基础实现，聚焦命名约定与注释
- **无实时转换**：档案需要手动应用
- **无 AI 集成**：仅支持档案加载；没有直接的代码生成
- **单一档案**：同一时间只能有一个活跃档案
- **无语言服务器**：没有实时代码补全或校验

:::

## 未来增强

以下功能已规划在未来的版本中：

- [ ] 集成语言服务器以实现实时代码补全
- [ ] 输入时的实时代码转换
- [ ] 支持多档案与快速切换
- [ ] 档案校验与错误反馈
- [ ] 与 GitHub Copilot、Cursor 等其他 AI 工具集成
- [ ] 团队档案共享与同步
- [ ] 上架 Visual Studio Code 市场

## 开发

### 从源码构建

```bash
# Navigate to extension directory
cd packages/vscode-extension

# Install dependencies
pnpm install

# Build the extension
pnpm run build

# Watch mode for development
pnpm run watch

# Run tests
pnpm test

# Package for release
pnpm run package
```

### 调试

1. 在 VS Code 中打开扩展文件夹
2. 按 `F5` 启动扩展开发宿主
3. 扩展会在启用了调试的新 VS Code 窗口中运行
4. 按需在源码中设置断点

### 项目结构

```
packages/vscode-extension/
├── src/
│   └── extension.ts       # Main extension code
├── out/                   # Compiled output
├── package.json           # Extension manifest
├── tsconfig.json          # TypeScript configuration
└── tsup.config.ts         # Build configuration
```

## 相关文档

- [Idiomark 格式规范](/format) - 了解 Idiomark 文件格式
- [快速上手](/getting-started) - 创建你的第一个档案
- [CLI 参考](/cli) - 使用 Idiomark CLI 管理档案
- [SDK 参考](/sdk) - 构建自定义集成

## 参与贡献

欢迎为 VS Code 扩展做贡献！请参阅：

- [贡献指南](/contributing) - 通用贡献准则
- [GitHub 仓库](https://github.com/idiomark/idiomarkengine/tree/main/packages/vscode-extension) - 源代码

## 许可证

BUSL 1.1 - 详见 [LICENSE](https://github.com/idiomark/idiomarkengine/blob/main/LICENSE)。
