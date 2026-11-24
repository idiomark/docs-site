---
title: Facebook
sidebar_label: Facebook
---

# @idiomark/adapter-facebook

Adaptateur Facebook pour l'extraction Idiomark. Récupère les publications et commentaires via l'API Graph.

## Authentification

Nécessite un jeton d'accès OAuth avec les permissions appropriées.

```typescript
import { FacebookAdapter } from '@idiomark/adapter-facebook'

const adapter = new FacebookAdapter({
  accessToken: 'your-access-token',
  userId: 'your-user-id'
})
```

## Licence

BUSL 1.1
