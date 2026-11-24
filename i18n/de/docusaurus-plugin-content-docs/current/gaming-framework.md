# Gaming-Adapter-Framework

Idiomark-Adapter zum Extrahieren von Persönlichkeitsdaten aus Gaming-Plattformen und Spielen.

## Überblick {#overview}

Das Gaming-Framework bietet Adapter zur Analyse von Spielerverhalten, Kommunikationsmustern und Gaming-Präferenzen über mehrere Plattformen:

| Plattform | Kategorie | Datenquellen | Status |
|----------|----------|---------------|--------|
| [Minecraft](./adapters/minecraft.md) | Sandbox | Server-Logs, Chat, Statistiken | ✅ Stabil |
| [Roblox](./adapters/roblox.md) | MMO | Nutzerprofil, Spiele, Freunde | ✅ Stabil |
| [VRChat](./adapters/vrchat.md) | VR/Social | Profil, Welten, Chat | ✅ Stabil |
| [Fortnite](./adapters/fortnite.md) | Battle Royale | Spielerstatistiken, Match-Verlauf | ✅ Stabil |

## Extrahierte Persönlichkeitssignale

Alle Gaming-Adapter extrahieren konsistente Persönlichkeitssignale:

### Gaming-Stil-Analyse

| Stil | Beschreibung | Plattformen |
|--------|-------------|------------|
| **Builder** | Kreatives Bauen, Design-Fokus | Minecraft, Roblox |
| **Fighter** | Kampf-orientiert, kompetitiv | Fortnite, Minecraft (PvP) |
| **Explorer** | Entdeckung, Abenteuer-Fokus | Minecraft, VRChat |
| **Social** | Multiplayer, Community-getrieben | Roblox, VRChat, Minecraft |
| **Creator** | Content-Erstellung, Avatare, Welten | Roblox, VRChat, Minecraft |

### Werte-Dimensionen

| Wert | Indikatoren | Anwendungsfall |
|-------|-----------|----------|
| **Kooperation** | Anderen helfen, Teamwork, Teilen | Multiplayer-Gaming-Verhalten |
| **Kreativität** | Bauen, Gestalten, Anpassen | Avatar-Auswahl, Weltenbau |
| **Führungsstärke** | Andere anleiten, organisieren | Squad-Führung, Event-Veranstaltung |
| **Exploration** | Entdeckung, Vielfalt | Neue Spiele, Weltenvielfalt |
| **Wettbewerbsorientierung** | Win-Rate, K/D-Quote | Leistungsorientiertes Spielen |
| **Strategisches Denken** | Planung, Taktik | Konstant hohe Platzierungen |

### Kommunikationsanalyse

