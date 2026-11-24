---
title: Threads
sidebar_label: Threads
---

# @idiomark/adapter-threads

Threads.net 适配器，用于 Idiomark - 从 Threads 帖子、回复和媒体中提取个性信号。

## 功能特性

- **帖子提取**：获取用户的 thread 及文本内容
- **回复分析**：提取回复与会话串对话
- **引用帖子**：追踪被引用/转贴的内容
- **媒体检测**：识别图片、视频和轮播（carousel）帖子
- **速率限制**：内置符合 API 要求的速率限制器
- **个性信号**：提取语音表达、沟通模式、兴趣和价值观

## 安装

```bash
pnpm add @idiomark/adapter-threads
```

## 身份验证

Threads 使用 OAuth 2.0。你需要：

1. 在 [Meta for Developers](https://developers.facebook.com/) 注册应用
2. 启用 Threads API
3. 获取你的访问令牌

```typescript
import { createThreadsAdapter } from '@idiomark/adapter-threads'

const adapter = createThreadsAdapter('your-access-token')
```

## 用法

```typescript
// 获取用户的 threads
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true,
  includeQuotes: true,
  includeMedia: true
})

console.log(result.personalitySignals)
```

## 数据类型

- `ThreadsPost` - 主 thread 帖子
- `ThreadsReply` - 对帖子的回复
- `ThreadsUser` - 用户资料信息
- `ThreadsMedia` - 媒体附件（图片、视频、轮播）

## 速率限制

Threads API 有速率限制：
- 默认：每小时 200 次请求
- 需要正确的身份验证

## 许可证

BUSL 1.1
