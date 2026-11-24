---
title: Epic-games
sidebar_label: Epic-games
---

# @idiomark/adapter-epic-games

Adaptateur Epic Games pour l'extraction Idiomark. Récupère les données de la bibliothèque de jeux.

**Remarque** : Epic Games nécessite une authentification OAuth complexe via l'Epic Games Launcher.

## Utilisation

```typescript
import { EpicGamesAdapter } from '@idiomark/adapter-epic-games'

const adapter = new EpicGamesAdapter({
  accessToken: 'your-access-token'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licence

BUSL 1.1
