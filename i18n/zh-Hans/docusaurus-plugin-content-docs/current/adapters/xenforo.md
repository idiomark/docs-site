---
title: Xenforo
sidebar_label: Xenforo
---

# @idiomark/adapter-xenforo

XenForo 适配器，用于 Idiomark 数据提取。通过网页抓取获取论坛帖子。

**注意**：XenForo 没有提供用户帖子的公开 API，因此本适配器使用网页抓取。

## 用法

```typescript
import { XenforoAdapter } from '@idiomark/adapter-xenforo'

const adapter = new XenforoAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 许可证

BUSL 1.1
