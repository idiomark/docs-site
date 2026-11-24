# Référence CLI Idiomark

Référence complète de toutes les commandes de la CLI Idiomark.

## Installation

```bash
npm install -g @idiomark/cli
```

## Commandes

### `idiomark extract`

Extrayez les données de personnalité des plateformes connectées.

```bash
idiomark extract [options]
```

**Options :**

| Option | Alias | Description | Défaut |
|------|-------|-------------|---------|
| `--twitter` | `-t` | Inclure les données Twitter | - |
| `--github` | `-g` | Inclure les données GitHub | - |
| `--reddit` | `-r` | Inclure les données Reddit | - |
| `--output` | `-o` | Chemin du fichier de sortie | `entity.idiomark` |
| `--sample-size` | `-s` | Nombre de publications à analyser | `1000` |
| `--verbose` | `-v` | Sortie verbeuse | `false` |

**Exemples :**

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

**Sortie :**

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

Validez un fichier Idiomark par rapport au schéma du protocole.

```bash
idiomark validate <file> [options]
```

**Arguments :**

| Argument | Description |
|----------|-------------|
| `file` | Chemin du fichier .idiomark à valider |

**Options :**

| Option | Alias | Description | Défaut |
|------|-------|-------------|---------|
| `--strict` | `-s` | Activer le mode de validation stricte | `false` |

**Exemples :**

```bash
# Basic validation
idiomark validate me.idiomark

# Strict validation (checks all fields)
idiomark validate me.idiomark --strict
```

**Sortie :**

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

**Sortie en cas d'erreur :**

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

Démarrez un serveur d'inférence local avec une personnalité.

```bash
idiomark serve <file> [options]
```

**Arguments :**

| Argument | Description |
|----------|-------------|
| `file` | Chemin du fichier .idiomark à servir |

**Options :**

| Option | Alias | Description | Défaut |
|------|-------|-------------|---------|
| `--port` | `-p` | Port d'écoute | `3000` |
| `--model` | `-m` | Modèle d'IA à utiliser | `gpt-4` |

**Exemples :**

```bash
# Start server on default port
idiomark serve me.idiomark

# Custom port
idiomark serve me.idiomark --port 8080

# Use different model
idiomark serve me.idiomark --model claude-3-opus
```

**Sortie :**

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

Affichez des informations détaillées sur un fichier Idiomark.

```bash
idiomark info <file>
```

**Arguments :**

| Argument | Description |
|----------|-------------|
| `file` | Chemin du fichier .idiomark à inspecter |

**Exemples :**

```bash
idiomark info me.idiomark
```

**Sortie :**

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

Créez et gérez des adaptateurs de projection qui appliquent les personnalités Idiomark à des systèmes externes.

```bash
idiomark projection-adapter <subcommand> [options]
```

**Sous-commandes :**
- `create` - Créer un nouvel adaptateur à partir d'un template
- `validate` - Valider un adaptateur (TypeScript, imports, schéma)
- `test` - Tester un adaptateur avec couverture
- `list` - Lister tous les adaptateurs
- `info` - Afficher les informations d'un adaptateur
- `add-tools` - Ajouter des outils à un adaptateur MCP
- `add-resources` - Ajouter des ressources à un adaptateur MCP

**Exemples :**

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

📖 **Documentation complète :** voir [Projecteurs](./projectors) pour la référence intégrale.

---

## Options globales

| Option | Description |
|------|-------------|
| `--version`, `-V` | Afficher le numéro de version |
| `--help`, `-h` | Afficher l'aide |

## Codes de sortie

| Code | Signification |
|------|---------|
| `0` | Succès |
| `1` | Erreur |
| `2` | Échec de validation |

## Configuration

Idiomark peut être configuré via des variables d'environnement :

```bash
# API key for inference
export IDIOMARK_API_KEY="your-key-here"

# Default model
export Idiomark_MODEL="gpt-4"

# Default port for serve command
export Idiomark_PORT="3000"
```

Ou via un fichier de configuration dans `~/.idiomarkrc` :

```json
{
  "model": "gpt-4",
  "port": 3000,
  "outputDir": "~/.idiomark"
}
```
