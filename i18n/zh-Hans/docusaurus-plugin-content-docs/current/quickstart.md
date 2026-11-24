---
title: 快速上手 | Idiomark
description: 五分钟内让 Idiomark 跑起来。使用我们的 CLI 和 SDK 提取、创建并使用 AI 人格档案。
keywords: [idiomark, quickstart, quick start, tutorial, cli, sdk, personality extraction, ai]
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Idiomark 快速上手

五分钟内让 Idiomark 跑起来。

## 前置条件

:::note 开始之前
请确认已安装以下工具：
- **Node.js 18+**（推荐 LTS 版本）
- **pnpm 9+**（或等效的 npm）

可以用以下命令验证：`node --version && pnpm --version`
:::

## 安装

```bash
# 全局安装 CLI
npm install -g @idiomark/cli

# 或者使用 pnpm
pnpm add -g @idiomark/cli
```

## 你的第一个 Idiomark 文件

<Tabs>
  <TabItem value="demo" label="使用演示文件" default>

```bash
# 克隆仓库（或下载 demo.idiomark）
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# 校验演示文件
idiomark validate examples/demo.idiomark

# 查看人格信息
idiomark info examples/demo.idiomark

# 启动推理服务器
idiomark serve examples/demo.idiomark
```

  </TabItem>
  <TabItem value="extract" label="提取你自己的档案">

```bash
# 从你的平台提取数据
idiomark extract --twitter --github --output me.idiomark

# 查看你的人格
idiomark info me.idiomark
```

  </TabItem>
  <TabItem value="extension" label="浏览器扩展 ⭐">

:::tip 无需写代码！
浏览器扩展是体验 Idiomark 最快的方式。无需编写任何代码，即可将人格直接注入 ChatGPT 和 Claude —— 非常适合快速上手实验！
:::

```bash
# 构建扩展
cd packages/browser-extension
pnpm install
pnpm run build

# 在 Chrome 中加载：chrome://extensions/ → 开发者模式 → 加载已解压的扩展程序 → 选择 "dist"
# 在 Firefox 中加载：about:debugging → 临时载入附加组件 → 选择 "dist/manifest.json"
```

然后：
1. 打开 [chat.openai.com](https://chat.openai.com) 或 [claude.ai](https://claude.ai)
2. 点击 Idiomark 扩展图标
3. 选择一个人格（或导入你的 .idiomark 文件）
4. 开始聊天 —— AI 的回复从此带上人格！

完整文档请参阅[浏览器扩展指南](browser-extension.md)。

  </TabItem>
</Tabs>

## 测试推理服务器

```bash
# 启动服务器
idiomark serve examples/demo.idiomark

# 在另一个终端里测试
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'

# 检查健康状态
curl http://localhost:3000/health

# 查看已加载的人格
curl http://localhost:3000/personality
```

## SDK 用法

```bash
# 创建一个新项目
mkdir my-idiomark-app && cd my-idiomark-app
pnpm init

# 安装 SDK
pnpm add @idiomark/sdk

# 创建 index.js
cat > index.js << 'EOF'
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient()

const result = await client.generate({
  message: "Hello, world!",
  personality: require('./demo.idiomark')
})

console.log(result.response)
EOF

# 运行
node index.js
```

## 下一步

- 阅读 [CLI 参考](cli.md)
- 查看 [SDK 指南](sdk.md)
- 了解 [Idiomark 文件格式](format.md)
- 学习如何[构建适配器](./adapters-guide.md)

## 故障排查

:::warning 常见错误的快速修复
如果出了问题，最可能的原因如下：
- **命令未找到**：用 `npm install -g @idiomark/cli` 全局安装，或使用 `npx @idiomark/cli`
- **模块报错**：在 monorepo 根目录运行 `pnpm install` 以链接工作区
- **校验失败**：使用 `idiomark validate --strict` 获取详细错误信息
- **端口冲突**：如果 3000 端口被占用，可指定其他端口：`idiomark serve demo.idiomark -p 3001`
:::

### "idiomark: command not found"
- 确认已全局安装：`npm install -g @idiomark/cli`
- 检查 PATH 是否配置正确
- 也可以改用 `npx idiomark`

### "Cannot find module '@idiomark/core'"
- 确认当前位于 monorepo 根目录
- 运行 `pnpm install` 链接工作区

### 校验错误
- 运行 `idiomark validate --strict` 获取详细错误信息
- 检查你的 .idiomark 文件是否符合[规范](spec.md)
