---
title: Xenforo
sidebar_label: Xenforo
---

# @idiomark/adapter-xenforo

Adaptador de XenForo para la extracción con Idiomark. Obtiene las publicaciones del foro mediante web scraping.

**Nota**: XenForo no tiene una API pública para las publicaciones de usuario, por lo que este adaptador usa web scraping.

## Uso

```typescript
import { XenforoAdapter } from '@idiomark/adapter-xenforo'

const adapter = new XenforoAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licencia

BUSL 1.1
