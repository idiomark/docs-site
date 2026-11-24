---
title: Letterboxd
sidebar_label: Letterboxd
---

# @idiomark/adapter-letterboxd

Adaptador Letterboxd para extração do Idiomark. Busca resenhas de filmes via web scraping.

## Uso

```typescript
import { LetterboxdAdapter } from '@idiomark/adapter-letterboxd'

const adapter = new LetterboxdAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licença

BUSL 1.1
