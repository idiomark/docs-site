---
title: Substack
sidebar_label: Substack
---

# @idiomark/adapter-substack

Substack-Adapter für die Idiomark-Extraktion. Ruft Newsletter-Beiträge über RSS ab.

## Verwendung

```typescript
import { SubstackAdapter } from '@idiomark/adapter-substack'

const adapter = new SubstackAdapter({
  username: 'publication-name'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Lizenz

BUSL 1.1
