# Proyectores

Aplica personalidades de Idiomark a sistemas externos: servidores MCP, agentes de compras, APIs HTTP, bots de gaming y más.

## Descripción general {#overview}

Los **proyectores** son adaptadores que **proyectan** personalidades de Idiomark **sobre** sistemas externos (lo contrario de los adaptadores, que **extraen** personalidades **de** las plataformas).

```
┌─────────────────────┐         ┌──────────────────────┐
│  Idiomark Personality    │────────▶│  External System     │
│  (voice, values)    │  Apply  │  (MCP, UCP, Games)   │
└─────────────────────┘         └──────────────────────┘
```

## Proyectores disponibles

| Proyector       | Descripción                                                      | Paquete                  |
| --------------- | ---------------------------------------------------------------- | ------------------------ |
| **MCP Server**  | Servidor Model Context Protocol con herramientas orientadas a personalidad | `@idiomark/projectors/mcp`    |
| **UCP Adapter** | Agente de compras Universal Commerce Protocol                    | `@idiomark/projectors/ucp`    |
| **HTTP Server** | API REST que responde con personalidad                           | `@idiomark/projectors/http`   |
| **Gaming**      | NPCs y chat bots dentro del juego (Minecraft, Roblox, VRChat, Fortnite) | `@idiomark/projectors/gaming` |

## Arquitectura {#architecture}

Todos los proyectores extienden `BaseProjectionAdapter`, que proporciona:

| Característica | Descripción                              |
| ------------- | ---------------------------------------- |
| Rate Limiting | Limitación de peticiones configurable    |
| Caching       | Caché de aplicaciones de personalidad    |
| Retry Logic   | Reintentos automáticos con backoff exponencial |
| Metrics       | Conteo de peticiones, seguimiento de latencia |
| Events        | Emisión de eventos para observabilidad    |

### Modos de personalidad

Todos los proyectores admiten tres modos de aplicación de personalidad:

| Modo       | Descripción                     |
| ---------- | ------------------------------- |
| `strict`   | Aplicación de personalidad máxima |
| `balanced` | Personalidad equilibrada (por defecto)  |
| `subtle`   | Toques sutiles de personalidad        |

---

## MCP Server

Crea un servidor MCP que expone tu personalidad como herramientas y recursos.

### Herramientas expuestas

| Herramienta         | Descripción                                                    |
| ------------------- | -------------------------------------------------------------- |
| `generate_response` | Genera respuestas con tu personalidad                       |
| `get_personality`   | Consulta metadatos de personalidad (voz, valores, dominios, conocimiento) |
| `get_system_prompt` | Obtiene la codificación del system prompt                 |
| `get_health`        | Health check con métricas                                      |

### Recursos expuestos

| Recurso             | Descripción                                  |
| -------------------- | -------------------------------------------- |
| `idiomark:///personality` | Archivo Idiomark completo                                |
| `idiomark:///voice`       | Perfil de voz (tono, formalidad, humor, etc.) |
| `idiomark:///values`      | Valores y principios centrales                   |
| `idiomark:///domains`     | Áreas de expertise e interés              |

### Uso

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

### Configuración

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

Crea un agente de compras Universal Commerce Protocol impregnado de tu personalidad.

### Características

- **Integración de personalidad**: estilo de interacción (tono, formalidad, humor)
- **Alineación de valores**: recomendaciones de productos acordes a tus valores
- **Coincidencia de dominios**: prioriza productos de tus dominios de interés
- **Coincidencia de voz**: descripciones de producto en tu estilo de comunicación

### Uso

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

### Campos del perfil UCP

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

API REST sencilla que aplica tu personalidad a las peticiones entrantes.

### Endpoints

| Endpoint         | Método | Descripción                        |
| ---------------- | ------ | ---------------------------------- |
| `/generate`      | POST   | Genera respuesta con personalidad |
| `/stream`        | POST   | Respuesta en streaming (SSE)              |
| `/personality`   | GET    | Ver el JSON de personalidad              |
| `/system-prompt` | GET    | Ver el system prompt                 |
| `/health`        | GET    | Health check con métricas          |

### Uso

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

### Ejemplo de petición

