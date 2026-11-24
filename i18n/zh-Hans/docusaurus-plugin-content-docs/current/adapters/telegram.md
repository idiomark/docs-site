---
title: Telegram
sidebar_label: Telegram
---

# @idiomark/adapter-telegram

Telegram 适配器，用于 Idiomark 数据提取。

## 功能特性

- **消息**：来自私聊和群聊的文本消息
- **编辑**：追踪被编辑的消息及其编辑历史
- **转发内容**：识别并追踪被转发的消息
- **频道**：获取频道帖子和元数据
- **速率限制**：内置对 Telegram 每秒 30 条消息限制的处理

## 身份验证

通过 Telegram Bot API 使用 Bot token 身份验证。

在 Telegram 上向 [@BotFather](https://t.me/botfather) 获取你的 bot token。

## 速率限制

- **请求**：bot 每秒 30 次
- **层级支持**：bot 和 userbot 层级
- **文档**：https://core.telegram.org/bots/api

## 用法

```typescript
import { TelegramAdapter, createTelegramAdapter } from '@idiomark/adapter-telegram'

// 直接使用类
const adapter = new TelegramAdapter({
  botToken: 'your_bot_token'
})

// 或使用便捷函数
const adapter = createTelegramAdapter('your_bot_token', {
  tier: 'bot' // 或 'userbot'
})

// 身份验证
await adapter.authenticate()

// 获取消息
const messages = await adapter.fetchMessages({
  limit: 100,
  includeForwarded: true
})

// 获取频道帖子
const channelPosts = await adapter.fetchChannelPosts({
  limit: 50,
  channelIds: ['@mychannel']
})

// 获取被编辑的消息
const editedMessages = await adapter.fetchEditedMessages({
  limit: 50
})

// 获取结构化输出用于 Idiomark 分析
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeChannelPosts: true,
  includeEditedMessages: true,
  includeForwarded: true
})
```

## 数据类型

| 类型 | 描述 |
|------|-------------|
| `message` | 带实体（话题标签、提及、URL）的私信 |
| `channel_post` | 来自频道的帖子 |
| `edited_message` | 已被编辑的消息 |
| `forwarded` | 从其他聊天/用户转发来的消息 |

## 选项

| 选项 | 类型 | 默认值 | 描述 |
|---------|-------|----------|-------------|
| `limit` | `number` | `100` | 最多获取的消息数 |
| `startDate` | `Date` | - | 仅获取该日期之后的消息 |
| `endDate` | `Date` | - | 仅获取该日期之前的消息 |
| `channelIds` | `string[]` | - | 要获取的特定频道 ID/用户名 |
| `includeChannelPosts` | `boolean` | `false` | 在结果中包含频道帖子 |
| `includeEditedMessages` | `boolean` | `false` | 在结果中包含被编辑的消息 |
| `includeForwarded` | `boolean` | `true` | 在结果中包含转发的消息 |

## 错误处理

适配器包含特定的错误类型：

- `TelegramAdapterError` - 基础错误类
- `TelegramAuthError` - 身份验证失败
- `TelegramRateLimitError` - 超出速率限制
- `TelegramFetchError` - 数据获取错误

## 个性信号

适配器提取以下个性信号：

- **语音表达**：话题标签、表情符号使用、常用短语
- **沟通**：消息数量、回复模式、编辑频率
- **兴趣**：来自话题标签和提及的主题
- **分享**：转发消息分析

## 许可证

BUSL 1.1
