---
title: Leetcode
sidebar_label: Leetcode
---

# @idiomark/adapter-leetcode

Adaptateur LeetCode pour l'extraction Idiomark. Récupère les problèmes résolus via l'API GraphQL.

## Utilisation

```typescript
import { LeetcodeAdapter } from '@idiomark/adapter-leetcode'

const adapter = new LeetcodeAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licence

BUSL 1.1
