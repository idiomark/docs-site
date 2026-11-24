---
title: Linkedin
sidebar_label: Linkedin
---

# @idiomark/adapter-linkedin

LinkedIn-Adapter für die Idiomark-Extraktion.

## Funktionen

- **Benutzerprofil**: professionelle Überschrift, Zusammenfassung, Spezialisierung, Positionen, Erfahrung
- **Beiträge**: Langform-Inhalte mit Medienanhängen
- **Kommentare**: verzweigte Diskussionen
- **Kontakte**: Kontakte des beruflichen Netzwerks

## Authentifizierung

Verwendet OAuth 2.0 mit Access-Token.

## Rate Limits

- **Anfragen**: 500 pro Tag (variiert je nach Endpoint)
- **Fenster**: Tag
- **Dokumentation**: https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow

## Verwendung

```typescript
import { LinkedInAdapter } from '@idiomark/adapter-linkedin'

const adapter = new LinkedInAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Datentypen

| Typ | Beschreibung |
|------|-------------|
| `profile` | Nutzerprofil mit beruflichen Informationen |
| `post` | LinkedIn-Beiträge mit Rich Content |
| `comment` | Kommentare und Diskussionen |

## Lizenz

BUSL 1.1
