---
title: Wordpress
sidebar_label: Wordpress
---

# @idiomark/adapter-wordpress

WordPress 适配器，用于 Idiomark 数据提取。通过 REST API 从 WordPress 站点获取文章和页面。

## 功能特性

- **文章**：博客文章和内容
- **页面**：静态页面
- **评论**：讨论与回复
- **媒体**：图片和附件

## 身份验证

```typescript
import { WordPressAdapter } from '@idiomark/adapter-wordpress'

const adapter = new WordPressAdapter({
  siteUrl: 'https://example.com',
  username: 'api-user',
  appPassword: 'your-app-password'
})
```

## 用法

```typescript
await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 许可证

BUSL 1.1
