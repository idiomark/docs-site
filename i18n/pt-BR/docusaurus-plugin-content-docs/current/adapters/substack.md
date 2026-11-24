---
title: Substack
sidebar_label: Substack
---

# @idiomark/adapter-substack

Adaptador Substack para extração do Idiomark. Busca posts de newsletters via RSS.

## Uso

```typescript
import { SubstackAdapter } from '@idiomark/adapter-substack'

const adapter = new SubstackAdapter({
  username: 'publication-name'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licença

BUSL 1.1
