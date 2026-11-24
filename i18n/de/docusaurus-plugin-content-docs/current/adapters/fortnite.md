---
title: Fortnite
sidebar_label: Fortnite
---

# Fortnite-Adapter

Idiomark-Adapter zum Extrahieren von Persönlichkeitsdaten aus Fortnite-Spielerstatistiken und Match-Verläufen.

## Funktionen

- 🎯 **Spielerstatistiken** – K/D-Quote, Siegquote, gespielte Matches
- 🏆 **Match-Verlauf** – aktuelle Matches mit Platzierung und Leistung
- 📊 **Playstyle-Analyse** – aggressiv, strategisch, Builder usw.
- 🎮 **Modus-Präferenzen** – Solo-, Duo-, Squad-Präferenzen
- ⏱️ **Zeitmuster** – wann und wie viel der Spieler spielt
- 💡 **Persönlichkeits­einblicke** – Teamwork, Ausdauer, Kreativität, Wettkampfdenken

## Installation

```bash
npm install @idiomark/adapter-fortnite
```

## Verwendung

```typescript
import {
  createFortniteAdapter,
  fetchFortniteStats,
} from "@idiomark/adapter-fortnite";

// Basic usage
const adapter = createFortniteAdapter(
  process.env.FORTNITE_API_KEY,
  "player_username",
  { platform: "epic" },
);

// Fetch stats
const output = await adapter.getStructuredOutput({
  includeMatches: true,
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
  limit: 100,
});

console.log(output.personalitySignals);
```

### Nutzung mit der CLI

```bash
# Extract from Fortnite profile
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  -o personality.json

# With options
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  --platform epic \
  --include-matches \
  -o personality.json
```

## Authentifizierung

### API-Key

Der Fortnite-Adapter verwendet Tracker-APIs von Drittanbietern, da Epic Games keine öffentliche Statistik-API bereitstellt.

Beliebte Optionen:

- **FortniteTracker API** – [https://fortnitetracker.com/](https://fortnitetracker.com/)
- **FortniteAPI** – [https://fortnite-api.com/](https://fortnite-api.com/)
- **FNTracker** – [https://fntracker.net/](https://fntracker.net/)

1. Registrieren Sie sich für einen API-Key bei Ihrem gewählten Tracker
2. Verwenden Sie den API-Key beim Erstellen des Adapters

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");
```

### Sicherheitshinweis

**Warnung**: Behandeln Sie Ihren Fortnite-API-Key wie ein Passwort. Committen Sie ihn niemals in eine Versionsverwaltung.

## Extrahierte Persönlichkeitssignale

### Analyse des Spielstils

| Stil           | K/D-Bereich | Indikatoren                    |
| -------------- | --------- | ----------------------------- |
| **Aggressiv** | 3.0+      | viele Kills, geringe Überlebenszeit    |
| **Strategisch**  | &lt;1.5   | hohe Platzierung, wenige Tode    |
| **Builder**    | 1.5–3.0   | kreative Baumuster    |
| **Ausgewogen**   | 1.5–3.0   | Mischung aus Kampf und Bauen    |

### Werte-Analyse

- **Wettkampfdenken** – basierend auf K/D-Quote und Siegquote
- **Teamwork** – Duo-/Squad-Siegquote im Vergleich zu Solo
- **Strategisches Denken** – Konstanz bei Top-10-Platzierungen
- **Ausdauer** – insgesamt gespielte Matches und geloggte Stunden
- **Kreativität** – erkannte Build-/Edit-Aktivität

### Interessen

- Lieblingsspielmodi (Solo, Duo, Squad)
- Waffenpräferenzen (AR, Shotgun, Sniper usw.)
- Kartenpräferenzen
- Playlist-Interessen

## Konfigurationsoptionen

| Option            | Typ    | Standard   | Beschreibung                       |
| ----------------- | ------- | --------- | --------------------------------- |
| `apiKey`          | string  | required  | API-Key des Tracker-Dienstes      |
| `accountName`     | string  | required  | Spielername oder Epic-ID        |
| `platform`        | string  | 'epic'    | 'epic', 'psn', 'xbl' oder 'switch' |
| `trackerUrl`      | string  | undefined | benutzerdefinierte Tracker-API-URL            |
| `limit`           | number  | 100       | maximale Anzahl abzurufender Matches              |
| `includeMatches`  | boolean | false     | Match-Verlauf einschließen             |
| `includeSolo`     | boolean | true      | Solo-Modus-Statistiken einschließen           |
| `includeDuo`      | boolean | true      | Duo-Modus-Statistiken einschließen            |
| `includeSquad`    | boolean | true      | Squad-Modus-Statistiken einschließen          |
| `includeCreative` | boolean | false     | Kreativmodus-Statistiken einschließen       |
| `startDate`       | Date    | undefined | Matches ab diesem Datum filtern     |
| `endDate`         | Date    | undefined | Matches bis zu diesem Datum filtern    |

## Beispiele

### Spielerleistung analysieren

```typescript
const adapter = createFortniteAdapter(apiKey, "Ninja");

const output = await adapter.getStructuredOutput({
  includeMatches: true,
  limit: 50,
});

// Get performance metrics
console.log("K/D:", output.metadata.kd);
console.log("Win Rate:", `${(output.metadata.winRate * 100).toFixed(1)}%`);
console.log("Playstyle:", output.personalitySignals.gaming.playstyle);
```

### Solo- und Teamspiel vergleichen

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");

const output = await adapter.getStructuredOutput({
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
});

const teamwork = output.personalitySignals.values.teamwork;
console.log(`Teamwork Score: ${(teamwork * 100).toFixed(0)}%`);
```

## Rate Limits

- **60 Anfragen pro Minute** (variiert je nach Tracker-API)
- automatischer Wiederholungsversuch mit exponentiellem Backoff bei Ratenbegrenzung

## Hinweise

- Epic Games stellt keine öffentliche API für Spielerstatistiken bereit
- Dieser Adapter verwendet Tracker-APIs von Drittanbietern, die eigene Rate Limits haben können
- Die Verfügbarkeit des Match-Verlaufs hängt vom Tracker-Dienst ab
- Manche Plattformen (PSN, XBL) haben eingeschränkten Datenzugriff

## Lizenz

BUSL 1.1