- **Häufige Phrasen** - Wiederkehrende Ausdrücke und Terminologie
- **Emoji-Nutzung** - Emoji-Präferenzen und -Frequenz
- **Slang-Erkennung** - Spielspezifische Terminologie (z. B. „oof", „gg", „EZ")
- **Nachrichtenmuster** - Initiationsrate, Antwortzeit, durchschnittliche Länge

### Interessen-Profiling

- **Lieblingsspiele/-modi** - Am häufigsten gespielte Inhalte
- **Plattform-Präferenzen** - Genre- und Typ-Präferenzen
- **Soziale Verbindungen** - Freunde, Gruppen, Communities
- **Creator-Interessen** - Gefolgte Entwickler, Creator

## Installation

```bash
# Install all gaming adapters
npm install @idiomark/adapter-minecraft @idiomark/adapter-roblox @idiomark/adapter-vrchat @idiomark/adapter-fortnite

# Or install individually
npm install @idiomark/adapter-minecraft
```

## Verwendungsbeispiele

### Multi-Plattform-Analyse

```typescript
import { createMinecraftAdapter } from '@idiomark/adapter-minecraft'
import { createRobloxAdapter } from '@idiomark/adapter-roblox'
import { createVRChatAdapter } from '@idiomark/adapter-vrchat'
import { createFortniteAdapter } from '@idiomark/adapter-fortnite'

// Extract from multiple gaming platforms
const minecraftAdapter = createMinecraftAdapter('./logs/latest.log')
const robloxAdapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)
const vrchatAdapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)
const fortniteAdapter = createFortniteAdapter(apiKey, 'player_username')

const [minecraftData, robloxData, vrchatData, fortniteData] = await Promise.all([
  minecraftAdapter.getStructuredOutput({ limit: 500 }),
  robloxAdapter.getStructuredOutput({ includeGames: true }),
  vrchatAdapter.getStructuredOutput({ includeWorlds: true }),
  fortniteAdapter.getStructuredOutput({ includeMatches: true })
])

// Combine for comprehensive gaming personality profile
const allContent = [
  ...minecraftData.rawContent,
  ...robloxData.rawContent,
  ...vrchatData.rawContent,
  ...fortniteData.rawContent
]
```

### CLI-Verwendung

```bash
# Minecraft - Extract from server logs
idiomark extract --minecraft --log-path ./logs/latest.log -o minecraft-idiomark.json

# Roblox - Extract user profile
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o roblox-idiomark.json

# VRChat - Extract profile and worlds
idiomark extract --vrchat --auth-token xxx --include-worlds -o vrchat-idiomark.json

# Fortnite - Extract player stats
idiomark extract --fortnite --api-key xxx --account-name player -o fortnite-idiomark.json
```

## Plattformspezifische Hinweise

### Minecraft
- **Datenquelle**: Server-Logdateien (lokal)
- **Authentifizierung**: Dateipfad-Zugriff
- **Rate-Limits**: Keine (lokales Datei-Parsing)
- **Einzigartige Signale**: Spielstil (Builder, Fighter, Explorer), Kooperation, Kreativität, PvP-Neigung

### Roblox
- **Datenquelle**: Roblox Web API
- **Authentifizierung**: `.ROBLOSECURITY`-Cookie
- **Rate-Limits**: 60 Anfragen/Minute
- **Einzigartige Signale**: Spielgenre-Präferenzen, sozial vs. solo, Avatar-Interessen

### VRChat
- **Datenquelle**: VRChat-API
- **Authentifizierung**: Auth-Token
- **Rate-Limits**: 100 Anfragen/Minute
- **Einzigartige Signale**: Weltenvielfalt, Avatar-Anpassung, soziale Präferenzen

### Fortnite
- **Datenquelle**: Third-Party-Tracker-APIs (Epic stellt keine öffentliche API bereit)
- **Authentifizierung**: API-Key vom Tracker-Dienst
- **Rate-Limits**: 60 Anfragen/Minute (je nach Tracker)
- **Einzigartige Signale**: K/D-Analyse, Wettbewerbsorientierung, Teamwork (Duo/Squad), Spielstil

## Idiomark-Integration

Alle Gaming-Adapter folgen dem Idiomark-Adapter-Interface:

```typescript
interface PlatformAdapter {
  readonly name: string
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

Die Ausgabe ist kompatibel mit der Idiomark-Core-Extraktion:

```typescript
import { IdiomarkExtractor } from '@idiomark/core'

const extractor = new IdiomarkExtractor({
  sources: ['minecraft', 'roblox', 'vrchat', 'fortnite'],
  sampleSize: allContent.length
})

const result = await extractor.extractFromContent(allContent)
```

## Das Gaming-Framework erweitern

Um einen neuen Gaming-Adapter hinzuzufügen:

1. **Adapter-Paket erstellen**
   ```bash
   pnpm --filter @idiomark/cli adapter create new-game --template rest
   ```

2. **Extraktion von Persönlichkeitssignalen implementieren**
   - Gaming-Stil (Builder, Fighter, Explorer usw.)
   - Werte (Kooperation, Wettbewerbsorientierung usw.)
   - Kommunikationsmuster
   - Interessen-Profiling

3. **Namenskonventionen befolgen**
   - Paket: `@idiomark/adapter-{game}`
   - Klasse: `{Game}Adapter`
   - Typen: `{Game}Auth`, `{Game}User` usw.

4. **Registry aktualisieren**
   Eintrag zu `packages/adapters/registry.json` hinzufügen

## Vergleichsmatrix

| Feature | Minecraft | Roblox | VRChat | Fortnite |
|---------|-----------|--------|---------|----------|
| Chat-Analyse | ✅ | ⚠️ Begrenzt | ✅ | ❌ N/A |
| Spielverlauf | ✅ Gespielte Welten | ✅ Spielliste | ✅ Weltbesuche | ✅ Matches |
| Spielerstatistiken | ✅ Abgeleitet | ✅ Öffentlich | ✅ Öffentlich | ✅ Volle Statistiken |
| Freundesdaten | ✅ Wenn geloggt | ✅ Vollständig | ✅ Vollständig | ❌ N/A |
| Erfolgsdaten | ✅ Log-Parsing | ⚠️ Begrenzt | ⚠️ Begrenzt | ✅ Saison-Daten |
| Echtzeit | ❌ | ❌ | ✅ Teilweise | ❌ |
| API-Zugriff | ❌ (Dateibasiert) | ✅ | ✅ | ✅ (Via Tracker) |

## Mitwirken

Siehe [contributing.md](./contributing.md) für allgemeine Beitragsrichtlinien.

Beim Beitragen zu Gaming-Adaptern:
- Nach Möglichkeit mit echten Spieldaten testen
- API-Rate-Limits respektieren
- Authentifizierungsfehler elegant behandeln
- Plattformspezifische Eigenheiten dokumentieren
- Beispiele im Adapter-README ergänzen

## Lizenz

BUSL 1.1

## Siehe auch

- [Adapter-Framework-Dokumentation](adapter-framework.md)
- [Adapter-Qualitätsrichtlinien](adapter-quality.md)
- [Community-Leitfaden](community-guide.md)
