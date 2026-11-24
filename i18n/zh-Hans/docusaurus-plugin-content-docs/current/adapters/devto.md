---
title: Devto
sidebar_label: Devto
---

# @idiomark/adapter-devto

DEV.to 适配器，用于 Idiomark（个性与内容画像）数据提取。本适配器从 DEV.to 获取博客文章、评论和用户互动，用于个性分析。

## 功能特性

- **文章**：博客文章和技术内容
- **评论**：文章上的讨论与回复
- **用户资料**：个人简介、位置和社交链接
- **标签**：技术主题与兴趣
- **互动数据**：反应、评论和浏览量

## 身份验证

DEV.to 适配器使用 API 密钥身份验证：

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-devto-api-key',
  username: 'username-here'
})
```

API 密钥获取地址：https://dev.to/settings/account

## 用法

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-api-key',
  username: 'johndoe'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 50,
  includeComments: true,
  includeArticles: true
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

## 速率限制

- **API 速率限制**：每个 IP 每小时 1000 次请求
- **最小请求间隔**：请求之间间隔 1 秒
- **自动速率限制处理**：内置支持

## 许可证

BUSL 1.1
