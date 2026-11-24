# Projectors

Idiomark-Persönlichkeiten auf externe Systeme anwenden — MCP-Server, Shopping-Agents, HTTP-APIs, Gaming-Bots und mehr.

## Überblick

**Projectors** sind Adapter, die Idiomark-Persönlichkeiten **auf** externe Systeme **projizieren** (das Gegenstück zu Adaptern, die Persönlichkeiten **von** Plattformen **extrahieren**).

```
┌─────────────────────┐         ┌──────────────────────┐
│  Idiomark Personality    │────────▶│  External System     │
│  (voice, values)    │  Apply  │  (MCP, UCP, Games)   │
└─────────────────────┘         └──────────────────────┘
```

## Verfügbare Projectors

| Projector       | Beschreibung                                                      | Paket                  |
| --------------- | ---------------------------------------------------------------- | ------------------------ |
| **MCP Server**  | Model Context Protocol Server mit persönlichkeitsgetriebenen Tools      | `@idiomark/projectors/mcp`    |
| **UCP Adapter** | Universal Commerce Protocol Shopping-Agent                       | `@idiomark/projectors/ucp`    |
| **HTTP Server** | REST-API, die mit Persönlichkeit antwortet                          | `@idiomark/projectors/http`   |
| **Gaming**      | In-Game-NPCs und Chat-Bots (Minecraft, Roblox, VRChat, Fortnite) | `@idiomark/projectors/gaming` |

## Architektur

Alle Projectors erweitern `BaseProjectionAdapter`, das Folgendes bereitstellt:

| Feature       | Beschreibung                              |
| ------------- | ---------------------------------------- |
| Rate Limiting | Konfigurierbares Request-Throttling          |
| Caching       | Persönlichkeitsanwendungen cachen           |
| Retry Logic   | Automatischer Wiederholungsversuch mit exponentiellem Backoff |
| Metrics       | Request-Zählung, Latenz-Tracking       |
| Events        | Event-Emission für Observability         |

### Persönlichkeitsmodi

Alle Projectors unterstützen drei Persönlichkeitsanwendungsmodi:

| Modus       | Beschreibung                     |
| ---------- | ------------------------------- |
| `strict`   | Maximale Persönlichkeitsanwendung |
| `balanced` | Ausgewogene Persönlichkeit (Standard)  |
| `subtle`   | Subtile Persönlichkeits-Hinweise        |

---

## MCP Server

Erstellt einen MCP-Server, der deine Persönlichkeit als Tools und Ressourcen exponiert.

### Exponierte Tools

| Tool                | Beschreibung                                                    |
| ------------------- | -------------------------------------------------------------- |
| `generate_response` | Antworten mit deiner Persönlichkeit generieren                       |
| `get_personality`   | Persönlichkeits-Metadaten abfragen (voice, values, domains, knowledge) |
| `get_system_prompt` | Die System-Prompt-Kodierung abrufen                                 |
| `get_health`        | Health-Check mit Metriken                                      |

### Exponierte Ressourcen

| Ressource             | Beschreibung                                  |
| -------------------- | -------------------------------------------- |
| `idiomark:///personality` | Vollständige Idiomark-Datei                                |
| `idiomark:///voice`       | Voice-Profil (tone, formality, humor usw.) |
| `idiomark:///values`      | Kernwerte und Prinzipien                   |
| `idiomark:///domains`     | Fach- und Interessensgebiete              |

### Verwendung

```typescript
import { MCPServer } from "@idiomark/projectors/mcp";
import myPersonality from "./my-personality.idiomark";

const server = new MCPServer({
  transport: "stdio", // or 'http'
  port: 3000, // required for http transport
  personality: myPersonality,
});

await server.start();
```

### Konfiguration

```typescript
interface MCPServerConfig {
  transport: "stdio" | "http";
  port?: number;
  personality: IdiomarkFile;
  provider?: "anthropic" | "openai" | "auto";
  model?: string;
}
```

---

## UCP Adapter

Erstellt einen Universal Commerce Protocol Shopping-Agent, durchdrungen von deiner Persönlichkeit.

### Funktionen

