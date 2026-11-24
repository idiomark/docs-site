---
title: Tripadvisor
sidebar_label: Tripadvisor
---

# @idiomark/adapter-tripadvisor

Adaptador TripAdvisor para extração do Idiomark. Busca avaliações de viagens via web scraping.

## Uso

```typescript
import { TripadvisorAdapter } from '@idiomark/adapter-tripadvisor'

const adapter = new TripadvisorAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licença

BUSL 1.1
