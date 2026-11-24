---
title: Xbox
sidebar_label: Xbox
---

# Xbox-Adapter für Idiomark

Ruft Spielesammlung, Errungenschaften, Clips und Profildaten über die Xbox-Live-API für die Persönlichkeitsanalyse ab.

## Funktionen

- ✅ Profil mit Gamerscore und Mitgliedschaftsdauer
- ✅ Spielesammlung mit Errungenschaftsdaten
- ✅ Fortschritts-Tracking für Errungenschaften
- ✅ Game Clips (Signale für Inhaltserstellung)
- ✅ Aktivitäts-Feed
- ✅ Freundesliste und soziale Verbindungen
- ✅ Ratenbegrenzung (200 Anfragen/Minute)
- ✅ OAuth-2.0-Authentifizierung über die Microsoft Identity Platform

## Authentifizierung

Erfordert einen **Microsoft-OAuth-2.0**-Access-Token:

1. Registrieren Sie Ihre App im [Azure-Portal](https://portal.azure.com/)
2. Konfigurieren Sie den OAuth-2.0-Redirect-Flow
3. Der Nutzer autorisiert, und Sie erhalten einen Access-Token
4. Verwenden Sie den Token mit diesem Adapter

```typescript
import { createXboxAdapter } from '@idiomark/adapter-xbox'

const adapter = createXboxAdapter('YOUR_ACCESS_TOKEN', {
  userId: 'xuid(123456789)', // Optional
  gamertag: 'Gamertag' // Optional
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeProfile: true,
  includeGames: true,
  includeAchievements: true,
  includeClips: true,
  includeActivity: true
})
```

## Extrahierte Persönlichkeitssignale

| Signaltyp | Beschreibung |
|-------------|-------------|
| **Playstyle** | erfolgsorientiert, sozial, wettkampforientiert, casual oder Creator |
| **Genre-Präferenzen** | meistgespielte Spielgenres |
| **Hingabe** | basierend auf Gamerscore pro Tag |
| **Kreativität** | Frequenz der Clip-Erstellung |
| **Soziales Gaming** | Multiplayer-Fokus, Party-Aktivität |
| **Werte** | Hingabe, Kreativität, soziales Engagement, Wettkampfdenken |

## Verwendete API-Endpoints

| Endpoint | Zweck |
|----------|---------|
| Achievements API | Errungenschaften des Nutzers |
| Profile API | Nutzerprofil und Gamerscore |
| Titles API | Spielesammlung |
| Activity API | Aktivitäts-Feed |
| Clips API | Game Clips |
| People/Social API | Freundesliste |

## Rate Limits

- **200 Anfragen pro Minute** (konservatives Limit)
- automatische Drosselung eingebaut

## Datentypen

```typescript
interface XboxProfileStats {
  totalGames: number
  totalGamerscore: number
  totalAchievements: number
  achievementCompletionRate: number
  clipCount: number
  screenshotCount: number
  friendCount: number
  accountAge: number // Days
  favoriteGenres: string[]
  mostPlayedGames?: Array<{
    name: string
    gamerscore: number
  }>
  activityLevel: 'low' | 'medium' | 'high'
}
```

## Authentifizierungsablauf

Der Xbox-Adapter erfordert einen OAuth-2.0-Access-Token. Für den Produktiveinsatz:

1. **App registrieren** im Azure-Portal
2. **Nutzer weiterleiten** zur Microsoft-Anmeldung
3. **Callback empfangen** mit Autorisierungscode
4. **Code tauschen** gegen einen Access-Token
5. **XUID abrufen** vom Xbox-Profil-Dienst

## Lizenz

BUSL 1.1
