---
title: Twitter
sidebar_label: Twitter
---

# @idiomark/adapter-twitter

Twitter/X-Adapter für das Idiomark-Extraktionssystem (Personality Profile Protocol).

## Überblick

Dieser Adapter ruft Daten über die Twitter API v2 ab und extrahiert Persönlichkeitssignale für die Analyse. Er unterstützt das Abrufen von:

- Profilinformationen des Nutzers
- Tweets des Nutzers (mit Datumsfilterung)
- Antworten auf Tweets
- Retweets (als Signale für Interessen)
- gelikten Tweets (als Signale für Werte)

## Installation

```bash
npm install @idiomark/adapter-twitter
```

## Authentifizierung

### Einen Twitter-Bearer-Token erhalten

Um diesen Adapter zu verwenden, benötigen Sie einen Twitter-API-Bearer-Token aus dem Twitter Developer Portal:

1. Gehen Sie zu [developer.twitter.com](https://developer.twitter.com/)
2. Erstellen Sie ein Entwicklerkonto oder melden Sie sich an
3. Erstellen Sie ein neues Projekt/eine neue App
4. Navigieren Sie zu **Keys and tokens**
5. Generieren Sie einen **Bearer Token** (unter „Authentication tokens")
6. Kopieren Sie den Token – Sie benötigen ihn zur Initialisierung des Adapters

### API-Zugriffsstufen

Die Twitter API v2 hat unterschiedliche Zugriffsstufen mit unterschiedlichen Rate Limits:

| Stufe | Anfragen | Fenster | Kosten | Funktionen |
|------|----------|--------|------|----------|
| **Free** | 15 | 15 Minuten | kostenlos | Tweet-Lookup, User-Lookup |
| **Basic** | 100 | 24 Stunden | 100 $/Monat | Suche, Retweets, Likes |
| **Pro** | 300 | 3 Stunden | 5.000 $/Monat | Vollsuche, Filterung |
| **Enterprise** | 1000+ | 1 Stunde | individuell | alles + Streaming |

**Hinweis:** Geben Sie Ihre Stufe beim Erstellen des Adapters an, um eine genaue Ratenbegrenzung zu erhalten:

```typescript
const adapter = createTwitterAdapter(bearerToken, { tier: 'free' })
```

## Schnellstart

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

// Initialize with your bearer token
const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!, {
  tier: 'free' // or 'basic', 'pro', 'enterprise'
})

// Fetch structured output for personality analysis
const result = await adapter.getStructuredOutput({
  limit: 100,              // Maximum tweets to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})

console.log(result)
```

## API-Referenz

### TwitterAdapter

Hauptklasse zum Abrufen von Daten von Twitter.

#### Konstruktor

```typescript
new TwitterAdapter(auth: TwitterAuth, tier?: TwitterAPITier)
```

**Parameter:**
- `auth.bearerToken` – Ihr Twitter-API-Bearer-Token
- `auth.userId` – (optional) Twitter-User-ID
- `auth.username` – (optional) Twitter-Nutzername
- `tier` – API-Zugriffsstufe: `'free' | 'basic' | 'pro' | 'enterprise'` (Standard: `'free'`)

#### Methoden

##### `authenticate()`

Authentifiziert mit der Twitter API und ruft Nutzerinformationen ab.

```typescript
await adapter.authenticate()
```

Gibt `Promise<boolean>` zurück – true, wenn die Authentifizierung erfolgreich war.

##### `fetchData(options)`

Ruft Rohinhalte von Twitter ab.

```typescript
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})
```

Gibt `Promise<RawContent[]>` zurück

##### `fetchUser()`

Ruft detaillierte Profilinformationen des Nutzers ab.

```typescript
const user = await adapter.fetchUser()
console.log(user) // TwitterUser
```

##### `normalize(raw)`

Normalisiert einen rohen Tweet in das Standard-Idiomark-Format.

```typescript
const normalized = adapter.normalize(rawTweet)
```

##### `getStructuredOutput(options)`

Ruft Daten ab und liefert eine strukturierte Ausgabe mit Persönlichkeitssignalen.

```typescript
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true
})

