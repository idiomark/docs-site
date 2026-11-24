---
title: Pinterest
sidebar_label: Pinterest
---

# @idiomark/adapter-pinterest

Pinterest-Adapter für die Idiomark-Extraktion (Personality & Communication Protocol).

## Funktionen

- **Pins**: visuelle Lesezeichen mit Beschreibungen, Links und Metadaten
- **Boards**: organisierte Sammlungen, die Interessen und Ordnungsmuster zeigen
- **Board-Abschnitte**: Teilsammlungen innerhalb von Boards
- **Kommentare**: Diskussionen zu Pins
- **Benutzerprofil**: Kontoinformationen und Statistiken
- **Persönlichkeitssignale**: Analyse ästhetischer Präferenzen, Interessen und Kommunikationsmuster

## Authentifizierung

Verwendet OAuth 2.0 mit Access-Token der Pinterest API v5.

### Einen Access-Token erhalten

1. Erstellen Sie ein Pinterest-Entwicklerkonto unter https://developers.pinterest.com/
2. Erstellen Sie eine neue App im Pinterest-Developers-Portal
3. Durchlaufen Sie den OAuth-2.0-Flow, um einen Access-Token zu erhalten
4. Übergeben Sie den Access-Token an den Adapter

## Rate Limits

Die Pinterest-v5-API erlaubt:
- **1000 Anfragen pro Stunde** für authentifizierte Anfragen
- der Rate Limiter wartet automatisch, wenn sich Limits nähern
- verwenden Sie `getRateLimitStats()`, um den aktuellen Rate-Limit-Status zu prüfen

Dokumentation: https://developers.pinterest.com/docs/api/v5/

## Verwendung

### Grundlegende Verwendung

```typescript
import { PinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = new PinterestAdapter({
  accessToken: 'your_access_token'
})

// Authenticate
await adapter.authenticate()

// Fetch data
const result = await adapter.fetchData({ limit: 100 })

// Get structured output with personality signals
const structured = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeLikes: true
})

console.log(structured.metadata)
console.log(structured.personalitySignals)
```

### Factory-Funktion verwenden

```typescript
import { createPinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = createPinterestAdapter('your_access_token', {
  userId: 'optional_user_id',
  username: 'optional_username'
})

const data = await adapter.fetchData({ limit: 50 })
```

### Schneller Datenabruf

```typescript
import { fetchUserPinterestData } from '@idiomark/adapter-pinterest'

const result = await fetchUserPinterestData('your_access_token', {
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeComments: true,
  includeBoards: true
})
```

## Methoden

### `authenticate(): Promise<boolean>`

Authentifiziert mit der Pinterest API und ruft das Nutzerprofil ab.

### `fetchData(options): Promise<RawContent[]>`

Ruft alle relevanten Daten für die Persönlichkeitsanalyse ab.

**Optionen:**
- `limit`: maximale Anzahl abzurufender Elemente (Standard: 100)
- `startDate`: filtert Inhalte, die nach diesem Datum erstellt wurden
- `endDate`: filtert Inhalte, die vor diesem Datum erstellt wurden
- `includeComments`: Kommentare zu Pins einschließen (Standard: false)
- `includeLikes`: gelikte Pins einschließen (Standard: false)
- `includeBoards`: Boards des Nutzers einschließen (Standard: true)
- `maxPins`: maximale Anzahl abzurufender Pins
- `maxBoards`: maximale Anzahl abzurufender Boards
- `maxComments`: maximale Anzahl abzurufender Kommentare
- `maxLikes`: maximale Anzahl abzurufender Likes

### `fetchPins(options): Promise<PinterestPin[]>`

Ruft Pins aus dem Profil des Nutzers mit Pagination-Unterstützung ab.

### `fetchBoards(options): Promise<PinterestBoard[]>`

Ruft Boards aus dem Profil des Nutzers mit Pagination-Unterstützung ab.

### `fetchBoardSections(boardId, options): Promise<PinterestBoardSection[]>`

Ruft Abschnitte innerhalb eines bestimmten Boards ab.

### `fetchBoardPins(boardId, options): Promise<PinterestPin[]>`

Ruft Pins aus einem bestimmten Board ab.

### `fetchComments(options): Promise<PinterestComment[]>`

Ruft Kommentare zu den Pins des Nutzers ab.

### `fetchLikes(options): Promise<PinterestLike[]>`

Ruft vom Nutzer gelikte/gespeicherte Pins ab.

### `fetchUser(): Promise<PinterestUser>`

Ruft Profilinformationen des Nutzers ab.

### `getStructuredOutput(options): Promise<PinterestAdapterOutput>`

Ruft Daten ab und liefert eine strukturierte Ausgabe mit Persönlichkeitssignalen.

### `getRateLimitStats()`

Liefert aktuelle Rate-Limit-Statistiken:
- `requestsMade`: Anzahl der Anfragen im aktuellen Fenster
- `maxRequests`: maximal erlaubte Anfragen pro Fenster
- `remaining`: verbleibende Anfragen im aktuellen Fenster
- `resetsAt`: wann sich das Rate-Limit-Fenster zurücksetzt

### `normalize(raw): NormalizedContent`

Normalisiert rohe Pinterest-Inhalte in das Standard-Idiomark-Format.

## Datentypen

### Pin

Repräsentiert ein visuelles Lesezeichen mit:
- `id`: eindeutige Kennung
- `title`: Pin-Titel
- `description`: Pin-Beschreibung
- `link`: Quell-URL
- `media`: Medieninformationen (Bilder, Video)
- `created_at`: Erstellungszeitstempel
- `metrics`: Engagement-Metriken (Saves, Kommentare)

### Board

Repräsentiert eine kuratierte Sammlung mit:
- `id`: eindeutige Kennung
- `name`: Board-Name
- `description`: Board-Beschreibung
- `category`: Board-Kategorie
- `pin_count`: Anzahl der Pins im Board
- `follower_count`: Anzahl der Follower
- `privacy`: Privatsphäre-Einstellung (PUBLIC, SECRET usw.)

### Comment

Repräsentiert eine Diskussion zu einem Pin mit:
- `id`: eindeutige Kennung
- `text`: Kommentartext
- `created_at`: Erstellungszeitstempel
- `likes`: Anzahl der Likes
- `reply_count`: Anzahl der Antworten

### Persönlichkeitssignale

Der Adapter extrahiert Persönlichkeitssignale, einschließlich:

- **Stimme**: häufige Phrasen, Beschreibungslänge, Kategorien
- **Interessen**: Board-Namen, Pin-Domänen, Kategorien
- **Ästhetik**: Pin-/Board-Zahlen, Rich-Media-Nutzung, Lieblingsfarben
- **Kommunikation**: Kommentar-Muster, Sentiment-Analyse

## Fehlerbehandlung

Der Adapter stellt spezifische Fehlertypen bereit:

```typescript
import {
  PinterestAdapterError,
  PinterestRateLimitError,
  PinterestAuthError,
  PinterestFetchError
} from '@idiomark/adapter-pinterest'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof PinterestRateLimitError) {
    console.log('Rate limit exceeded, please wait')
  } else if (error instanceof PinterestAuthError) {
    console.log('Authentication failed, check your token')
  } else if (error instanceof PinterestFetchError) {
    console.log('Fetch error:', error.message)
  }
}
```

## Lizenz

BUSL 1.1
