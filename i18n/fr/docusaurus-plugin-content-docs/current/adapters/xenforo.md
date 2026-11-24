---
title: Xenforo
sidebar_label: Xenforo
---

# @idiomark/adapter-xenforo

Adaptateur XenForo pour l'extraction Idiomark. Récupère les messages de forum via web scraping.

**Remarque** : XenForo ne propose pas d'API publique pour les messages utilisateur ; cet adaptateur utilise donc le web scraping.

## Utilisation

```typescript
import { XenforoAdapter } from '@idiomark/adapter-xenforo'

const adapter = new XenforoAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licence

BUSL 1.1
