---
sidebar_position: 3
---

# 安装

在你的机器上安装并运行 Idiomark。

---

## 前置要求

- **Node.js** 20.0 或更高版本
- **pnpm**、**npm** 或 **yarn**

---

## 安装 CLI

### 全局安装（推荐）

全局安装 Idiomark CLI，即可在任意位置使用 `idiomark` 命令：

```bash npm2yarn
npm install -g @idiomark/cli
```

验证安装：

```bash
idiomark --version
```

### 项目内安装

作为项目依赖安装：

```bash npm2yarn
npm install @idiomark/cli
```

然后通过以下方式运行：

```bash
npx idiomark --version
```

---

## 安装核心 SDK

如需编程方式使用，请安装核心包：

```bash npm2yarn
npm install @idiomark/core
```

---

## 适配器包

Idiomark 使用适配器从不同平台提取个性。按需安装：

| 适配器 | 包名 | 说明 |
|--------|------|------|
| Twitter | `@idiomark/adapter-twitter` | 从推文中提取 |
| GitHub | `@idiomark/adapter-github` | 从 issue、PR、评论中提取 |
| Reddit | `@idiomark/adapter-reddit` | 从帖子和评论中提取 |
| 自定义 | 参见[适配器指南](adapters-guide.md) | 构建你自己的适配器 |

```bash npm2yarn
npm install @idiomark/adapter-twitter @idiomark/adapter-github
```

---

## 后续步骤

- [快速上手指南](quickstart.md) - 你的第一次个性提取
- [CLI 参考](cli.md) - 全部 CLI 命令
- [SDK 指南](sdk.md) - 编程方式使用
- [适配器](adapters-guide.md) - 构建自定义适配器

---

## 故障排查 {#troubleshooting}

### `idiomark: command not found`

1. 确认你已全局安装：`npm install -g @idiomark/cli`
2. 检查 npm 全局 bin 目录是否在 PATH 中
3. 尝试 `npx @idiomark/cli --version` 在不安装的情况下测试

### 权限错误

在 Unix 系统上，全局安装可能需要 `sudo`：

```bash
sudo npm install -g @idiomark/cli
```

或者使用 `nvm`、`fnm` 等 node 版本管理器来避免 sudo。
