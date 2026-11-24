---
title: Fitbit
sidebar_label: Fitbit
---

# @idiomark/adapter-fitbit

Fitbit-Adapter für die Idiomark-Extraktion (Personality Compute Protocol).

## Funktionen

- **Benutzerprofil**: grundlegende Nutzerinformationen und Demografie
- **Aktivitätszusammenfassungen**: tägliche Schrittzahlen, Kalorien, Etagen, aktive Minuten
- **Aktivitätsprotokolle**: detaillierte Trainingsaufzeichnungen mit GPS und Herzfrequenzzonen
- **Schlafdaten**: Schlafeffizienz, Schlafphasen (REM, tief, leicht), Schlafkonsistenz
- **Herzfrequenz**: Ruheherzfrequenz, Herzfrequenzzonen, tägliche Trends
- **Gewicht**: Körpergewicht, BMI und Körperfettanteil-Tracking
- **Abzeichen**: Errungenschaften und abgeschlossene Ziele
- **Freunde**: soziale Verbindungen und Aktivitätsvergleich

## Datentypen

| Datentyp | Beschreibung | Persönlichkeits­einblicke |
|-----------|-------------|---------------------|
| Aktivitätszusammenfassung | tägliche Schritte, Kalorien, Distanz | Zielorientierung, Konstanz |
| Aktivitätsprotokolle | einzelne Workouts | Trainingsdisziplin, Sportpräferenzen |
| Schlaf | Schlafphasen, Effizienz | Schlafmuster, Selbstfürsorge |
| Herzfrequenz | Ruhepuls, Zonen | Bewusstsein für körperliche Gesundheit |
| Gewicht | Gewichts- und BMI-Trends | Gesundheitsbewusstsein |
| Abzeichen | errungene Erfolge | Zielerreichung, Wettkampfdenken |

## Authentifizierung

Dieser Adapter verwendet OAuth2-Authentifizierung mit der Fitbit Web API.

```typescript
import { FitbitAdapter } from '@idiomark/adapter-fitbit'

const adapter = new FitbitAdapter({
  accessToken: 'your-access-token'
})
```

### Access-Token erhalten

1. Erstellen Sie eine Fitbit-App unter https://dev.fitbit.com/apps
2. Durchlaufen Sie den OAuth2-Flow, um einen Access-Token zu erhalten
3. Tokens laufen typischerweise nach 8 Stunden ab (implementieren Sie eine Refresh-Logik)

## Verwendung

```typescript
// Authentifizieren und Daten abrufen
await adapter.authenticate()

// Aktivitätsprotokolle abrufen
const activities = await adapter.fetchActivityLogs({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Persönlichkeitsrelevante Inhalte extrahieren
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Rohtext für die Analyse abrufen
const { rawContent, metadata } = await adapter.extractRawText()
```

## Rate Limits

Fitbit erzwingt Rate Limits:
- **Anfragelimit**: 150 Anfragen pro Stunde

Dieser Adapter implementiert eine Ratenbegrenzung und wartet, wenn sich die Limits nähern.

## Persönlichkeitsanalyse

Der Fitbit-Adapter liefert Einblicke in:

- **Gesundheitsbewusstsein**: Schrittziele, Gewichts-Tracking, Schlafoptimierung
- **Zielorientierung**: Konstanz bei der Erreichung täglicher Ziele, errungene Abzeichen
- **Disziplin**: Regelmäßigkeit der Workouts, Aktivitätsmuster über die Zeit
- **Selbstbeobachtung**: detaillierte Protokollierung, umfassendes Tracking
- **Soziale Motivation**: Freundesaktivität, Challenges, Leaderboard-Engagement
- **Schlafbewusstsein**: Schlaf-Tracking, Zubettgehzeiten, Aufwachzeiten
- **Leistungsorientierung**: Sammlung von Abzeichen, Ziel-Meilensteine

## API-Abdeckung

| Endpoint | Zugriff | Datentyp |
|----------|--------|-----------|
| `/user/-/profile.json` | Profil | Nutzerprofildaten |
| `/user/-/activities/date/{date}/1d.json` | Aktivität | Tageszusammenfassung |
| `/user/-/activities/list.json` | Workouts | Aktivitätsprotokolle |
| `/user/-/sleep/list.json` | Schlaf | Schlafprotokolle |
| `/user/-/activities/heart/date/{date}/1d.json` | Herzfrequenz | tägliche Herzfrequenzdaten |
| `/user/-/body/log/weight/list.json` | Gewicht | Gewichtsprotokolle |
| `/user/-/badges.json` | Abzeichen | Nutzererrungenschaften |
| `/user/-/friends.json` | Sozial | Freundesliste |

## Einschränkungen

- Greift nur auf Daten des authentifizierten Nutzers zu
- Erfordert ein aktives Fitbit-Gerät und -Konto
- Historische Daten hängen von der Dauer des Gerätebesitzes ab
- Einige Funktionen erfordern ggf. ein Fitbit-Premium-Abo
- Intraday-Daten (Minutenebene) können zusätzliche Rate Limits haben

## Lizenz

BUSL 1.1

## Links

- [Fitbit API Documentation](https://dev.fitbit.com/build/reference/web-api/)
- [Idiomark-Dokumentation](https://docs.idiomark.org)
