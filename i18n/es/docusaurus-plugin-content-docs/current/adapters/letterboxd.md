---
title: Letterboxd
sidebar_label: Letterboxd
---

# @idiomark/adapter-letterboxd

Adaptador de Letterboxd para la extracción de Idiomark. Obtiene reseñas de cine mediante web scraping.

## Uso

```typescript
import { LetterboxdAdapter } from '@idiomark/adapter-letterboxd'

const adapter = new LetterboxdAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licencia

BUSL 1.1
