---
title: Slack
sidebar_label: Slack
---

# @idiomark/adapter-slack

Slack-Adapter für die Idiomark-Extraktion – vollständige Implementierung mit Web-API-Integration.

## Funktionen

- **Nachrichten**: Kanalnachrichten, DMs und MPIMs
- **Reaktionen**: Emoji-Reaktionen auf Nachrichten (als Inhalte extrahiert)
- **Threads**: vollständige Unterstützung für Thread-Konversationen
- **Dateien**: Analyse von Dokument- und Medienfreigaben
- **Ratenbegrenzung**: Behandlung von Rate Limits nach Tier
- **Persönlichkeitssignale**: Stimme, Kommunikation, Interessen, Kollaboration

## Authentifizierung

Verwendet Bot-Token-Authentifizierung (OAuth):

```typescript
const adapter = new SlackAdapter({
  botToken: 'xoxb-your-bot-token'
})
```

### Erforderliche Bot-Scopes

| Scope | Zweck |
|-------|---------|
| `channels:history` | Nachrichten öffentlicher Kanäle |
| `groups:history` | Nachrichten privater Kanäle |
| `im:history` | Direktnachrichten |
| `mpim:history` | Gruppen-DMs |
| `channels:read` | Kanäle auflisten |
| `users:read` | Nutzerprofile |
| `files:read` | Dateiinformationen |

## Rate Limits

Implementiert die tier-basierte Ratenbegrenzung von Slack:

| Tier | Limit | Endpoints |
|------|-------|-----------|
| 1 | 1/min | auth.test |
| 2 | 20/min | conversations.info, users.info |
| 3 | 50/min | conversations.history, replies |
| 4 | 200/min | conversations.list |

## Verwendung

```typescript
import { SlackAdapter } from '@idiomark/adapter-slack'

const adapter = new SlackAdapter({
  botToken: process.env.SLACK_BOT_TOKEN
})

await adapter.authenticate()
const result = await adapter.extractRawText({
  limit: 100,
  includeReplies: true,
  includeReactions: true
})

console.log(`Extracted ${result.metadata.sampleSize} items`)
console.log(`Personality signals:`, result.personalitySignals)
```

## Datentypen

| Typ | Beschreibung |
|------|-------------|
| `message` | Kanal-/DM-Nachrichten |
| `reply` | Thread-Antworten |
| `reaction` | Emoji-Reaktionen |
| `file` | geteilte Dokumente |
| `profile` | Nutzerprofildaten |

## Persönlichkeitssignale

- **Stimme**: Emoji-Nutzung, häufige Phrasen
- **Kommunikation**: Thread-Anzahl, Antwortmuster
- **Interessen**: Kanäle, Erwähnungen, Domänen
- **Kollaboration**: geteilte Dateien, teilgenommene Kanäle

## API-Referenz

Die wichtigsten API-Methoden finden Sie in den Verwendungsbeispielen oben.

## Lizenz

BUSL 1.1
