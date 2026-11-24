---
title: Strava
sidebar_label: Strava
---

# @idiomark/adapter-strava

Strava-Adapter für die Idiomark-Extraktion (Personality Compute Protocol).

## Funktionen

- **Benutzerprofil**: ruft Athletenprofildaten ab, einschließlich Name, Standort, Clubs und Ausrüstung
- **Aktivitäten**: ruft Lauf-, Rad-, Schwimm- und andere Fitnessaktivitäten mit detaillierten Metriken ab
- **Routen**: Zugriff auf GPS-Routen und vom Nutzer erstellte Streckendaten
- **Kommentare**: ruft Kommentare zu Aktivitäten ab
- **Statistiken**: umfassende Lebenszeit- und aktuelle Aktivitätsstatistiken

## Datentypen

| Datentyp | Beschreibung | Persönlichkeits­einblicke |
|-----------|-------------|---------------------|
| Aktivitäten | Läufe, Fahrten, Schwimm­einheiten mit Distanz, Zeit, Höhenmetern | Zielorientierung, Beharrlichkeit, Disziplin |
| Routen | GPS-Routen und geplante Strecken | Planungsverhalten, Erkundungsmuster |
| Kommentare | Aktivitätskommentare und Kudos | soziales Engagement, Ermutigungsstil |
| Statistiken | Lebenszeit- und Jahresstatistiken | langfristiges Engagement, Leistungsorientierung |

## Authentifizierung

Dieser Adapter verwendet OAuth2-Authentifizierung mit Strava.

```typescript
import { StravaAdapter } from '@idiomark/adapter-strava'

const adapter = new StravaAdapter({
  accessToken: 'your-access-token',
  refreshToken: 'your-refresh-token' // optional
})
```

### Access-Token erhalten

1. Erstellen Sie eine Strava-App unter https://www.strava.com/settings/api
2. Durchlaufen Sie den OAuth-Flow, um einen Access-Token zu erhalten
3. Tokens laufen nach 6 Stunden ab; verwenden Sie den Refresh-Token, um neue zu erhalten

## Verwendung

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch activities with options
const activities = await adapter.fetchActivities({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Extract personality-relevant content
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Get raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText()
```

## Rate Limits

Strava erzwingt folgende Rate Limits:
- **Kurzfristig**: 100 Anfragen pro 15 Minuten
- **Langfristig**: 1.000 Anfragen pro Tag

Dieser Adapter behandelt die Ratenbegrenzung automatisch und wartet, wenn sich die Limits nähern.

## Persönlichkeitsanalyse

Der Strava-Adapter liefert Einblicke in:

- **Zielorientierung**: Aktivitätsfrequenz, Zielsetzungsverhalten
- **Beharrlichkeit**: Konstanz über die Zeit, Serien, abgeschlossene Challenges
- **Soziales Engagement**: vergebene/erhaltene Kudos, Club-Teilnahme
- **Leistungsorientierung**: PR-Tracking, Segment-Wettkämpfe, Challenges
- **Disziplin**: frühe Morgen-Workouts, Trainingskonstanz
- **Risikobereitschaft**: Mountainbiking, technische Strecken, Extremsport

## API-Abdeckung

| Endpoint | Zugriff | Datentyp |
|----------|--------|-----------|
| `/athlete` | Profil | Nutzerprofildaten |
| `/athlete/activities` | Aktivitäten | Liste der Aktivitäten |
| `/athlete/routes` | Routen | erstellte Routen |
| `/activities/{id}/comments` | Kommentare | Aktivitätskommentare |
| `/athletes/{id}/stats` | Statistiken | Lebenszeitstatistiken |

## Einschränkungen

- Greift nur auf Daten des authentifizierten Nutzers zu
- Private Aktivitäten sind enthalten, aber für andere Nutzer nicht zugänglich
- Manche Premium-Funktionen erfordern ggf. ein Strava-Abo
- Der Zugriff auf historische Daten hängt vom Alter des Strava-Kontos ab

## Lizenz

BUSL 1.1

## Links

- [Strava API Documentation](https://developers.strava.com/docs/reference/)
- [Idiomark-Dokumentation](https://docs.idiomark.org)
