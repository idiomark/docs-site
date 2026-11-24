---
title: Quora
sidebar_label: Quora
---

# @idiomark/adapter-quora

Adaptador Quora para extração do Idiomark. Busca respostas via web scraping.

## Uso

```typescript
import { QuoraAdapter } from '@idiomark/adapter-quora'

const adapter = new QuoraAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licença

BUSL 1.1
