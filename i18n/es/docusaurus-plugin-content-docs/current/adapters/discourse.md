---
title: Discourse
sidebar_label: Discourse
---

# @idiomark/adapter-discourse

Adaptador de Discourse para la extracción con Idiomark. Obtiene las publicaciones del foro vía API.

## Uso

```typescript
import { DiscourseAdapter } from '@idiomark/adapter-discourse'

const adapter = new DiscourseAdapter({
  apiUrl: 'https://forum.example.com',
  username: 'username',
  apiKey: 'your-api-key' // optional
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licencia

BUSL 1.1