- **Personality Integration**: Interaktionsstil (tone, formality, humor)
- **Values Alignment**: Produktempfehlungen, die zu deinen Werten passen
- **Domain Matching**: Priorisiert Produkte in deinen Interessensdomänen
- **Voice Matching**: Produktbeschreibungen in deinem Kommunikationsstil

### Verwendung

```typescript
import { UCPAdapter } from "@idiomark/projectors/ucp";
import myPersonality from "./my-personality.idiomark";

const adapter = new UCPAdapter({
  merchantId: "merchant-123",
  businessName: "My Store",
  personality: myPersonality,
  port: 3000,
});

const result = await adapter.start();
console.log(`Profile at: ${result.profileUrl}`);
```

### UCP-Profilfelder

```typescript
interface UCPProfile {
  ucp_version: string;
  merchant_id: string;
  business_name: string;
  capabilities: UCPCapabilities;
  personality_integration: {
    interaction_style: {
      tone: string;
      formality: number;
      directness: number;
      humor: number;
      enthusiasm: number;
    };
    recommendation_strategy: {
      values_alignment: string[];
      domain_preferences: string[];
      voice_matching: boolean;
    };
    system_prompt: string;
  };
}
```

---

## HTTP Server

Einfache REST-API, die deine Persönlichkeit auf eingehende Anfragen anwendet.

### Endpunkte

| Endpunkt         | Methode | Beschreibung                        |
| ---------------- | ------ | ---------------------------------- |
| `/generate`      | POST   | Antwort mit Persönlichkeit generieren |
| `/stream`        | POST   | Antwort streamen (SSE)              |
| `/personality`   | GET    | Persönlichkeits-JSON anzeigen              |
| `/system-prompt` | GET    | System-Prompt anzeigen                 |
| `/health`        | GET    | Health-Check mit Metriken          |

### Verwendung

```typescript
import { HTTPServerAdapter } from "@idiomark/projectors/http";
import myPersonality from "./my-personality.idiomark";

const server = new HTTPServerAdapter({
  port: 3000,
  personality: myPersonality,
  provider: "anthropic", // or 'openai'
  model: "claude-3-opus-20240229",
});

await server.start();
```

### Beispielanfrage

```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello!", "mode": "balanced"}'
```

---

## Gaming-Adapter

Persönlichkeitsgetriebene In-Game-Bots und NPCs erstellen.

### Unterstützte Spiele

| Spiel          | Adapter            | Funktionen                            |
| ------------- | ------------------ | ----------------------------------- |
| **Minecraft** | `MinecraftAdapter` | Chat-Antworten, Befehlsverarbeitung    |
| **Roblox**    | `RobloxAdapter`    | Spielinteraktion, Social-Features   |
| **VRChat**    | `VRChatAdapter`    | Welt-Interaktionen, Avatar-Verhalten |
| **Fortnite**  | `FortniteAdapter`  | Battle-Royale-Chat und Befehle     |

### Verwendung

```typescript
import { MinecraftAdapter } from "@idiomark/projectors/gaming/minecraft";
import myPersonality from "./my-personality.idiomark";

const bot = new MinecraftAdapter({
  name: "MyBot",
  serverConfig: {
    host: "mc.hypixel.net",
    port: 25565,
  },
  personality: myPersonality,
});

await bot.connect();
```

### Gaming-Funktionen

- **Chat Personality**: In-Game-Chat mit deiner Stimme
- **NPC Behavior**: Persönlichkeitsgetriebene Charakterantworten
- **Command Handling**: Eigene Befehle mit Persönlichkeit
- **Avatar Customization**: Persönlichkeit durch das Erscheinungsbild ausdrücken

---

## CLI-Schnellstart

```bash
# Create a new MCP server adapter
idiomark projector create my-server --type mcp --personality me.idiomark

# Create a gaming adapter for Minecraft
idiomark projector create my-mc-bot --type minecraft --personality me.idiomark

# Validate an adapter
idiomark projector validate ./my-server

# Test an adapter
idiomark projector test ./my-server

# List all adapters
idiomark projector list
```

---

## `idiomark projector create`

Einen neuen Projektions-Adapter aus einer Vorlage erstellen.

```bash
idiomark projector create <name> [options]
```

### Argumente

| Argument | Beschreibung                       |
| -------- | --------------------------------- |
| `name`   | Name für den Adapter (kebab-case) |

