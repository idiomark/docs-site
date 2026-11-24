---
title: 快速开始 | Idiomark
description: 了解如何安装和使用 Idiomark，跨平台与设备创建、存储和同步 AI 个性档案。
keywords: [idiomark, getting started, installation, personality profile, ai personality, tutorial, setup]
sidebar_position: 2
---

# Idiomark - 快速开始指南

欢迎来到 Idiomark！本指南将帮助你快速上手面向 AI 应用的个性档案。

---

## 什么是 Idiomark？

Idiomark（个性携带协议）是一个用于存储、同步和使用 AI 个性档案的通用标准。一个 Idiomark 文件包含：

- **语气（Voice）** - 一个人如何说话（基调、风格）
- **模式（Patterns）** - 沟通习惯（emoji 使用、句子长度、标点）
- **领域（Domains）** - 专业领域（编程、设计等）
- **价值观（Values）** - 信念与关联倾向
- **知识（Knowledge）** - 常聊话题与提及内容

### 为什么要用 Idiomark？

| 使用场景 | 收益 |
|----------|------|
| **AI 聊天机器人** | 跨所有渠道保持一致的品牌声音 |
| **游戏 NPC** | 拥有独特对话风格的难忘角色 |
| **虚拟助手** | 了解你偏好的个性化 AI |
| **内容创作** | 以你的口吻生成文章、帖子、邮件 |
| **数字孪生** | 保存个性档案并与之交互 |

---

## 安装

:::note 前置要求
安装 Idiomark 之前，请确保具备：
- 已安装 **Node.js 18+**（用 `node --version` 检查）
- **pnpm 9+** 或 npm（用 `pnpm --version` 检查）
- 用于生成功能的 **OpenAI API key** 或兼容的 LLM 提供商
:::

### 方式 1：使用 CLI（首次推荐）

:::tip 推荐新手使用
CLI 是探索 Idiomark 最简单的方式。它提供交互式命令，无需编写任何代码即可提取、查看和使用个性档案。
:::

```bash
# Install Idiomark CLI globally
npm install -g @idiomark/cli

# Or using pnpm
pnpm add -g @idiomark/cli

# Verify installation
idiomark --version
```

### 方式 2：在项目中使用

```bash
# Install core package
npm install @idiomark/core

# Or with pnpm
pnpm add @idiomark/core
```

---

## 你的第一个 Idiomark 文件

来创建你的第一份个性档案吧！

### 步骤 1：提取个性

```bash
# Extract from Twitter/X
idiomark extract twitter --handle @yourhandle --output your-profile.idiomark

# Extract from GitHub
idiomark extract github --username yourusername --output your-profile.idiomark

# Extract from raw text
idiomark extract text --input "your-text-here" --output your-profile.idiomark
```

### 步骤 2：查看你的 Idiomark 文件

```bash
idiomark view your-profile.idiomark
```

这将以可读格式显示你的个性档案：

```
╔═══════════════════════════════════════════════════════════════╗
║                   Personality Profile                             ║
╠═══════════════════════════════════════════════════════════════╣
║ ID: abc-123-def-456                                              ║
║ Entity: human                                                     ║
║ Sources: twitter, github                                         ║
║ Sample Size: 150 posts                                            ║
║ Extracted: 2024-01-15T10:30:00Z                                 ║
╠═══════════════════════════════════════════════════════════════╣
║ Voice                                                            ║
║   Primary Tone: friendly (confidence: 0.92)                        ║
║   Secondary: enthusiastic                                         ║
╠═══════════════════════════════════════════════════════════════╣
║ Patterns                                                         ║
║   Sentence Length: 14.2 words avg                               ║
║   Emoji Usage: high (👍, 🎉, 🚀)                                  ║
║   Punctuation: Exclamation frequent                             ║
╠═══════════════════════════════════════════════════════════════╣
║ Domains (Expertise)                                             ║
║   • TypeScript (0.95)                                            ║
║   • React (0.88)                                                 ║
║   • Web Development (0.82)                                      ║
╠═══════════════════════════════════════════════════════════════╣
║ Values                                                           ║
║   • open-source (positive, 0.91)                                 ║
║   • innovation (positive, 0.85)                                  ║
║   • clean code (positive, 0.78)                                  ║
╠═══════════════════════════════════════════════════════════════╣
║ Knowledge                                                        ║
║   Frequent Terms: typescript, react, component, interface       ║
║   Primary Topics: web development, frontend, UI/UX                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## 使用你的个性

### 生成响应

```bash
# Interactive chat mode
idiomark chat your-profile.idiomark

