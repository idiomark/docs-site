# Idiomark CLI-Referenz

Vollständige Referenz aller Idiomark-CLI-Befehle.

## Installation

```bash
npm install -g @idiomark/cli
```

## Befehle

### `idiomark extract`

Persönlichkeitsdaten aus verbundenen Plattformen extrahieren.

```bash
idiomark extract [options]
```

**Optionen:**

| Flag | Alias | Beschreibung | Standard |
|------|-------|-------------|---------|
| `--twitter` | `-t` | Twitter-Daten einbeziehen | - |
| `--github` | `-g` | GitHub-Daten einbeziehen | - |
| `--reddit` | `-r` | Reddit-Daten einbeziehen | - |
| `--output` | `-o` | Ausgabedateipfad | `entity.idiomark` |
| `--sample-size` | `-s` | Anzahl zu analysierender Posts | `1000` |
| `--verbose` | `-v` | Ausführliche Ausgabe | `false` |

**Beispiele:**

```bash
# Extract from Twitter only
idiomark extract --twitter -o me.idiomark

# Extract from multiple sources
idiomark extract -t -g -r -o me.idiomark

# Custom sample size
idiomark extract --github --sample-size 5000 -o me.idiomark

# Verbose output for debugging
idiomark extract -t -v -o me.idiomark
```

**Ausgabe:**

```
🎭 Idiomark Extractor

✅ Personality blueprint saved to me.idiomark

📊 Extraction Summary:
────────────────────────────────────
  Sources:        twitter, github
  Posts analyzed: 1000
  Timeframe:      90 days
  Confidence:     87.5%
────────────────────────────────────

🎭 Personality Preview:
────────────────────────────────────
  Primary tone:   casual
  Formality:      0.30
  Humor:          0.80
  Enthusiasm:     0.70
────────────────────────────────────
```

---

### `idiomark validate`

Eine Idiomark-Datei gegen das Protokoll-Schema validieren.

```bash
idiomark validate <file> [options]
```

**Argumente:**

| Argument | Beschreibung |
|----------|-------------|
| `file` | Pfad zur zu validierenden .idiomark-Datei |

**Optionen:**

| Flag | Alias | Beschreibung | Standard |
|------|-------|-------------|---------|
| `--strict` | `-s` | Strikten Validierungsmodus aktivieren | `false` |

**Beispiele:**

```bash
# Basic validation
idiomark validate me.idiomark

# Strict validation (checks all fields)
idiomark validate me.idiomark --strict
```

**Ausgabe:**

```
✓ Idiomark Validator

✅ Valid Idiomark file

📋 File Details:
────────────────────────────────────
  Version:     1.0.0
  Entity ID:   idiomark_abc123
  Created:     2026-02-10T00:00:00Z
  Sources:     twitter, github
────────────────────────────────────

✅ All checks passed!
```

**Fehlerausgabe:**

```
❌ Validation failed

Errors found:
────────────────────────────────────
  • Missing required field: personality.voice.tone
    Field: personality.voice.tone
  • Confidence must be between 0 and 1
    Field: personality.voice.tone.confidence
────────────────────────────────────
```

---

### `idiomark serve`

Einen lokalen Inferenz-Server mit einer Persönlichkeit starten.

```bash
idiomark serve <file> [options]
```

**Argumente:**

| Argument | Beschreibung |
|----------|-------------|
| `file` | Pfad zur bereitzustellenden .idiomark-Datei |

**Optionen:**

| Flag | Alias | Beschreibung | Standard |
|------|-------|-------------|---------|
| `--port` | `-p` | Port zum Lauschen | `3000` |
| `--model` | `-m` | Zu verwendendes KI-Modell | `gpt-4` |

**Beispiele:**

```bash
# Start server on default port
idiomark serve me.idiomark

# Custom port
idiomark serve me.idiomark --port 8080

# Use different model
idiomark serve me.idiomark --model claude-3-opus
```

**Ausgabe:**

