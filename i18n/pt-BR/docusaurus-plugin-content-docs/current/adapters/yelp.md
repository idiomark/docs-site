---
title: Yelp
sidebar_label: Yelp
---

# @idiomark/adapter-yelp

Adaptador Yelp para extração do Idiomark. Busca avaliações via Yelp Fusion API.

## Uso

```typescript
import { YelpAdapter } from '@idiomark/adapter-yelp'

const adapter = new YelpAdapter({
  apiKey: 'your-api-key',
  userId: 'your-user-id'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licença

BUSL 1.1
