---
title: Quora
sidebar_label: Quora
---

# @idiomark/adapter-quora

Adaptador de Quora para la extracción con Idiomark. Obtiene respuestas mediante web scraping.

## Uso

```typescript
import { QuoraAdapter } from '@idiomark/adapter-quora'

const adapter = new QuoraAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licencia

BUSL 1.1
