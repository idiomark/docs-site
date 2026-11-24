---
title: Codewars
sidebar_label: Codewars
---

# @idiomark/adapter-codewars

Codewars 适配器，用于 Idiomark 数据提取。获取已完成的挑战题目和用户统计数据。

## 用法

```typescript
import { CodewarsAdapter } from '@idiomark/adapter-codewars'

const adapter = new CodewarsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## 许可证

BUSL 1.1
