# Idiomark MCP Server

Der Idiomark MCP (Model Context Protocol) Server ermöglicht KI-Assistenten wie Claude, den Persönlichkeitskontext zu verstehen und anzuwenden. Denk daran als **Context7 für Persönlichkeit** - während Context7 Code-Dokumentation bereitstellt, liefert dieser Persönlichkeits-„Dokumentation".

## Überblick {#overview}

Der MCP-Server arbeitet in zwei unterscheidbaren Modi:

```
+-------------------------------------------------------------+
|                    Idiomark MCP Server                          |
|                                                             |
|  +-------------------+       +-------------------+         |
|  |   Context Mode    |       |   Engine Mode      |         |
|  |    (Read-Only)    |       |   (Generative)     |         |
|  +-------------------+       +-------------------+         |
|                                                             |
|  Context: Like Context7 serves code,                        |
|           this serves personality "documentation"            |
|                                                             |
|  Engine:   Generates responses with personality              |
|           applied (local LLM or user's API key)             |
+-------------------------------------------------------------+
```

### Context-Modus

**Lesezugriff auf Persönlichkeitsdaten.** Keine externen API-Aufrufe, alle Daten bleiben lokal. Dies ist der Standardmodus, wenn keine LLM-Konfiguration bereitgestellt wird.

**Verfügbare Tools:**
- `query_domain` - Domänen-Expertise aus der Persönlichkeit abfragen
- `check_value_conflict` - Prüfen, ob Text mit den Persönlichkeitswerten kollidiert
- `get_voice` - Voice-Parameter abrufen (Ton, Formalität, Humor usw.)
- `get_system_prompt` - System-Prompt für diese Persönlichkeit abrufen

**Verfügbare Ressourcen:**
- `idiomark:///personality` - Vollständige Idiomark-Persönlichkeitsdatei
- `idiomark:///metadata` - Idiomark-Datei-Metadaten
- `idiomark:///voice` - Voice-Merkmale
- `idiomark:///values` - Kernwerte und Prinzipien
- `idiomark:///domains` - Fachgebiete
- `idiomark:///knowledge` - Wissensgraph
- `idiomark:///patterns` - Kommunikationsmuster

### Engine-Modus

**Generativer Modus mit angewandter Persönlichkeit.** Erfordert ein LLM (lokal oder Cloud). Aktiviert alle Context-Tools plus generative Tools.

**Zusätzliche Tools:**
- `generate_response` - KI-Antwort mit angewandter Persönlichkeit generieren
- `apply_voice` - Text transformieren, damit er zur Persönlichkeitsstimme passt
- `suggest_actions` - Aktionen auf Basis der Persönlichkeitswerte vorschlagen
- `evaluate_alignment` - Bewerten, wie gut Text zur Persönlichkeit passt

:::tip Privacy First
Für maximalen Datenschutz verwende den Engine-Modus mit einem lokalen LLM wie Ollama. Deine Persönlichkeitsdaten verlassen deinen Rechner nie.
:::

## Installation

```bash
npm install @idiomark/mcp
```

Oder direkt mit npx verwenden (keine Installation erforderlich):

```bash
npx @idiomark/mcp --file ./me.idiomark
```

### Anforderungen

- Node.js 18.0.0 oder höher
- Eine Idiomark-Datei (Persönlichkeits-Bauplan)

## Schnellstart

### Context-Modus (Standard)

Das einfachste Setup - Lesezugriff auf Persönlichkeitsdaten, kein LLM erforderlich:

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark'
  // No llm config = Context mode
})

await server.start()
```

### Engine-Modus mit lokalem LLM

Für generative Fähigkeiten, während die Daten auf dem Gerät bleiben:

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  mode: {
    mode: 'engine',
    llm: {
      type: 'ollama',
      model: 'llama3.2'
    }
  }
})

await server.start()
```

### Engine-Modus mit Cloud-LLM

Für generative Fähigkeiten mit deinem eigenen API-Key:

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  mode: {
    mode: 'engine',
    llm: {
      type: 'anthropic',
      apiKey: process.env.ANTHROPIC_API_KEY
    }
  }
})

await server.start()
```

:::warning Datenübertragung
Bei der Verwendung von Cloud-LLMs (Anthropic, OpenAI) werden deine Persönlichkeitsdaten an den LLM-Provider gesendet. Nutze diese Option nur, wenn du diese Datenübertragung akzeptierst.
:::

## CLI-Verwendung

Der MCP-Server enthält eine CLI für schnelles Setup und Tests.

### Grundlegende Befehle

```bash
# Context mode (automatic)
npx @idiomark/mcp --file ./me.idiomark

