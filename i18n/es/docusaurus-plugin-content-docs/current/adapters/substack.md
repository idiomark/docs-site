---
title: Substack
sidebar_label: Substack
---

# @idiomark/adapter-substack

Adaptador de Substack para la extracción con Idiomark. Obtiene las publicaciones de la newsletter vía RSS.

## Uso

```typescript
import { SubstackAdapter } from '@idiomark/adapter-substack'

const adapter = new SubstackAdapter({
  username: 'publication-name'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licencia

BUSL 1.1
