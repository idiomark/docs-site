# Idiomark - 开发者入职指南

> **最后更新**：2026-02-11
> **欢迎加入 Idiomark 团队！**

## 目录 {#table-of-contents}

1. [欢迎](#welcome)
2. [第 1 天：环境搭建](#day-1-setup)
3. [第 1 周：基础](#week-1-foundation)
4. [第 2 周：首次贡献](#week-2-first-contribution)
5. [第 1 个月：熟练](#month-1-proficiency)
6. [资源](#resources)
7. [获取帮助](#getting-help)

---

## 欢迎 {#welcome}

很高兴你加入 Idiomark 团队！本指南将帮助你快速、顺利地进入状态。

### 什么是 Idiomark？ {#what-is-idiomark}

Idiomark 是一个用于在 AI 应用中表示人类人格与沟通风格的开放标准。可以这样理解它：

- **"人格领域的 OAuth"** - 一种标准的人格表示方式
- **"人格订阅的 RSS"** - 可携带的人格档案
- **"人格领域的 ActivityPub"** - 联邦化的人格数据

### 我们的使命 {#our-mission}

> "让人格建模在 AI 应用中民主化"

我们相信人格应当是：

- **可携带的** - 在 AI 服务之间迁移你的人格
- **透明的** - 了解 AI 如何感知你
- **可控的** - 决定分享什么、与谁分享

### 我们的文化 {#our-culture}

| 价值观                   | 含义                                        |
| ------------------------ | ------------------------------------------- |
| **默认开放**             | 面向公开使用而构建，而非内部工具            |
| **有信心地交付**         | 合并前完成测试、文档与打磨                  |
| **公开学习**             | 分享进展、失败与心得                        |
| **尊重用户自主权**       | 隐私与用户控制不容妥协                      |

---

## 第 1 天：环境搭建 {#day-1-setup}

### 1. 环境准备（30 分钟） {#environment-setup}

#### 前置条件 {#prerequisites}

确认你已具备：

| 工具        | 最低版本        | 检查命令         |
| ----------- | --------------- | ---------------- |
| **Node.js** | 18.x LTS        | `node --version` |
| **pnpm**    | 9.x             | `pnpm --version` |
| **Git**     | 2.x             | `git --version`  |
| **VS Code** | 最新版          | `code --version` |

#### 安装 pnpm（如果尚未安装） {#install-pnpm}

```bash
npm install -g pnpm
```

### 2. 克隆仓库（5 分钟） {#clone-repository}

```bash
# Clone the repository
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# Install dependencies
pnpm install

# Verify installation
pnpm -r build
pnpm test
```

### 3. 开发环境（15 分钟） {#development-environment}

#### 安装 VS Code 扩展 {#install-vs-code-extensions}

安装以下扩展以获得最佳开发体验：

```bash
# From VS Code command palette (Cmd+Shift+P)
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension orta.vscode-jest
code --install-extension ms-vscode.vscode-typescript-next
```

#### 配置 Git 钩子 {#configure-git-hooks}

```bash
# Install husky for pre-commit hooks
pnpm install

# Verify hooks
cat .husky/pre-commit
```

### 4. 首次构建（10 分钟） {#first-build}

```bash
# Build all packages
pnpm -r build

# Verify builds
ls packages/core/dist
ls packages/cli/dist
ls packages/adapters/github/dist
```

### 5. 运行测试（5 分钟） {#run-tests}

```bash
# Run all tests
pnpm test

# Run specific package tests
pnpm --filter @idiomark/core test

# Run tests with coverage
pnpm test --coverage
```

### 6. 配置 API 密钥（5 分钟） {#set-up-api-keys}

```bash
# For local development (optional)
# Create .env file in packages/core
cat > packages/core/.env << EOF
ANTHROPIC_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
EOF
```

### ✅ 第 1 天检查清单 {#day-1-checklist}

- [ ] 开发环境已搭建
- [ ] 仓库已克隆，依赖已安装
- [ ] 所有包构建成功
- [ ] 所有测试通过
- [ ] VS Code 扩展已安装
- [ ] 已加入 Slack
- [ ] GitHub 权限已确认

---

## 第 1 周：基础 {#week-1-foundation}

### 目标：理解代码库架构 {#goal-week-1}

### 第 1 天：架构概览 {#day-1-architecture-overview}

**阅读**（1 小时）：

1. [README.md](https://github.com/idiomark/idiomarkengine/blob/main/README.md) - 项目概览
2. [PRD.md](../prd.md) - 产品需求
3. [adapter-framework.md](../adapter-framework.md) - 适配器的工作原理

**实践**（1 小时）：

```bash
# Explore the codebase structure
find packages -type f -name "*.ts" | head -20

# Read the main entry points
cat packages/core/src/index.ts
cat packages/cli/src/index.ts
cat packages/web/app/page.tsx
```

**产出**：绘制一张展示各包之间关系的图。

### 第 2 天：核心包深入 {#day-2-core-package}

**阅读**（1 小时）：

1. [Core Types](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - 数据结构
2. [Extractor](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/extractor.ts) - 主提取逻辑
3. [Analyzer](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/analyzer.ts) - LLM 集成

**实践**（2 小时）：

```bash
# Run core tests with watch mode
pnpm --filter @idiomark/core test --watch

# Make a small change and see tests update
# Try: Add a console.log in extractor.ts
```

**练习**：从文本创建一个简单的提取：

```typescript
// Create test-file.ts
import { extractFromTextString } from "@idiomark/core";

const result = await extractFromTextString(
  "I love building open source software!",
);

console.log(result.personality);
```

运行：`node --loader ts-node/esm test-file.ts`

### 第 3 天：适配器框架 {#day-3-adapter-framework}

**阅读**（1 小时）：

1. [Base Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/base.ts) - 基类
2. [GitHub Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/adapters/github/src/index.ts) - 示例实现
3. [Adapter Registry](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/registry.ts) - 发现机制

**实践**（2 小时）：

```bash
# List available adapters
cat packages/adapters/registry.json

# Test GitHub adapter (if you have a token)
GITHUB_TOKEN=your_token pnpm extract --github --sample-size 10

# Examine adapter output
ls -la idiomark-output/
cat idiomark-output/*.idiomark.json | jq .
```

**练习**：为 GitHub 适配器添加调试日志：

```typescript
// In packages/adapters/github/src/index.ts
console.log("Fetching repos for user:", username);
console.log("Found repos:", repos.length);
```

### 第 4 天：CLI 使用 {#day-4-cli-usage}

**阅读**（30 分钟）：

1. [CLI README](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/README.md) - CLI 文档
2. [CLI Source](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/src/index.ts) - 命令实现

**实践**（2.5 小时）：

```bash
# Explore all CLI commands
idiomark --help

# Test extraction
idiomark extract --help

# Test validation
idiomark validate --help

# Test info command on sample file
idiomark info examples/sample.idiomark.json
```

**练习**：创建一份自定义档案：

```bash
# Extract your own GitHub profile
idiomark extract --github --sample-size 100 --output ./my-profile
```

### 第 5 天：Web 界面 {#day-5-web-interface}

**阅读**（30 分钟）：

1. [Web README](https://github.com/idiomark/idiomarkengine/blob/main/web/README.md) - Web 应用概览
2. [Web Components](https://github.com/idiomark/idiomarkengine/tree/main/web/components) - UI 组件

**实践**（1 小时）：

```bash
# Start web dev server
cd packages/web
pnpm dev

# Open http://localhost:3000
# Explore the interface
```

**练习**：做一处 UI 修改：

```typescript
// In web/app/page.tsx
// Change the hero text
<h1 className="text-4xl font-bold">
  Hello, [Your Name]! 👋
</h1>
```

### ✅ 第 1 周检查清单 {#week-1-checklist}

- [ ] 已理解架构（已绘制架构图）
- [ ] 已审阅核心包代码
- [ ] 已理解适配器框架
- [ ] 已测试 CLI 命令
- [ ] 已浏览 Web 界面
- [ ] 已完成并测试第一处代码修改

---

## 第 2 周：首次贡献 {#week-2-first-contribution}

### 目标：完成你的第一个有意义的贡献 {#goal-week-2}

### 第 1 天：挑选 issue {#day-1-pick-an-issue}

**适合新手的 issue**：

```bash
# Find issues tagged as good first issue
# Visit: https://github.com/idiomark/idiomarkengine/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22

# Or check bounties for paid work
cat bounties.yaml | grep -A 5 'status: open' | head -20
```

**首个 issue 的选择标准**：

- 范围小（4 小时内可完成）
- 需求定义清晰
- 有验收标准
- 不在关键路径上

### 第 2-3 天：实现 {#day-2-3-implementation}

**工作流**：

1. **创建分支**

```bash
git checkout -b feature/your-issue-number
```

2. **进行修改**

```bash
# Edit files
code packages/core/src/file.ts

# Watch tests
pnpm test --watch
```

3. **运行测试**

```bash
# Run affected tests only
pnpm test --filter @idiomark/core

# Run with coverage
pnpm test --coverage
```

4. **类型检查**

```bash
pnpm -r type-check
```

5. **Lint**

```bash
pnpm -r lint
```

### 第 4 天：代码审查 {#day-4-code-review}

**提交前**：

- [ ] 所有测试通过
- [ ] 覆盖率未下降
- [ ] 无 lint 错误
- [ ] 文档已更新（如需要）
- [ ] 变更日志已更新

**创建 PR**：

```bash
# Push to GitHub
git push origin feature/your-issue-number

# Create PR via GitHub web interface
# Or use gh CLI:
gh pr create --title "Fix #123: Add feature X" --body "Fixes #123"
```

### 第 5 天：处理反馈 {#day-5-address-feedback}

**流程**：

1. 在 PR 评论中查看反馈
2. 完成所要求的修改
3. 推送到同一分支
4. 请求重新审查
5. 处理剩余反馈

**合并！** 🎉

### ✅ 第 2 周检查清单 {#week-2-checklist}

- [ ] 已选择并理解 issue
- [ ] 实现已完成
- [ ] 测试已添加/更新
- [ ] PR 已创建并获批准
- [ ] 变更已合并

---

## 第 1 个月：熟练 {#month-1-proficiency}

### 目标：成为高效的贡献者 {#goal-month-1}

### 第 3-4 周：深化知识 {#weeks-3-4}

#### 选择专注方向 {#choose-a-focus-area}

**核心团队方向**：

- LLM 集成与提示词工程
- 分析准确性提升
- 性能优化

**适配器团队方向**：

- 新适配器实现
- 适配器可靠性
- 限流处理

**Web 团队方向**：

- UI/UX 改进
- 实时更新
- 可视化

**平台团队方向**：

- 基础设施扩展性
- 部署自动化
- 监控与告警

#### Sprint 规划 {#sprint-planning}

```bash
# Plan your sprint
# 1. Pick 2-3 issues for the sprint
# 2. Estimate effort (hours)
# 3. Create GitHub project board
# 4. Track progress
```

### 第 1 个月目标 {#month-1-goals}

#### 技术能力 {#technical-skills}

- [ ] 能熟练在 monorepo 中导航
- [ ] 理解适配器架构
- [ ] 能实现新功能
- [ ] 能独立调试问题

#### 流程能力 {#process-skills}

- [ ] 能创建高质量 PR
- [ ] 能审查他人的 PR
- [ ] 能参与设计讨论
- [ ] 能记录决策

#### 产出 {#deliverables}

- [ ] 完成 3-5 个 issue
- [ ] 审查 1-2 个 issue
- [ ] 创建 1 条 ADR（如适用）
- [ ] 1 篇博客或开发日志（可选）

---

## 资源 {#resources}

### 文档 {#documentation}

| 文档                      | 用途                   | 位置                                                         |
| ------------------------- | ---------------------- | ------------------------------------------------------------ |
| **PRD**                   | 产品需求               | [docs/prd.md](../prd.md)                             |
| **Adapter Framework**     | 适配器开发             | [docs/adapter-framework.md](../adapter-framework.md) |
| **API Docs**              | API 参考               | [docs/engineering/API.md](./api.md)                          |
| **Engineering Standards** | 代码质量               | [docs/engineering/STANDARDS.md](./standards.md)              |
| **ADRs**                  | 架构决策               | [docs/engineering/ADRS.md](./adr.md)                         |

### 工具 {#tools}

| 工具                   | 用途                | 链接                                                 |
| ---------------------- | ------------------- | ---------------------------------------------------- |
| **GitHub**             | 代码托管            | https://github.com/idiomark/idiomarkengine             |
| **GitHub Issues**      | issue 追踪          | https://github.com/idiomark/idiomarkengine/issues      |
| **GitHub Discussions** | 问答与讨论          | https://github.com/idiomark/idiomarkengine/discussions |
| **Slack**              | 日常沟通            | [your-org].slack.com                                 |
| **Notion**             | 文档                | https://notion.so/idiomark                       |
| **Figma**              | 设计稿              | https://figma.com/file/idiomark                  |

### 学习资源 {#learning-resources}

**外部资源**：

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Anthropic Claude API](https://docs.anthropic.com/)
- [OpenAI API](https://platform.openai.com/docs/)

---

## 获取帮助 {#getting-help}

### 何时提问 {#when-to-ask}

| 问题类型                  | 提问渠道          | 期望响应             |
| ------------------------- | ----------------- | -------------------- |
| **快速语法问题**          | Slack #dev        | < 1 小时             |
| **架构问题**              | GitHub Discussion | < 24 小时            |
| **bug 报告**              | GitHub Issue      | 48 小时内分诊        |
| **功能请求**              | GitHub Discussion | 社区讨论             |
| **入职阻碍**              | Slack #onboarding | < 2 小时             |
| **生产事故**              | 值班工程师        | < 15 分钟            |

### 提出好问题 {#asking-good-questions}

**模板**：

```markdown
## Question: [Short title]

### Context

What I'm trying to accomplish...

### What I've tried

Steps I've taken...

### Expected vs Actual

I expected X but got Y...

### Environment

- OS: [e.g., macOS 14]
- Node version: [e.g., 20.x]
- Package version: [e.g., 1.2.3]

### Code/Logs

\`\`\`typescript
// Relevant code snippet
\`\`\`

Error message or logs here...
```

### 办公时间 {#office-hours}

| 场次                             | 时间                 | 主题               |
| -------------------------------- | -------------------- | ------------------ |
| **新贡献者办公时间**             | 周三 2-3pm PT        | 入职辅导           |
| **架构办公时间**                 | 周四 10-11am PT      | 设计讨论           |
| **bug 分诊**                     | 周五 9-10am PT       | issue 分诊         |

### 导师计划 {#mentorship-program}

**面向新贡献者**：

1. 在 `#onboarding` 中申请一位导师
2. 安排 1:1 会话
3. 获得代码审查支持
4. 在 2 周、1 个月、3 个月设置进度检查点

**面向导师**：

- 每周与学员见面
- 一起审查最初的几个 PR
- 帮助熟悉代码库
- 提供成长反馈

---

## 开发工作流 {#development-workflow}

### 日常工作流 {#daily-workflow}

1. **早晨**
   - 查看 Slack 通知
   - 审阅分配给你的 GitHub issue
   - 规划当天工作

2. **开发**
   - 创建/切换 feature 分支
   - 编写代码 + 测试
   - 频繁运行测试

3. **下班前**
   - 将工作推送到 GitHub
   - 如已就绪，创建/更新 PR
   - 更新 issue 状态

### Git 工作流 {#git-workflow}

```bash
# 1. Update main branch
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feature/issue-number

# 3. Make changes and commit
git add .
git commit -m "feat: add feature X"

# 4. Push and create PR
git push origin feature/issue-number
gh pr create --title "feat: Add feature X" --body "Closes #123"
```

### 提交信息格式 {#commit-message-format}

```
<type>: <subject>

<body>

<footer>
```

**类型**：feat、fix、docs、refactor、test、chore

**示例**：

```
feat: add Reddit adapter support

Implements Reddit adapter using OAuth2 authentication.

Closes #45
```

```
fix: handle rate limit expiry correctly

Previously, we used the wrong timestamp format
for rate limit reset calculation.

Fixes #67
```

---

## 常见任务 {#common-tasks}

### 运行项目 {#running-the-project}

```bash
# Development mode (all packages)
pnpm dev

# Development mode (specific package)
pnpm --filter @idiomark/web dev

# Production build
pnpm -r build

# Run tests
pnpm test
```

### 调试 {#debugging}

```bash
# Debug Node.js code
node --inspect-brk $(which idiomark) extract --github
# Then open chrome://inspect in Chrome

# Debug tests
pnpm test --debug

# Debug web app
cd packages/web && pnpm dev
# Then use VS Code debugger
```

### 适配器相关操作 {#working-with-adapters}

```bash
# List adapters
idiomark adapter list

# Create new adapter
idiomark adapter create myplatform --template rest

# Test adapter
idiomark adapter test ./my-adapter

# Validate adapter
idiomark adapter validate ./my-adapter
```

---

## 后续步骤 {#next-steps}

完成入职后，你应该：

1. **加入一个团队** - Core、Adapter、Web 或 Platform
2. **选择专注方向** - 在一个领域深耕
3. **定期贡献** - 目标为每周 1-2 个 PR
4. **参与讨论** - 架构、设计、规划
5. **指导他人** - 帮助新贡献者（3 个月后）

---

## 职业成长 {#career-growth}

### 晋升路径 {#progression}

| 级别             | 标准                                       | 时间线     |
| ---------------- | ------------------------------------------ | ---------- |
| **Contributor**  | 1 个以上已合并 PR                          | -          |
| **Collaborator** | 5 个以上已合并 PR，活跃审查者              | 3 个月     |
| **Maintainer**   | 20 个以上已合并 PR，ADR 作者，审查者       | 6 个月     |
| **Lead**         | 领域专家，重大功能的技术负责人             | 12 个月以上 |

### 能力发展 {#skills-development}

**技术能力**：

- 精通 TypeScript
- Node.js 最佳实践
- LLM 集成
- API 设计
- 系统设计

**软技能**：

- 技术写作
- 代码审查
- 辅导他人
- 沟通
- 领导力

---

**再次欢迎！很高兴你在这里。** 🚀

**有问题？** 在 `#onboarding` 联系我们，或发邮件至 eng@idiomark.org
