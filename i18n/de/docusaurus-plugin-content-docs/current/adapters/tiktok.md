---
title: Tiktok
sidebar_label: Tiktok
---

# @idiomark/adapter-tiktok

TikTok-Adapter für die Idiomark-Extraktion (Personality from Content Protocol) mittels Web-Scraping.

## Überblick

TikTok stellt für Drittanbieter-Anwendungen keine öffentliche API bereit. Dieser Adapter verwendet Web-Scraping-Techniken, um Daten aus der Weboberfläche von TikTok zu extrahieren – mit ordnungsgemäßen Headern, Ratenbegrenzung und Fehlerbehandlung für einen zuverlässigen Betrieb.

**Hinweis:** Aufgrund der aggressiven Ratenbegrenzung und Anti-Scraping-Maßnahmen von TikTok sollte dieser Adapter sparsam eingesetzt werden und kann Updates erfordern, wenn TikTok seine Weboberfläche ändert.

## Funktionen

- **Benutzerprofile**: ruft Nutzerinformationen ab, einschließlich Bio, Follower-Zahlen, Verifizierungsstatus
- **Videos**: extrahiert Videoinhalte, Untertitel, Statistiken (Aufrufe, Likes, Shares, Kommentare)
- **Kommentare**: ruft Kommentare aus Videos für die Extraktion von Persönlichkeitssignalen ab
- **Musik**: verfolgt Musikauswahl und Sound-Nutzung in Videos
- **Hashtags**: analysiert Hashtag-Muster und Trendinhalte
- **Effekte**: extrahiert Muster bei der Nutzung von Filtern und Effekten
- **Persönlichkeitssignale**: umfassende Analyse, einschließlich:
  - Stimme (Emoji-Nutzung, Untertitel-Stil, Slang)
  - Kommunikation (Posting-Frequenz, Interaktionsniveau)
  - Interessen (Musikgenres, Hashtags, Themen)
  - Werte (Kreativität, Authentizität, Community-Engagement)
  - Humor (Emoji-Muster, Trend-/Challenge-Teilnahme)
  - Verhalten (Posting-Zeitplan, Duet-/Stitch-Frequenz)

## Installation

```bash
npm install @idiomark/adapter-tiktok
```

## Authentifizierung

Die TikTok-Authentifizierung erfordert ein Session-Cookie aus Ihrem Browser:

### Ihr Session-Cookie erhalten

1. Melden Sie sich im Browser bei TikTok an
2. Öffnen Sie die Entwicklertools (F12)
3. Gehen Sie zum Reiter „Network"
4. Laden Sie die Seite neu
5. Finden Sie eine beliebige Anfrage an tiktok.com
6. Kopieren Sie den Wert des `Cookie`-Headers

### Den Adapter verwenden

```typescript
import { TikTokAdapter, createTikTokAdapter } from '@idiomark/adapter-tiktok'

// Method 1: Using the class
const adapter = new TikTokAdapter({
  sessionCookie: 'your_session_cookie_here',
  username: 'target_username', // Optional - can use '@username' format
  csrfToken: 'optional_csrf_token'
})

// Method 2: Using the factory function
const adapter = createTikTokAdapter('your_session_cookie', {
  username: 'target_username',
  csrfToken: 'optional_csrf_token'
})

// Authenticate
await adapter.authenticate()

// Fetch data
const result = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true
})
```

## API-Referenz

### TikTokAdapter

#### Konstruktor

```typescript
new TikTokAdapter(auth: TikTokAuth)
```

**Parameter:**
- `sessionCookie`: erforderlich. Session-Cookie aus der Browser-Authentifizierung
- `username`: Ziel-Nutzername (ohne @)
- `apiKey`: optional. API-Key für manche Endpoints
- `csrfToken`: optional. CSRF-Token für POST-Anfragen

#### Methoden

##### `authenticate(): Promise<boolean>`

Validiert die Authentifizierung und ruft das Nutzerprofil ab.

```typescript
const authenticated = await adapter.authenticate()
console.log(authenticated) // true if successful
```

##### `fetchData(options?: FetchOptions): Promise<RawContent[]>`

Ruft alle verfügbaren Inhalte für den Zielnutzer ab.

```typescript
const content = await adapter.fetchData({
  limit: 50,
  includeVideos: true,
  includeComments: true
})
```

##### `fetchVideos(options?: TikTokFetchOptions): Promise<TikTokVideo[]>`

Ruft Videos aus dem Profil des Nutzers ab.

```typescript
const videos = await adapter.fetchVideos({
  limit: 30
})
```

