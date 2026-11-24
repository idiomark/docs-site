---
title: Xenforo
sidebar_label: Xenforo
---

# @idiomark/adapter-xenforo

XenForo-Adapter für die Idiomark-Extraktion. Ruft Forumsbeiträge per Web-Scraping ab.

**Hinweis**: XenForo verfügt über keine öffentliche API für Nutzerbeiträge, daher verwendet dieser Adapter Web-Scraping.

## Verwendung

```typescript
import { XenforoAdapter } from '@idiomark/adapter-xenforo'

const adapter = new XenforoAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Lizenz

BUSL 1.1