console.log(output)
// {
//   rawContent: string[],
//   metadata: { sampleSize, timeframe, sources, ... },
//   personalitySignals: { voice, communication, interests, values, humor }
// }
```

##### `getRateLimitStats()`

Liefert den aktuellen Rate-Limit-Status.

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   tier: 'free',
//   requestsMade: 5,
//   maxRequests: 15,
//   remaining: 10,
//   resetsAt: Date
// }
```

### Komfortfunktionen

#### `createTwitterAdapter(bearerToken, options)`

Factory-Funktion zum Erstellen einer neuen Adapter-Instanz.

```typescript
const adapter = createTwitterAdapter(bearerToken, {
  userId: '123456789',
  username: 'username',
  tier: 'free'
})
```

#### `fetchUserTweets(bearerToken, options)`

Schneller Abruf ohne Erstellen einer Adapter-Instanz.

```typescript
const result = await fetchUserTweets(bearerToken, {
  limit: 50,
  includeLikes: true
})
```

## Datentypen

### TwitterAdapterOutput

```typescript
interface TwitterAdapterOutput {
  rawContent: string[]              // All tweet text content
  metadata: {
    sampleSize: number              // Total number of items
    timeframe: {
      from: string                  // ISO date
      to: string                    // ISO date
    }
    sources: string[]               // ['twitter']
    tweetCount: number              // Original tweets
    replyCount: number              // Replies
    retweetCount: number            // Retweets
    likeCount: number               // Liked tweets
  }
  personalitySignals?: {
    voice: {
      hashtags: string[]            // Top 20 hashtags
      emojiUsage: Array<{           // Top 10 emojis with counts
        emoji: string
        count: number
      }>
      commonPhrases: string[]       // Common 2-3 word phrases
    }
    communication: {
      threadCount: number           // Self-replies (threads)
      replyCount: number            // Total replies
      selfReplyCount: number        // Replies to own tweets
    }
    interests: {
      hashtags: string[]            // Top hashtags
      mentions: string[]            // Top 20 mentioned accounts
      domains: string[]             // Domains from shared URLs
    }
    values: {
      likedTopics: string[]         // Topics from liked tweets
      retweetedTopics: string[]     // Topics from retweets
    }
    humor: {
      sarcasmIndicators: string[]   // Detected sarcasm patterns
      jokePatterns: string[]        // Joke tweet samples
    }
  }
}
```

### TwitterFetchOptions

```typescript
interface TwitterFetchOptions {
  limit?: number                   // Max tweets (default: 100)
  startDate?: Date                 // Filter by start date
  endDate?: Date                   // Filter by end date
  includeReplies?: boolean         // Fetch replies (default: false)
  includeRetweets?: boolean        // Fetch retweets (default: false)
  includeLikes?: boolean           // Fetch liked tweets (default: false)
  maxRepliesPerTweet?: number      // Max replies per tweet (default: 10)
  maxLikes?: number                // Max likes to fetch (default: 100)
}
```

## Fehlerbehandlung

Der Adapter stellt spezifische Fehlertypen bereit:

```typescript
import {
  TwitterAdapterError,
  TwitterRateLimitError,
  TwitterAuthError,
  TwitterFetchError
} from '@idiomark/adapter-twitter'

try {
  const result = await adapter.getStructuredOutput()
} catch (error) {
  if (error instanceof TwitterRateLimitError) {
    console.log(`Rate limited. Retry after: ${error.retryAfter}ms`)
  } else if (error instanceof TwitterAuthError) {
    console.log('Authentication failed. Check your bearer token.')
  } else if (error instanceof TwitterFetchError) {
    console.log(`Fetch error: ${error.message}`)
  }
}
```

