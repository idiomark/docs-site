---
title: Bluesky
sidebar_label: Bluesky
---

# @idiomark/adapter-bluesky

Bluesky-Adapter für Idiomark (Personality Compression Protocol). Extrahiert Persönlichkeitsdaten von Nutzern aus Bluesky über das AT Protocol, einschließlich Beiträge, Likes und Follows.

## Funktionen

- **Benutzerprofil**: Anzeigename, Bio, Avatar, Banner
- **Beiträge (Skeets)**: Textinhalte, Embeds, Antwort-Ketten
- **Likes**: favorisierte Inhalte, die Interessen zeigen
- **Follows**: soziale Verbindungen und Netzwerkanalyse

## Authentifizierung

Verwendet AT-Protocol-OAuth/JWT-Authentifizierung.

```typescript
import { BlueskyAdapter } from '@idiomark/adapter-bluesky'

const adapter = new BlueskyAdapter({
  accessJwt: 'your_access_jwt',
  refreshJwt: 'optional_refresh_jwt',
  did: 'did:plc:...' // optional, wird automatisch abgerufen
})

await adapter.authenticate()
```

## Rate Limits

Rate Limits von Bluesky:
- **Variiert je nach Endpoint** (typischerweise großzügig)
- App-Passwörter werden für den Zugriff durch Drittanbieter empfohlen

Der Adapter implementiert Backoff bei Rate-Limit-Fehlern.

## Verwendung

```typescript
// Alle Nutzerdaten abrufen
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Rohtext für die Analyse extrahieren
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## Datentypen

| Typ | Beschreibung |
|------|-------------|
| `profile` | AT-Protocol-Profil mit DID und Handle |
| `post` | Beiträge (Skeets) mit Text und Embeds |
| `like` | Liked Posts, die Präferenzen zeigen |

## AT Protocol

Dieser Adapter verwendet das AT Protocol (XRPC):
- dezentrale Identität
- tragbarer sozialer Graph
- interoperabel mit anderen AT-Protocol-Apps

## API-Dokumentation

- [Bluesky API Documentation](https://docs.bsky.app/)
- [AT Protocol Spec](https://atproto.com/)
- [Lexicon Schemas](https://lexicons.dev/)

## Lizenz

BUSL 1.1
