---
title: Askfm
sidebar_label: Askfm
---

# @idiomark/adapter-askfm

Adaptador Ask.fm para extração do Idiomark. Busca perguntas e respostas via web scraping.

## Uso

```typescript
import { AskfmAdapter } from '@idiomark/adapter-askfm'

const adapter = new AskfmAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licença

BUSL 1.1
