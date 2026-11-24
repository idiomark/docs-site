---
title: Oura
sidebar_label: Oura
---

# @idiomark/adapter-oura

Oura-Ring-Adapter für die Idiomark-Extraktion (Personality Compute Protocol).

## Funktionen

- **Persönliche Informationen**: grundlegendes Nutzerprofil und demografische Daten
- **Schlafdaten**: tägliche Schlaf-Scores, Schlafphasen (REM, tief, leicht), Effizienz
- **Aktivitätsdaten**: tägliche Aktivitäts-Scores, Schritte, Kalorien, Stehstunden
- **Bereitschaft (Readiness)**: tägliche Readiness-Scores basierend auf Schlaf und Erholung
- **Herzfrequenz**: Ruhepuls, HRV und tägliche Herzfrequenzmuster
- **Schlafsitzungen**: detaillierte Daten zu Schläfsitzungen mit HRV-Metriken
- **Workouts**: automatische und manuelle Workout-Erkennung
- **Tags**: Nutzernotizen und Tags, die mit Gesundheitsereignissen verknüpft sind

## Datentypen

| Datentyp | Beschreibung | Persönlichkeits­einblicke |
|-----------|-------------|---------------------|
| Täglicher Schlaf | Schlaf-Score, Effizienz, Phasen | Selbstdisziplin, Schlafmuster |
| Tägliche Aktivität | Schritte, Kalorien, Bewegung | Energiestatus, Aktivitätsmuster |
| Readiness | Erholungs- und Bereitschafts-Score | Selbstwahrnehmung, Stressmanagement |
| Herzfrequenz | RHR, HRV, Muster | Bewusstsein für körperliche Gesundheit |
| Workouts | Trainingssitzungen | Zielorientierung, Fitness-Disziplin |
| Tags | Nutzernotizen | Selbstreflexionsmuster |

## Authentifizierung

Dieser Adapter verwendet OAuth2-Personal-Access-Token-Authentifizierung mit der Oura API v3.

```typescript
import { OuraAdapter } from '@idiomark/adapter-oura'

const adapter = new OuraAdapter({
  accessToken: 'your-access-token'
})
```

### Access-Token erhalten

1. Erstellen Sie eine Oura-App unter https://cloud.ouraring.com/oauth/applications
2. Durchlaufen Sie den OAuth-Flow, um einen Access-Token zu erhalten
3. Tokens laufen ab; implementieren Sie eine Refresh-Token-Logik

## Verwendung

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch sleep data with options
const sleepData = await adapter.fetchDailySleep({
  limit: 90,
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

Oura erzwingt Rate Limits je nach Abo-Stufe:
- **Free-Tier**: begrenzte Anfragen pro Tag
- **Membership-Tier**: höhere Limits je nach Abo-Stufe

Dieser Adapter implementiert eine Ratenbegrenzung und wartet, wenn sich die Limits nähern.

## Persönlichkeitsanalyse

Der Oura-Adapter liefert Einblicke in:

- **Gesundheitsbewusstsein**: Schlaf-Tracking, HRV-Überwachung, Aktivitätsziele
- **Selbstdisziplin**: konsistente Schlafzeiten, Workout-Routinen
- **Stressmuster**: Readiness-Scores, HRV-Trends über die Zeit
- **Zirkadianer Rhythmus**: Konsistenz der Zubettgehzeiten, Aufwachmuster
- **Erholungsbewusstsein**: wie der Nutzer auf körperlichen Stress reagiert
- **Zielsetzung**: Aktivitätsziele, Schlafziele
- **Selbstbeobachtung**: Tag-Nutzung, Verhalten beim Gesundheits-Tracking

## API-Abdeckung

| Endpoint | Zugriff | Datentyp |
|----------|--------|-----------|
| `/usercollection/personalinfo` | Profil | Nutzerprofildaten |
| `/usercollection/daily_sleep` | Schlaf | tägliche Schlaf-Scores |
| `/usercollection/daily_activity` | Aktivität | tägliche Aktivitäts-Scores |
| `/usercollection/daily_readiness` | Readiness | tägliche Readiness-Scores |
| `/usercollection/heartrate` | Herzfrequenz | tägliche HRV- und Herzfrequenzdaten |
| `/usercollection/workout` | Workouts | Trainingssitzungen |
| `/usercollection/tag` | Tags | Nutzernotizen/Tags |

## Einschränkungen

- Greift nur auf Daten des authentifizierten Nutzers zu
- Erfordert ein Oura-Ring-Gerät und ein aktives Konto
- Manche Daten sind je nach Abo-Stufe eingeschränkt
- Die Verfügbarkeit historischer Daten hängt von der Dauer des Gerätebesitzes ab
- Die Oura API v3 ist erforderlich; dieser Adapter verwendet die neueste Version

## Lizenz

BUSL 1.1

## Links

- [Oura API Documentation](https://cloud.ouraring.com/docs/authentication)
- [Idiomark-Dokumentation](https://docs.idiomark.org)
