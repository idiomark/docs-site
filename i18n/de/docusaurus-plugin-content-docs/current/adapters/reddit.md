---
title: Reddit
sidebar_label: Reddit
---

# @idiomark/adapter-reddit

Reddit-Adapter für Idiomark (Personality Compression Protocol). Extrahiert Persönlichkeitsdaten von Nutzern aus Reddit, einschließlich Beiträge, Kommentare, Upvotes und Subreddit-Aktivität.

## Funktionen

- **Benutzerprofil**: Bio, Karma-Statistiken, Konto-Metadaten
- **Beiträge**: Titel, Inhalte, Upvotes, Kommentare eingereichter Beiträge
- **Kommentare**: verzweigte Diskussionen mit Tiefe und Kontext
- **Upvoted Content**: zeigt Interessen und Präferenzen des Nutzers
- **Subreddit-Aktivität**: Communities, mit denen der Nutzer interagiert

## Authentifizierung

Verwendet OAuth 2.0 mit Bearer-Token.

```typescript
import { RedditAdapter } from '@idiomark/adapter-reddit'

const adapter = new RedditAdapter({
  accessToken: 'your_access_token',
  username: 'optional_username'
})

await adapter.authenticate()
```

## Rate Limits

Reddit erzwingt Rate Limits:
- **60 Anfragen pro Minute** (authentifiziert)
- Header: `x-ratelimit-remaining`, `x-ratelimit-reset`

Der Adapter behandelt die Ratenbegrenzung automatisch mit exponentiellem Backoff.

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
| `profile` | Nutzerprofil und Karma-Statistiken |
| `post` | Reddit-Beiträge mit Titeln, Inhalten und Metriken |
| `comment` | Kommentare mit Thread-Tiefe und Antworten |
| `subreddit` | Subreddit-Metadaten und -Beschreibungen |
| `upvoted` | vom Nutzer positiv bewertete Inhalte (zeigt Interessen) |

## API-Dokumentation

- [Reddit OAuth 2.0](https://www.reddit.com/dev/api/oauth)
- [Reddit JSON API](https://www.reddit.com/dev/api/)

## Lizenz

BUSL 1.1
