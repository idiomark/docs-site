---
title: Tripadvisor
sidebar_label: Tripadvisor
---

# @idiomark/adapter-tripadvisor

TripAdvisor 适配器，用于 Idiomark 数据提取。通过网页抓取获取旅行点评。

## 用法

```typescript
import { TripadvisorAdapter } from '@idiomark/adapter-tripadvisor'

const adapter = new TripadvisorAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 许可证

BUSL 1.1
