# Servidor MCP de Idiomark

El servidor MCP (Model Context Protocol) de Idiomark permite a asistentes de IA como Claude entender y aplicar el contexto de personalidad. Piénsalo como **Context7 para personalidad** - mientras que Context7 sirve documentación de código, esto sirve "documentación" de personalidad.

## Resumen {#overview}

El servidor MCP opera en dos modos distintos:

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

### Modo Context

**Acceso de solo lectura a los datos de personalidad.** Sin llamadas a APIs externas, todos los datos permanecen locales. Es el modo por defecto cuando no se proporciona configuración de LLM.

**Tools disponibles:**
- `query_domain` - Consultar la experiencia de dominio de la personalidad
- `check_value_conflict` - Comprobar si un texto entra en conflicto con los valores de la personalidad
- `get_voice` - Obtener los parámetros de voz (tono, formalidad, humor, etc.)
- `get_system_prompt` - Obtener el system prompt de esta personalidad

**Resources disponibles:**
- `idiomark:///personality` - Archivo completo de personalidad Idiomark
- `idiomark:///metadata` - Metadatos del archivo Idiomark
- `idiomark:///voice` - Características de voz
- `idiomark:///values` - Valores y principios centrales
- `idiomark:///domains` - Áreas de experiencia de dominio
- `idiomark:///knowledge` - Grafo de conocimiento
- `idiomark:///patterns` - Patrones de comunicación

### Modo Engine

**Modo generativo con personalidad aplicada.** Requiere un LLM (local o en la nube). Habilita todas las tools de Context más las tools generativas.

**Tools adicionales:**
- `generate_response` - Generar una respuesta de IA con la personalidad aplicada
- `apply_voice` - Transformar texto para que coincida con la voz de la personalidad
- `suggest_actions` - Sugerir acciones basadas en los valores de la personalidad
- `evaluate_alignment` - Evaluar cómo de bien un texto se alinea con la personalidad

:::tip Privacidad primero
Para máxima privacidad, usa el modo Engine con un LLM local como Ollama. Tus datos de personalidad nunca salen de tu máquina.
:::

## Instalación

```bash
npm install @idiomark/mcp
```

O úsalo directamente con npx (sin instalación):

```bash
npx @idiomark/mcp --file ./me.idiomark
```

### Requisitos

- Node.js 18.0.0 o superior
- Un archivo Idiomark (plano de personalidad)

## Inicio rápido

### Modo Context (por defecto)

La configuración más sencilla - acceso de solo lectura a los datos de personalidad sin necesidad de LLM:

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark'
  // Sin config de llm = modo Context
})

await server.start()
```

### Modo Engine con LLM local

Para capacidades generativas manteniendo los datos en el dispositivo:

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

### Modo Engine con LLM en la nube

Para capacidades generativas usando tu propia API key:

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

:::warning Transmisión de datos
Al usar LLMs en la nube (Anthropic, OpenAI), tus datos de personalidad se enviarán al proveedor del LLM. Solo usa esta opción si aceptas esta transmisión de datos.
:::

## Uso por CLI

El servidor MCP incluye una CLI para una configuración y prueba rápidas.

### Comandos básicos

```bash
# Modo Context (automático)
npx @idiomark/mcp --file ./me.idiomark

# Modo Engine (LLM local)
npx @idiomark/mcp --file ./me.idiomark --llm-type ollama

# Modo Engine (API key)
npx @idiomark/mcp --file ./me.idiomark --llm-type anthropic --api-key $ANTHROPIC_API_KEY

# Transporte HTTP
npx @idiomark/mcp --file ./me.idiomark --transport http --port 3000
```

### Opciones de la CLI

| Flag | Alias | Descripción | Por defecto |
|------|-------|-------------|---------|
| `--file` | `-f` | Ruta del archivo Idiomark (requerido) | - |
| `--transport` | `-t` | Tipo de transporte: stdio o http | `stdio` |
| `--port` | `-p` | Puerto para el transporte HTTP | `3000` |
| `--llm-type` | | Proveedor de LLM | - |
| `--llm-model` | `-m` | Nombre del modelo | `llama3.2` (para ollama) |
| `--api-key` | `-k` | API key para LLMs en la nube | - |
| `--llm-base-url` | | URL base personalizada para la API del LLM | - |
| `--accept-data-upload` | | Aceptar el envío de datos al LLM en la nube | `false` |
| `--help` | `-h` | Mostrar el mensaje de ayuda | - |

### Proveedores de LLM soportados

#### LLMs locales (privacidad primero)

| Proveedor | Tipo | Privacidad | API Key |
|----------|------|---------|---------|
| **Ollama** | `ollama` | Total - los datos permanecen locales | No requerida |
| **LM Studio** | `lmstudio` | Total - los datos permanecen locales | No requerida |
| **LocalAI** | `localai` | Total - los datos permanecen locales | No requerida |
| **Jan** | `jan` | Total - los datos permanecen locales | No requerida |

#### LLMs en la nube (API key del usuario)

| Proveedor | Tipo | Privacidad | API Key |
|----------|------|---------|---------|
| **Anthropic** | `anthropic` | Datos enviados al proveedor | Requerida |
| **OpenAI** | `openai` | Datos enviados al proveedor | Requerida |

## Integración con Claude Desktop

El servidor MCP se integra a la perfección con Claude Desktop.

### Configuración sencilla

Añade esto a tu archivo de configuración de Claude Desktop (`~/Library/Application Support/Claude/claude_desktop_config.json` en macOS):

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

### Con LLM local (Ollama)

Para capacidades generativas con privacidad:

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

### Con API key en la nube

Para máxima capacidad:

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

:::info Ubicaciones del archivo de configuración
- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
- **Linux**: `~/.config/Claude/claude_desktop_config.json`
:::

## Referencia de la API

### Clase IdiomarkMCPServer

Clase principal del servidor para crear un servidor MCP.

#### Constructor

```typescript
new IdiomarkMCPServer(config: IdiomarkMCPServerConfig)
```

#### Opciones de configuración

```typescript
interface IdiomarkMCPServerConfig {
  // Ruta del archivo Idiomark o objeto IdiomarkFile
  idiomarkFile: string | IdiomarkFile

