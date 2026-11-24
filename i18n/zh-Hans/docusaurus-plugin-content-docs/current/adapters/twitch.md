---
title: Twitch
sidebar_label: Twitch
---

# @idiomark/adapter-twitch

Twitch 适配器，用于 Idiomark 数据提取。

## 功能特性

- **直播**：实时视频直播
- **VOD**：点播视频内容
- **剪辑**：直播中的精彩片段
- **聊天**：直播期间的实时聊天
- **频道**：社区频道

## 身份验证

使用 OAuth 2.0 与用户访问令牌。

## 速率限制

- **请求**：每分钟 800 次
- **文档**：https://dev.twitch.tv/docs/api

## 用法

```typescript
import { TwitchAdapter } from '@idiomark/adapter-twitch'

const adapter = new TwitchAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## 数据类型

| 类型 | 描述 |
|------|-------------|
| `stream` | 实时视频直播 |
| `vod` | 点播视频 |
| `clip` | 精彩片段 |
| `chat` | 实时消息 |
| `channel` | 频道帖子 |

## 许可证

BUSL 1.1
