---
title: Phpbb
sidebar_label: Phpbb
---

# @idiomark/adapter-phpbb

phpBB-Adapter für die Idiomark-Extraktion. Ruft Forumsbeiträge per Web-Scraping ab.

**Hinweis**: phpBB verfügt über keine native API, daher verwendet dieser Adapter Web-Scraping, das bei unterschiedlichen Themes brechen kann.

## Verwendung

```typescript
import { PhpbbAdapter } from '@idiomark/adapter-phpbb'

const adapter = new PhpbbAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Lizenz

BUSL 1.1
