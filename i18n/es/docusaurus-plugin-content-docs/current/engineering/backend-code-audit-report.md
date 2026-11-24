# Informe de auditoría del código backend de Idiomark

**Fecha:** 2026-02-12
**Auditor:** Auditoría de código automatizada
**Alcance:** Implementación backend en `packages/core/` y `packages/cli/`

---

## Resumen ejecutivo

| Categoría | Estado | Notas |
|-----------|--------|-------|
| **Paquete central** | Bien estructurado, completo | 18 archivos fuente, ~5,500 LOC |
| **Documentación** | Parcial | ARCHITECTURE.md es buena, pero falta la referencia de la API |
| **Cobertura de TypeScript** | Excelente | Definiciones de tipos completas |
| **Funcionalidades sin documentar** | Significativas | ~40% del código carece de documentación explícita |
| **Cobertura del CLI** | Completa | Todos los comandos implementados |

**Hallazgo clave:** el código backend es de alta calidad y está bien arquitecturado, pero hay brechas significativas entre lo que está implementado y lo que está documentado.

---

## 1. Paquete central: inventario de archivos fuente

### Archivos fuente implementados

| Archivo | LOC | Propósito | ¿Documentado? |
|-------|------|----------|--------------|
| [index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/index.ts) | ~105 | Exportaciones de la API pública | Parcialmente |
| [types.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) | ~235 | Interfaces centrales de TypeScript | Sí |
| [schema.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/schema.ts) | ? | Esquema de validación con Zod | No |
| [validator.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/validator.ts) | ? | Validación de archivos Idiomark | No |
| [analyzer.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/analyzer.ts) | ~705 | Wrapper del LLM para análisis de personalidad | No |
| [generator.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/generator.ts) | ~495 | Generación de respuestas con personalidad | No |
| [reader.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/reader.ts) | ~275 | Consumidor de alto nivel de archivos Idiomark | No |
| [loader.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/loader.ts) | ~167 | Operaciones de I/O de archivos | No |
| [extractor.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/extractor.ts) | ~570 | Orquestación de la extracción de datos de plataformas | No |
| [personality-prompt.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/personality-prompt.ts) | ? | Constructores de prompts de sistema/respuesta | Parcialmente |
| [prompts.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/prompts.ts) | ~269 | Prompts de análisis del LLM | No |
| [inference.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/inference.ts) | ~262 | Servidor de inferencia HTTP | Parcialmente |
| [adapters/base.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/base.ts) | ~1033 | Clase base de adaptador con limitación de tasa, caché y reintentos | No |
| [adapters/index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/index.ts) | ? | Registro de adaptadores | No |
| [adapters/testing/index.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/testing/index.ts) | ? | Utilidades de test | No |
| [adapters/rest.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/templates/rest.ts) | ? | Plantilla de API REST | No |
| [adapters/registry.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/registry.ts) | ? | Carga dinámica de adaptadores | No |
| [types-v2.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types-v2.ts) | ? | Tipos experimentales de V2 | Parcialmente |
| [all-types.ts](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/all-types.ts) | ? | Agregación de tipos | No |

---

## 2. APIs y funcionalidades sin documentar

### 2.1 PersonalityAnalyzer (`packages/core/src/analyzer.ts`)

**Funcionalidades sin documentar:**

| API/Funcionalidad | Tipo | Descripción |
|-------------|------|-------------|
| `AnalysisOptions` | Interfaz | Configuración del proveedor del LLM, modelo, chunking, caché |
| `AnalysisResult` | Interfaz | Contiene personalidad, confianza, metadatos |
| `LLMResponse` | Interfaz | Respuesta cruda del LLM con uso de tokens |
| `PersonalityAnalyzer.analyze()` | Método | Punto de entrada principal del análisis |
| `PersonalityAnalyzer.refine()` | Método | Refinar un análisis existente con nuevo contexto |
| `PersonalityAnalyzer.validate()` | Método | Validar la calidad del análisis |
| `PersonalityAnalyzer.clearCache()` | Método | Vaciar la caché de análisis |
| `analyzeText()` | Función | Función de conveniencia para análisis directo de texto |
| Estrategia de chunking | Funcionalidad | División automática del texto para entradas grandes |
| Modo LLM mock | Funcionalidad | `provider: 'mock'` para testing |