### Optionen

| Flag            | Alias | Beschreibung                         | Standard        |
| --------------- | ----- | ----------------------------------- | -------------- |
| `--type`        | `-t`  | Adapter-Typ                        | `mcp`          |
| `--personality` | `-p`  | Pfad zur Idiomark-Datei                    | Erforderlich       |
| `--output`      | `-o`  | Ausgabeverzeichnis                    | `./<name>`     |
| `--description` | `-d`  | Adapter-Beschreibung                 | Automatisch generiert |
| `--port`        |       | Port für HTTP-Adapter              | `3000`         |
| `--transport`   |       | Transport für MCP (`stdio`\|`http`) | `stdio`        |
| `--game`        |       | Spieltyp für Gaming-Adapter       | –              |
| `--template`    |       | Pfad zur eigenen Vorlage                | –              |
| `--minimal`     |       | Minimale Vorlage generieren           | `false`        |
| `--force`       | `-f`  | Bestehendes Verzeichnis überschreiben        | `false`        |
| `--dry-run`     |       | Dateien anzeigen, ohne sie zu erstellen         | `false`        |

### Adapter-Typen

| Typ        | Beschreibung                         |
| ----------- | ----------------------------------- |
| `mcp`       | Model Context Protocol Server       |
| `ucp`       | Universal Commerce Protocol Adapter |
| `http`      | HTTP-REST-API-Server                |
| `minecraft` | Minecraft-Server-Bot                |
| `roblox`    | Roblox-Spieladapter                 |
| `vrchat`    | VRChat-Weltadapter                |
| `fortnite`  | Fortnite-Spieladapter               |

### Beispiele

```bash
# Create an MCP server
idiomark projector create my-assistant \
  --type mcp \
  --personality me.idiomark

# Create a Minecraft bot
idiomark projector create mc-server-bot \
  --type minecraft \
  --personality gamer.idiomark \
  --game minecraft

# Create HTTP server with custom port
idiomark projector create personality-api \
  --type http \
  --personality me.idiomark \
  --port 8080

# Create with custom template
idiomark projector create custom-server \
  --type mcp \
  --template ./my-template \
  --personality me.idiomark

# Dry run to preview files
idiomark projector create test-server \
  --type mcp \
  --personality me.idiomark \
  --dry-run

# Force overwrite existing
idiomark projector create my-server \
  --type mcp \
  --personality me.idiomark \
  --force
```

### Ausgabe

```
🎭 Creating Projection Adapter

📦 Adapter Type: MCP Server
👤 Personality: me.idiomark (casual, 75% humor)

📁 Output Directory: ./my-server

📝 Files to create:
────────────────────────────────────
  ✓ src/index.ts          - Entry point
  ✓ src/tools.ts          - MCP tools
  ✓ src/resources.ts      - MCP resources
  ✓ src/handlers.ts       - Request handlers
  ✓ package.json          - Dependencies
  ✓ tsconfig.json         - TypeScript config
  ✓ tsup.config.ts        - Build config
  ✓ README.md             - Documentation
────────────────────────────────────

✅ Adapter created successfully!

🚀 Next steps:
  cd my-server
  npm install
  npm run dev
```

---

## `idiomark projector validate`

Einen Projektions-Adapter validieren (TypeScript, Imports, Idiomark-Schema).

```bash
idiomark projector validate <path> [options]
```

### Argumente

| Argument | Beschreibung               |
| -------- | ------------------------- |
| `path`   | Pfad zum Adapter-Verzeichnis |

### Optionen

| Flag           | Alias | Beschreibung                  | Standard |
| -------------- | ----- | ---------------------------- | ------- |
| `--typescript` | `-t`  | TypeScript-Kompilierung prüfen | `true`  |
| `--imports`    | `-i`  | Prüfen, ob Imports auflösbar sind       | `true`  |
| `--schema`     | `-s`  | Idiomark-Schema validieren          | `true`  |
| `--strict`     |       | Strict Mode aktivieren           | `false` |
| `--fix`        |       | Probleme automatisch beheben              | `false` |

### Beispiele

