---
title: Epic-games
sidebar_label: Epic-games
---

# @idiomark/adapter-epic-games

Epic-Games-Adapter für die Idiomark-Extraktion. Ruft Daten aus der Spielsammlung ab.

**Hinweis**: Epic Games erfordert eine komplexe OAuth-Authentifizierung über den Epic Games Launcher.

## Verwendung

```typescript
import { EpicGamesAdapter } from '@idiomark/adapter-epic-games'

const adapter = new EpicGamesAdapter({
  accessToken: 'your-access-token'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Lizenz

BUSL 1.1