```
🚀 Idiomark Inference Server

Server starting...

🌐 Server Details:
────────────────────────────────────
  URL:       http://localhost:3000
  Model:     gpt-4
  Personality: casual
────────────────────────────────────

📝 API Endpoints:
  POST   /generate          Generate response with personality
  GET    /health           Health check
  GET    /personality      View loaded personality

💡 Example:
  curl -X POST http://localhost:3000/generate \
    -H "Content-Type: application/json" \
    -d '{"message": "Hello!"}'

✅ Server ready at http://localhost:3000
```

---

### `idiomark info`

Detaillierte Informationen zu einer Idiomark-Datei anzeigen.

```bash
idiomark info <file>
```

**Argumente:**

| Argument | Beschreibung |
|----------|-------------|
| `file` | Pfad zur zu inspizierenden .idiomark-Datei |

**Beispiele:**

```bash
idiomark info me.idiomark
```

**Ausgabe:**

```
📋 Idiomark File Info

📄 Metadata:
────────────────────────────────────
  Version:        1.0.0
  ID:            idiomark_demo_example
  Created:       2026-02-10T00:00:00Z
  Last Updated:  2026-02-10T00:00:00Z
────────────────────────────────────

👤 Entity:
────────────────────────────────────
  Name:         Demo Developer
  Type:         human
  Sources:      github, twitter, reddit
────────────────────────────────────

🎭 Personality:
────────────────────────────────────
  Voice:
    Tone:          casual (87%)
    Formality:     25%
    Humor:         75%
    Sarcasm:       55%
    Enthusiasm:    82%
    Directness:    65%

    Emoji Usage:   high
    Top Emojis:    🚀 💻 🔥 ✨ 👀
────────────────────────────────────

📚 Domains:
────────────────────────────────────
  • javascript (95%)
  • typescript (89%)
  • react (86%)
────────────────────────────────────

💭 Values:
────────────────────────────────────
  ✓ open_source (90%)
  ✓ developer_experience (88%)
  ✓ type_safety (82%)
  ✗ over_engineering (71%)
────────────────────────────────────
```

---

### `idiomark projection-adapter`

Projektions-Adapter erstellen und verwalten, die Idiomark-Persönlichkeiten auf externe Systeme anwenden.

```bash
idiomark projection-adapter <subcommand> [options]
```

**Unterbefehle:**
- `create` - Einen neuen Adapter aus einem Template erstellen
- `validate` - Einen Adapter validieren (TypeScript, Imports, Schema)
- `test` - Einen Adapter mit Coverage testen
- `list` - Alle Adapter auflisten
- `info` - Adapter-Informationen anzeigen
- `add-tools` - Tools zu einem MCP-Adapter hinzufügen
- `add-resources` - Ressourcen zu einem MCP-Adapter hinzufügen

**Beispiele:**

```bash
# Create an MCP server adapter
idiomark projection-adapter create my-server --type mcp --personality me.idiomark

# Validate an adapter
idiomark projection-adapter validate ./my-server

# Test with coverage
idiomark projection-adapter test ./my-server --coverage

# List all adapters
idiomark projection-adapter list --type mcp
```

📖 **Vollständige Dokumentation:** Siehe [Projectors](./projectors) für die vollständige Referenz.

---

## Globale Optionen

| Flag | Beschreibung |
|------|-------------|
| `--version`, `-V` | Versionsnummer anzeigen |
| `--help`, `-h` | Hilfe anzeigen |

## Exit-Codes

| Code | Bedeutung |
|------|---------|
| `0` | Erfolg |
| `1` | Fehler |
| `2` | Validierung fehlgeschlagen |

## Konfiguration

Idiomark kann über Umgebungsvariablen konfiguriert werden:

```bash
# API key for inference
export IDIOMARK_API_KEY="your-key-here"

# Default model
export Idiomark_MODEL="gpt-4"

# Default port for serve command
export Idiomark_PORT="3000"
```

Oder über eine Config-Datei unter `~/.idiomarkrc`:

```json
{
  "model": "gpt-4",
  "port": 3000,
  "outputDir": "~/.idiomark"
}
```
