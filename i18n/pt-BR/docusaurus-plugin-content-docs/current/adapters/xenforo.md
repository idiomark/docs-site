---
title: Xenforo
sidebar_label: Xenforo
---

# @idiomark/adapter-xenforo

Adaptador XenForo para extração do Idiomark. Busca posts de fóruns via web scraping.

**Observação**: O XenForo não tem uma API pública para posts de usuários, então este adaptador usa web scraping.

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

## Licença

BUSL 1.1
