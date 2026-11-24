---
title: Quora
sidebar_label: Quora
---

# @idiomark/adapter-quora

Adaptateur Quora pour l'extraction Idiomark. Récupère les réponses via web scraping.

## Utilisation

```typescript
import { QuoraAdapter } from '@idiomark/adapter-quora'

const adapter = new QuoraAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licence

BUSL 1.1