# Engine mode (local LLM)
npx @idiomark/mcp --file ./me.idiomark --llm-type ollama

# Engine mode (API key)
npx @idiomark/mcp --file ./me.idiomark --llm-type anthropic --api-key $ANTHROPIC_API_KEY

# HTTP transport
npx @idiomark/mcp --file ./me.idiomark --transport http --port 3000
```

### CLI-Optionen

| Flag | Alias | Beschreibung | Standard |
|------|-------|-------------|---------|
| `--file` | `-f` | Pfad zur Idiomark-Datei (erforderlich) | - |
| `--transport` | `-t` | Transporttyp: stdio oder http | `stdio` |
| `--port` | `-p` | Port für den HTTP-Transport | `3000` |
| `--llm-type` | | LLM-Provider | - |
| `--llm-model` | `-m` | Modellname | `llama3.2` (für ollama) |
| `--api-key` | `-k` | API-Key für Cloud-LLMs | - |
| `--llm-base-url` | | Eigene Basis-URL für die LLM-API | - |
| `--accept-data-upload` | | Senden von Daten an ein Cloud-LLM akzeptieren | `false` |
| `--help` | `-h` | Hilfe anzeigen | - |

### Unterstützte LLM-Provider

#### Lokale LLMs (Privacy-First)

| Provider | Typ | Datenschutz | API-Key |
|----------|------|---------|---------|
| **Ollama** | `ollama` | Vollständig - Daten bleiben lokal | Nicht erforderlich |
| **LM Studio** | `lmstudio` | Vollständig - Daten bleiben lokal | Nicht erforderlich |
| **LocalAI** | `localai` | Vollständig - Daten bleiben lokal | Nicht erforderlich |
| **Jan** | `jan` | Vollständig - Daten bleiben lokal | Nicht erforderlich |

#### Cloud-LLMs (API-Key des Nutzers)

| Provider | Typ | Datenschutz | API-Key |
|----------|------|---------|---------|
| **Anthropic** | `anthropic` | Daten werden an den Provider gesendet | Erforderlich |
| **OpenAI** | `openai` | Daten werden an den Provider gesendet | Erforderlich |

## Claude-Desktop-Integration

Der MCP-Server integriert sich nahtlos in Claude Desktop.

### Einfache Konfiguration

Füge dies zu deiner Claude-Desktop-Config-Datei hinzu (`~/Library/Application Support/Claude/claude_desktop_config.json` unter macOS):

```json
{
  "mcpServers": {
    "my-personality": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark"
      ]
    }
  }
}
```

### Mit lokalem LLM (Ollama)

Für generative Fähigkeiten mit Datenschutz:

```json
{
  "mcpServers": {
    "my-personality-engine": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark",
        "--llm-type",
        "ollama",
        "--llm-model",
        "llama3.2"
      ]
    }
  }
}
```

### Mit Cloud-API-Key

Für maximale Leistungsfähigkeit:

```json
{
  "mcpServers": {
    "my-personality-api": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark",
        "--llm-type",
        "anthropic",
        "--api-key",
        "${ANTHROPIC_API_KEY}"
      ],
      "env": {
        "ANTHROPIC_API_KEY": "${ANTHROPIC_API_KEY}"
      }
    }
  }
}
```

:::info Speicherorte der Config-Dateien
- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
- **Linux**: `~/.config/Claude/claude_desktop_config.json`
:::

## API-Referenz

### IdiomarkMCPServer-Klasse

Hauptserver-Klasse zum Erstellen eines MCP-Servers.

#### Konstruktor

```typescript
new IdiomarkMCPServer(config: IdiomarkMCPServerConfig)
```

#### Konfigurationsoptionen

```typescript
interface IdiomarkMCPServerConfig {
  // Path to Idiomark file or IdiomarkFile object
  idiomarkFile: string | IdiomarkFile

  // Transport type (default: 'stdio')
  transport?: 'stdio' | 'http'

  // Port for HTTP transport (default: 3000)
  port?: number

  // Server mode configuration
  mode?: ServerModeConfig

