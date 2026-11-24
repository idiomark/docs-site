# 为 Idiomark 做贡献

感谢你有兴趣参与贡献！Idiomark 是一个开放协议，我们欢迎来自社区的各类贡献。

## 贡献方式

我们欢迎多种形式的贡献：

- **适配器** - 为新平台构建集成（可赢取赏金！）
- **文档** - 改进指南与示例
- **Bug 报告** - 帮我们发现并修复问题
- **功能请求** - 提出改进建议
- **代码评审** - 审查 pull request
- **社区** - 帮助其他用户

### 适配器贡献者

想构建适配器？请查看：

- **[适配器贡献指南](./contributing-adapters.md)** - 构建适配器的分步指南
- **[适配器质量标准](./adapter-quality.md)** - 质量标准与检查清单
- **[赏金](https://idiomark.org/bounties)** - 构建适配器赚取报酬
- **[名人堂](https://idiomark.org/hall-of-fame)** - 看看谁在贡献

## 快速上手

1. Fork 仓库
2. 克隆你的 fork：`git clone https://github.com/YOUR_USERNAME/idiomark.git`
3. 安装依赖：`pnpm install`
4. 进行修改
5. 提交 pull request

## 开发

### 前置要求

- Node.js 18+
- pnpm 9+

### 环境搭建

```bash
# 安装依赖
pnpm install

# 以开发模式运行
pnpm dev

# 运行测试
pnpm test

# 构建所有包
pnpm build
```

### 项目结构

```
idiomark/
├── packages/
│   ├── cli/          # 命令行界面
│   ├── core/         # 核心提取/验证逻辑
│   ├── sdk/          # 开发者 SDK
│   └── adapters/     # 平台适配器（Twitter、GitHub 等）
├── docs/             # 协议规范
├── examples/         # .idiomark 文件示例
└── turbo.json        # Monorepo 配置
```

## 贡献准则

### 代码风格

- 所有新代码使用 TypeScript
- 遵循现有代码风格
- 为导出项添加 JSDoc 注释
- 保持函数小而专注

### 提交信息

使用 conventional commits：

```
feat: add Twitter platform adapter
fix: resolve validation error for missing fields
docs: update spec with new personality dimensions
test: add tests for IdiomarkExtractor
```

### 提交变更

1. 创建新分支：`git checkout -b feature/my-feature`
2. 进行修改
3. 为新功能编写测试
4. 确保所有测试通过：`pnpm test`
5. 提交 pull request

## 报告问题

报告问题时请包含：

- Idiomark 版本
- Node.js 版本
- 操作系统
- 复现步骤
- 预期行为
- 实际行为

## 文档

- **[快速上手指南](./quickstart.md)** - 5 分钟上手
- **[协议规范](./spec.md)** - 完整协议规范
- **[适配器实现](./adapters-guide.md)** - 适配器的工作原理
- **[SDK 文档](./sdk.md)** - 开发者 SDK 指南
- **[示例](./examples.md)** - 使用示例
- **[FAQ](./faq.md)** - 常见问题

## 适配器贡献流程

```mermaid
graph LR
    A[Choose Adapter] --> B[Claim Bounty]
    B --> C[Implement]
    C --> D[Test]
    D --> E[Submit PR]
    E --> F[Review]
    F --> G[Merge]
    G --> H[Get Paid!]
```

1. **浏览** [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) 查看可用适配器
2. **认领**：在 issue 下评论或使用 CLI
3. **实现**：遵循 [contributing-adapters.md](./contributing-adapters.md)
4. **测试**：确保覆盖率 >80%
5. **提交**：使用[适配器模板](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md)提交 PR
6. **评审**：与维护者协作（需要 2 个以上批准）
7. **合并**并领取赏金

## 名人堂

顶级贡献者将在[名人堂](https://idiomark.org/hall-of-fame)中获得认可。构建一个适配器即可上榜！

## 许可证

参与贡献即表示你同意你的贡献将依据 Business Source License 1.1 进行许可。
