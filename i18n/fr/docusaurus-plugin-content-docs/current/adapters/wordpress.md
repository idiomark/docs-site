---
title: Wordpress
sidebar_label: Wordpress
---

# @idiomark/adapter-wordpress

Adaptateur WordPress pour l'extraction Idiomark. Récupère les articles et pages des sites WordPress via l'API REST.

## Fonctionnalités

- **Posts** : articles de blog
- **Pages** : pages statiques
- **Comments** : discussions et réponses
- **Media** : images et pièces jointes

## Authentification

```typescript
import { WordPressAdapter } from '@idiomark/adapter-wordpress'

const adapter = new WordPressAdapter({
  siteUrl: 'https://example.com',
  username: 'api-user',
  appPassword: 'your-app-password'
})
```

## Utilisation

```typescript
await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licence

BUSL 1.1
