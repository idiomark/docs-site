---
title: Epic-games
sidebar_label: Epic-games
---

# @idiomark/adapter-epic-games

Adaptador de Epic Games para la extracción con Idiomark. Obtiene los datos de la biblioteca de juegos.

**Nota**: Epic Games requiere una autenticación OAuth compleja a través del Epic Games Launcher.

## Uso

```typescript
import { EpicGamesAdapter } from '@idiomark/adapter-epic-games'

const adapter = new EpicGamesAdapter({
  accessToken: 'your-access-token'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licencia

BUSL 1.1
