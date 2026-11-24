---
title: Leetcode
sidebar_label: Leetcode
---

# @idiomark/adapter-leetcode

LeetCode-Adapter für die Idiomark-Extraktion. Ruft gelöste Aufgaben über die GraphQL API ab.

## Verwendung

```typescript
import { LeetcodeAdapter } from '@idiomark/adapter-leetcode'

const adapter = new LeetcodeAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Lizenz

BUSL 1.1
