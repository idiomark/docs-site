---
title: Codewars
sidebar_label: Codewars
---

# @idiomark/adapter-codewars

Adaptador de Codewars para la extracción con Idiomark. Obtiene los challenges completados y las estadísticas del usuario.

## Uso

```typescript
import { CodewarsAdapter } from '@idiomark/adapter-codewars'

const adapter = new CodewarsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licencia

BUSL 1.1