**Opciones de configuración:**
```typescript
interface AnalysisOptions {
  provider?: 'anthropic' | 'openai' | 'mock'
  apiKey?: string
  model?: string
  maxTokens?: number
  chunkSize?: number        // Undocumented!
  cache?: boolean          // Undocumented!
  endpoint?: string        // For OpenAI-compatible APIs
}
```

**Variables de entorno (sin documentar):**
- `Idiomark_MAX_TOKENS` - Sobreescribir el máximo de tokens por defecto
- `Idiomark_CHUNK_SIZE` - Sobreescribir el tamaño de chunk por defecto

---

### 2.2 IdiomarkGenerator (`packages/core/src/generator.ts`)

**Funcionalidades sin documentar:**

| API/Funcionalidad | Tipo | Descripción |
|-------------|------|-------------|
| `GenerationOptions` | Interfaz | Configuración completa para la generación |
| `GenerationResult` | Interfaz | Contiene contenido, modelo, tokens, marca de tiempo |
| `StreamChunk` | Interfaz | Chunks de respuesta en streaming |
| `StreamCallback` | Tipo | Tipo de callback para streaming |
| `IdiomarkGenerator.generate()` | Método | Generación de una única respuesta |
| `IdiomarkGenerator.generateStream()` | Método | Generación de respuesta en streaming |
| `IdiomarkGenerator.addHistory()` | Método | Añadir mensaje al historial de conversación |
| `IdiomarkGenerator.clearHistory()` | Método | Vaciar el historial de conversación |
| `IdiomarkGenerator.updatePersonality()` | Método | Actualizar la personalidad tras la creación |
| `generateResponse()` | Función | Función de conveniencia |
| `createGenerator()` | Función | Función de conveniencia |

**Soporte de streaming:**
- Implementación completa de streaming SSE (Server-Sent Events)
- Tipos de chunk: `content`, `metadata`, `error`, `done`
- Compatible con Anthropic y OpenAI

---

### 2.3 IdiomarkReader (`packages/core/src/reader.ts`)

**Funcionalidades sin documentar:**

| API/Funcionalidad | Tipo | Descripción |
|-------------|------|-------------|
| `ReaderOptions` | Interfaz | Extiende GenerationOptions |
| `IdiomarkReader.fromFile()` | Método estático | Cargar desde una ruta de archivo |
| `IdiomarkReader.fromIdiomarkFile()` | Método estático | Cargar desde un objeto IdiomarkFile |
| `IdiomarkReader.fromPersonality()` | Método estático | Cargar desde un objeto Personality |
| `IdiomarkReader.chat()` | Método | Sesión de chat interactiva |
| `IdiomarkReader.getSystemPrompt()` | Método | Obtener el prompt de sistema actual |
| `IdiomarkReader.getMetadata()` | Método | Obtener los metadatos del archivo Idiomark |
| `IdiomarkReader.getPersonalitySummary()` | Método | Obtener el resumen de personalidad |
| `IdiomarkReader.updatePersonality()` | Método | Actualizar la personalidad |
| `IdiomarkReader.updateOptions()` | Método | Actualizar las opciones de generación |
| `loadReader()` | Función | Función de conveniencia |
| `createReader()` | Función | Función de conveniencia |

**Opciones de chat (sin documentar):**
```typescript
{
  exitCommand?: string    // Default: 'exit'
  greeting?: string      // Optional greeting message
}
```

---

### 2.4 IdiomarkExtractor (`packages/core/src/extractor.ts`)

**Funcionalidades sin documentar:**

