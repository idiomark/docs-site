---
title: Mastodon
sidebar_label: Mastodon
---

# @idiomark/adapter-mastodon

Mastodon-Adapter für Idiomark (Personality Compression Protocol). Extrahiert Persönlichkeitsdaten von Nutzern aus Mastodon und dem Fediverse, einschließlich Toots, Antworten, Boosts und Favoriten.

## Funktionen

- **Benutzerprofil**: Bio, Felder, Follower-Zahlen, Verifizierungsstatus
- **Toots**: Beiträge mit Inhalten, Medien und Metadaten
- **Boosts**: geteilte Inhalte, die Interessen zeigen
- **Favoriten**: gelikedte Inhalte, die Präferenzen zeigen
- **Antworten**: verzweigte Konversationen mit Kontext

## Authentifizierung

Verwendet OAuth-2.0-Bearer-Token-Authentifizierung.

```typescript
import { MastodonAdapter } from '@idiomark/adapter-mastodon'

const adapter = new MastodonAdapter({
  accessToken: 'your_access_token',
  instance: 'mastodon.social', // oder eine beliebige Mastodon-Instanz
  username: 'optional_username'
})

await adapter.authenticate()
```

## Rate Limits

Die Rate Limits von Mastodon variieren je nach Instanz:
- **typischerweise 300 Anfragen pro 5 Minuten**
- Header: `x-ratelimit-remaining`, `x-ratelimit-reset`

Der Adapter behandelt die Ratenbegrenzung automatisch mit Backoff.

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
| `profile` | Nutzerprofil mit Bio und Feldern |
| `toot` | Beiträge mit Inhalten, Medien und Engagement |
| `favorite` | gelikedte Beiträge, die Präferenzen zeigen |
| `boost` | rebloggte Beiträge, die Verstärkung zeigen |

## Fediverse-Unterstützung

Dieser Adapter funktioniert mit jeder Mastodon-kompatiblen Instanz:
- mastodon.social
- fosstodon.org
- mastodon.online
- und über 1000 weitere Instanzen

## API-Dokumentation

- [Mastodon REST API](https://docs.joinmastodon.org/)
- [Mastodon Rate Limits](https://docs.joinmastodon.org/client/limitations)

## Lizenz

BUSL 1.1
