# 适配器社区贡献快速参考

这是为 Idiomark 贡献适配器的快速参考指南。详细信息请参阅完整文档。

## 快速上手（5 分钟）

```bash
# 1. 从 bounties.yaml 中选择一个适配器
cat bounties.yaml | grep -A 5 "name: reddit"

# 2. 认领它（在 GitHub issue 下评论或使用 CLI）
pnpm tsx scripts/bounty.ts claim reddit @yourusername

# 3. 生成适配器脚手架
pnpm cli generate adapter

# 4. 实现、测试并验证
cd packages/adapters/reddit
pnpm test
pnpm build
pnpm tsx ../../scripts/validate-adapter.ts reddit

# 5. 提交 PR
git checkout -b adapter/reddit
git add .
git commit -m "feat: add Reddit adapter"
git push origin adapter/reddit
# 然后使用适配器模板创建 PR
```

## 常用命令

```bash
# 赏金管理
pnpm tsx scripts/bounty.ts list                      # 列出全部赏金
pnpm tsx scripts/bounty.ts claim <platform> <user>   # 认领赏金
pnpm tsx scripts/bounty.ts complete <platform>       # 标记完成
pnpm tsx scripts/bounty.ts stats                     # 显示统计

# 适配器开发
pnpm cli generate adapter                            # 生成脚手架
pnpm test --filter @idiomark/adapter-<name>               # 运行测试
pnpm build --filter @idiomark/adapter-<name>              # 构建
pnpm typecheck --filter @idiomark/adapter-<name>          # 类型检查
pnpm lint --filter @idiomark/adapter-<name>               # 代码检查

# 验证
pnpm tsx scripts/validate-adapter.ts <name>          # 验证适配器
```

## 质量清单

提交之前，请确认：

- [ ] 实现了 `PlatformAdapter` 接口
- [ ] 所有类型定义在 `types.ts` 中
- [ ] 实现了速率限制
- [ ] 处理了 401、429、5xx 错误
- [ ] 测试覆盖率 >80%
- [ ] 带有示例的 README
- [ ] 没有硬编码凭据
- [ ] 构建无警告

## 文件位置

```
E:/dev/projects/idiomark/
├── docs/
│   ├── contributing-adapters.md    # 完整贡献指南
│   ├── adapter-quality.md          # 质量标准
│   └── adapters-guide.md           # 实现细节
├── bounties.yaml                   # 可用赏金
├── HALL_OF_FAME.md                 # 顶级贡献者
├── contributing.md                 # 通用贡献指南
├── packages/adapters/
│   ├── github/                     # 适配器示例
│   ├── twitter/                    # 适配器示例
│   └── registry.json               # 适配器注册表
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── adapter_request.md      # 申请新适配器
│   ├── PULL_REQUEST_TEMPLATE/
│   │   └── adapter.md              # PR 模板
│   └── workflows/
│       └── adapter-test.yml        # CI/CD 测试
└── scripts/
    ├── bounty.ts                   # 赏金管理
    └── validate-adapter.ts         # 验证工具
```

## 赏金等级

| 优先级      | 赏金    | 示例                            |
| ----------- | ------ | ------------------------------- |
| P0（高）    | $100+  | Reddit、YouTube、Stack Overflow |
| P1（中）    | $50-99 | Medium、DEV.to、Bluesky         |
| P2（低）    | $25-49 | Tumblr、Pinterest、Mastodon     |

## 代码评审时间线

1. **初步评审**：2-3 个工作日
2. **回应反馈**：1 周
3. **最终评审**：2-3 个工作日
4. **合并**：获得 2 个以上批准后
5. **付款**：7 天内

## 寻求帮助

- **文档**：参见 [docs](./) 目录
- **Issue**：创建 GitHub issue
- **讨论**：使用 GitHub Discussions
- **邮件**：info@idiomark.org

## 荣誉认可

贡献者将在以下位置获得认可：

- [名人堂](https://idiomark.org/hall-of-fame) - 顶级贡献者
- 适配器 README - 你的名字出现在适配器中
- 徽章 - 用于 GitHub 个人主页

---

**准备贡献了吗？前往[赏金页面](https://idiomark.org/bounties)，今天就认领一个适配器吧！**
