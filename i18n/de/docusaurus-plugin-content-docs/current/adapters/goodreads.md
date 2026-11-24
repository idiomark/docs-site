---
title: Goodreads
sidebar_label: Goodreads
---

# @idiomark/adapter-goodreads

Goodreads-Adapter für die Idiomark-Extraktion. Ruft Buchrezensionen und Leseaktivität ab.

**Hinweis**: Die Goodreads-API ist veraltet. Dieser Adapter verwendet Web-Scraping, das ohne Vorankündigung brechen kann.

## Verwendung

```typescript
import { GoodreadsAdapter } from '@idiomark/adapter-goodreads'

const adapter = new GoodreadsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Lizenz

BUSL 1.1
