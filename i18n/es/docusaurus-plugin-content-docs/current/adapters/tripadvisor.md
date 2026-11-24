---
title: Tripadvisor
sidebar_label: Tripadvisor
---

# @idiomark/adapter-tripadvisor

Adaptador de TripAdvisor para la extracción de Idiomark. Obtiene reseñas de viajes mediante web scraping.

## Uso

```typescript
import { TripadvisorAdapter } from '@idiomark/adapter-tripadvisor'

const adapter = new TripadvisorAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licencia

BUSL 1.1