```bash
# Basic validation
idiomark projector validate ./my-server

# Skip TypeScript compilation
idiomark projector validate ./my-server --no-typescript

# Strict validation with auto-fix
idiomark projector validate ./my-server --strict --fix
```

### Ausgabe

```
🔍 Validating Projection Adapter

📂 Path: ./my-server

🔎 Checks:
────────────────────────────────────
  ✓ TypeScript compilation
  ✓ Import resolution
  ✓ Idiomark schema validation
  ✓ File structure
────────────────────────────────────

✅ Adapter is valid!
```

---

## `idiomark projector test`

Einen Projektions-Adapter mit verschiedenen Testmodi testen.

```bash
idiomark projector test <path> [options]
```

### Argumente

| Argument | Beschreibung               |
| -------- | ------------------------- |
| `path`   | Pfad zum Adapter-Verzeichnis |

### Optionen

| Flag            | Alias | Beschreibung               | Standard |
| --------------- | ----- | ------------------------- | ------- |
| `--unit`        | `-u`  | Unit-Tests ausführen            | `true`  |
| `--integration` | `-I`  | Integrationstests ausführen     | `false` |
| `--coverage`    | `-c`  | Coverage-Report erzeugen  | `false` |
| `--personality` | `-p`  | Testen mit Idiomark-Persönlichkeit | –       |
| `--watch`       | `-w`  | Watch-Modus                | `false` |
| `--verbose`     | `-v`  | Ausführliche Ausgabe            | `false` |

### Beispiele

```bash
# Run unit tests
idiomark projector test ./my-server

# Full test suite with coverage
idiomark projector test ./my-server \
  --integration \
  --coverage

# Test with specific personality
idiomark projector test ./my-server \
  --personality ./test-personality.idiomark

# Watch mode for development
idiomark projector test ./my-server --watch
```

### Ausgabe

```
🧪 Testing Projection Adapter

📂 Path: ./my-server

🔬 Running tests...
────────────────────────────────────
  ✓ Unit tests (12/12 passed)
  ✓ Integration tests (5/5 passed)
  ✓ Personality application
────────────────────────────────────

📊 Coverage Report:
────────────────────────────────────
  Statements: 94.5%
  Branches:   89.2%
  Functions:  96.8%
  Lines:      94.5%
────────────────────────────────────

✅ All tests passed!
```

---

## `idiomark projector list`

Alle Projectors im Workspace auflisten.

```bash
idiomark projector list [options]
```

### Optionen

| Flag       | Alias | Beschreibung      | Standard |
| ---------- | ----- | ---------------- | ------- |
| `--type`   | `-t`  | Nach Typ filtern   | Alle     |
| `--status` | `-s`  | Nach Status filtern | Alle     |
| `--search` |       | Nach Name suchen   | –       |
| `--json`   | `-j`  | JSON-Ausgabe      | `false` |
| `--table`  |       | Tabellenformat     | `true`  |

### Beispiele

```bash
# List all adapters
idiomark projector list

# Filter by type
idiomark projector list --type mcp

# Filter by status
idiomark projector list --status production

# Search by name
idiomark projector list --search "bot"

# JSON output
idiomark projector list --json
```

### Ausgabe

```
📋 Projection Adapters

┏━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━┳━━━━━━━━━━━━━┳━━━━━━━━━━━━┓
┃ Name               ┃ Type    ┃ Status      ┃ Port       ┃
┡━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━╇━━━━━━━━━━━━━╇━━━━━━━━━━━━┩
│ my-assistant       │ MCP     │ production  │ -          │
│ mc-bot             │ Minecraft│ dev        │ 25565      │
│ personality-api    │ HTTP    │ staging     │ 8080       │
│ shopping-agent     │ UCP     │ experimental│ -          │
└────────────────────┴─────────┴─────────────┴────────────┘

Total: 4 adapters
```

---

## `idiomark projector info`

Detaillierte Informationen zu einem Adapter anzeigen.

```bash
idiomark projector info <path> [options]
```

### Argumente

| Argument | Beschreibung               |
| -------- | ------------------------- |
| `path`   | Pfad zum Adapter-Verzeichnis |

### Optionen

| Flag             | Alias | Beschreibung       | Standard |
| ---------------- | ----- | ----------------- | ------- |
| `--json`         | `-j`  | JSON-Ausgabe       | `false` |
| `--dependencies` | `-d`  | Abhängigkeiten anzeigen | `true`  |