```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello!", "mode": "balanced"}'
```

---

## Adaptadores de gaming

Crea bots y NPCs dentro del juego con personalidad propia.

### Juegos soportados

| Juego          | Adaptador            | Características                            |
| ------------- | ------------------ | ----------------------------------- |
| **Minecraft** | `MinecraftAdapter` | Respuestas de chat, gestión de comandos    |
| **Roblox**    | `RobloxAdapter`    | Interacción con el juego, funciones sociales   |
| **VRChat**    | `VRChatAdapter`    | Interacciones en el mundo, comportamiento del avatar |
| **Fortnite**  | `FortniteAdapter`  | Chat y comandos de battle royale     |

### Uso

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

### Características de gaming

- **Personalidad en el chat**: chat dentro del juego con tu voz
- **Comportamiento de NPC**: respuestas de personaje orientadas a personalidad
- **Gestión de comandos**: comandos personalizados con personalidad
- **Personalización de avatar**: expresa la personalidad a través de la apariencia

---

## Inicio rápido con la CLI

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

Crea un nuevo adaptador de proyección a partir de una plantilla.

```bash
idiomark projector create <name> [options]
```

### Argumentos

| Argumento | Descripción                       |
| -------- | --------------------------------- |
| `name`   | Nombre del adaptador (kebab-case) |

### Opciones

| Flag            | Alias | Descripción                         | Por defecto        |
| --------------- | ----- | ----------------------------------- | -------------- |
| `--type`        | `-t`  | Tipo de adaptador                        | `mcp`          |
| `--personality` | `-p`  | Ruta al archivo Idiomark                    | Obligatorio       |
| `--output`      | `-o`  | Directorio de salida                    | `./<name>`     |
| `--description` | `-d`  | Descripción del adaptador                 | Autogenerada |
| `--port`        |       | Puerto para adaptadores HTTP              | `3000`         |
| `--transport`   |       | Transporte para MCP (`stdio`\|`http`) | `stdio`        |
| `--game`        |       | Tipo de juego para adaptadores de gaming       | -              |
| `--template`    |       | Ruta de plantilla personalizada                | -              |
| `--minimal`     |       | Generar plantilla mínima           | `false`        |
| `--force`       | `-f`  | Sobrescribir directorio existente        | `false`        |
| `--dry-run`     |       | Mostrar archivos sin crearlos         | `false`        |

### Tipos de adaptador

| Tipo        | Descripción                         |
| ----------- | ----------------------------------- |
| `mcp`       | Servidor Model Context Protocol       |
| `ucp`       | Adaptador Universal Commerce Protocol |
| `http`      | Servidor API REST HTTP                |
| `minecraft` | Bot de servidor de Minecraft                |
| `roblox`    | Adaptador del juego Roblox                 |
| `vrchat`    | Adaptador de mundos de VRChat                |
| `fortnite`  | Adaptador del juego Fortnite               |

### Ejemplos {#examples}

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

### Salida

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

Valida un adaptador de proyección (TypeScript, imports, esquema Idiomark).

```bash
idiomark projector validate <path> [options]
```

### Argumentos

| Argumento | Descripción               |
| -------- | ------------------------- |
| `path`   | Ruta al directorio del adaptador |

### Opciones

| Flag           | Alias | Descripción                  | Por defecto |
| -------------- | ----- | ---------------------------- | ------- |
| `--typescript` | `-t`  | Comprobar la compilación de TypeScript | `true`  |
| `--imports`    | `-i`  | Verificar que los imports se resuelven       | `true`  |
| `--schema`     | `-s`  | Validar el esquema Idiomark          | `true`  |
| `--strict`     |       | Activar el modo estricto           | `false` |
| `--fix`        |       | Corregir problemas automáticamente              | `false` |

### Ejemplos

```bash
# Basic validation
idiomark projector validate ./my-server

# Skip TypeScript compilation
idiomark projector validate ./my-server --no-typescript

# Strict validation with auto-fix
idiomark projector validate ./my-server --strict --fix
```

### Salida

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

Prueba un adaptador de proyección con varios modos de test.

```bash
idiomark projector test <path> [options]
```

### Argumentos

