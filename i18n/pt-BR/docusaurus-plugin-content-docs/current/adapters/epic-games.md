---
title: Epic-games
sidebar_label: Epic-games
---

# @idiomark/adapter-epic-games

Adaptador Epic Games para extração do Idiomark. Busca dados da biblioteca de jogos.

**Observação**: A Epic Games exige autenticação OAuth complexa através do Epic Games Launcher.

## Uso

```typescript
import { EpicGamesAdapter } from '@idiomark/adapter-epic-games'

const adapter = new EpicGamesAdapter({
  accessToken: 'your-access-token'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licença

BUSL 1.1
