---
title: Wordpress
sidebar_label: Wordpress
---

# @idiomark/adapter-wordpress

WordPress-Adapter für die Idiomark-Extraktion. Ruft Beiträge und Seiten von WordPress-Websites über die REST API ab.

## Funktionen

- **Beiträge**: Blogbeiträge und Artikel
- **Seiten**: statische Seiten
- **Kommentare**: Diskussionen und Antworten
- **Medien**: Bilder und Anhänge

## Authentifizierung

```typescript
import { WordPressAdapter } from '@idiomark/adapter-wordpress'

const adapter = new WordPressAdapter({
  siteUrl: 'https://example.com',
  username: 'api-user',
  appPassword: 'your-app-password'
})
```

## Verwendung

```typescript
await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Lizenz

BUSL 1.1
