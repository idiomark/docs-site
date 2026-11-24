---
title: Hackernews
sidebar_label: Hackernews
---

# @idiomark/adapter-hackernews

Hacker-News-Adapter für die Idiomark-Extraktion (Persönlichkeits- & Content-Profil). Dieser Adapter ruft Submissions, Kommentare und Nutzeraktivität von Hacker News für die Persönlichkeitsanalyse ab.

## Funktionen

- **Submissions**: vom Nutzer eingereichte Beiträge und Links
- **Kommentare**: Diskussionen und Antworten
- **Upvoted Items**: vom Nutzer positiv bewertete Stories
- **Benutzerprofil**: Karma, Kontoalter, Bio

## Authentifizierung

Keine Authentifizierung erforderlich – Hacker News hat eine öffentliche API.

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'username-here'
})
```

## Verwendung

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'pg'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeSubmissions: true
})

console.log('Items fetched:', result.rawContent.length)
console.log('Interests:', result.personalitySignals?.interests)
```

## Ratenbegrenzung

- **API-Rate-Limit**: 10.000 Anfragen pro Tag
- **Minimales Anfrageintervall**: 100 ms zwischen Anfragen

## Lizenz

BUSL 1.1
