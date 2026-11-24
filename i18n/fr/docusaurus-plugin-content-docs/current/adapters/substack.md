---
title: Substack
sidebar_label: Substack
---

# @idiomark/adapter-substack

Adaptateur Substack pour l'extraction Idiomark. Récupère les articles de newsletter via RSS.

## Utilisation

```typescript
import { SubstackAdapter } from '@idiomark/adapter-substack'

const adapter = new SubstackAdapter({
  username: 'publication-name'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licence

BUSL 1.1