| Argumento | Descripción               |
| -------- | ------------------------- |
| `path`   | Ruta al directorio del adaptador |

### Opciones

| Flag            | Alias | Descripción               | Por defecto |
| --------------- | ----- | ------------------------- | ------- |
| `--unit`        | `-u`  | Ejecutar tests unitarios            | `true`  |
| `--integration` | `-I`  | Ejecutar tests de integración     | `false` |
| `--coverage`    | `-c`  | Generar informe de cobertura  | `false` |
| `--personality` | `-p`  | Probar con una personalidad Idiomark | -       |
| `--watch`       | `-w`  | Modo watch                | `false` |
| `--verbose`     | `-v`  | Salida detallada            | `false` |

### Ejemplos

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

### Salida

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

Lista todos los proyectores del workspace.

```bash
idiomark projector list [options]
```

### Opciones

| Flag       | Alias | Descripción      | Por defecto |
| ---------- | ----- | ---------------- | ------- |
| `--type`   | `-t`  | Filtrar por tipo   | Todos     |
| `--status` | `-s`  | Filtrar por estado | Todos     |
| `--search` |       | Buscar por nombre   | -       |
| `--json`   | `-j`  | Salida JSON      | `false` |
| `--table`  |       | Formato tabla     | `true`  |

### Ejemplos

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

### Salida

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

Muestra información detallada sobre un adaptador.

```bash
idiomark projector info <path> [options]
```

### Argumentos

| Argumento | Descripción               |
| -------- | ------------------------- |
| `path`   | Ruta al directorio del adaptador |

### Opciones

| Flag             | Alias | Descripción       | Por defecto |
| ---------------- | ----- | ----------------- | ------- |
| `--json`         | `-j`  | Salida JSON       | `false` |
| `--dependencies` | `-d`  | Mostrar dependencias | `true`  |

### Ejemplos

```bash
# Show adapter info
idiomark projector info ./my-server

# JSON output
idiomark projector info ./my-server --json
```

### Salida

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

Añade herramientas a un adaptador MCP existente.

```bash
idiomark projector add-tools <path> [options]
```

### Argumentos

| Argumento | Descripción               |
| -------- | ------------------------- |
| `path`   | Ruta al directorio del adaptador |

### Opciones

| Flag            | Alias | Descripción         | Por defecto |
| --------------- | ----- | ------------------- | ------- |
| `--interactive` | `-i`  | Modo interactivo    | `false` |
| `--tool`        | `-t`  | Nombre(s) de herramienta a añadir | -       |

### Ejemplos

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

Añade recursos a un adaptador MCP existente.

```bash
idiomark projector add-resources <path> [options]
```

### Argumentos

| Argumento | Descripción               |
| -------- | ------------------------- |
| `path`   | Ruta al directorio del adaptador |

### Opciones

| Flag            | Alias | Descripción             | Por defecto |
| --------------- | ----- | ----------------------- | ------- |
| `--interactive` | `-i`  | Modo interactivo        | `false` |
| `--resource`    | `-r`  | Nombre(s) de recurso a añadir | -       |

### Ejemplos

```bash
# Interactive mode
idiomark projector add-resources ./my-server --interactive

# Add specific resources
idiomark projector add-resources ./my-server \
  --resource config \
  --resource logs
```

---

## Estructura del adaptador generado

### Adaptador MCP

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

### Adaptador de gaming (Minecraft)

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

### Adaptador HTTP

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

## Variables de entorno

| Variable          | Descripción              | Por defecto |
| ----------------- | ------------------------ | ------- |
| `IDIOMARK_API_KEY`     | Clave de API para inferencia    | -       |
| `Idiomark_MODEL`       | Modelo por defecto            | `gpt-4` |
| `Idiomark_ADAPTER_DIR` | Directorio de salida por defecto | `.`     |

## Comandos relacionados

- [`idiomark extract`](./cli.md#idiomark-extract) - Extrae la personalidad de las plataformas
- [`idiomark validate`](./cli.md#idiomark-validate) - Valida archivos Idiomark
- [`idiomark serve`](./cli.md#idiomark-serve) - Inicia el servidor de inferencia
