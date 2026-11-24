---
title: Signal
sidebar_label: Signal
---

# Adaptador de Signal para Idiomark

Un adaptador de Idiomark (Personality Capture Protocol) para extraer señales de personalidad de la base de datos SQLite local de Signal Desktop.

## Visión general

Signal no ofrece una API pública, por lo que este adaptador lee directamente de la base de datos SQLite local que usa Signal Desktop. Esto permite un análisis de personalidad completo basado en:

- Contenido de los mensajes y patrones horarios
- Estilo de comunicación y longitud de los mensajes
- Reacciones y patrones de respuesta
- Comportamiento de citas/respuestas
- Dinámica de grupos frente a mensajes directos
- Comportamiento de edición y refinamiento de mensajes
- Patrones de uso de emojis

## Requisitos previos

### Instalación de Signal Desktop

Debes tener [Signal Desktop](https://signal.org/download/) instalado y sincronizado con tu cuenta de Signal. El adaptador lee del archivo de base de datos local que crea Signal Desktop.

### Ubicación de la base de datos

Signal Desktop almacena su base de datos SQLite en las siguientes ubicaciones:

| Plataforma | Ruta |
|----------|------|
| **Windows** | `%AppData%\Signal\sql\db.sqlite` |
| **macOS** | `~/Library/Application Support/Signal/sql/db.sqlite` |
| **Linux** | `~/.config/Signal/sql/db/db.sqlite` |

## Instalación

```bash
npm install @idiomark/adapter-signal
# or
pnpm add @idiomark/adapter-signal
# or
yarn add @idiomark/adapter-signal
```

### Dependencias

Este adaptador usa `better-sqlite3` para acceder a la base de datos, lo que requiere compilación nativa. Puede que necesites instalar las herramientas de compilación:

```bash
# Windows
npm install -g windows-build-tools

# macOS
xcode-select --install

# Linux
sudo apt-get install build-essential
```

## Uso

### Uso básico

```typescript
import { SignalAdapter, findSignalDatabasePath } from '@idiomark/adapter-signal'

// Find the default Signal database path
const dbPath = findSignalDatabasePath()

if (!dbPath) {
  console.error('Signal database not found. Please ensure Signal Desktop is installed.')
  process.exit(1)
}

// Create adapter instance
const adapter = new SignalAdapter({
  databasePath: dbPath,
  phoneNumber: '+1234567890' // Optional: your phone number
})

// Authenticate (validates database file)
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Failed to authenticate with Signal database')
  process.exit(1)
}

// Fetch messages and conversations
const content = await adapter.fetchData({
  includeDirectMessages: true,
  includeGroupMessages: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  maxMessagesPerConversation: 100
})

// Normalize content for Idiomark analysis
const normalized = content.map(c => adapter.normalize(c))

// Extract personality signals
const signals = adapter.extractPersonalitySignals(content)
console.log('Personality signals:', signals)

// Get structured output
const output = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log('Sample size:', output.metadata.sampleSize)
console.log('Messages:', output.metadata.statistics.messages)

// Clean up
await adapter.dispose()
```

### Uso de la función de conveniencia

```typescript
import { fetchSignalMessages, findSignalDatabasePath } from '@idiomark/adapter-signal'

const dbPath = findSignalDatabasePath()

if (dbPath) {
  const output = await fetchSignalMessages(dbPath, {
    includeDirectMessages: true,
    includeGroupMessages: false,
    startDate: new Date('2024-01-01'),
    endDate: new Date(),
    minMessageLength: 10
  })

  console.log('Raw content:', output.rawContent)
  console.log('Statistics:', output.metadata.statistics)
}
```

### Obtención de información de la base de datos

```typescript
import { getSignalDatabaseInfo, findSignalDatabasePath } from '@idiomark/adapter-signal'

// Auto-detect database
const dbPath = findSignalDatabasePath()

// Get database info
const info = getSignalDatabaseInfo(dbPath)

console.log('Database path:', info.path)
console.log('Database exists:', info.exists)
console.log('Database size:', info.size, 'bytes')
console.log('Message count:', info.messageCount)
console.log('Conversation count:', info.conversationCount)
```

## Opciones de obtención

```typescript
interface SignalFetchOptions {
  // Include direct messages (1-on-1 conversations)
  includeDirectMessages?: boolean  // default: true

  // Include group conversations
  includeGroupMessages?: boolean   // default: true

  // Include story replies
  includeStories?: boolean         // default: false

  // Include reactions in the data
  includeReactions?: boolean        // default: true

  // Include attachment metadata
  includeAttachments?: boolean      // default: true

  // Include quote/reply information
  includeQuotes?: boolean           // default: true

  // Include message edits
  includeEdits?: boolean            // default: true

  // Maximum messages per conversation
  maxMessagesPerConversation?: number  // default: 1000

  // Filter by conversation IDs
  conversationIds?: string[]

  // Filter by date range
  startDate?: Date
  endDate?: Date

  // Minimum message length (to filter out noise)
  minMessageLength?: number         // default: 1

  // Include expired/disappeared messages
  includeExpiredMessages?: boolean  // default: false
}
```

## Estructura de la salida

```typescript
interface SignalAdapterOutput {
  rawContent: string[]              // Array of message texts
  metadata: {
    sampleSize: number              // Total content items
    timeframe: {
      from: string                  // ISO date string
      to: string                    // ISO date string
    }
    sources: string[]               // ['signal']
    statistics: {
      messages: {
        totalMessages: number
        incomingMessages: number
        outgoingMessages: number
        editedMessages: number
        messagesWithReactions: number
        messagesWithAttachments: number
        messagesWithQuotes: number
        directMessages: number
        groupMessages: number
        averageMessageLength: number
        mostActiveConversations: Array<{
          conversationId: string
          name?: string
          messageCount: number
        }>
        hourlyDistribution: Array<{
          hour: number
          count: number
        }>
        dailyDistribution: Array<{
          day: number
          count: number
        }>
      }
      conversations: {
        totalConversations: number
        directConversations: number
        groupConversations: number
        activeConversations: number
        archivedConversations: number
        pinnedConversations: number
        totalUnreadMessages: number
      }
    }
  }
}
```

## Señales de personalidad extraídas

El adaptador extrae las siguientes señales de personalidad:

### Voice
- **Uso de emojis**: frecuencia y tipos de emojis utilizados
- **Frases habituales**: frases de 2-3 palabras repetidas
- **Patrones de mensajes**: longitud, horario y estructura

### Estilo de comunicación
- **Número de mensajes**: total de mensajes enviados/recibidos
- **Comportamiento de respuesta**: frecuencia de citas/respuestas
- **Frecuencia de edición**: con qué frecuencia se refinan los mensajes
- **Patrones de reacciones**: reacciones dadas y recibidas

### Intereses y dinámica social
- **Temas**: temas de conversación habituales
- **Contactos**: personas contactadas con más frecuencia
- **Patrones de actividad**: cuándo la persona está más activa

## Gestión de errores

```typescript
import {
  SignalAdapterError,
  SignalDatabaseError,
  SignalAuthError,
  SignalConfigError
} from '@idiomark/adapter-signal'

try {
  const adapter = new SignalAdapter({ databasePath: '/path/to/db.sqlite' })
  await adapter.authenticate()
} catch (error) {
  if (error instanceof SignalAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof SignalDatabaseError) {
    console.error('Database error:', error.message, error.details)
  } else if (error instanceof SignalConfigError) {
    console.error('Configuration error:', error.message)
  } else {
    console.error('Unknown error:', error)
  }
}
```

## Implementación de PlatformAdapter

Este adaptador implementa la interfaz completa `PlatformAdapter`:

- **authenticate()**: valida que el archivo de base de datos existe y es accesible
- **fetchData(options)**: recupera mensajes, conversaciones y datos del perfil
- **normalize(raw)**: convierte el contenido en bruto de Signal al formato de Idiomark
- **healthCheck()**: comprueba la conectividad con la base de datos
- **reset()**: limpia la caché y reabre la conexión
- **dispose()**: cierra la conexión con la base de datos
- **getMetrics()**: devuelve estadísticas del adaptador

## Consideraciones de privacidad

**Importante**: este adaptador lee datos de comunicación personal de tu base de datos local de Signal. Ten en cuenta:

1. **Contenido sensible**: los mensajes pueden contener información personal, privada o sensible
2. **Información de contactos**: los números de teléfono y nombres de tus contactos son accesibles
3. **Metadatos de medios**: se incluye información sobre los medios compartidos
4. **Bloqueo de la base de datos**: puede que necesites cerrar Signal Desktop durante la lectura

### Recomendaciones

- Analiza solo datos a los que tengas permiso de acceso
- Considera las implicaciones éticas del análisis de personalidad
- Almacena de forma segura los archivos Idiomark generados
- No compartas el contenido en bruto de los mensajes sin consentimiento

## Resolución de problemas

### Base de datos no encontrada

```
Error: Signal database not found at /path/to/db.sqlite
```

**Solución**: asegúrate de que Signal Desktop está instalado y se ha usado al menos una vez. Comprueba que la ruta de la base de datos es correcta para tu plataforma.

### Base de datos bloqueada

```
Error: Database is locked
```

**Solución**: cierra Signal Desktop antes de ejecutar el adaptador, o haz una copia del archivo de base de datos para leer desde ella.

### Errores de compilación del módulo nativo

```
Error: Cannot find module 'better-sqlite3'
```

**Solución**: recompila las dependencias nativas:

```bash
npm rebuild better-sqlite3
```

### No se encuentran mensajes

Si no se devuelve ningún mensaje, comprueba:
1. Que el archivo de base de datos es de la instalación correcta de Signal Desktop
2. Que tu cuenta de Signal tiene mensajes (las instalaciones nuevas pueden estar vacías)
3. Que los filtros de rango de fechas incluyen las fechas reales de los mensajes

## Licencia

BUSL 1.1 - Consulta el archivo LICENSE para más detalles

## Contribuir

¡Las contribuciones son bienvenidas! Lee las directrices de contribución antes de enviar PRs.

## Paquetes relacionados

- [@idiomark/core](https://github.com/idiomark/idiomarkengine/tree/main/packages/core) - Tipos y utilidades del protocolo principal de Idiomark
- [@idiomark/cli](https://github.com/idiomark/idiomarkengine/tree/main/packages/cli) - Herramienta CLI para la extracción con Idiomark

## Soporte

Para problemas, preguntas o contribuciones, visita el [repositorio de Idiomark](https://github.com/idiomark/idiomarkengine).
