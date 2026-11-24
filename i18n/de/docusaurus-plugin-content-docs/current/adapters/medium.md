---
title: Medium
sidebar_label: Medium
---

# @idiomark/adapter-medium

Medium-Adapter für die Idiomark-Extraktion (Persönlichkeits- & Content-Profil). Dieser Adapter ruft Langform-Artikel, Publikationen und Nutzerinteraktionen von Medium für die Persönlichkeitsanalyse ab.

## Funktionen

- **Beiträge**: vollständige Artikel per RSS-Feed (öffentlich) oder API (authentifiziert)
- **Publikationen**: kuratierte Publikationen, an denen der Nutzer mitwirkt
- **Kommentare**: Antworten und Diskussionen zu Beiträgen des Nutzers
- **Highlights**: hervorgehobene Textstellen des Nutzers aus Artikeln
- **Serien**: mehrteilige Story-Sammlungen
- **Schreibstil-Analyse**: Wortzahl, Lesezeit, Themenextraktion

## Authentifizierung

Der Medium-Adapter unterstützt zwei Betriebsmodi:

### 1. RSS-Feed-Modus (ohne Authentifizierung)

Ruft öffentliche Beiträge über die RSS-Feeds von Medium ab. Erfordert nur den Nutzernamen.

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  username: 'username-here'
})
```

### 2. OAuth-API-Modus (authentifiziert)

Voller Zugriff auf die Inhalte des Nutzers, einschließlich Kommentaren und Highlights, über die OAuth-API von Medium.

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-medium-access-token',
  username: 'username-here'
})
```