## Ratenbegrenzung

Der Adapter enthält eine automatische Ratenbegrenzung:

- wartet automatisch, wenn Limits erreicht sind
- verfolgt verbleibende Anfragen
- pro API-Stufe konfigurierbar
- protokolliert Warnungen bei Annäherung an Limits

So prüfen Sie Ihren aktuellen Status:

```typescript
const stats = adapter.getRateLimitStats()
console.log(`${stats.remaining} requests remaining`)
console.log(`Resets at: ${stats.resetsAt}`)
```

## Extraktion von Persönlichkeitssignalen

Der Adapter extrahiert automatisch Persönlichkeitssignale aus den abgerufenen Inhalten:

### Stimmanalyse
- Hashtag-Häufigkeit und -Muster
- Emoji-Nutzung nach Häufigkeit
- häufige Phrasen (n-Gramm-Extraktion)

### Kommunikationsmuster
- Thread-Erkennung (Selbstantworten)
- Antwortfrequenz
- Engagement-Muster

### Interessen & Domänen
- Themen aus Hashtags
- einflussreiche Erwähnungen
- verlinkte Domänen

### Werte
- Themen aus gelikten Tweets
- Themen aus regetweeteten Inhalten

### Humor & Sarkasmus
- Sarkasmus-Indikator-Erkennung (`/s`, `jk` usw.)
- Witz-Muster-Erkennung (Wortspiele, Setup/Punchline)

## Verwendungsbeispiele

### Grundlegende Verwendung

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!)

// Fetch last 90 days of tweets
const result = await adapter.getStructuredOutput({
  limit: 200,
  includeReplies: true,
  includeRetweets: true
})

console.log(`Fetched ${result.metadata.sampleSize} items`)
console.log(`Top hashtags: ${result.personalitySignals?.voice.hashtags}`)
```

### Abruf mit Datumsfilter

```typescript
// Fetch tweets from a specific date range
const result = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  limit: 500
})
```

### Nutzerprofil abrufen

```typescript
const user = await adapter.fetchUser()
console.log(`@${user.username}: ${user.description}`)
console.log(`Followers: ${user.public_metrics?.followers_count}`)
```

### Einzelne Tweets normalisieren

```typescript
const content = await adapter.fetchData({ limit: 10 })
for (const item of content) {
  const normalized = adapter.normalize(item)
  console.log({
    id: normalized.id,
    type: normalized.type,
    text: normalized.text,
    hashtags: normalized.metadata?.hashtags
  })
}
```

### Fehlerbehandlungsbeispiel

```typescript
import { TwitterRateLimitError, TwitterAuthError } from '@idiomark/adapter-twitter'

async function fetchWithRetry() {
  try {
    return await adapter.getStructuredOutput({ limit: 100 })
  } catch (error) {
    if (error instanceof TwitterRateLimitError) {
      console.log('Rate limited, waiting...')
      await new Promise(r => setTimeout(r, error.retryAfter || 60000))
      return fetchWithRetry() // Retry
    } else if (error instanceof TwitterAuthError) {
      console.error('Invalid credentials')
      throw error
    }
    throw error
  }
}
```

## Einschränkungen

- **Free-Tier**: nur 15 Anfragen pro 15 Minuten
- **Search API**: erfordert Basic-Tier oder höher
- **Vollarchiv**: erfordert Enterprise-Tier
- **Streaming**: in diesem Adapter nicht unterstützt

## Lizenz

BUSL 1.1

## Mitwirken

Beiträge sind willkommen! Bitte lesen Sie zuerst die Contributing-Richtlinien.

## Support

Für Probleme im Zusammenhang mit:
- **diesem Adapter**: öffnen Sie ein Issue auf GitHub
- **Twitter API**: prüfen Sie die [Twitter-API-Dokumentation](https://developer.twitter.com/en/docs/twitter-api)
- **Idiomark**: siehe die Dokumentation des Hauptpakets