  // Key provider for encrypted Idiomark files
  keyProvider?: () => string | Promise<string>
}
```

#### Methoden

##### `start()`

Den MCP-Server starten.

```typescript
await server.start()
```

##### `stop()`

Den MCP-Server stoppen.

```typescript
await server.stop()
```

##### `getTools()`

Verfügbare MCP-Tools je nach aktuellem Modus abrufen.

```typescript
const tools = server.getTools()
```

##### `getResources()`

Verfügbare MCP-Ressourcen abrufen.

```typescript
const resources = server.getResources()
```

### Mode-Konfigurationstypen

#### ContextModeConfig

```typescript
interface ContextModeConfig {
  mode: 'context'
  // Context mode is read-only - no LLM config needed
}
```

#### EngineModeConfig

```typescript
interface EngineModeConfig {
  mode: 'engine'
  llm: LLMConfig
  acceptDataUpload?: boolean // For cloud LLMs
}
```

#### LLM-Konfigurationstypen

**Lokales LLM:**

```typescript
interface LocalLLMConfig {
  type: 'ollama' | 'lmstudio' | 'localai' | 'jan'
  model: string
  baseUrl?: string
}
```

**Cloud-LLM:**

```typescript
interface CloudLLMConfig {
  type: 'anthropic' | 'openai'
  apiKey: string
  model?: string
  baseUrl?: string
}
```

## Tool-Referenz

### Context-Modus-Tools

#### query_domain

Domänen-Expertise aus der Persönlichkeit abfragen. Gibt Confidence-Wert und Belege zurück.

```typescript
// Input
{
  domain: string // Domain name (e.g., "rust", "web-development")
}

// Output
{
  found: boolean,
  domain: { name: string, confidence: number, evidence: string[] } | null,
  message: string
}
```

#### check_value_conflict

Prüfen, ob Text mit den Persönlichkeitswerten kollidiert.

```typescript
// Input
{
  text: string // Text to check against values
}

// Output
{
  hasConflict: boolean,
  conflicts: Array<{ name: string, sentiment: string }>,
  message: string
}
```

#### get_voice

Voice-Parameter der Persönlichkeit abrufen.

```typescript
// Input
{} // No parameters required

// Output
{
  tone: { primary: string, confidence: number },
  formality: number,    // 0-1
  humor: number,        // 0-1
  sarcasm: number,      // 0-1
  enthusiasm: number,   // 0-1
  directness: number    // 0-1
}
```

#### get_system_prompt

Einen System-Prompt für diese Persönlichkeit abrufen.

```typescript
// Input
{
  mode?: 'strict' | 'balanced' | 'subtle',  // default: 'balanced'
  includeInstructions?: boolean              // default: true
}

// Output: string (system prompt)
```

### Engine-Modus-Tools (zusätzlich)

#### generate_response

Eine KI-Antwort mit angewandter Persönlichkeit generieren.

```typescript
// Input
{
  message: string,
  mode?: 'strict' | 'balanced' | 'subtle',
  context?: Array<{
    role: 'user' | 'assistant' | 'system',
    content: string
  }>
}

// Output: string (generated response)
```

#### apply_voice

Text so transformieren, dass er zur Persönlichkeitsstimme passt, ohne die Bedeutung zu ändern.

```typescript
// Input
{
  text: string,
  strength?: number  // 0-1, default 1
}

// Output: string (transformed text)
```

#### suggest_actions

Aktionen auf Basis von Persönlichkeitswerten und Domänen vorschlagen.

```typescript
// Input
{
  situation: string,
  options?: string[]  // Optional predefined options to consider
}

// Output: string (suggested actions with reasoning)
```

#### evaluate_alignment

Bewerten, wie gut Text zur Persönlichkeit passt.

```typescript
// Input
{
  text: string,
  aspect?: 'voice' | 'values' | 'overall'  // default: 'overall'
}

// Output: string (alignment score, strengths, weaknesses, suggestions)
```

## Ressourcen-Referenz

Direkt über MCP-Ressourcen auf Persönlichkeitsdaten zugreifen:

| URI | Name | Beschreibung |
|-----|------|-------------|
| `idiomark:///personality` | Personality | Vollständige Idiomark-Persönlichkeitsdatei |
| `idiomark:///metadata` | Metadata | Idiomark-Datei-Metadaten (Entity-Infos, Extraktionsdetails) |
| `idiomark:///voice` | Voice Profile | Voice-Merkmale |
| `idiomark:///values` | Core Values | Werte und Prinzipien |
| `idiomark:///domains` | Domain Knowledge | Fachgebiete mit Confidence-Werten |
| `idiomark:///knowledge` | Knowledge Graph | Häufige Begriffe, Erwähnungen, Themen |
| `idiomark:///patterns` | Communication Patterns | Schreibmuster (Satzlänge, Emoji-Nutzung) |

## HTTP-Transport

Für Nicht-stdio-Szenarien den HTTP-Transport verwenden:

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  transport: 'http',
  port: 3000
})