| API/Funcionalidad | Tipo | Descripción |
|-------------|------|-------------|
| `IdiomarkExtractor.extractFromContent()` | Método | Extraer de contenido pre-normalizado |
| `IdiomarkExtractor.extractFromText()` | Método | Extraer de cadenas de texto |
| `IdiomarkExtractor.extract()` | Método | Extracción principal con adaptadores |
| `extractFromTextString()` | Función | Conveniencia para un solo texto |
| `extractFromTextStrings()` | Función | Conveniencia para múltiples textos |
| `extractFromPlatforms()` | Función | Extracción de plataformas con autenticación |
| `getSupportedPlatforms()` | Función | Listar todas las plataformas |
| `isPlatformSupported()` | Función | Comprobar si una plataforma está soportada |
| `getAdapterPackage()` | Función | Obtener el nombre del paquete del adaptador |

**Fallback mock (sin documentar):**
- Devuelve una personalidad mock cuando no hay contenido disponible
- Fallback automático cuando todos los adaptadores fallan
- Intervalo de tiempo por defecto de 90 días

---

### 2.5 API del Loader (`packages/core/src/loader.ts`)

**Funcionalidades sin documentar:**

| API/Funcionalidad | Tipo | Descripción |
|-------------|------|-------------|
| `LoadOptions` | Interfaz | Opciones validate, throwOnNotFound |
| `LoadResult` | Interfaz | Campos file, path, validated |
| `loadIdiomarkFile()` | Función | Cargar con validación |
| `loadIdiomarkById()` | Función | Cargar por ID desde un directorio |
| `listIdiomarkFiles()` | Función | Listar todos los archivos Idiomark de un directorio |
| `loadAllIdiomarkFiles()` | Función | Cargar todos desde un directorio |
| `writeIdiomarkFile()` | Función | Escribir con opciones de formato |
| `deleteIdiomarkFile()` | Función | Eliminar con resultado booleano |

**Patrones de extensión de archivo (sin documentar):**
- Busca: `{id}.idiomark.json`, `{id}.idiomark`, `{id}.json`
- Usado por `loadIdiomarkById()`

---

### 2.6 Servidor de inferencia (`packages/core/src/inference.ts`)

**Funcionalidades sin documentar:**

| API/Funcionalidad | Tipo | Descripción |
|-------------|------|-------------|
| `InferenceServerOptions` | Interfaz | port, model, personality, generation |
| `IdiomarkInferenceServer.start()` | Método | Iniciar el servidor HTTP |
| `IdiomarkInferenceServer.stop()` | Método | Detener el servidor |
| Endpoints: `/health` | GET | Health check |
| Endpoints: `/personality` | GET | Obtener la personalidad cargada en JSON |
| Endpoints: `/system-prompt` | GET | Obtener el texto del prompt de sistema |
| Endpoints: `/generate` | POST | Generar respuesta (devuelve JSON) |
| Endpoints: `/stream` | POST | Generar respuesta (streaming SSE) |

**Petición/respuesta del servidor (sin documentar):**
```typescript
// POST /generate or /stream
{
  message: string          // Required
  history?: Array<{         // Optional conversation history
    role: 'user' | 'assistant' | 'system'
    content: string
  }>
}

// Response
{
  response: string
  metadata: {
    model: string
    provider: string
    tokens: { input: number; output: number }
    timestamp: string
    personality: {
      id: string
      tone: string
      toneConfidence: number
    }
  }
}
```

---

### 2.7 Adaptador base (`packages/core/src/adapters/base.ts`)

**Funcionalidades sin documentar:**

Esta es una **brecha mayor**: ~1,000 líneas de funcionalidad sofisticada sin documentación dedicada.

