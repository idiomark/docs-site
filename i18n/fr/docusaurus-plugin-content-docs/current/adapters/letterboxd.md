---
title: Letterboxd
sidebar_label: Letterboxd
---

# @idiomark/adapter-letterboxd

Adaptateur Letterboxd pour l'extraction Idiomark. Récupère les critiques de films via web scraping.

## Utilisation

```typescript
import { LetterboxdAdapter } from '@idiomark/adapter-letterboxd'

const adapter = new LetterboxdAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licence

BUSL 1.1
