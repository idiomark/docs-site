---
title: Leetcode
sidebar_label: Leetcode
---

# @idiomark/adapter-leetcode

Adaptador de LeetCode para la extracción con Idiomark. Obtiene los problemas resueltos vía la GraphQL API.

## Uso

```typescript
import { LeetcodeAdapter } from '@idiomark/adapter-leetcode'

const adapter = new LeetcodeAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licencia

BUSL 1.1
