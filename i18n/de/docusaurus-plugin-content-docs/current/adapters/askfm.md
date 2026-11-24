---
title: Askfm
sidebar_label: Askfm
---

# @idiomark/adapter-askfm

Ask.fm-Adapter für die Idiomark-Extraktion. Ruft Frage-Antwort-Daten per Web-Scraping ab.

## Verwendung

```typescript
import { AskfmAdapter } from '@idiomark/adapter-askfm'

const adapter = new AskfmAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Lizenz

BUSL 1.1
