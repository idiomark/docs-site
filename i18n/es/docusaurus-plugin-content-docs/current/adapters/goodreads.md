---
title: Goodreads
sidebar_label: Goodreads
---

# @idiomark/adapter-goodreads

Adaptador de Goodreads para la extracción con Idiomark. Obtiene reseñas de libros y actividad de lectura.

**Nota**: la API de Goodreads está obsoleta. Este adaptador usa web scraping, que puede romperse sin previo aviso.

## Uso

```typescript
import { GoodreadsAdapter } from '@idiomark/adapter-goodreads'

const adapter = new GoodreadsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licencia

BUSL 1.1
