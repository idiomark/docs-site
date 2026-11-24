---
title: Devto
sidebar_label: Devto
---

# @idiomark/adapter-devto

DEV.to-Adapter für die Idiomark-Extraktion (Persönlichkeits- & Content-Profil). Dieser Adapter ruft Blogartikel, Kommentare und Nutzerinteraktionen von DEV.to für die Persönlichkeitsanalyse ab.

## Funktionen

- **Beiträge**: Blogartikel und technische Inhalte
- **Kommentare**: Diskussionen und Antworten auf Beiträge
- **Benutzerprofil**: Bio, Standort und soziale Links
- **Tags**: technische Themen und Interessen
- **Engagement**: Reaktionen, Kommentare und Aufrufe

## Authentifizierung

Der DEV.to-Adapter verwendet API-Key-Authentifizierung:

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-devto-api-key',
  username: 'username-here'
})
```

Ihren API-Key erhalten Sie unter: https://dev.to/settings/account

## Verwendung

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-api-key',
  username: 'johndoe'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 50,
  includeComments: true,
  includeArticles: true
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

## Ratenbegrenzung

- **API-Rate-Limit**: 1000 Anfragen pro Stunde pro IP
- **Minimales Anfrageintervall**: 1 Sekunde zwischen Anfragen
- **Automatische Behandlung von Rate Limits**: eingebaut

## Lizenz

BUSL 1.1
