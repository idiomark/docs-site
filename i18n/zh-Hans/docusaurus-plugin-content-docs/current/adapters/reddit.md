---
title: Reddit
sidebar_label: Reddit
---

# @idiomark/adapter-reddit

Reddit 适配器，用于 Idiomark（个性压缩协议）。从 Reddit 提取用户个性数据，包括帖子、评论、点赞（upvote）和 subreddit 活跃度。

## 功能特性

- **用户资料**：个人简介、Karma 统计、账号元数据
- **帖子**：用户发布帖子的标题、内容、点赞数和评论
- **评论**：有深度和上下文的嵌套讨论
- **点赞内容**：反映用户兴趣和偏好
- **Subreddit 活跃度**：用户参与的社区

## 身份验证

使用 OAuth 2.0 与 Bearer token。

```typescript
import { RedditAdapter } from '@idiomark/adapter-reddit'

const adapter = new RedditAdapter({
  accessToken: 'your_access_token',
  username: 'optional_username'
})

await adapter.authenticate()
```

## 速率限制

Reddit 强制实施速率限制：
- **每分钟 60 次请求**（已认证）
- 响应头：`x-ratelimit-remaining`、`x-ratelimit-reset`

适配器通过指数退避自动处理速率限制。

## 用法

```typescript
// 获取所有用户数据
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// 提取原始文本用于分析
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## 数据类型

| 类型 | 描述 |
|------|-------------|
| `profile` | 用户资料和 Karma 统计 |
| `post` | 带标题、内容和指标的 Reddit 帖子 |
| `comment` | 带会话串深度和回复的评论 |
| `subreddit` | Subreddit 元数据和描述 |
| `upvoted` | 用户点赞的内容（反映兴趣） |

## API 文档

- [Reddit OAuth 2.0](https://www.reddit.com/dev/api/oauth)
- [Reddit JSON API](https://www.reddit.com/dev/api/)

## 许可证

BUSL 1.1
