---
title: Phpbb
sidebar_label: Phpbb
---

# @idiomark/adapter-phpbb

Adaptador de phpBB para la extracción con Idiomark. Obtiene las publicaciones del foro mediante web scraping.

**Nota**: phpBB no tiene una API nativa, por lo que este adaptador usa web scraping, que puede romperse con determinados temas.

## Uso

```typescript
import { PhpbbAdapter } from '@idiomark/adapter-phpbb'

const adapter = new PhpbbAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licencia

BUSL 1.1
