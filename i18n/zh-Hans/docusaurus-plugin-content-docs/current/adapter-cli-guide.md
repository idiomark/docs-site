# Idiomark 适配器生成器 CLI - 用户指南

## 概览 {#overview}

Idiomark 适配器生成器 CLI 是一个功能完备的命令行工具，只需极少量手动工作即可生成新适配器。用户执行一条命令即可得到可用的适配器骨架。

## 安装

CLI 是 `@idiomark/cli` 包的一部分：

```bash
cd /e/dev/projects/idiomark
pnpm install
pnpm build
```

## 可用命令

### 1. 创建新适配器

```bash
idiomark adapter create <name> [options]
```

**选项：**
- `-t, --template <type>` - 适配器模板（rest、graphql、scrape、rss、email、forum）
- `-a, --auth <type>` - 认证类型（oauth2、bearer、apikey、none）
- `-b, --base-url <url>` - API 基础 URL
- `-d, --docs <url>` - API 文档 URL
- `-o, --output <path>` - 输出目录
- `-D, --description <text>` - 适配器描述
- `-i, --interactive` - 带提示的交互模式

**示例：**
```bash
idiomark adapter create discord --template rest --auth oauth2 --base-url https://discord.com/api/v10
```

**生成的内容：**
```
packages/adapters/discord/
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md (with API docs link)
└── src/
    ├── index.ts (adapter implementation)
    ├── types.ts (TypeScript types)
    ├── api.ts (API client)
    └── config.ts (configuration)
```

### 2. 验证适配器

```bash
idiomark adapter validate <name>
```

**选项：**
- `-s, --strict` - 严格验证模式

**检查项：**
- 正确实现 BaseAdapter 接口
- 具有规范的 TypeScript 类型
- 导出所需的函数
- README 完整
- 构建成功

### 3. 测试适配器

```bash
idiomark adapter test <name> [options]
```

**选项：**
- `-m, --mock` - 使用 mock 数据（默认）
- `-l, --live` - 发起真实 API 调用
- `-u, --username <user>` - 使用指定用户测试

### 4. 列出适配器

```bash
idiomark adapter list
```

**显示：**
- 所有已安装的适配器
- 它们的状态（working、deprecated、experimental）
- API 可用性
- 速率限制信息

### 5. 适配器信息

```bash
idiomark adapter info <name>
```

**显示详细信息：**
- 描述
- API 文档链接
- 认证配置
- 速率限制
- 用法示例

## 适配器模板 {#adapter-templates}

### REST API
最适合带端点的传统 REST API。

### GraphQL
最适合支持 query/mutation 的 GraphQL API。

### 网页抓取器
最适合没有公开 API 的平台。包含反检测措施。

### RSS/Atom 订阅源
最适合博客、新闻站点和订阅源。

### 邮件/新闻通讯
最适合邮件服务器和新闻通讯（IMAP/POP3）。

### 论坛/社区
最适合讨论论坛和社区平台。

## 示例工作流

1. **创建新适配器：**
```bash
idiomark adapter create reddit --template rest --auth bearer --base-url https://oauth.reddit.com
```

2. **进入适配器目录：**
```bash
cd packages/adapters/reddit
```

3. **安装依赖：**
```bash
npm install
```

4. **在 `src/index.ts` 中实现适配器方法**

5. **构建适配器：**
```bash
npm run build
```

6. **验证适配器：**
```bash
idiomark adapter validate reddit
```

7. **测试适配器：**
```bash
idiomark adapter test reddit --live
```

## 生成代码的特性

所有生成的适配器都包含：
- 带类型定义的完整 TypeScript 支持
- 规范的错误处理
- 速率限制（在适用的情况下）
- 缓存支持
- 认证处理（OAuth2、Bearer、API Key 或无）
- README 中的用法示例
- 基于 tsup 的构建配置
- 测试文件模板

## 交互模式

如需引导式体验，可使用交互标志：

```bash
idiomark adapter create myadapter --interactive
```

系统将提示你输入：
- 适配器模板类型
- 认证类型
- API 基础 URL
- 文档 URL
- 描述
- 输出目录

## 项目结构

```
packages/cli/
├── src/
│   ├── commands/
│   │   └── adapter.ts          # Main adapter commands
│   ├── generators/
│   │   ├── rest-generator.ts   # REST API generator
│   │   ├── graphql-generator.ts # GraphQL generator
│   │   ├── scrape-generator.ts  # Web scraper generator
│   │   ├── rss-generator.ts     # RSS feed generator
│   │   ├── email-generator.ts   # Email generator
│   │   └── forum-generator.ts   # Forum generator
│   ├── validators/
│   │   └── adapter-validator.ts # Adapter validation
│   ├── utils/
│   │   └── test-runner.ts       # Test execution
│   └── index.ts                # CLI entry point
└── package.json
```

## 参与贡献

添加新的适配器模板：

1. 在 `src/generators/` 中创建新的生成器文件
2. 实现 `generate[Template]Adapter` 函数
3. 将其加入 `commands/adapter.ts` 中的 generators 对象
4. 更新 CLI 帮助文本

## 许可证

BUSL 1.1
