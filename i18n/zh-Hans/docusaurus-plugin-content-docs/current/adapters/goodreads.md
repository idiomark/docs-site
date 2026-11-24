---
title: Goodreads
sidebar_label: Goodreads
---

# @idiomark/adapter-goodreads

Goodreads 适配器，用于 Idiomark 数据提取。获取书评和阅读活动。

**注意**：Goodreads API 已被弃用。本适配器使用网页抓取，可能在不另行通知的情况下失效。

## 用法

```typescript
import { GoodreadsAdapter } from '@idiomark/adapter-goodreads'

const adapter = new GoodreadsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 许可证

BUSL 1.1
