---
title: Quora
sidebar_label: Quora
---

# @idiomark/adapter-quora

Quora-Adapter für die Idiomark-Extraktion. Ruft Antworten per Web-Scraping ab.

## Verwendung

```typescript
import { QuoraAdapter } from '@idiomark/adapter-quora'

const adapter = new QuoraAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Lizenz

BUSL 1.1
