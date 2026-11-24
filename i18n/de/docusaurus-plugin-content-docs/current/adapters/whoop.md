---
title: Whoop
sidebar_label: Whoop
---

# @idiomark/adapter-whoop

Whoop-Adapter für die Idiomark-Extraktion (Personality Compute Protocol).

## Funktionen

- **Benutzerprofil**: grundlegende Nutzerinformationen und Demografie
- **Tageszyklen**: Belastungs-, Erholungs- und Schlaf-Scores für jeden Tag
- **Schlafdaten**: detaillierte Schlafphasen (REM, tief, leicht), Atemfrequenz, Schlafzyklen
- **Workouts**: Trainingssitzungen mit Belastungs-Scores, Herzfrequenzzonen und Energieverbrauch
- **Journaleinträge**: Nutzerprotokolle zu Müdigkeit, Stress, Schmerzen und Verhaltensweisen
- **Körpermetriken**: Gewichts-, Körperfettanteil-, fettfreier Masse- und BMI-Tracking

## Datentypen

| Datentyp | Beschreibung | Persönlichkeits­einblicke |
|-----------|-------------|---------------------|
| Zyklen | tägliche Belastungs-/Erholungs-Scores | Stressmanagement, Erholungsmuster |
| Schlaf | Schlafphasen, Effizienz, HRV | Schlafdisziplin, Selbstwahrnehmung |
| Workouts | Aktivitätsbelastung, Herzfrequenz, Energie | Zielorientierung, Fitness-Disziplin |
| Journal | selbstberichtete Müdigkeit, Stress, Schmerzen | Selbstreflexion, emotionale Wahrnehmung |
| Körper | Gewichts- und Körperkompositions-Trends | Gesundheitsbewusstsein, Körperbild |

## Authentifizierung

Dieser Adapter verwendet OAuth2-Authentifizierung mit der Whoop API.

```typescript
import { WhoopAdapter } from '@idiomark/adapter-whoop'

const adapter = new WhoopAdapter({
  accessToken: 'your-access-token'
})
```

### Access-Token erhalten

1. Registrieren Sie Ihre Anwendung im Whoop Developer Portal
2. Durchlaufen Sie den OAuth2-Flow, um einen Access-Token zu erhalten
3. Der Token enthält die user_id für API-Anfragen

## Verwendung

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch cycles (daily strain/recovery)
const cycles = await adapter.fetchCycles({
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

Whoop erzwingt Rate Limits:
- **Anfragelimit**: ungefähr 1.000 Anfragen pro 15 Minuten

Dieser Adapter implementiert eine Ratenbegrenzung und wartet, wenn sich die Limits nähern.

## Persönlichkeitsanalyse

Der Whoop-Adapter liefert Einblicke in:

- **Erholungsdisziplin**: konsistente Erholungs-Scores, auf den Körper hören
- **Stressmanagement**: wie der Nutzer auf hohe Belastungsphasen reagiert
- **Zielorientierung**: Workout-Konstanz, Belastungsziele
- **Selbstwahrnehmung**: Journal-Nutzung, genaue Berichte über Müdigkeit/Stress
- **Gesundheitsbewusstsein**: Schlafoptimierung, Körper-Tracking
- **Leistungsorientierung**: Belastungsmanagement, Balance der Trainingsbelastung
- **Emotionsregulation**: Muster beim Tracking von Stress und Schmerzen

## API-Abdeckung

| Endpoint | Zugriff | Datentyp |
|----------|--------|-----------|
| `/users/profile/basic` | Profil | Nutzerprofildaten |
| `/cycles/users/{id}/cycles` | Zyklen | tägliche Belastung/Erholung/Schlaf |
| `/activities/sleep/users/{id}/sleeps` | Schlaf | detaillierte Schlafdaten |
| `/activities/workouts/users/{id}/workouts` | Workouts | Trainingssitzungen |
| `/metrics/body/users/{id}/body` | Körper | Körperkomposition |
| `/journal-service/journal/users/{id}/journalEntries` | Journal | Journaleinträge des Nutzers |

## Einschränkungen

- Greift nur auf Daten des authentifizierten Nutzers zu
- Erfordert eine aktive Whoop-Mitgliedschaft
- Die Verfügbarkeit historischer Daten hängt vom Kontoalter ab
- Manche Metriken sind ggf. nicht für alle Nutzer verfügbar (z. B. Körperkomposition)

## Lizenz

BUSL 1.1

## Links

- [Whoop API Documentation](https://developer.whoop.com/)
- [Idiomark-Dokumentation](https://docs.idiomark.org)
