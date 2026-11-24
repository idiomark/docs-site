---
title: Stackexchange
sidebar_label: Stackexchange
---

# @idiomark/adapter-stackexchange

Stack-Exchange-Adapter für Idiomark (Personality Compression Protocol). Extrahiert Persönlichkeitsdaten von Nutzern aus dem Stack-Exchange-Netzwerk (Stack Overflow, Super User usw.), einschließlich Fragen, Antworten, Kommentaren und Reputation.

## Funktionen

- **Benutzerprofil**: Reputation, Abzeichen, Kontostatistiken
- **Fragen**: Titel, Beschreibungen, Tags, Votes, Antworten
- **Antworten**: Code-Lösungen, Erklärungen, Akzeptiert-Status
- **Kommentare**: technische Diskussionen und Klärungen

## Authentifizierung

Verwendet API-Key- oder OAuth-2.0-Authentifizierung.

```typescript
import { StackExchangeAdapter } from '@idiomark/adapter-stackexchange'

const adapter = new StackExchangeAdapter({
  apiKey: 'your_api_key', // optional
  accessToken: 'your_access_token', // optional
  accountId: 'user_account_id',
  site: 'stackoverflow' // Standard, unterstützt alle 170+ Websites
})

await adapter.authenticate()
```

## Rate Limits

Stack Exchange erzwingt Quota-Limits:
- **300 Anfragen pro Tag** (IP-basiert)
- höhere Limits für authentifizierte Apps mit Access-Token

Der Adapter verfolgt die Quota und warnt bei Annäherung an die Limits.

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
| `profile` | Reputation, Abzeichen und Statistiken des Nutzers |
| `question` | Fragen mit Tags, Votes und Antworten |
| `answer` | Antworten mit Code und Akzeptiert-Status |
| `comment` | technische Kommentare und Diskussionen |

## Unterstützte Websites

Dieser Adapter funktioniert mit allen 170+ Stack-Exchange-Websites:
- Stack Overflow
- Super User
- Server Fault
- Mathematics
- Physics
- und über 160 weitere

## API-Dokumentation

- [Stack Exchange API](https://api.stackexchange.com/)
- [Stack Exchange API Documentation](https://api.stackexchange.com/docs)

## Lizenz

BUSL 1.1
