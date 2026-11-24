---
title: Vrchat
sidebar_label: Vrchat
---

# VRChat-Adapter

Idiomark-Adapter zum Extrahieren von Persönlichkeitsdaten aus VRChat-Nutzerprofilen, Welten und sozialen Interaktionen.

## Funktionen

- 🥽 **Nutzerprofile** – extrahiert Bio- und Profilinformationen
- 🌍 **World-Historie** – analysiert besuchte Welten und Präferenzen
- 💬 **Chat-Analyse** – verarbeitet Chatnachrichten und Kommunikationsmuster
- 👥 **Freundesaktivität** – verfolgt soziale Verbindungen
- 🎭 **Avatar-Interessen** – versteht kreativen Ausdruck über Avatare
- 📊 **Persönlichkeits­einblicke** – Spielstil, sozial vs. solo, Kreativität

## Installation

```bash
npm install @idiomark/adapter-vrchat
```

## Verwendung

```typescript
import { createVRChatAdapter, fetchVRChatUser } from '@idiomark/adapter-vrchat'

// Basic usage
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### Nutzung mit der CLI

```bash
# Extract from VRChat profile
idiomark extract --vrchat --auth-token xxx -o personality.json

# With options
idiomark extract --vrchat \
  --auth-token xxx \
  --include-worlds \
  --include-friends \
  -o personality.json
```

## Authentifizierung

### Auth-Token

1. Melden Sie sich im Browser bei VRChat an
2. Öffnen Sie die Entwicklertools → Application → Local Storage
3. Finden Sie den Wert `authToken`
4. Kopieren Sie den Token-Wert

```typescript
const adapter = createVRChatAdapter('your_auth_token')
```

### Sicherheitshinweis

**Warnung**: Behandeln Sie Ihren VRChat-Auth-Token wie ein Passwort. Committen Sie ihn niemals in eine Versionsverwaltung.

## Extrahierte Persönlichkeitssignale

### Analyse des Spielstils

| Stil | Indikatoren |
|--------|-------------|
| **Sozial** | soziale Welten, Hangout-Instanzen |
| **Gamer** | Spielwelten, Wettkampf-Instanzen |
| **Entdecker** | hohe World-Vielfalt, Erkundung |
| **Avatar-Enthusiast** | häufige Avatar-Wechsel, Avatar-Welten |

### Werte-Analyse

- **Geselligkeit** – basierend auf Freundeszahl und Besuchen sozialer Welten
- **Kreativität** – Avatar-Anpassung und Welterstellung
- **Führung** – Community-Organisation, Events
- **Erkundung** – World-Vielfalt und Entdeckung
- **Technisches Gaming** – VR-Hardware und technische Diskussionen

### Interessen

- Lieblings-World-Genres
- meistbesuchte Welten
- Avatar-Präferenzen
- soziale Verbindungen

## Konfigurationsoptionen

| Option | Typ | Standard | Beschreibung |
|--------|------|----------|-------------|
| `authToken` | string | required | VRChat-API-Auth-Token |
| `apiKey` | string | undefined | optionaler API-Key |
| `limit` | number | 100 | maximale Anzahl abzurufender Aktivitäten |
| `includeWorlds` | boolean | true | World-Besuchshistorie einschließen |
| `includeFriends` | boolean | false | Freundesaktivität einschließen |
| `includeChat` | boolean | false | Chatverlauf einschließen |
| `startDate` | Date | undefined | Aktivitäten ab diesem Datum filtern |
| `endDate` | Date | undefined | Aktivitäten bis zu diesem Datum filtern |

## Beispiele

### Welt-Präferenzen analysieren

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  limit: 50
})

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['social', 'avatar', 'game']
```

### Soziales vs. Solo-Gaming verstehen

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeChat: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## Rate Limits

- **100 Anfragen pro Minute**
- automatischer Wiederholungsversuch mit exponentiellem Backoff bei Ratenbegrenzung

## Lizenz

BUSL 1.1