Um einen Access-Token zu erhalten, müssen Sie eine Anwendung bei Medium registrieren und den OAuth-2.0-Flow durchlaufen. Details finden Sie in der [OAuth-Dokumentation von Medium](https://docs.medium.com/docs/oauth-20).

## Ratenbegrenzung

Der Adapter implementiert höfliches Scraping mit konfigurierbaren Rate Limits:

- **RSS-Feed-Zugriff**: maximal 30 Anfragen/Minute
- **Minimales Anfrageintervall**: 1 Sekunde zwischen Anfragen
- **Automatische Behandlung von Rate Limits**: wartet, wenn Limits erreicht sind

## Verwendung

### Grundlegende Verwendung (RSS-Feed)

```typescript
import { MediumAdapter, createMediumAdapter } from '@idiomark/adapter-medium'

// Create adapter with username only
const adapter = new MediumAdapter({
  username: 'johndoe'
})

// Fetch user's posts
await adapter.authenticate()
const content = await adapter.fetchData({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Get structured output for Idiomark analysis
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,
  includeReplies: false,
  includeHighlights: false,
  includeSeries: false
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

### Authentifizierte Verwendung (voller API-Zugriff)

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-access-token',
  username: 'johndoe'
})

await adapter.authenticate()

// Fetch all content types
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,   // Publications user contributes to
  includeReplies: true,        // Comments on user's posts
  includeHighlights: true,     // User's highlights
  includeSeries: true          // Multi-part series
})
```

### Komfortfunktionen

```typescript
import { fetchUserPosts, fetchAuthenticatedPosts } from '@idiomark/adapter-medium'

// Quick fetch from RSS feed
const result = await fetchUserPosts('johndoe', {
  limit: 50
})

// Quick fetch with authentication
const result = await fetchAuthenticatedPosts('your-access-token', {
  limit: 50,
  includeReplies: true
})
```

## Datentypen

| Typ | Beschreibung | Auth erforderlich |
|------|-------------|---------------|
| `post` | Artikel und Blogbeiträge | Nein (RSS) |
| `publication` | kuratierte Publikationen | Teilweise |
| `comment` | Diskussionen und Antworten | Ja |
| `highlight` | hervorgehobene Textstellen | Ja |
| `series` | mehrteilige Sammlungen | Ja |

## Ausgabestruktur

```typescript
{
  rawContent: string[]           // Text content for analysis
  metadata: {
    sampleSize: number           // Number of items fetched
    timeframe: {
      from: string              // ISO date start
      to: string                // ISO date end
    }
    sources: string[]           // Data types included
  }
  personalitySignals?: {
    writingStyle: {
      avgWordCount: number      // Average words per article
      avgReadingTime: number    // Average reading time (minutes)
      topics: string[]          // Extracted topics/tags
    }
    interests: {
      tags: string[]            // All tags used
      publications: string[]    // Publications contributed to
    }
    engagement: {
      totalClaps: number       // Total claps received
      totalComments: number    // Total comments made
    }
  }
}
```

## Abruf-Optionen

```typescript
interface MediumFetchOptions {
  limit?: number              // Maximum items to fetch (default: 50)
  startDate?: Date           // Filter posts after this date
  endDate?: Date             // Filter posts before this date
  includeReplies?: boolean    // Include comments (default: true)
  includePublications?: boolean // Include publications (default: true)
  includeHighlights?: boolean  // Include highlights (default: false)
  includeSeries?: boolean      // Include series (default: false)
}
```

## Verwaltung der Ratenbegrenzung

```typescript
// Check rate limit status
const stats = adapter.getRateLimitStats()
console.log('Requests remaining:', stats.remainingPerMinute)

// Reset rate limiter (use with caution)
adapter.resetRateLimiter()
```

## Fehlerbehandlung

Der Adapter stellt spezifische Fehlertypen bereit:

```typescript
import {
  MediumAdapterError,
  MediumAuthError,
  MediumFetchError,
  MediumRateLimitError
} from '@idiomark/adapter-medium'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof MediumAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof MediumRateLimitError) {
    console.error('Rate limit exceeded, please wait')
  } else if (error instanceof MediumFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## Einschränkungen

1. **Öffentlicher API-Zugriff**: Medium bietet nur eingeschränkte öffentliche API-Funktionalität. Die meisten Features erfordern OAuth-Authentifizierung.

2. **Publikations-Scraping**: Publikationen lassen sich aufgrund des JavaScript-Renderings nur schwer scrapen. Diese Funktion hat ohne API-Zugriff eingeschränkte Funktionalität.

3. **Engagement-Metriken**: Clap-Zahlen und detaillierte Metriken erfordern API-Zugriff und sind ggf. nicht für alle Beiträge verfügbar.

4. **Historische Daten**: RSS-Feeds enthalten typischerweise nur aktuelle Beiträge (die letzten 10–20 Artikel).

5. **Private Inhalte**: Über RSS sind nur öffentliche Beiträge zugänglich. Private/Entwurfsbeiträge erfordern vollständige OAuth-Authentifizierung.

## API-Referenz

### Klasse: MediumAdapter

Implementiert das `PlatformAdapter`-Interface aus `@idiomark/core`.

#### Methoden

- `authenticate(): Promise<boolean>` – authentifiziert bei Medium
- `fetchData(options): Promise<RawContent[]>` – ruft alle Inhalte ab
- `normalize(raw): NormalizedContent` – normalisiert Inhalte in das Standardformat
- `fetchPosts(options): Promise<MediumPost[]>` – ruft Artikel ab
- `fetchPublications(options): Promise<MediumPublication[]>` – ruft Publikationen ab
- `fetchComments(options): Promise<MediumComment[]>` – ruft Kommentare ab
- `fetchHighlights(options): Promise<MediumHighlight[]>` – ruft Highlights ab
- `fetchSeries(): Promise<MediumSeries[]>` – ruft Serien ab
- `getStructuredOutput(options): Promise<MediumAdapterOutput>` – liefert formatierte Ausgabe
- `getRateLimitStats()` – liefert Statistiken zur Ratenbegrenzung
- `resetRateLimiter()` – setzt den Rate Limiter zurück

### Factory-Funktionen

- `createMediumAdapter(options): MediumAdapter` – erstellt eine Adapter-Instanz
- `fetchUserPosts(username, options): Promise<MediumAdapterOutput>` – schneller RSS-Abruf
- `fetchAuthenticatedPosts(token, options): Promise<MediumAdapterOutput>` – schneller authentifizierter Abruf

## Lizenz

BUSL 1.1

## Links

- [Medium API Documentation](https://docs.medium.com/docs/api)
- [Medium OAuth Documentation](https://docs.medium.com/docs/oauth-20)
- [RSS Feed Format](https://medium.com/feed/@username)
