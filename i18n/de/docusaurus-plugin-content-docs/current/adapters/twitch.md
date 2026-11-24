---
title: Twitch
sidebar_label: Twitch
---

# @idiomark/adapter-twitch

Twitch-Adapter für die Idiomark-Extraktion.

## Funktionen

- **Streams**: Live-Videoübertragungen
- **VODs**: Video-on-Demand-Inhalte
- **Clips**: hervorgehobene Momente aus Streams
- **Chat**: Echtzeit-Chat während Streams
- **Kanäle**: Community-Kanäle

## Authentifizierung

Verwendet OAuth 2.0 mit User-Access-Token.

## Rate Limits

- **Anfragen**: 800 pro Minute
- **Dokumentation**: https://dev.twitch.tv/docs/api

## Verwendung

```typescript
import { TwitchAdapter } from '@idiomark/adapter-twitch'

const adapter = new TwitchAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Datentypen

| Typ | Beschreibung |
|------|-------------|
| `stream` | Live-Videoübertragungen |
| `vod` | Video on Demand |
| `clip` | hervorgehobene Momente |
| `chat` | Echtzeit-Nachrichten |
| `channel` | Kanalbeiträge |

## Lizenz

BUSL 1.1
