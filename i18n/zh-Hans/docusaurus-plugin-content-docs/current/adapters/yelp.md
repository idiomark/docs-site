---
title: Yelp
sidebar_label: Yelp
---

# @idiomark/adapter-yelp

Yelp 适配器，用于 Idiomark 数据提取。通过 Yelp Fusion API 获取评论。

## 用法

```typescript
import { YelpAdapter } from '@idiomark/adapter-yelp'

const adapter = new YelpAdapter({
  apiKey: 'your-api-key',
  userId: 'your-user-id'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 许可证

BUSL 1.1
