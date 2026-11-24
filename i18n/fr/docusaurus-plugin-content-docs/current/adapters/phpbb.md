---
title: Phpbb
sidebar_label: Phpbb
---

# @idiomark/adapter-phpbb

Adaptateur phpBB pour l'extraction Idiomark. Récupère les messages de forum via web scraping.

**Remarque** : phpBB ne dispose pas d'API native ; cet adaptateur utilise donc le web scraping, qui peut cesser de fonctionner selon les thèmes.

## Utilisation

```typescript
import { PhpbbAdapter } from '@idiomark/adapter-phpbb'

const adapter = new PhpbbAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licence

BUSL 1.1
