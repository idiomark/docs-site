---
title: Askfm
sidebar_label: Askfm
---

# @idiomark/adapter-askfm

Adaptador de Ask.fm para la extracción con Idiomark. Obtiene preguntas y respuestas mediante web scraping.

## Uso

```typescript
import { AskfmAdapter } from '@idiomark/adapter-askfm'

const adapter = new AskfmAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licencia

BUSL 1.1
