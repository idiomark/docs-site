---
title: Slack
sidebar_label: Slack
---

# @idiomark/adapter-slack

Slack 适配器，用于 Idiomark 数据提取 - 基于 Web API 集成的完整实现。

## 功能特性

- **消息**：频道消息、私信（DM）和群聊（MPIM）
- **表情反应**：消息上的表情反应（作为内容提取）
- **会话串**：完整的会话串对话支持
- **文件**：文档和媒体分享分析
- **速率限制**：基于层级（tier）的速率限制处理
- **个性信号**：语音表达、沟通、兴趣、协作

## 身份验证

使用 Bot token 身份验证（OAuth）：

```typescript
const adapter = new SlackAdapter({
  botToken: 'xoxb-your-bot-token'
})
```

### 所需的 Bot 权限范围

| 权限范围 | 用途 |
|-------|---------|
| `channels:history` | 公开频道消息 |
| `groups:history` | 私有频道消息 |
| `im:history` | 私信 |
| `mpim:history` | 多人群聊 |
| `channels:read` | 列出频道 |
| `users:read` | 用户资料 |
| `files:read` | 文件信息 |

## 速率限制

实现了 Slack 基于层级的速率限制：

| 层级 | 限制 | 端点 |
|------|-------|-----------|
| 1 | 1 次/分钟 | auth.test |
| 2 | 20 次/分钟 | conversations.info、users.info |
| 3 | 50 次/分钟 | conversations.history、replies |
| 4 | 200 次/分钟 | conversations.list |

## 用法

```typescript
import { SlackAdapter } from '@idiomark/adapter-slack'

const adapter = new SlackAdapter({
  botToken: process.env.SLACK_BOT_TOKEN
})

await adapter.authenticate()
const result = await adapter.extractRawText({
  limit: 100,
  includeReplies: true,
  includeReactions: true
})

console.log(`Extracted ${result.metadata.sampleSize} items`)
console.log(`Personality signals:`, result.personalitySignals)
```

## 数据类型

| 类型 | 描述 |
|------|-------------|
| `message` | 频道/私信消息 |
| `reply` | 会话串回复 |
| `reaction` | 表情反应 |
| `file` | 共享的文档 |
| `profile` | 用户资料数据 |

## 个性信号

- **语音表达**：表情符号使用、常用短语
- **沟通**：会话串数量、回复模式
- **兴趣**：频道、提及、域名
- **协作**：共享的文件、参与的频道

## API 参考

主要 API 方法请参见上文的用法示例。

## 许可证

BUSL 1.1