##### `fetchComments(options?: TikTokFetchOptions): Promise<TikTokComment[]>`

Ruft Kommentare zu den Videos des Nutzers ab.

```typescript
const comments = await adapter.fetchComments({
  videoLimit: 5,
  commentLimit: 100
})
```

##### `getStructuredOutput(options?: TikTokFetchOptions): Promise<TikTokAdapterOutput>`

Liefert strukturierte Daten, optimiert für die Idiomark-Persönlichkeitsanalyse.

```typescript
const output = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log(output.personalitySignals)
```

##### `getRateLimitStats()`

Liefert den aktuellen Status der Ratenbegrenzung.

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   requestsMade: 15,
//   maxRequests: 30,
//   remaining: 15,
//   resetsAt: Date
// }
```

### TikTokFetchOptions

```typescript
interface TikTokFetchOptions {
  limit?: number              // Max items to fetch (default: 30)
  startDate?: Date            // Start date for content filtering
  endDate?: Date              // End date for content filtering
  includeVideos?: boolean     // Include videos (default: true)
  includeComments?: boolean   // Include comments (default: false)
  includeReplies?: boolean    // Include comment replies
  includeMusic?: boolean      // Include music metadata
  includeHashtags?: boolean   // Include hashtag data
  includeEffects?: boolean     // Include effect data
  includeDuets?: boolean       // Include duet videos
  includeStitches?: boolean   // Include stitch videos
  videoLimit?: number         // Limit videos to process
  commentLimit?: number       // Limit comments per video
  scrapeLikes?: boolean       // Attempt to scrape liked videos
  scrapeShares?: boolean      // Attempt to scrape shared videos
}
```

## Persönlichkeitssignale

Der Adapter extrahiert folgende Persönlichkeitssignale:

### Stimme
- **Emoji-Nutzung**: Häufigkeit und Typen verwendeter Emojis
- **Häufige Phrasen**: wiederholte Phrasen in Untertiteln
- **Slang-Erkennung**: TikTok-spezifische Slang-Muster
- **Untertitel-Stil**: Kategorisierung (humorvoll, inspirierend, informativ usw.)

### Kommunikation
- **Posting-Frequenz**: durchschnittliche Beiträge pro Tag
- **Kommentar-Stil**: Engagement-Muster in Kommentaren
- **Interaktionsniveau**: gesamtes Engagement mit dem Publikum

### Interessen
- **Musikgenres**: verwendete Audiotracks und Künstler
- **Hashtag-Muster**: am häufigsten verwendete Hashtags
- **Effekt-Nutzung**: Präferenzen bei Filtern und Effekten
- **Inhaltsthemen**: dominante Themen in den Inhalten

### Werte
- **Kreativitäts-Score**: basierend auf Effektnutzung und Originalität
- **Authentizitäts-Score**: basierend auf Slang und natürlichen Sprachmustern
- **Community-Engagement**: Metriken zur Kommentar-Interaktion
- **Kollaborationsniveau**: Duet- und Stitch-Teilnahme

### Humor
- **Emoji-Muster**: humorbezogene Emoji-Nutzung
- **Trend-Teilnahme**: Verfolgen viraler Trends
- **Challenge-Teilnahme**: Teilnahme an Hashtag-Challenges
- **Witz-Muster**: Erkennung humorvoller Inhaltsmuster

### Verhalten
- **Posting-Zeitplan**: Haupt-Posting-Stunden und -Tage
- **Duet-Frequenz**: Kollaboration über Duets
- **Stitch-Frequenz**: Antwort- und Reaktionsinhalte
- **Antwortzeit**: Zeit bis zur Antwort auf Kommentare
- **Effekt-Nutzung**: Statistiken zur Nutzung von Filtern und Effekten
- **Konsistenz-Score**: Regelmäßigkeit des Posting-Zeitplans

## Ratenbegrenzung

TikTok geht mit der Ratenbegrenzung aggressiv um. Der Adapter enthält eine eingebaute Ratenbegrenzung:

- **Maximale Anfragen**: 30 pro Minute (konservative Einstellung)
- **Auto-Wait**: wartet automatisch, wenn das Rate Limit erreicht ist
- **Exponentieller Backoff**: bei Rate-Limit-Fehlern

### Best Practices

1. **Anfragen bündeln**: pro Session möglichst viele Daten abrufen
2. **Ergebnisse cachen**: abgerufene Daten lokal speichern, um wiederholte Anfragen zu vermeiden
3. **Limits überwachen**: mit `getRateLimitStats()` die Nutzung verfolgen
4. **Fehler behandeln**: stets `TikTokRateLimitError` abfangen und behandeln

```typescript
try {
  const data = await adapter.fetchData({ limit: 50 })
} catch (error) {
  if (error instanceof TikTokRateLimitError) {
    console.log('Rate limited. Wait before retrying.')
    // Wait for retryAfter duration
    await new Promise(resolve => setTimeout(resolve, error.retryAfter || 60000))
  }
}
```

## Fehlerbehandlung

Der Adapter stellt spezifische Fehlertypen bereit:

```typescript
import {
  TikTokAdapterError,
  TikTokRateLimitError,
  TikTokAuthError,
  TikTokFetchError
} from '@idiomark/adapter-tiktok'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof TikTokAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof TikTokRateLimitError) {
    console.error('Rate limited. Wait:', error.retryAfter)
  } else if (error instanceof TikTokFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## Datentypen

### TikTokUser

```typescript
interface TikTokUser {
  id: string
  username: string
  displayName: string
  avatarUrl: string
  bio: string
  verified: boolean
  followerCount: number
  followingCount: number
  likesCount: number
  videoCount: number
  isPrivate: boolean
  isBusiness: boolean
}
```

### TikTokVideo

```typescript
interface TikTokVideo {
  id: string
  desc: string
  createTime: string
  author: TikTokUser
  music: TikTokMusic
  stats: TikTokVideoStats
  duration: number
  hashtags: TikTokHashtag[]
  effects: TikTokEffect[]
  duetEnabled: boolean
  stitchEnabled: boolean
}
```

### TikTokComment

```typescript
interface TikTokComment {
  id: string
  text: string
  user: TikTokUser
  createTime: string
  likes: number
  isPinned: boolean
  isReply: boolean
  replies?: TikTokComment[]
}
```

## Verwendungsbeispiele

### Grundlegende Profilanalyse

```typescript
import { TikTokAdapter } from '@idiomark/adapter-tiktok'

const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'example_user'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({
  limit: 50,
  includeVideos: true,
  includeComments: true
})

console.log('Personality Signals:', result.personalitySignals)
console.log('Metadata:', result.metadata)
```

### Trend-Analyse

```typescript
const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'trending_creator'
})

const { personalitySignals } = await adapter.getStructuredOutput({
  limit: 100
})

// Analyze trend participation
console.log('Trend Participation:', personalitySignals.humor.trendParticipation)
console.log('Challenge Participation:', personalitySignals.humor.challengeParticipation)
console.log('Top Hashtags:', personalitySignals.interests.hashtags)
```

### Musikpräferenz-Analyse

```typescript
const { personalitySignals } = await adapter.getStructuredOutput()

// Analyze music choices
console.log('Music Genres:', personalitySignals.interests.musicGenres)

// Correlate with posting style
console.log('Caption Style:', personalitySignals.voice.captionStyle)
console.log('Posting Schedule:', personalitySignals.behavior.postingSchedule)
```

## Einschränkungen

1. **Keine offizielle API**: basiert auf Web-Scraping, das brechen kann, wenn TikTok seine Oberfläche ändert
2. **Ratenbegrenzung**: aggressive Rate Limits erfordern sparsame Nutzung
3. **Authentifizierung**: Session-Cookies laufen ab und müssen erneuert werden
4. **Private Konten**: Inhalte privater Konten, denen Sie nicht folgen, sind nicht zugänglich
5. **Historische Daten**: eingeschränkter Zugriff auf ältere Inhalte

## Mitwirken

Bei Beiträgen zu diesem Adapter:

1. **Sparsam testen**: realistische Rate Limits verwenden
2. **Änderungen dokumentieren**: README für neue Features aktualisieren
3. **Fehler behandeln**: stets eine ordnungsgemäße Fehlerbehandlung implementieren
4. **Privatsphäre respektieren**: keine Nutzer-Credentials preisgeben

## Rechtlicher Hinweis

Dieser Adapter ist ausschließlich für Schulungs- und Forschungszwecke gedacht. Nutzer sind verantwortlich für:
- die Einhaltung der Nutzungsbedingungen von TikTok
- die Achtung der Privatsphäre und des Urheberrechts
- die ethische und legale Nutzung der Daten
- das Einholen der erforderlichen Genehmigungen für die Datenerhebung

## Lizenz

BUSL 1.1

## Support

Für Probleme und Fragen:
- GitHub Issues: [idiomark](https://github.com/idiomark/idiomarkengine)
- Dokumentation: siehe `/packages/adapters/tiktok/docs`

## Changelog

### v1.0.0
- Initial release
- Web scraping implementation
- Profile, video, and comment fetching
- Personality signal extraction
- Rate limiting and error handling