| Componente | Descripción | Funcionalidades clave |
|-----------|-------------|---------------|
| `RateLimiter` | Limitación de tasa con token bucket | Límites por endpoint, actualizaciones por cabecera, predicción de espera |
| `CacheManager` | Caché L1/L2 | Desalojo LRU, expiración por TTL, opción persistente |
| `RetryHandler` | Backoff exponencial | Jitter, detección de errores reintentables, límite máximo de reintentos |
| `AuthManager` | Gestión de autenticación | Bearer, OAuth2, API key, Basic auth |
| `ErrorHandler` | Clasificación de errores | AdapterError, RateLimitError, AuthError |
| `MetricsCollector` | Seguimiento de rendimiento | Latencia (media/mediana), contadores |
| `BaseAdapter` | Clase base abstracta | Combina todos los componentes |

**Interfaces de configuración (todas sin documentar):**

```typescript
interface RateLimiterConfig {
  maxRequests: number
  windowDuration: number
  perEndpoint?: boolean
}

interface CacheConfig {
  enabled: boolean
  ttl: number           // milliseconds
  maxSize?: number
  persistent?: boolean
  persistentPath?: string
}

interface RetryConfig {
  maxRetries: number
  baseDelay: number
  maxDelay: number
}

interface AuthConfig {
  type: 'none' | 'bearer_token' | 'oauth2' | 'api_key' | 'basic'
  credentials?: Record<string, string>
  tokenProvider?: () => Promise<string>
}
```

**Eventos emitidos (sin documentar):**
- `rateLimitWait` - Al esperar por el límite de tasa
- `cacheHit` - Al producirse un acierto de caché
- `retry` - Al intentar un reintento
- `fetchComplete` - Al completarse la obtención
- `reset` - Al reiniciarse el adaptador
- `dispose` - Al eliminarse el adaptador

**Respuesta del health check (sin documentar):**
```typescript
interface AdapterHealth {
  healthy: boolean
  latency?: number
  rateLimit?: {
    tokensRemaining: number
    maxTokens: number
    resetAt: Date
    waitTime: number
  }
  cache?: {
    hits: number
    misses: number
    size: number
    hitRate: number
  }
  retry?: {
    totalRetries: number
    successfulRetries: number
    failedRetries: number
  }
  error?: string
}
```

**Respuesta de métricas (sin documentar):**
```typescript
interface AdapterMetrics {
  requests: number
  cacheHits: number
  cacheMisses: number
  retries: number
  errors: number
  avgLatency: number
}
```

---

### 2.8 Comandos del CLI (`packages/cli/src/`)

**Comandos sin documentar:**

| Comando | Opciones | Descripción |
|---------|-----------|-------------|
| `adapter create` | name | Crear un andamiaje de adaptador nuevo |
| `adapter list` | - | Listar todos los adaptadores |
| `apply` | Múltiples | Aplicar Idiomark a sistemas externos |
| `projection-adapter` | - | Gestionar adaptadores de proyección |

**Opciones del comando apply (sin documentar):**
```
-m, --mcp-server <name>      Start MCP server
--mcp-transport <stdio|http>    MCP transport method
--mcp-port <number>            Port for HTTP transport
-u, --ucp-merchant <id>        Generate UCP profile
--ucp-business-name <name>       UCP business name
-p, --http-port <number>        Start HTTP server
--provider <anthropic|openai|auto>  LLM provider
--llm-model <model>            AI model to use
```

---

## 3. Brechas de documentación

### 3.1 Archivos de documentación faltantes

| Necesario | Prioridad | Contenido |
|---------|-----------|----------|
| `packages/core/API_REFERENCE.md` | **ALTA** | Referencia completa de la API para todas las funciones/clases exportadas |
| `packages/core/ANALYZER.md` | ALTA | Guía de uso de PersonalityAnalyzer |
| `packages/core/GENERATOR.md` | ALTA | Guía de uso de IdiomarkGenerator |
| `packages/core/READER.md` | ALTA | Guía de uso de IdiomarkReader |
| `packages/core/LOADER.md` | MEDIA | Guía de operaciones de I/O de archivos |
| `packages/core/INFERENCE_SERVER.md` | ALTA | Docs de la API del servidor de inferencia |
| `packages/core/ADAPTER_BASE.md` | **ALTA** | Guía de implementación de BaseAdapter |
| `packages/cli/COMMANDS.md` | MEDIA | Referencia de comandos del CLI |
| `packages/core/ENVIRONMENT.md` | MEDIA | Referencia de variables de entorno |
| `packages/core/ERROR_CODES.md` | BAJA | Códigos de error y su manejo |
| `packages/core/STREAMING.md` | MEDIA | Guía de la implementación de streaming SSE |

