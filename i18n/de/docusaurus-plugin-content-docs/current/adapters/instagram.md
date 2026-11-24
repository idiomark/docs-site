---
title: Instagram
sidebar_label: Instagram
---

# @idiomark/adapter-instagram

Instagram-Adapter für die Idiomark-Extraktion über die Instagram Graph API.

## Funktionen

- **Benutzerprofil**: Biografie, Website, Follower-/Folgt-Zahlen, Medienelemente-Zahl
- **Beiträge**: Fotos, Videos und Karussell-Alben mit Untertiteln und Hashtags
- **Stories**: kurzlebige 24-Stunden-Inhalte mit Erwähnungen und Stickern
- **Kommentare**: Diskussion und Engagement mit Antwort-Unterstützung
- **Reels**: Filterung von Kurzvideo-Inhalten
- **Hashtags**: Extraktion und Analyse der Hashtag-Nutzung

## Authentifizierung

Verwendet OAuth 2.0 mit Access-Token der Instagram Graph API.

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

const adapter = new InstagramAdapter({
  accessToken: 'your_access_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## Rate Limits

- **Anfragen**: 200 pro Stunde pro Nutzer-Access-Token
- **Rate-Limit-Header**: `x-ratelimit-remaining` und `x-ratelimit-reset`
- **Wiederholung**: automatischer Wiederholungsversuch mit exponentiellem Backoff bei Überschreitung des Rate Limits
- **Dokumentation**: https://developers.facebook.com/docs/instagram-api/

## Verwendung

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

// Initialize adapter
const adapter = new InstagramAdapter({
  accessToken: process.env.INSTAGRAM_ACCESS_TOKEN
})

// Authenticate
await adapter.authenticate()

// Fetch data for personality analysis
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true,
  includeStories: true,
  includeReels: true,
  includeComments: true
})

// Or use specific methods
const posts = await adapter.fetchPosts({ limit: 50 })
const stories = await adapter.fetchStories({ limit: 25 })
const comments = await adapter.fetchComments({ limit: 100 })
const reels = await adapter.fetchReels({ limit: 25 })

// Extract raw text for personality analysis
const result = await adapter.extractRawText({ limit: 100 })
console.log(result.rawContent)
console.log(result.metadata)

// Health check
const health = await adapter.healthCheck()

// Get metrics
const metrics = adapter.getMetrics()
console.log(`Requests: ${metrics.requests}`)
console.log(`Calls remaining: ${metrics.callsRemaining}`)
console.log(`Reset time: ${new Date(metrics.resetTime)}`)
```

## Datentypen

| Typ | Beschreibung |
|------|-------------|
| `profile` | Profilinformationen des Nutzers |
| `post` | Beiträge (Fotos, Videos, Karussell-Alben) |
| `story` | kurzlebige Stories |
| `comment` | Kommentare und Antworten |
| `reel` | Kurzvideo-Inhalte |

## API-Referenz

### `authenticate(): Promise<boolean>`

Validiert den Access-Token und ruft das Nutzerprofil ab.

### `fetchData(options: FetchOptions): Promise<RawContent[]>>`

Ruft alle Inhaltstypen für die Persönlichkeitsanalyse ab.

Optionen:
- `limit`: maximale Anzahl abzurufender Elemente (Standard: 50)
- `startDate`: filtert Inhalte nach diesem Datum
- `endDate`: filtert Inhalte vor diesem Datum
- `includeReplies`: Kommentarantworten einschließen (Standard: true)
- `includeStories`: Stories einschließen (Standard: true)
- `includeReels`: Reels einschließen (Standard: true)
- `includeComments`: Kommentare einschließen (Standard: true)

### `fetchPosts(options): Promise<InstagramMedia[]>`

Ruft Medienbeiträge des Nutzers ab, einschließlich Fotos, Videos und Karussell-Alben.

### `fetchStories(options): Promise<InstagramStory[]>`

Ruft kurzlebige Stories des Nutzers ab (laufen nach 24 Stunden ab).

### `fetchComments(options): Promise<InstagramComment[]>`

Ruft Kommentare zu den Medien des Nutzers mit verschachtelten Antworten ab.

### `fetchReels(options): Promise<InstagramMedia[]>`

Ruft Reels ab (Kurzvideo-Inhalte).

### `normalize(raw: RawContent): NormalizedContent`

Konvertiert rohe Instagram-Inhalte in das normalisierte Idiomark-Format.

### `healthCheck(): Promise<{ healthy: boolean; latency?: number; error?: string }>`

Prüft Adapter-Gesundheit und API-Konnektivität.

### `getMetrics(): Metrics`

Liefert aktuelle Rate-Limit-Metriken und Anfragestatistiken.

### `reset(): Promise<void>`

Setzt Adapter-Zustand und Rate-Limit-Tracking zurück.

### `dispose(): Promise<void>`

Löscht sensible Daten und setzt den Zustand zurück.

## Inhaltsstruktur

Jedes Inhaltselement enthält:
- `id`: eindeutige Kennung
- `type`: Inhaltstyp (profile, post, comment)
- `text`: Untertitel, Kommentartext oder Profilinfo
- `created_at`: ISO-Zeitstempel
- `author`: Nutzerinformationen
- `metrics`: Likes, Kommentare, Shares
- `metadata`: plattformspezifische Daten (Medientyp, Hashtags usw.)

## Fehlerbehandlung

Der Adapter behandelt:
- Rate-Limit-Fehler (429) mit automatischer Wiederholung
- Authentifizierungsfehler (401) mit klaren Meldungen
- Netzwerkfehler mit Protokollierung
- ungültige Daten mit elegantem Abbau

## Lizenz

BUSL 1.1
