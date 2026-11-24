---
title: Yelp
sidebar_label: Yelp
---

# @idiomark/adapter-yelp

Yelp-Adapter für die Idiomark-Extraktion. Ruft Bewertungen über die Yelp Fusion API ab.

## Verwendung

```typescript
import { YelpAdapter } from '@idiomark/adapter-yelp'

const adapter = new YelpAdapter({
  apiKey: 'your-api-key',
  userId: 'your-user-id'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Lizenz

BUSL 1.1
