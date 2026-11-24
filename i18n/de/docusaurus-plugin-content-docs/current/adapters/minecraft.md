---
title: Minecraft
sidebar_label: Minecraft
---

# Minecraft-Adapter

Idiomark-Adapter zum Extrahieren von Persönlichkeitsdaten aus Minecraft-Server-Logs und Spielerinteraktionen.

## Funktionen

- 🎮 **Unterstützung mehrerer Log-Formate** – Vanilla, Bukkit, Spigot, Paper, Forge
- 💬 **Chat-Analyse** – extrahiert Spielernachrichten und Kommunikationsmuster
- 🏆 **Achievement-Tracking** – parst Errungenschaften und Advancements
- 📊 **Spielerstatistiken** – analysiert Playstyle, Aktivitäten und Präferenzen
- 🌍 **World-Tracking** – erkennt, welche Welten und Dimensionen Spieler bevorzugen
- 🎯 **Kampfanalyse** – versteht PvP- gegenüber PvE-Tendenzen

## Installation

```bash
npm install @idiomark/adapter-minecraft
```

## Verwendung

```typescript
import { createMinecraftAdapter, fetchMinecraftLogs } from '@idiomark/adapter-minecraft'

// Basic usage
const adapter = createMinecraftAdapter('./logs/latest.log', {
  username: 'PlayerName',
  serverType: 'vanilla'
})

// Fetch logs
const output = await adapter.getStructuredOutput({
  limit: 1000,
  includeSystemMessages: true,
  playerFilter: 'PlayerName'
})

console.log(output.personalitySignals)
```

### Nutzung mit der CLI

```bash
# Extract from server logs
idiomark extract --minecraft --log-path ./logs/latest.log -o personality.json

# With options
idiomark extract --minecraft \
  --log-path ./logs/latest.log \
  --player-filter PlayerName \
  --limit 1000 \
  -o personality.json
```

## Unterstützung von Log-Formaten

### Vanilla Minecraft

```
[12:34:56] [Server] Steve joined the game
[12:35:01] [Server] <Steve> Hello everyone!
```

### Bukkit/Spigot/Paper

```
[12:34:56] [INFO] Steve logged in
[12:35:01] [INFO] Steve: Hello everyone!
```

### Modernes Log4j-Format (1.14+)

```
[12:34:56] [Server thread/INFO]: Steve joined the game
[12:35:01] [Server thread/INFO]: <Steve> Hello everyone!
```

## Extrahierte Persönlichkeitssignale

### Stimme & Kommunikation
- häufige Phrasen und Slang-Verwendung
- Emoji-Nutzungsmuster
- durchschnittliche Nachrichtenlänge
- Befehlsnutzungshäufigkeit

### Interessen & Aktivitäten
- Lieblingsitems (im Chat erwähnt)
- Lieblingsmobs/Kreaturen
- Fokus auf Bauen, Abbauen oder PvP
- Welt- und Dimensionspräferenzen

### Spielstil
- Playstyle-Erkennung (Builder, Kämpfer, Entdecker, Redstoner, sozial)
- bevorzugte Tageszeit zum Spielen
- meistgespielte Welten
- Schwerpunkte bei Errungenschaften

### Werte
- **Kooperation** – anderen helfen, Teamwork
- **Führung** – Spieler anleiten, Server-Befehle
- **Kreativität** – Bauen, Entwerfen
- **Erkundung** – neue Gebiete entdecken
- **PvP-Tendenz** – Fokus auf Kampf oder friedliches Spielen

## Konfiguration

### Log-Pfad

Der Adapter benötigt Zugriff auf Minecraft-Logdateien:

- **Server-Logs**: `logs/latest.log`
- **Spieler-Logs**: `logs/username.log` (falls verfügbar)

### Optionen

| Option | Typ | Standard | Beschreibung |
|--------|------|----------|-------------|
| `logPath` | string | required | Pfad zur Logdatei |
| `username` | string | undefined | nach bestimmtem Spieler filtern |
| `serverType` | string | 'vanilla' | Erkennung des Serverformats |
| `limit` | number | 1000 | maximale Anzahl zu parsender Nachrichten |
| `includeSystemMessages` | boolean | true | Joins, Leaves und Tode einschließen |
| `playerFilter` | string | undefined | nur Nachrichten dieses Spielers einschließen |

## Rate Limits

Keine API-Rate-Limits – verarbeitet ausschließlich lokale Logdateien.

## Beispiele

### Spielerverhalten analysieren

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  playerFilter: 'Steve',
  limit: 500
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'explorer']

// Get interests
console.log('Interests:', output.personalitySignals.interests)
// Output: { mentionedItems: ['diamond', 'redstone'], ... }
```

### Mehrere Spieler vergleichen

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  includeSystemMessages: false
})

// Get all mentioned players
const players = output.metadata.playersSeen
console.log('Players seen:', players)
```

## Lizenz

BUSL 1.1
