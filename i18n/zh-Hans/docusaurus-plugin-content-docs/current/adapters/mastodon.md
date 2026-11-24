---
title: Mastodon
sidebar_label: Mastodon
---

# @idiomark/adapter-mastodon

Mastodon 适配器，用于 Idiomark（个性压缩协议）。从 Mastodon 和 Fediverse 提取用户个性数据，包括 toot、回复、转发（boost）和收藏。

## 功能特性

- **用户资料**：个人简介、资料字段、粉丝数、认证状态
- **Toot**：带内容、媒体和元数据的帖子
- **转发（Boost）**：分享的内容，反映兴趣
- **收藏**：点赞的内容，反映偏好
- **回复**：带上下文的会话串对话

## 身份验证

使用 OAuth 2.0 Bearer token 身份验证。

```typescript
import { MastodonAdapter } from '@idiomark/adapter-mastodon'

const adapter = new MastodonAdapter({
  accessToken: 'your_access_token',
  instance: 'mastodon.social', // 或任意 Mastodon 实例
  username: 'optional_username'
})

await adapter.authenticate()
```

## 速率限制

Mastodon 的速率限制因实例而异：
- **通常为每 5 分钟 300 次请求**
- 响应头：`x-ratelimit-remaining`、`x-ratelimit-reset`

适配器通过退避机制自动处理速率限制。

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
| `profile` | 带个人简介和资料字段的用户资料 |
| `toot` | 带内容、媒体和互动数据的帖子 |
| `favorite` | 反映偏好的点赞帖子 |
| `boost` | 反映放大传播的转发帖子 |

## Fediverse 支持

本适配器适用于任何兼容 Mastodon 的实例：
- mastodon.social
- fosstodon.org
- mastodon.online
- 以及 1000+ 更多实例

## API 文档

- [Mastodon REST API](https://docs.joinmastodon.org/)
- [Mastodon 速率限制](https://docs.joinmastodon.org/client/limitations)

## 许可证

BUSL 1.1