# Single prompt
idiomark ask your-profile.idiomark "What's your opinion on React vs Vue?"
```

### 在代码中使用

```typescript
import { loadIdiomarkFile, generateResponse } from '@idiomark/core'

// Load personality
const personality = await loadIdiomarkFile('./your-profile.idiomark')

// Generate response
const response = await generateResponse(personality, {
  message: "Hello! How are you today?"
})

console.log(response.content)
```

---

## 云存储与同步

### 存入云端

```bash
# Configure API
idiomark config set apiKey your-api-key
idiomark config set baseURL https://api.idiomark.org

# Upload your personality
idiomark push your-profile.idiomark
```

### 跨设备同步

```bash
# Enable sync
idiomark sync enable

# Pull latest changes
idiomark pull

# Push your changes
idiomark push
```

---

## 移动端集成

### iOS 应用

```swift
import IdiomarkSDK

// Load personality
let file = try await IdiomarkSDK.shared.load(id: "your-profile-id")

// Generate response
let response = try await IdiomarkSDK.shared.respond(
    message: "Hello!",
    personalityId: "your-profile-id"
)
```

### Android 应用

```kotlin
import xyz.idiomark.sdk.IdiomarkSDK

// Load personality
val file = IdiomarkSDK.load("your-profile-id")

// Generate response
val response = IdiomarkSDK.respond(
    message = "Hello!",
    personalityId = "your-profile-id"
)
```

---

## 后续步骤

### 深入了解

- 📖 [完整文档](./intro.md)
- 🔌 [API 参考](./api-reference.md)
- 📱 [SDK 指南](./sdk.md)

### 探索

- 🔗 **示例**：浏览 [examples/](examples/) 目录
- 🌐 **社区**：加入我们的 [Discord](https://discord.gg/idiomark)

### 构建

- 🏗️ **平台适配器**：为你喜爱的平台创建适配器
- 🔌 **集成**：将 Idiomark 加入你现有的工具
- 🎮 **应用**：构建基于 Idiomark 的应用与游戏

---

## 常用工作流

### 工作流 1：创建并使用个性

```bash
# 1. Extract personality
idiomark extract twitter --handle @user --output user.idiomark

# 2. Upload to cloud
idiomark push user.idiomark

# 3. Use in your app
idiomark ask user.idiomark "Introduce yourself"
```

### 工作流 2：团队协作

```bash
# 1. Create a team
idiomark teams create "My Team" --tier pro

# 2. Invite members
idiomark teams invite user@example.com --role admin

# 3. Share personality
idiomark teams share user.idiomark --scope team

# 4. Members can now use it
idiomark ask user.idiomark "Hello!" --as-team "My Team"
```

### 工作流 3：验证身份

```bash
# 1. Generate identity keys
idiomark identity generate

# 2. Issue ownership claim
idiomark identity claim twitter --handle @user

# 3. Verify claim
idiomark identity verify claim-id

# 4. Check trust score
idiomark identity trust your-did
```

---

## 故障排查 {#troubleshooting}

:::warning 常见问题与解决方案
大多数安装问题源于 PATH 配置或缺失依赖。遇到错误时，请按顺序尝试以下步骤：
1. 确认 Node.js 与 pnpm 已正确安装
2. 使用 `npx @idiomark/cli` 作为全局安装的替代方案
3. 用 `idiomark config get apiKey` 检查 API key 是否设置正确
:::

### "Command not found: idiomark"

```bash
# Install CLI globally
npm install -g @idiomark/cli

# Or use npx
npx @idiomark/cli --help
```

### "Invalid API key"

```bash
# Set your API key
idiomark config set apiKey YOUR_API_KEY

# Verify
idiomark config get apiKey
```

### "Personality not found"

```bash
# Check available personalities
idiomark list

# Make sure you're using the correct ID
idiomark view personality-id
```

---

## 寻求帮助

- 📖 [文档](./intro.md)
- 💬 [Discord 社区](https://discord.gg/idiomark)
- 🐛 [GitHub Issues](https://github.com/idiomark/idiomark/issues)
- 📧 [邮件支持](mailto:support@idiomark.protocol)

---

**祝你构建个性愉快！🎉**