### Beispiele

```bash
# Show adapter info
idiomark projector info ./my-server

# JSON output
idiomark projector info ./my-server --json
```

### Ausgabe

```
📋 Adapter Information

📁 Path: ./my-server

📦 Metadata:
────────────────────────────────────
  Name:           my-assistant
  Type:           MCP Server
  Version:        1.0.0
  Status:         production
  Created:        2026-02-10
  Last Updated:   2026-02-11
────────────────────────────────────

👤 Personality:
────────────────────────────────────
  File:           me.idiomark
  Tone:           casual
  Formality:      0.30
  Humor:          0.75
────────────────────────────────────

📦 Dependencies:
────────────────────────────────────
  @idiomark/core           ^2.0.0
  @idiomark/inference      ^2.0.0
  @idiomark/projectors ^2.0.0
────────────────────────────────────

🔧 Configuration:
────────────────────────────────────
  Transport:      stdio
  Port:           -
  Build Target:   es2022
────────────────────────────────────
```

---

## `idiomark projector add-tools`

Tools zu einem bestehenden MCP-Adapter hinzufügen.

```bash
idiomark projector add-tools <path> [options]
```

### Argumente

| Argument | Beschreibung               |
| -------- | ------------------------- |
| `path`   | Pfad zum Adapter-Verzeichnis |

### Optionen

| Flag            | Alias | Beschreibung         | Standard |
| --------------- | ----- | ------------------- | ------- |
| `--interactive` | `-i`  | Interaktiver Modus    | `false` |
| `--tool`        | `-t`  | Hinzuzufügende Tool-Namen | –       |

### Beispiele

```bash
# Interactive mode
idiomark projector add-tools ./my-server --interactive

# Add specific tools
idiomark projector add-tools ./my-server \
  --tool search \
  --tool calculate
```

---

## `idiomark projector add-resources`

Ressourcen zu einem bestehenden MCP-Adapter hinzufügen.

```bash
idiomark projector add-resources <path> [options]
```

### Argumente

| Argument | Beschreibung               |
| -------- | ------------------------- |
| `path`   | Pfad zum Adapter-Verzeichnis |

### Optionen

| Flag            | Alias | Beschreibung             | Standard |
| --------------- | ----- | ----------------------- | ------- |
| `--interactive` | `-i`  | Interaktiver Modus        | `false` |
| `--resource`    | `-r`  | Hinzuzufügende Ressourcennamen | –       |

### Beispiele

```bash
# Interactive mode
idiomark projector add-resources ./my-server --interactive

# Add specific resources
idiomark projector add-resources ./my-server \
  --resource config \
  --resource logs
```

---

## Generierte Adapterstruktur

### MCP-Adapter

```
my-server/
├── src/
│   ├── index.ts          # Entry point
│   ├── tools.ts          # MCP tools definition
│   ├── resources.ts      # MCP resources
│   └── handlers.ts       # Request handlers
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

### Gaming-Adapter (Minecraft)

```
mc-bot/
├── src/
│   ├── index.ts          # Entry point
│   ├── client.ts         # Game client
│   ├── chat.ts           # Chat handler
│   └── commands.ts       # Command handlers
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

### HTTP-Adapter

```
personality-api/
├── src/
│   ├── index.ts          # Server setup
│   ├── routes.ts         # API routes
│   └── middleware.ts     # Middleware
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

---

## Umgebungsvariablen

| Variable          | Beschreibung              | Standard |
| ----------------- | ------------------------ | ------- |
| `IDIOMARK_API_KEY`     | API-Schlüssel für Inference    | –       |
| `Idiomark_MODEL`       | Standardmodell            | `gpt-4` |
| `Idiomark_ADAPTER_DIR` | Standard-Ausgabeverzeichnis | `.`     |

## Verwandte Befehle

- [`idiomark extract`](./cli.md#idiomark-extract) – Persönlichkeit von Plattformen extrahieren
- [`idiomark validate`](./cli.md#idiomark-validate) – Idiomark-Dateien validieren
- [`idiomark serve`](./cli.md#idiomark-serve) – Inference-Server starten
