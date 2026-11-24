---
title: Discord
sidebar_label: Discord
---

# @idiomark/adapter-discord

Discord 适配器，用于 Idiomark（个性压缩协议）。从 Discord 提取用户个性数据，包括消息、反应、在线状态和服务器活跃度。

## 功能特性

- **用户资料**：用户名、discriminator、机器人状态
- **消息**：带反应和上下文的频道消息
- **服务器活跃度**：服务器成员身份与参与情况
- **反应**：体现互动模式的表情反应

## 身份验证

使用 Bot Token 身份验证。

```typescript
import { DiscordAdapter } from '@idiomark/adapter-discord'

const adapter = new DiscordAdapter({
  botToken: 'your_bot_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## 速率限制

Discord 强制实施速率限制：
- **每秒 50 次请求**（全局）
- 响应头：`x-ratelimit-remaining`、`x-ratelimit-reset`

适配器会自动处理速率限制。

## 用法

```typescript
// 获取所有用户数据
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// 提取原始文本用于分析
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## 数据类型

| 类型 | 描述 |
|------|-------------|
| `profile` | 包含 discriminator 的用户资料 |
| `message` | 带反应的 Discord 消息 |
| `guild` | 服务器/guild 元数据 |

## API 文档

- [Discord API 文档](https://discord.com/developers/docs/intro)
- [Discord 速率限制](https://discord.com/developers/docs/topics/rate-limits)

## 许可证

BUSL 1.1
