---
title: Goodreads
sidebar_label: Goodreads
---

# @idiomark/adapter-goodreads

Adaptador Goodreads para extração do Idiomark. Busca resenhas de livros e atividade de leitura.

**Observação**: A API do Goodreads está descontinuada. Este adaptador usa web scraping, que pode deixar de funcionar sem aviso prévio.

## Uso

```typescript
import { GoodreadsAdapter } from '@idiomark/adapter-goodreads'

const adapter = new GoodreadsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licença

BUSL 1.1
