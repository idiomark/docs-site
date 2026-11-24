---
title: Discourse
sidebar_label: Discourse
---

# @idiomark/adapter-discourse

Discourse 适配器，用于 Idiomark 数据提取。通过 API 获取论坛帖子。

## 用法

```typescript
import { DiscourseAdapter } from '@idiomark/adapter-discourse'

const adapter = new DiscourseAdapter({
  apiUrl: 'https://forum.example.com',
  username: 'username',
  apiKey: 'your-api-key' // 可选
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## 许可证

BUSL 1.1
