---
title: Goodreads
sidebar_label: Goodreads
---

# @idiomark/adapter-goodreads

Adaptateur Goodreads pour l'extraction Idiomark. Récupère les critiques de livres et l'activité de lecture.

**Remarque** : l'API Goodreads est obsolète. Cet adaptateur utilise le web scraping, qui peut cesser de fonctionner sans préavis.

## Utilisation

```typescript
import { GoodreadsAdapter } from '@idiomark/adapter-goodreads'

const adapter = new GoodreadsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licence

BUSL 1.1