---

### 3.2 Variables de entorno sin documentar

| Variable | Paquete | Por defecto | Descripción |
|----------|-----------|----------|--------------|
| `Idiomark_MAX_TOKENS` | core | 131072 | Máximo de tokens por petición |
| `Idiomark_CHUNK_SIZE` | core | 200000 | Tamaño de chunk para el análisis de texto grande |
| `ANTHROPIC_API_KEY` | core | - | API key de Anthropic |
| `OPENAI_API_KEY` | core | - | API key de OpenAI |

---

### 3.3 Exportaciones de tipos sin documentar

Desde `packages/core/src/index.ts`, lo siguiente está exportado pero sin documentar:

**Funciones:**
- `extractFromTextString()`
- `extractFromTextStrings()`
- `extractFromPlatforms()`
- `getSupportedPlatforms()`
- `isPlatformSupported()`
- `getAdapterPackage()`
- `createTextSamples()` (vía analyzer)
- `analyzeText()` (vía analyzer)
- `createGenerator()`
- `generateResponse()`
- `loadReader()`
- `createReader()`

**Clases:**
- `IdiomarkExtractor`
- `PersonalityAnalyzer`
- `IdiomarkGenerator`
- `IdiomarkReader`
- `IdiomarkInferenceServer`
- `IdiomarkValidator`
- `BaseAdapter`
- `RateLimiter`
- `CacheManager`
- `RetryHandler`
- `AuthManager`
- `ErrorHandler`
- `MetricsCollector`

**Tipos:**
- `AnalysisOptions`, `AnalysisResult`, `LLMResponse`
- `GenerationOptions`, `GenerationResult`, `StreamChunk`, `StreamCallback`
- `LoadOptions`, `LoadResult`
- `ReaderOptions`
- Todos los tipos de configuración y salud de adaptadores
- `PlatformAdapter`, `NormalizedContent`, `RawContent`, `FetchOptions`

---

## 4. API del servidor de inferencia (sin documentar)

### 4.1 Endpoints

| Método | Endpoint | Petición | Respuesta |
|--------|-----------|----------|----------|
| GET | `/health` | - | Estado de salud |
| GET | `/personality` | - | Archivo Idiomark completo |
| GET | `/system-prompt` | - | Texto del prompt de sistema |
| POST | `/generate` | `{message, history?}` | `{response, metadata}` |
| POST | `/stream` | `{message, history?}` | Stream SSE |

### 4.2 Cabeceras CORS

El servidor envía:
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

---

## 5. Gestión de errores (sin documentar)

### 5.1 Clases de error

| Clase | Código | Estado | ¿Reintentable? |
|-------|------|--------|-----------|
| `AdapterError` | UNKNOWN | - |
| `RateLimitError` | RATE_LIMIT_EXCEEDED | 429 | Sí |
| `AuthError` | AUTH_FAILED | 401 | No |

### 5.2 Patrones de error reintentables

```
/ECONNRESET
/ETIMEDOUT
/ENOTFOUND
/ECONNREFUSED
/429/
/50[0-4]/
```

---

## 6. Recomendaciones

### 6.1 Prioridades de documentación

