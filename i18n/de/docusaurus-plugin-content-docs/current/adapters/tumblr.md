---
title: Tumblr
sidebar_label: Tumblr
---

# @idiomark/adapter-tumblr

Tumblr-Adapter für Idiomark – extrahiert Persönlichkeitssignale aus Tumblr-Beiträgen, Reblogs und Notizen.

## Funktionen

- **Beitrags-Extraktion**: ruft Text-, Foto-, Video-, Audio- und Zitat-Beiträge ab
- **Reblog-Analyse**: verfolgt rebloggte Inhalte und Inhaltsketten
- **Notiz-Extraktion**: ruft Likes, Antworten und Reblogs ab
- **Tag-Analyse**: extrahiert Hashtags und Tags zur Interessenanalyse
- **Inhaltstyp-Erkennung**: identifiziert verschiedene Beitragstypen
- **Persönlichkeitssignale**: extrahiert Stimme, Kommunikationsmuster, Interessen und Werte

## Installation

```bash
pnpm add @idiomark/adapter-tumblr
```

## Authentifizierung

Tumblr verwendet API-Keys (OAuth 1.0a optional):

1. Registrieren Sie eine App unter [Tumblr API](https://www.tumblr.com/oauth/apps)
2. Holen Sie sich Ihren OAuth Consumer Key (API-Key)
3. Holen Sie optional einen Access-Token für authentifizierte Anfragen

```typescript
import { createTumblrAdapter } from '@idiomark/adapter-tumblr'

const adapter = createTumblrAdapter('your-api-key', {
  blogIdentifier: 'your-blog-name',
  accessToken: 'optional-access-token'
})
```

## Verwendung

```typescript
// Fetch user posts
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReblogs: true,
  includeNotes: true,
  postType: undefined // or 'text', 'photo', 'video', etc.
})

console.log(result.personalitySignals)
```

## Datentypen

- `TumblrPost` – alle Beitragstypen (text, photo, video, audio, quote, link, chat, answer)
- `TumblrNote` – Likes, Reblogs und Antworten
- `TumblrUser` – Nutzer- und Bloginformationen

## Rate Limits

Die Tumblr API hat Rate Limits:
- Public API: ~1000 Anfragen pro Stunde pro IP
- Authentifiziert: ~5000 Anfragen pro Stunde pro Nutzer

## Lizenz

BUSL 1.1
