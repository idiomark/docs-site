---
title: Hackernews
sidebar_label: Hackernews
---

# @idiomark/adapter-hackernews

Hacker News 适配器，用于 Idiomark（个性与内容画像）数据提取。本适配器从 Hacker News 获取提交、评论和用户活动，用于个性分析。

## 功能特性

- **提交**：用户发布的帖子和链接
- **评论**：讨论与回复
- **点赞内容**：用户点赞（upvote）的故事
- **用户资料**：Karma、账号年龄、个人简介

## 身份验证

无需身份验证 - Hacker News 提供公开 API。

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'username-here'
})
```

## 用法

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'pg'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeSubmissions: true
})

console.log('Items fetched:', result.rawContent.length)
console.log('Interests:', result.personalitySignals?.interests)
```

## 速率限制

- **API 速率限制**：每天 10,000 次请求
- **最小请求间隔**：请求之间间隔 100ms

## 许可证

BUSL 1.1