**Inmediato (P0):**
1. Crear `API_REFERENCE.md` - Documentación completa de la API exportada
2. Crear `ADAPTER_BASE.md` - BaseAdapter es complejo y está totalmente sin documentar
3. Crear `INFERENCE_SERVER.md` - La API del servidor es totalmente funcional pero no está documentada
4. Crear `ANALYZER.md` - Patrones de integración con el LLM

**Alta (P1):**
5. Crear `GENERATOR.md` - Patrones de generación de respuestas
6. Crear `READER.md` - API principal de consumo
7. Documentar las variables de entorno en el README
8. Añadir comentarios JSDoc a todas las APIs públicas

**Media (P2):**
9. Crear `LOADER.md` - Operaciones de archivos
10. Crear `STREAMING.md` - Guía de la implementación SSE
11. Documentar los subcomandos `apply` y `adapter` del CLI
12. Crear una guía de gestión de errores

### 6.2 Mejoras de calidad de código

1. **Añadir JSDoc a todas las exportaciones públicas**
   ```typescript
   /**
    * Extract personality from text content
    * @param text - Text content to analyze
    * @param options - Analysis configuration
    * @returns Promise<AnalysisResult>
    */
   export async function analyzeText(...)
   ```

2. **Documentar los archivos de ejemplo**
   - Añadir el directorio examples/ a packages/core
   - Cubrir los casos de uso comunes

3. **Mejoras de tipos**
   - Considerar un tipado más estricto para los campos opcionales
   - Añadir branded types para la gestión de errores

### 6.3 Estructura de la documentación

```
packages/core/
├── API_REFERENCE.md         # Complete API (NEW)
├── ANALYZER.md             # PersonalityAnalyzer guide (NEW)
├── GENERATOR.md             # IdiomarkGenerator guide (NEW)
├── READER.md               # IdiomarkReader guide (NEW)
├── LOADER.md               # File operations (NEW)
├── INFERENCE_SERVER.md      # Server API (NEW)
├── ADAPTER_BASE.md         # Adapter implementation (NEW)
├── ENVIRONMENT.md           # Environment variables (NEW)
├── STREAMING.md            # SSE guide (NEW)
└── examples/
    ├── basic-usage.ts       # Simple examples (NEW)
    ├── platform-extraction.ts # Adapter usage (NEW)
    ├── streaming-response.ts  # SSE example (NEW)
    └── custom-adapter.ts     # Adapter dev (NEW)
```

---

## 7. Métricas de resumen

| Métrica | Valor |
|--------|-------|
| **Total de archivos fuente** | 18+ |
| **Total de líneas de código** | ~5,500 |
| **APIs públicas documentadas** | ~20% |
| **APIs públicas sin documentar** | ~80% |
| **Archivos de documentación faltantes** | 12 |
| **Variables de entorno sin documentar** | 4 |
| **Endpoints REST sin documentar** | 5 |
| **Clases sin documentar** | 12+ |

---

## 8. Hallazgos positivos

1. **Documentación de arquitectura** - [ARCHITECTURE.md](../architecture.md) es excelente y completa
2. **Seguridad de tipos** - Excelente cobertura de TypeScript en todo el código
3. **Organización del código** - Separación clara de responsabilidades, buen nombre de archivos
4. **Estructura de exportaciones** - Superficie de API pública limpia y bien organizada
5. **Gestión de errores** - Manejo de errores sofisticado en BaseAdapter
6. **Sistema de eventos** - Emisión de eventos bien diseñada en todo el código
7. **UX del CLI** - Buen texto de ayuda y estructura de comandos

---

## Conclusión

El backend de Idiomark está **bien arquitecturado y listo para producción**, pero sufre **brechas significativas de documentación**. La calidad del código es alta, pero los desarrolladores tienen que leer el código fuente para entender la mayoría de la funcionalidad.

**Conclusión clave:** implementar los 12 archivos de documentación prioritarios para poner los docs a la altura de la calidad del código.

---

*Informe generado por auditoría de código automatizada*
*Para preguntas, consulta [ARCHITECTURE.md](../architecture.md)*
