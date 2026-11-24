---
title: Tripadvisor
sidebar_label: Tripadvisor
---

# @idiomark/adapter-tripadvisor

TripAdvisor-Adapter für die Idiomark-Extraktion. Ruft Reisebewertungen per Web-Scraping ab.

## Verwendung

```typescript
import { TripadvisorAdapter } from '@idiomark/adapter-tripadvisor'

const adapter = new TripadvisorAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Lizenz

BUSL 1.1
