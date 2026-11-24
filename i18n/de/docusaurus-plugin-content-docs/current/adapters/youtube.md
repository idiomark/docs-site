---
title: Youtube
sidebar_label: Youtube
---

# @idiomark/adapter-youtube

YouTube-Adapter für Idiomark (Personality Compression Protocol). Extrahiert Persönlichkeitsdaten von Nutzern aus YouTube, einschließlich Videos, Kommentare, Beschreibungen und Kanalinformationen.

## Funktionen

- **Kanal-Info**: Abonnentenzahl, Aufrufzahl, Kanalbeschreibung
- **Videos**: Titel, Beschreibungen, Aufrufe, Likes, Kommentare
- **Kommentare**: verzweigte Diskussionen mit Engagement-Metriken
- **Playlists**: Playlists und Aktivität des Nutzers

## Authentifizierung

Verwendet API-Key-Authentifizierung.

```typescript
import { YouTubeAdapter } from '@idiomark/adapter-youtube'

const adapter = new YouTubeAdapter({
  apiKey: 'your_api_key',
  channelId: 'your_channel_id'
})

await adapter.authenticate()
```

## Rate Limits

YouTube erzwingt Quota-Limits:
- **10.000 Quota-Einheiten pro Tag**
- die meisten API-Aufrufe kosten jeweils ~100 Einheiten

Der Adapter verfolgt die Quota-Nutzung und warnt bei Annäherung an die Limits.

## Verwendung

```typescript
// Fetch all user data
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## Datentypen

| Typ | Beschreibung |
|------|-------------|
| `channel` | YouTube-Kanal-Metadaten und -Statistiken |
| `video` | Videos mit Titeln, Beschreibungen und Metriken |
| `comment` | Kommentare mit Likes und Antworten |

## API-Dokumentation

- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- [YouTube Quota Calculator](https://developers.google.com/youtube/v3/determine_quota_cost)

## Lizenz

BUSL 1.1
