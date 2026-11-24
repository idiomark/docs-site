---
title: Discourse
sidebar_label: Discourse
---

# @idiomark/adapter-discourse

Adaptateur Discourse pour l'extraction Idiomark. Récupère les messages de forum via l'API.

## Utilisation

```typescript
import { DiscourseAdapter } from '@idiomark/adapter-discourse'

const adapter = new DiscourseAdapter({
  apiUrl: 'https://forum.example.com',
  username: 'username',
  apiKey: 'your-api-key' // optionnel
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licence

BUSL 1.1
