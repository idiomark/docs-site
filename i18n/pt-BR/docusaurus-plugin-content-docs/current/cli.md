# Referência do CLI do Idiomark

Referência completa de todos os comandos do CLI do Idiomark.

## Instalação

```bash
npm install -g @idiomark/cli
```

## Comandos

### `idiomark extract` {#idiomark-extract}

Extrai dados de personalidade das plataformas conectadas.

```bash
idiomark extract [options]
```

**Opções:**

| Flag | Alias | Descrição | Padrão |
|------|-------|-------------|---------|
| `--twitter` | `-t` | Incluir dados do Twitter | - |
| `--github` | `-g` | Incluir dados do GitHub | - |
| `--reddit` | `-r` | Incluir dados do Reddit | - |
| `--output` | `-o` | Caminho do arquivo de saída | `entity.idiomark` |
| `--sample-size` | `-s` | Número de posts a analisar | `1000` |
| `--verbose` | `-v` | Saída detalhada | `false` |

**Exemplos:**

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

**Saída:**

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

Valida um arquivo Idiomark contra o schema do protocolo.

```bash
idiomark validate <file> [options]
```

**Argumentos:**

| Argumento | Descrição |
|----------|-------------|
| `file` | Caminho do arquivo .idiomark a validar |

**Opções:**

| Flag | Alias | Descrição | Padrão |
|------|-------|-------------|---------|
| `--strict` | `-s` | Ativa o modo de validação estrita | `false` |

**Exemplos:**

```bash
# Basic validation
idiomark validate me.idiomark

# Strict validation (checks all fields)
idiomark validate me.idiomark --strict
```

**Saída:**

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

**Saída de erro:**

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

Inicia um servidor de inferência local com uma personalidade.

```bash
idiomark serve <file> [options]
```

**Argumentos:**

| Argumento | Descrição |
|----------|-------------|
| `file` | Caminho do arquivo .idiomark a servir |

**Opções:**

| Flag | Alias | Descrição | Padrão |
|------|-------|-------------|---------|
| `--port` | `-p` | Porta em que o servidor escuta | `3000` |
| `--model` | `-m` | Modelo de IA a usar | `gpt-4` |

**Exemplos:**

```bash
# Start server on default port
idiomark serve me.idiomark

# Custom port
idiomark serve me.idiomark --port 8080

# Use different model
idiomark serve me.idiomark --model claude-3-opus
```

**Saída:**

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

Exibe informações detalhadas sobre um arquivo Idiomark.

```bash
idiomark info <file>
```

**Argumentos:**

| Argumento | Descrição |
|----------|-------------|
| `file` | Caminho do arquivo .idiomark a inspecionar |

**Exemplos:**

```bash
idiomark info me.idiomark
```

**Saída:**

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

Cria e gerencia projection adapters que aplicam personalidades Idiomark a sistemas externos.

```bash
idiomark projection-adapter <subcommand> [options]
```

**Subcomandos:**
- `create` - Cria um novo adapter a partir de um template
- `validate` - Valida um adapter (TypeScript, imports, schema)
- `test` - Testa um adapter com cobertura
- `list` - Lista todos os adapters
- `info` - Exibe informações do adapter
- `add-tools` - Adiciona tools a um adapter MCP
- `add-resources` - Adiciona resources a um adapter MCP

**Exemplos:**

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

📖 **Documentação completa:** veja [Projectors](./projectors) para a referência completa.

---

## Opções globais

| Flag | Descrição |
|------|-------------|
| `--version`, `-V` | Mostra o número da versão |
| `--help`, `-h` | Mostra a ajuda |

## Códigos de saída

| Código | Significado |
|------|---------|
| `0` | Sucesso |
| `1` | Erro |
| `2` | Falha de validação |

## Configuração

O Idiomark pode ser configurado via variáveis de ambiente:

```bash
# API key for inference
export IDIOMARK_API_KEY="your-key-here"

# Default model
export Idiomark_MODEL="gpt-4"

# Default port for serve command
export Idiomark_PORT="3000"
```

Ou via arquivo de configuração em `~/.idiomarkrc`:

```json
{
  "model": "gpt-4",
  "port": 3000,
  "outputDir": "~/.idiomark"
}
```