  // Tipo de transporte (por defecto: 'stdio')
  transport?: 'stdio' | 'http'

  // Puerto para el transporte HTTP (por defecto: 3000)
  port?: number

  // Configuración del modo del servidor
  mode?: ServerModeConfig

  // Proveedor de claves para archivos Idiomark cifrados
  keyProvider?: () => string | Promise<string>
}
```

#### Métodos

##### `start()`

Inicia el servidor MCP.

```typescript
await server.start()
```

##### `stop()`

Detiene el servidor MCP.

```typescript
await server.stop()
```

##### `getTools()`

Obtiene las tools MCP disponibles según el modo actual.

```typescript
const tools = server.getTools()
```

##### `getResources()`

Obtiene los resources MCP disponibles.

```typescript
const resources = server.getResources()
```

### Tipos de configuración de modos

#### ContextModeConfig

```typescript
interface ContextModeConfig {
  mode: 'context'
  // El modo Context es de solo lectura - no se necesita config de LLM
}
```

#### EngineModeConfig

```typescript
interface EngineModeConfig {
  mode: 'engine'
  llm: LLMConfig
  acceptDataUpload?: boolean // Para LLMs en la nube
}
```

#### Tipos de configuración de LLM

**LLM local:**

```typescript
interface LocalLLMConfig {
  type: 'ollama' | 'lmstudio' | 'localai' | 'jan'
  model: string
  baseUrl?: string
}
```

**LLM en la nube:**

```typescript
interface CloudLLMConfig {
  type: 'anthropic' | 'openai'
  apiKey: string
  model?: string
  baseUrl?: string
}
```

## Referencia de tools

### Tools del modo Context

#### query_domain

Consulta la experiencia de dominio de la personalidad. Devuelve la puntuación de confianza y la evidencia.

```typescript
// Entrada
{
  domain: string // Nombre del dominio (p. ej., "rust", "web-development")
}

// Salida
{
  found: boolean,
  domain: { name: string, confidence: number, evidence: string[] } | null,
  message: string
}
```

#### check_value_conflict

Comprueba si un texto entra en conflicto con los valores de la personalidad.

```typescript
// Entrada
{
  text: string // Texto a comprobar contra los valores
}

// Salida
{
  hasConflict: boolean,
  conflicts: Array<{ name: string, sentiment: string }>,
  message: string
}
```

#### get_voice

Obtiene los parámetros de voz de la personalidad.

```typescript
// Entrada
{} // No se requieren parámetros

// Salida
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

Obtiene un system prompt para esta personalidad.

```typescript
// Entrada
{
  mode?: 'strict' | 'balanced' | 'subtle',  // por defecto: 'balanced'
  includeInstructions?: boolean              // por defecto: true
}

// Salida: string (system prompt)
```

### Tools del modo Engine (adicionales)

#### generate_response

Genera una respuesta de IA con la personalidad aplicada.

```typescript
// Entrada
{
  message: string,
  mode?: 'strict' | 'balanced' | 'subtle',
  context?: Array<{
    role: 'user' | 'assistant' | 'system',
    content: string
  }>
}

// Salida: string (respuesta generada)
```

#### apply_voice

Transforma el texto para que coincida con la voz de la personalidad conservando el significado.

```typescript
// Entrada
{
  text: string,
  strength?: number  // 0-1, por defecto 1
}

// Salida: string (texto transformado)
```

#### suggest_actions

Sugiere acciones basadas en los valores y dominios de la personalidad.

```typescript
// Entrada
{
  situation: string,
  options?: string[]  // Opciones predefinidas opcionales a considerar
}

// Salida: string (acciones sugeridas con razonamiento)
```

