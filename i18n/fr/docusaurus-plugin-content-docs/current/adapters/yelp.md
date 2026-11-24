---
title: Yelp
sidebar_label: Yelp
---

# @idiomark/adapter-yelp

Adaptateur Yelp pour l'extraction Idiomark. Récupère les avis via l'API Yelp Fusion.

## Utilisation

```typescript
import { YelpAdapter } from '@idiomark/adapter-yelp'

const adapter = new YelpAdapter({
  apiKey: 'your-api-key',
  userId: 'your-user-id'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licence

BUSL 1.1
