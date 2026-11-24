---
title: Leetcode
sidebar_label: Leetcode
---

# @idiomark/adapter-leetcode

Idiomark 抽出用の LeetCode アダプターです。GraphQL API 経由で解答済み問題を取得します。

## 使い方

```typescript
import { LeetcodeAdapter } from '@idiomark/adapter-leetcode'

const adapter = new LeetcodeAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## ライセンス

BUSL 1.1
