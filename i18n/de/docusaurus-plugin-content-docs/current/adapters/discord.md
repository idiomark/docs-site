---
title: Discord
sidebar_label: Discord
---

# @idiomark/adapter-discord

Discord-Adapter für Idiomark (Personality Compression Protocol). Extrahiert Persönlichkeitsdaten von Nutzern aus Discord, einschließlich Nachrichten, Reaktionen, Presence und Guild-Aktivität.

## Funktionen

- **Benutzerprofil**: Nutzername, Discriminator, Bot-Status
- **Nachrichten**: Kanalnachrichten mit Reaktionen und Kontext
- **Guild-Aktivität**: Servermitgliedschaft und Teilnahme
- **Reaktionen**: Emoji-Reaktionen, die Engagement-Muster zeigen

## Authentifizierung

Verwendet Bot-Token-Authentifizierung.

```typescript
import { DiscordAdapter } from '@idiomark/adapter-discord'

const adapter = new DiscordAdapter({
  botToken: 'your_bot_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## Rate Limits

Discord erzwingt Rate Limits:
- **50 Anfragen pro Sekunde** (global)
- Header: `x-ratelimit-remaining`, `x-ratelimit-reset`

Der Adapter behandelt die Ratenbegrenzung automatisch.

## Verwendung

```typescript
// Alle Nutzerdaten abrufen
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Rohtext für die Analyse extrahieren
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## Datentypen

| Typ | Beschreibung |
|------|-------------|
| `profile` | Benutzerprofil mit Discriminator |
| `message` | Discord-Nachrichten mit Reaktionen |
| `guild` | Server-/Guild-Metadaten |

## API-Dokumentation

- [Discord API Documentation](https://discord.com/developers/docs/intro)
- [Discord Rate Limits](https://discord.com/developers/docs/topics/rate-limits)

## Lizenz

BUSL 1.1
