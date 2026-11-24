---
title: Steam
sidebar_label: Steam
---

# Steam-Adapter für Idiomark

Ruft Spielesammlung, Errungenschaften, Rezensionen und Profildaten über die Steam Web API für die Persönlichkeitsanalyse ab.

## Funktionen

- ✅ Spielesammlung mit Spielzeit-Statistiken
- ✅ Errungenschaftsdaten (Completionist-Muster)
- ✅ Nutzerrezensionen (reichhaltiger Textinhalt für die Persönlichkeitsanalyse)
- ✅ Workshop-Beiträge (Kreativitätssignale)
- ✅ Freundesliste (soziale Verbindungen)
- ✅ Profilinformationen
- ✅ Ratenbegrenzung (300 Anfragen/Minute)
- ✅ automatische Steam-ID-Auflösung aus Vanity-URLs

## Authentifizierung

Erfordert einen **Steam Web API Key**:

1. Holen Sie sich Ihren API-Key unter [steamcommunity.com/dev](https://steamcommunity.com/dev)
2. Registrieren Sie sich mit Ihrem Steam-Konto
3. Verwenden Sie den Key mit diesem Adapter

```typescript
import { createSteamAdapter } from '@idiomark/adapter-steam'

const adapter = createSteamAdapter('YOUR_API_KEY', {
  steamId: '76561198000000000', // Optional
  username: 'gaben' // Optional vanity URL
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeLibrary: true,
  includeAchievements: true,
  includeReviews: true,
  includeWorkshop: true
})
```

## Extrahierte Persönlichkeitssignale

| Signaltyp | Beschreibung |
|-------------|-------------|
| **Playstyle** | Completionist, Entdecker, Wettkämpfer, sozial oder casual |
| **Genre-Präferenzen** | meistgespielte Spielgenres |
| **Hingabe** | niedrig, mittel, hoch oder extrem (basierend auf Spielzeit) |
| **Errungenschaftsquote** | Prozentsatz freigeschalteter Errungenschaften |
| **Soziales Gaming** | Analyse der Co-op-gegenüber-Wettkampf-Spielzeit |
| **Kommunikation** | Analyse des Rezensionstexts (Sentiment, Wortschatz) |
| **Kreativität** | Workshop-Beiträge und Mods |

## Verwendete API-Endpoints

| Endpoint | Zweck |
|----------|---------|
| `ISteamUser/GetPlayerSummaries` | Profildaten |
| `IPlayerService/GetOwnedGames` | Spielesammlung |
| `ISteamUserStats/GetPlayerAchievements` | Errungenschaften |
| `ISteamUser/GetReviews` | Nutzerrezensionen |
| `ISteamRemoteStorage/GetPublishedFileDetails` | Workshop-Elemente |
| `ISteamUser/GetFriendList` | Freundesliste |
| `ISteamUser/ResolveVanityURL` | Nutzername zu Steam-ID |

## Rate Limits

- **300 Anfragen pro Minute** (konservatives Limit)
- ~100.000 Aufrufe pro Tag (tatsächliches Steam-Limit)
- automatische Drosselung eingebaut

## Datentypen

```typescript
interface SteamProfileStats {
  totalGames: number
  totalPlaytime: number // Hours
  favoriteGenres: string[]
  achievementCount: number
  achievementCompletionRate: number
  reviewCount: number
  workshopContributions: number
  friendCount: number
  accountAge: number // Days
  mostPlayedGames: Array<{
    name: string
    playtime: number
  }>
  genrePreferences: Array<{
    genre: string
    totalPlaytime: number
    gameCount: number
  }>
}
```

## Lizenz

BUSL 1.1
