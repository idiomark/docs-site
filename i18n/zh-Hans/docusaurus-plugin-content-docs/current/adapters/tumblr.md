---
title: Tumblr
sidebar_label: Tumblr
---

# @idiomark/adapter-tumblr

Tumblr 适配器，用于 Idiomark - 从 Tumblr 帖子、转载（reblog）和通知（note）中提取个性信号。

## 功能特性

- **帖子提取**：获取文本、照片、视频、音频和引用类帖子
- **转载分析**：追踪被转载的内容和内容链
- **通知提取**：获取点赞、回复和转载
- **标签分析**：提取话题标签和标签用于兴趣分析
- **内容类型检测**：识别不同的帖子类型
- **个性信号**：提取语音表达、沟通模式、兴趣和价值观

## 安装

```bash
pnpm add @idiomark/adapter-tumblr
```

## 身份验证

Tumblr 使用 API 密钥（可选 OAuth 1.0a）：

1. 在 [Tumblr API](https://www.tumblr.com/oauth/apps) 注册应用
2. 获取你的 OAuth Consumer Key（API 密钥）
3. 可选：获取 Access Token 用于已认证请求

```typescript
import { createTumblrAdapter } from '@idiomark/adapter-tumblr'

const adapter = createTumblrAdapter('your-api-key', {
  blogIdentifier: 'your-blog-name',
  accessToken: 'optional-access-token'
})
```

## 用法

```typescript
// 获取用户帖子
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReblogs: true,
  includeNotes: true,
  postType: undefined // 或 'text'、'photo'、'video' 等
})

console.log(result.personalitySignals)
```

## 数据类型

- `TumblrPost` - 所有帖子类型（文本、照片、视频、音频、引用、链接、聊天、回答）
- `TumblrNote` - 点赞、转载和回复
- `TumblrUser` - 用户和博客信息

## 速率限制

Tumblr API 有速率限制：
- 公开 API：每个 IP 每小时约 1000 次请求
- 已认证：每个用户每小时约 5000 次请求

## 许可证

BUSL 1.1
