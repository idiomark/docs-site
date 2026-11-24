---
title: Codewars
sidebar_label: Codewars
---

# @idiomark/adapter-codewars

Codewars-Adapter für die Idiomark-Extraktion. Ruft abgeschlossene Challenges und Nutzerstatistiken ab.

## Verwendung

```typescript
import { CodewarsAdapter } from '@idiomark/adapter-codewars'

const adapter = new CodewarsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Lizenz

BUSL 1.1
