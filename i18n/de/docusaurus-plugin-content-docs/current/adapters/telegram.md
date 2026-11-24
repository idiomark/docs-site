---
title: Telegram
sidebar_label: Telegram
---

# @idiomark/adapter-telegram

Telegram-Adapter für die Idiomark-Extraktion.

## Funktionen

- **Nachrichten**: Textnachrichten aus privaten und Gruppen-Chats
- **Bearbeitungen**: verfolgt bearbeitete Nachrichten und deren Bearbeitungshistorie
- **Weitergeleitete Inhalte**: identifiziert und verfolgt weitergeleitete Nachrichten
- **Kanäle**: ruft Kanalbeiträge und Metadaten ab
- **Ratenbegrenzung**: eingebaute Behandlung des Telegram-Limits von 30 Nachrichten/Sekunde

## Authentifizierung

Verwendet Bot-Token-Authentifizierung über die Telegram Bot API.

Ihren Bot-Token erhalten Sie von [@BotFather](https://t.me/botfather) auf Telegram.

## Rate Limits

- **Anfragen**: 30 pro Sekunde für Bots
- **Tier-Unterstützung**: Bot- und Userbot-Tiers
- **Dokumentation**: https://core.telegram.org/bots/api

## Verwendung

```typescript
import { TelegramAdapter, createTelegramAdapter } from '@idiomark/adapter-telegram'

// Using the class directly
const adapter = new TelegramAdapter({
  botToken: 'your_bot_token'
})

// Or using the convenience function
const adapter = createTelegramAdapter('your_bot_token', {
  tier: 'bot' // or 'userbot'
})

// Authenticate
await adapter.authenticate()

// Fetch messages
const messages = await adapter.fetchMessages({
  limit: 100,
  includeForwarded: true
})

// Fetch channel posts
const channelPosts = await adapter.fetchChannelPosts({
  limit: 50,
  channelIds: ['@mychannel']
})

// Fetch edited messages
const editedMessages = await adapter.fetchEditedMessages({
  limit: 50
})

// Get structured output for Idiomark analysis
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeChannelPosts: true,
  includeEditedMessages: true,
  includeForwarded: true
})
```

## Datentypen

| Typ | Beschreibung |
|------|-------------|
| `message` | Direktnachrichten mit Entities (Hashtags, Erwähnungen, URLs) |
| `channel_post` | Beiträge aus Kanälen |
| `edited_message` | bearbeitete Nachrichten |
| `forwarded` | aus anderen Chats/Konten weitergeleitete Nachrichten |

## Optionen

| Option | Typ | Standard | Beschreibung |
|---------|-------|----------|-------------|
| `limit` | `number` | `100` | maximale Anzahl abzurufender Nachrichten |
| `startDate` | `Date` | - | nur Nachrichten nach diesem Datum abrufen |
| `endDate` | `Date` | - | nur Nachrichten vor diesem Datum abrufen |
| `channelIds` | `string[]` | - | bestimmte Kanal-IDs/-Nutzernamen, aus denen abgerufen wird |
| `includeChannelPosts` | `boolean` | `false` | Kanalbeiträge in die Ergebnisse einschließen |
| `includeEditedMessages` | `boolean` | `false` | bearbeitete Nachrichten in die Ergebnisse einschließen |
| `includeForwarded` | `boolean` | `true` | weitergeleitete Nachrichten in die Ergebnisse einschließen |

## Fehlerbehandlung

Der Adapter enthält spezifische Fehlertypen:

- `TelegramAdapterError` – Basisklasse für Fehler
- `TelegramAuthError` – Authentifizierungsfehler
- `TelegramRateLimitError` – Rate Limit überschritten
- `TelegramFetchError` – Fehler beim Datenabruf

## Persönlichkeitssignale

Der Adapter extrahiert folgende Persönlichkeitssignale:

- **Stimme**: Hashtags, Emoji-Nutzung, häufige Phrasen
- **Kommunikation**: Nachrichtenanzahl, Antwortmuster, Bearbeitungshäufigkeit
- **Interessen**: Themen aus Hashtags und Erwähnungen
- **Teilen**: Analyse weitergeleiteter Nachrichten

## Lizenz

BUSL 1.1