#### evaluate_alignment

Evalúa cómo de bien un texto se alinea con la personalidad.

```typescript
// Entrada
{
  text: string,
  aspect?: 'voice' | 'values' | 'overall'  // por defecto: 'overall'
}

// Salida: string (puntuación de alineación, fortalezas, debilidades, sugerencias)
```

## Referencia de resources

Accede a los datos de personalidad directamente vía los resources MCP:

| URI | Nombre | Descripción |
|-----|------|-------------|
| `idiomark:///personality` | Personality | Archivo completo de personalidad Idiomark |
| `idiomark:///metadata` | Metadata | Metadatos del archivo Idiomark (info de entidad, detalles de extracción) |
| `idiomark:///voice` | Voice Profile | Características de voz |
| `idiomark:///values` | Core Values | Valores y principios |
| `idiomark:///domains` | Domain Knowledge | Áreas de experiencia con puntuaciones de confianza |
| `idiomark:///knowledge` | Knowledge Graph | Términos frecuentes, menciones, temas |
| `idiomark:///patterns` | Communication Patterns | Patrones de escritura (longitud de frases, uso de emojis) |

## Transporte HTTP

Para escenarios que no sean stdio, usa el transporte HTTP:

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  transport: 'http',
  port: 3000
})

await server.start()
```

### Endpoints HTTP

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/` | Manejador de mensajes JSON-RPC |
| `GET` | `/health` | Endpoint de comprobación de salud |

### Respuesta del health check

```json
{
  "status": "ok",
  "server": "idiomark-mcp",
  "mode": "context"
}
```

## Seguridad

### Archivos Idiomark cifrados

Los archivos Idiomark pueden cifrarse para una seguridad adicional. Las claves permanecen locales y los datos nunca salen de tu máquina.

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark.enc',
  keyProvider: async () => {
    // Devolver la clave de descifrado
    return await getKeyFromUser()
  }
})
```

### Consentimiento de datos con LLMs en la nube

Usar LLMs en la nube requiere consentimiento explícito:

```bash
npx @idiomark/mcp \
  --file ./me.idiomark \
  --llm-type anthropic \
  --api-key $ANTHROPIC_API_KEY \
  --accept-data-upload
```

:::caution Importante
Al usar LLMs en la nube, se te avisará antes de enviar los datos. Solo continúes si entiende y acepta que sus datos de personalidad se transmitirán al proveedor del LLM.
:::

## Comparación de modos

| Característica | Modo Context | Modo Engine (Local) | Modo Engine (Nube) |
|---------|-------------|---------------------|---------------------|
| **Privacidad** | Máxima - los datos permanecen locales | Máxima - los datos permanecen locales | Datos enviados al proveedor |
| **Tools de consulta** | Sí | Sí | Sí |
| **Tools generativas** | No | Sí | Sí |
| **LLM requerido** | No | Sí (local) | Sí (API key) |
| **Generación de respuestas** | No | Sí | Sí |
| **Transformación de voz** | No | Sí | Sí |
| **Sugerencias de acciones** | No | Sí | Sí |
| **Evaluación de alineación** | No | Sí | Sí |

## Comparación con herramientas similares

| Característica | @idiomark/mcp | Context7 | Clueo |
|---------|----------|----------|-------|
| **Propósito** | Contexto de personalidad | Contexto de código | Motor de personalidad |
| **Extracción de datos** | 43+ plataformas | Codebases | Configuración manual |
| **Source-Available** | Sí (BUSL 1.1) | Sí (BUSL 1.1) | Sí (BUSL 1.1) |
| **Servidor MCP** | Sí | Sí | Sí |
| **LLM local** | Sí | No | Sí |
| **API key del usuario** | Sí | No | No |

## Arquitectura {#architecture}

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

## Resolución de problemas {#troubleshooting}

### Problemas comunes

**El servidor no arranca:**
- Asegúrate de tener Node.js 18+ instalado
- Verifica que la ruta del archivo Idiomark es correcta
- Comprueba los permisos del archivo

**La conexión con Ollama falla:**
- Verifica que Ollama está en ejecución: `ollama serve`
- Comprueba que el modelo está instalado: `ollama pull llama3.2`
- Verifica la URL base (por defecto: `http://localhost:11434`)

**La autenticación con el LLM en la nube falla:**
- Verifica que tu API key es válida
- Comprueba que la variable de entorno está bien establecida
- Asegúrate de tener créditos de API disponibles

### Modo de depuración

Activa el logging detallado para depurar:

```bash
DEBUG=idiomark:* npx @idiomark/mcp --file ./me.idiomark
```

## Recursos {#resources}

- [GitHub de Idiomark](https://github.com/idiomark)
- [Context7](https://github.com/upstash/context7) - Inspiración para este proyecto
- [Especificación MCP](https://spec.modelcontextprotocol.io/) - Documentación del Model Context Protocol
- [Ollama](https://ollama.ai/) - Runtime de LLM local
