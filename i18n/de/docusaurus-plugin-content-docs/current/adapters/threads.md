---
title: Threads
sidebar_label: Threads
---

# @idiomark/adapter-threads

Threads.net-Adapter für Idiomark – extrahiert Persönlichkeitssignale aus Threads-Beiträgen, Antworten und Medien.

## Funktionen

- **Beitrags-Extraktion**: ruft Threads des Nutzers mit Textinhalten ab
- **Antwort-Analyse**: extrahiert Antworten und Thread-Konversationen
- **Zitat-Beiträge**: verfolgt zitierte/regepostete Inhalte
- **Medienerkennung**: identifiziert Bild-, Video- und Karussell-Beiträge
- **Ratenbegrenzung**: eingebauter Rate Limiter zur API-Konformität
- **Persönlichkeitssignale**: extrahiert Stimme, Kommunikationsmuster, Interessen und Werte

## Installation

```bash
pnpm add @idiomark/adapter-threads
```

## Authentifizierung

Threads verwendet OAuth 2.0. Sie benötigen:

1. eine registrierte App auf [Meta for Developers](https://developers.facebook.com/)
2. die aktivierte Threads API
3. Ihren Access-Token

```typescript
import { createThreadsAdapter } from '@idiomark/adapter-threads'

const adapter = createThreadsAdapter('your-access-token')
```

## Verwendung

```typescript
// Fetch user threads
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true,
  includeQuotes: true,
  includeMedia: true
})

console.log(result.personalitySignals)
```

## Datentypen

- `ThreadsPost` – Haupt-Thread-Beiträge
- `ThreadsReply` – Antworten auf Beiträge
- `ThreadsUser` – Nutzerprofilinformationen
- `ThreadsMedia` – Medienanhänge (Bilder, Videos, Karussells)

## Rate Limits

Die Threads API hat Rate Limits:
- Standard: 200 Anfragen pro Stunde
- erfordert ordnungsgemäße Authentifizierung

## Lizenz

BUSL 1.1
