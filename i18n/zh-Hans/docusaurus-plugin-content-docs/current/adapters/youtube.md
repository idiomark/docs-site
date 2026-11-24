---
title: Youtube
sidebar_label: Youtube
---

# @idiomark/adapter-youtube

YouTube 适配器，用于 Idiomark（个性压缩协议）。从 YouTube 提取用户个性数据，包括视频、评论、描述和频道信息。

## 功能特性

- **频道信息**：订阅数、观看数、频道描述
- **视频**：标题、描述、观看数、点赞数、评论
- **评论**：带互动指标的嵌套讨论
- **播放列表**：用户播放列表和活动

## 身份验证

使用 API 密钥身份验证。

```typescript
import { YouTubeAdapter } from '@idiomark/adapter-youtube'

const adapter = new YouTubeAdapter({
  apiKey: 'your_api_key',
  channelId: 'your_channel_id'
})

await adapter.authenticate()
```

## 速率限制

YouTube 强制实施配额限制：
- **每天 10,000 个配额单位**
- 大多数 API 调用每次消耗约 100 个单位

适配器跟踪配额使用情况，并在接近限制时发出警告。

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
| `channel` | YouTube 频道元数据和统计 |
| `video` | 带标题、描述和指标的视频 |
| `comment` | 带点赞和回复的评论 |

## API 文档

- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- [YouTube 配额计算器](https://developers.google.com/youtube/v3/determine_quota_cost)

## 许可证

BUSL 1.1
