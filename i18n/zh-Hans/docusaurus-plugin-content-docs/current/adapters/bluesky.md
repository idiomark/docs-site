---
title: Bluesky
sidebar_label: Bluesky
---

# @idiomark/adapter-bluesky

Bluesky 适配器，用于 Idiomark（个性压缩协议）。通过 AT Protocol 从 Bluesky 提取用户个性数据，包括帖子、点赞和关注。

## 功能特性

- **用户资料**：显示名称、个人简介、头像、横幅图
- **帖子（Skeets）**：文本内容、嵌入内容、回复链
- **点赞**：收藏的内容，反映兴趣
- **关注**：社交关系与网络分析

## 身份验证

使用 AT Protocol OAuth/JWT 身份验证。

```typescript
import { BlueskyAdapter } from '@idiomark/adapter-bluesky'

const adapter = new BlueskyAdapter({
  accessJwt: 'your_access_jwt',
  refreshJwt: 'optional_refresh_jwt',
  did: 'did:plc:...' // 可选，会自动获取
})

await adapter.authenticate()
```

## 速率限制

Bluesky 的速率限制：
- **因端点而异**（通常较为宽松）
- 第三方访问建议使用应用密码（App Password）

适配器针对速率限制错误实现了退避重试。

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
| `profile` | 包含 DID 和 handle 的 AT Protocol 资料 |
| `post` | 带文本和嵌入内容的帖子（skeets） |
| `like` | 反映偏好的点赞帖子 |

## AT Protocol

本适配器使用 AT Protocol（XRPC）：
- 去中心化身份
- 可移植的社交图谱
- 与其他 AT Protocol 应用互操作

## API 文档

- [Bluesky API 文档](https://docs.bsky.app/)
- [AT Protocol 规范](https://atproto.com/)
- [Lexicon 模式](https://lexicons.dev/)

## 许可证

BUSL 1.1