await server.start()
```

### HTTP-Endpunkte

| Methode | Pfad | Beschreibung |
|--------|------|-------------|
| `POST` | `/` | JSON-RPC-Nachrichten-Handler |
| `GET` | `/health` | Health-Check-Endpunkt |

### Health-Check-Antwort

```json
{
  "status": "ok",
  "server": "idiomark-mcp",
  "mode": "context"
}
```

## Sicherheit

### Verschlüsselte Idiomark-Dateien

Idiomark-Dateien können für zusätzliche Sicherheit verschlüsselt werden. Schlüssel bleiben lokal, und Daten verlassen deinen Rechner nie.

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark.enc',
  keyProvider: async () => {
    // Return decryption key
    return await getKeyFromUser()
  }
})
```

### Cloud-LLM-Dateneinwilligung

Die Verwendung von Cloud-LLMs erfordert ausdrückliche Einwilligung:

```bash
npx @idiomark/mcp \
  --file ./me.idiomark \
  --llm-type anthropic \
  --api-key $ANTHROPIC_API_KEY \
  --accept-data-upload
```

:::caution Wichtig
Bei der Verwendung von Cloud-LLMs wirst du vor dem Senden von Daten gewarnt. Fahre nur fort, wenn du verstehst und akzeptierst, dass deine Persönlichkeitsdaten an den LLM-Provider übertragen werden.
:::

## Modusvergleich

| Feature | Context-Modus | Engine-Modus (lokal) | Engine-Modus (Cloud) |
|---------|-------------|---------------------|---------------------|
| **Datenschutz** | Maximal - Daten bleiben lokal | Maximal - Daten bleiben lokal | Daten werden an den Provider gesendet |
| **Query-Tools** | Ja | Ja | Ja |
| **Generative Tools** | Nein | Ja | Ja |
| **LLM erforderlich** | Nein | Ja (lokal) | Ja (API-Key) |
| **Antwortgenerierung** | Nein | Ja | Ja |
| **Voice-Transformation** | Nein | Ja | Ja |
| **Aktionsvorschläge** | Nein | Ja | Ja |
| **Alignment-Bewertung** | Nein | Ja | Ja |

## Vergleich mit ähnlichen Tools

| Feature | @idiomark/mcp | Context7 | Clueo |
|---------|----------|----------|-------|
| **Zweck** | Persönlichkeitskontext | Code-Kontext | Persönlichkeits-Engine |
| **Datenextraktion** | 43+ Plattformen | Codebases | Manuelle Konfiguration |
| **Source-Available** | Ja (BUSL 1.1) | Ja (BUSL 1.1) | Ja (BUSL 1.1) |
| **MCP-Server** | Ja | Ja | Ja |
| **Lokales LLM** | Ja | Nein | Ja |
| **API-Key des Nutzers** | Ja | Nein | Nein |

## Architektur {#architecture}

```
@idiomark/mcp/
+-- src/
|   +-- server.ts       # Main MCPServer class
|   +-- modes/
|   |   +-- context.ts  # Context mode implementation
|   |   +-- engine.ts   # Engine mode implementation
|   +-- types.ts        # TypeScript types
|   +-- cli.ts          # CLI entry point
|   +-- index.ts        # Main exports
+-- package.json
+-- tsconfig.json
+-- tsup.config.ts
+-- README.md
```

## Fehlerbehebung {#troubleshooting}

### Häufige Probleme

**Server startet nicht:**
- Stelle sicher, dass Node.js 18+ installiert ist
- Verifiziere, dass der Idiomark-Dateipfad korrekt ist
- Dateiberechtigungen prüfen

**Ollama-Verbindung schlägt fehl:**
- Verifiziere, dass Ollama läuft: `ollama serve`
- Prüfe, ob das Modell installiert ist: `ollama pull llama3.2`
- Die Basis-URL verifizieren (Standard: `http://localhost:11434`)

**Cloud-LLM-Authentifizierung schlägt fehl:**
- Verifiziere, dass dein API-Key gültig ist
- Prüfe, ob die Umgebungsvariable korrekt gesetzt ist
- Stelle sicher, dass API-Credits verfügbar sind

### Debug-Modus

Ausführliches Logging zum Debuggen aktivieren:

```bash
DEBUG=idiomark:* npx @idiomark/mcp --file ./me.idiomark
```

## Ressourcen

- [Idiomark GitHub](https://github.com/idiomark)
- [Context7](https://github.com/upstash/context7) - Inspiration für dieses Projekt
- [MCP-Spezifikation](https://spec.modelcontextprotocol.io/) - Model-Context-Protocol-Dokumentation
- [Ollama](https://ollama.ai/) - Lokale LLM-Runtime
