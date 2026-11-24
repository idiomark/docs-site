# Referencia de la CLI de Idiomark

Referencia completa de todos los comandos de la CLI de Idiomark.

## Instalación

```bash
npm install -g @idiomark/cli
```

## Comandos

### `idiomark extract` {#idiomark-extract}

Extrae datos de personalidad de las plataformas conectadas.

```bash
idiomark extract [options]
```

**Opciones:**

| Flag | Alias | Descripción | Por defecto |
|------|-------|-------------|---------|
| `--twitter` | `-t` | Incluir datos de Twitter | - |
| `--github` | `-g` | Incluir datos de GitHub | - |
| `--reddit` | `-r` | Incluir datos de Reddit | - |
| `--output` | `-o` | Ruta del archivo de salida | `entity.idiomark` |
| `--sample-size` | `-s` | Número de posts a analizar | `1000` |
| `--verbose` | `-v` | Salida detallada | `false` |

**Ejemplos:**

```bash
# Extraer solo de Twitter
idiomark extract --twitter -o me.idiomark

# Extraer de múltiples fuentes
idiomark extract -t -g -r -o me.idiomark

# Tamaño de muestra personalizado
idiomark extract --github --sample-size 5000 -o me.idiomark

# Salida detallada para depuración
idiomark extract -t -v -o me.idiomark
```

**Salida:**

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

### `idiomark validate` {#idiomark-validate}

Valida un archivo Idiomark contra el esquema del protocolo.

```bash
idiomark validate <file> [options]
```

**Argumentos:**

| Argumento | Descripción |
|----------|-------------|
| `file` | Ruta del archivo .idiomark a validar |

**Opciones:**

| Flag | Alias | Descripción | Por defecto |
|------|-------|-------------|---------|
| `--strict` | `-s` | Activa el modo de validación estricta | `false` |

**Ejemplos:**

```bash
# Validación básica
idiomark validate me.idiomark

# Validación estricta (comprueba todos los campos)
idiomark validate me.idiomark --strict
```

**Salida:**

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

**Salida de error:**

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

### `idiomark serve` {#idiomark-serve}

Inicia un servidor de inferencia local con una personalidad.

```bash
idiomark serve <file> [options]
```

**Argumentos:**

| Argumento | Descripción |
|----------|-------------|
| `file` | Ruta del archivo .idiomark a servir |

**Opciones:**

| Flag | Alias | Descripción | Por defecto |
|------|-------|-------------|---------|
| `--port` | `-p` | Puerto donde escuchar | `3000` |
| `--model` | `-m` | Modelo de IA a usar | `gpt-4` |

**Ejemplos:**

```bash
# Iniciar el servidor en el puerto por defecto
idiomark serve me.idiomark

# Puerto personalizado
idiomark serve me.idiomark --port 8080

# Usar otro modelo
idiomark serve me.idiomark --model claude-3-opus
```

**Salida:**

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

Muestra información detallada sobre un archivo Idiomark.

```bash
idiomark info <file>
```

**Argumentos:**

| Argumento | Descripción |
|----------|-------------|
| `file` | Ruta del archivo .idiomark a inspeccionar |

**Ejemplos:**

```bash
idiomark info me.idiomark
```

**Salida:**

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

Crea y gestiona adaptadores de proyección que aplican personalidades Idiomark a sistemas externos.

```bash
idiomark projection-adapter <subcommand> [options]
```

**Subcomandos:**
- `create` - Crear un adaptador nuevo a partir de una plantilla
- `validate` - Validar un adaptador (TypeScript, imports, esquema)
- `test` - Probar un adaptador con cobertura
- `list` - Listar todos los adaptadores
- `info` - Mostrar información del adaptador
- `add-tools` - Añadir tools a un adaptador MCP
- `add-resources` - Añadir resources a un adaptador MCP

**Ejemplos:**

```bash
# Crear un adaptador de servidor MCP
idiomark projection-adapter create my-server --type mcp --personality me.idiomark

# Validar un adaptador
idiomark projection-adapter validate ./my-server

# Probar con cobertura
idiomark projection-adapter test ./my-server --coverage

# Listar todos los adaptadores
idiomark projection-adapter list --type mcp
```

📖 **Documentación completa:** Consulta [Projectors](./projectors) para la referencia completa.

---

## Opciones globales

| Flag | Descripción |
|------|-------------|
| `--version`, `-V` | Mostrar el número de versión |
| `--help`, `-h` | Mostrar la ayuda |

## Códigos de salida

| Código | Significado |
|------|---------|
| `0` | Éxito |
| `1` | Error |
| `2` | Validación fallida |

## Configuración

Idiomark puede configurarse mediante variables de entorno:

```bash
# API key para inferencia
export IDIOMARK_API_KEY="your-key-here"

# Modelo por defecto
export Idiomark_MODEL="gpt-4"

# Puerto por defecto para el comando serve
export Idiomark_PORT="3000"
```

O mediante un archivo de configuración en `~/.idiomarkrc`:

```json
{
  "model": "gpt-4",
  "port": 3000,
  "outputDir": "~/.idiomark"
}
```
