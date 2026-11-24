---
title: Leetcode
sidebar_label: Leetcode
---

# @idiomark/adapter-leetcode

LeetCode 适配器，用于 Idiomark 数据提取。通过 GraphQL API 获取已解决的题目。

## 用法

```typescript
import { LeetcodeAdapter } from '@idiomark/adapter-leetcode'

const adapter = new LeetcodeAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## 许可证

BUSL 1.1
