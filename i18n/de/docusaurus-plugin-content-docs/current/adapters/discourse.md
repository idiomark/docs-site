---
title: Discourse
sidebar_label: Discourse
---

# @idiomark/adapter-discourse

Discourse-Adapter für die Idiomark-Extraktion. Ruft Forumsbeiträge über die API ab.

## Verwendung

```typescript
import { DiscourseAdapter } from '@idiomark/adapter-discourse'

const adapter = new DiscourseAdapter({
  apiUrl: 'https://forum.example.com',
  username: 'username',
  apiKey: 'your-api-key' // optional
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Lizenz

BUSL 1.1
