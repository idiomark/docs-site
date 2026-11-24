---
title: Roblox
sidebar_label: Roblox
---

# Roblox-Adapter

Idiomark-Adapter zum Extrahieren von Persönlichkeitsdaten aus Roblox-Nutzerprofilen, Spielen und Aktivität.

## Funktionen

- 🎮 **Nutzerprofile** – extrahiert Nutzerbeschreibungen und Bio-Informationen
- 🕹️ **Spielhistorie** – analysiert gespielte Spiele und Spielzeit
- 👥 **Freundesaktivität** – verfolgt Interaktionen mit Freunden
- 📊 **Playstyle-Analyse** – Erkennung von Builder, Kämpfer, Entdecker, sozialem Spieler
- 🏆 **Achievement-Tracking** – versteht Gaming-Präferenzen und Ziele

## Installation

```bash
npm install @idiomark/adapter-roblox
```

## Verwendung

```typescript
import { createRobloxAdapter, fetchRobloxUser } from '@idiomark/adapter-roblox'

// Basic usage
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeGames: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### Nutzung mit der CLI

```bash
# Extract from Roblox profile
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o personality.json

# With options
idiomark extract --roblox \
  --cookie .ROBLOSECURITY=xxx \
  --include-games \
  --include-friends \
  -o personality.json
```

## Authentifizierung

### Cookie (.ROBLOSECURITY)

1. Melden Sie sich im Browser bei Roblox an
2. Öffnen Sie die Entwicklertools → Application → Cookies
3. Finden Sie das Cookie `.ROBLOSECURITY`
4. Kopieren Sie den Cookie-Wert

```typescript
const adapter = createRobloxAdapter('your_cookie_value')
```

### Sicherheitshinweis

**Warnung**: Behandeln Sie Ihr `.ROBLOSECURITY`-Cookie wie ein Passwort. Committen Sie es niemals in eine Versionsverwaltung.

## Extrahierte Persönlichkeitssignale

### Analyse des Spielstils

| Stil | Indikatoren |
|--------|-------------|
| **Builder** | Tycoon-, Bau-, Stadtaufbau-Spiele |
| **Kämpfer** | Battle-, Kriegs-, Shooter-Spiele |
| **Entdecker** | Adventure-, Survival-Spiele |
| **Sozial** | Roleplay-, Hangout-, Chat-Spiele |
| **Kreativ** | Studio-, Design-, Maker-Spiele |

### Werte-Analyse

- **Geselligkeit** – basierend auf Freundeszahl und Aktivität
- **Kreativität** – Bau-, Design- und Kreationsspiele
- **Führung** – Clan-, Militär- und Teamspiele
- **Wettkampfdenken** – PvP- und ranglistenbasierte Spiele
- **Erkundung** – Adventure- und Survival-Tendenzen

### Interessen

- Lieblingsspielgenres (z. B. Adventure, Obby, Tycoon)
- meistgespielte Spiele
- Lieblings-Creator/Entwickler
- Gruppenmitgliedschaften

## Konfigurationsoptionen

| Option | Typ | Standard | Beschreibung |
|--------|------|----------|-------------|
| `cookie` | string | required | `.ROBLOSECURITY`-Cookie-Token |
| `apiKey` | string | undefined | optionaler API-Key |
| `limit` | number | 100 | maximale Anzahl abzurufender Aktivitäten |
| `includeGames` | boolean | true | Spielhistorie einschließen |
| `includeFriends` | boolean | false | Freundesaktivität einschließen |
| `includeChat` | boolean | false | Chatverlauf einschließen |
| `startDate` | Date | undefined | Aktivitäten ab diesem Datum filtern |
| `endDate` | Date | undefined | Aktivitäten bis zu diesem Datum filtern |

## Beispiele

### Gaming-Präferenzen analysieren

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true,
  limit: 50
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'social']

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['Tycoon', 'Building', 'Adventure']
```

### Soziales vs. Solo-Gaming vergleichen

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## Rate Limits

- **60 Anfragen pro Minute**
- automatischer Wiederholungsversuch mit exponentiellem Backoff bei Ratenbegrenzung

## Lizenz

BUSL 1.1
