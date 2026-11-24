---
title: Leetcode
sidebar_label: Leetcode
---

# @idiomark/adapter-leetcode

Adaptador LeetCode para extração do Idiomark. Busca problemas resolvidos via API GraphQL.

## Uso

```typescript
import { LeetcodeAdapter } from '@idiomark/adapter-leetcode'

const adapter = new LeetcodeAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licença

BUSL 1.1
