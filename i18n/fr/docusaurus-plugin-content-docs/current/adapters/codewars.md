---
title: Codewars
sidebar_label: Codewars
---

# @idiomark/adapter-codewars

Adaptateur Codewars pour l'extraction Idiomark. Récupère les défis complétés et les statistiques utilisateur.

## Utilisation

```typescript
import { CodewarsAdapter } from '@idiomark/adapter-codewars'

const adapter = new CodewarsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licence

BUSL 1.1
