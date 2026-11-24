---
title: Discourse
sidebar_label: Discourse
---

# @idiomark/adapter-discourse

Adaptador Discourse para extração do Idiomark. Busca posts de fóruns via API.

## Uso

```typescript
import { DiscourseAdapter } from '@idiomark/adapter-discourse'

const adapter = new DiscourseAdapter({
  apiUrl: 'https://forum.example.com',
  username: 'username',
  apiKey: 'your-api-key' // opcional
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licença

BUSL 1.1
