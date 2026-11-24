---
title: Whatsapp
sidebar_label: Whatsapp
---

# @idiomark/adapter-whatsapp

Adaptador de WhatsApp para el sistema Idiomark (Personality Compression Protocol). Este adaptador extrae datos relevantes para la personalidad de exportaciones de chats de WhatsApp, incluidos el contenido de los mensajes, las marcas de tiempo, los patrones de comunicación y las interacciones en grupos.

## Sobre el acceso a WhatsApp

WhatsApp **no** ofrece una API pública para acceder al historial de chat. Este adaptador admite varias alternativas:

1. **Exportación de chat por correo** (recomendado): exporta los chats directamente desde WhatsApp
2. **Exportación de base de datos**: usa herramientas de terceros para extraer de las copias de seguridad de WhatsApp
3. **Futuro: archivos de sesión**: usando whatsapp-web.js o bibliotecas similares (previsto)

## Instalación

```bash
npm install @idiomark/adapter-whatsapp
```

## Cómo obtener tus datos de chat

### Método 1: Exportación de chat por correo (recomendado)

La forma más sencilla de exportar tus chats de WhatsApp:

1. Abre WhatsApp en tu teléfono
2. Abre el chat que quieres exportar
3. Pulsa el menú de los tres puntos (Android) o el nombre del chat (iOS)
4. Selecciona **More** o **Chat Info**
5. Selecciona **Export chat**
6. Elige **Without media** (recomendado para el análisis de personalidad)
7. Envíate el archivo por correo o guárdalo en tu almacenamiento en la nube

La exportación será un archivo `.txt` con los mensajes en este formato:
```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Jane Smith: This is a reply
```

### Método 2: Exportaciones múltiples

Para un mejor análisis de personalidad, exporta varias conversaciones:
- Chats personales con amigos o familiares cercanos
- Grupos en los que participes activamente
- Conversaciones laborales/profesionales

Coloca todos los archivos `.txt` exportados en un único directorio.

### Método 3: Exportación de base de datos (avanzado)

Usando herramientas como [WhatsApp Viewer](https://github.com/andreas-mausch/WhatsAppViewer) o similares:

1. Haz una copia de seguridad de los datos de WhatsApp desde tu teléfono
2. Usa la herramienta para extraer los mensajes a formato JSON
3. Guarda la exportación para usarla con este adaptador

*Nota: el soporte de exportación de base de datos está previsto para una actualización futura.*

## Uso

### Uso básico: exportación de un solo chat

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/WhatsApp Chat with John Doe.txt'
})

// Authenticate (loads and parses the export)
await adapter.authenticate()

// Fetch all messages with default options
const content = await adapter.fetchData()

// Extract raw text for personality analysis
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} messages`)
console.log(`Communication patterns:`, metadata.communicationPatterns)
```

### Uso avanzado: directorio con varios chats

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/whatsapp-exports/', // Directorio con archivos .txt
})

await adapter.authenticate()

// Fetch with custom options
const content = await adapter.fetchData({
  limit: 500,              // Maximum number of messages
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Get statistics
const stats = await adapter.getStatistics()
console.log(`Total messages: ${stats.totalMessages}`)
console.log(`My messages: ${stats.myMessages}`)
console.log(`Total chats: ${stats.totalChats}`)
```

### Análisis de patrones de comunicación

```typescript
const { rawContent, metadata } = await adapter.extractRawText({
  limit: 1000
})

// Access personality-relevant patterns
const patterns = metadata.communicationPatterns

if (patterns) {
  console.log('Message frequency:', patterns.messageFrequency)
  console.log('Average message length:', patterns.avgMessageLength)
  console.log('Emoji usage:', patterns.emojiUsage)
  console.log('Most active hours:', patterns.activeHours)
}
```

### Trabajar con datos concretos

```typescript
// Get all chats
const chats = await adapter.getChats()
console.log(`Found ${chats.length} conversations`)

// Get all contacts
const contacts = await adapter.getContacts()
console.log(`Interacted with ${contacts.length} contacts`)

// Get messages from a specific chat
const chatMessages = await adapter.getChatMessages('chat_abc123')
console.log(`Chat has ${chatMessages.length} messages`)

// Get only messages sent by you
const myMessages = await adapter.getMyMessages()
console.log(`You sent ${myMessages.length} messages`)
```

## Fuentes de datos

El adaptador extrae señales de personalidad de:

### 1. Contenido de los mensajes
- El texto de todos los mensajes que has enviado
- Patrones lingüísticos y vocabulario
- Expresiones emocionales (emojis, signos de exclamación)
- Patrones de pregunta frente a afirmación
- Uso de abreviaturas y jerga

### 2. Patrones temporales
- La franja horaria en la que eres más activo
- Preferencias por día de la semana
- Frecuencia de mensajes a lo largo del tiempo
- Tiempos de respuesta (en contexto de grupo)

### 3. Estilo de comunicación
- Longitud media de los mensajes
- Frecuencia y tipos de emojis
- Patrones de puntuación
- Comportamiento al formular preguntas
- Comportamiento de respuesta y reenvío

### 4. Patrones sociales
- Número de conversaciones activas
- Proporción entre chats de grupo e individuales
- Volumen de comunicación por contacto
- Patrones de inicio de conversación

### 5. Información del perfil
- Mensajes de estado
- Texto de "About"/bio
- Elección de la foto de perfil (solo metadatos)

## Señales de personalidad detectadas

El adaptador captura estas señales relevantes para la personalidad:

### Estilo de comunicación
- **Directness**: proporción de afirmaciones directas frente a preguntas
- **Expressiveness**: frecuencia de uso de emojis
- **Formality**: uso de abreviaturas, estructura de las frases
- **Emotional Tone**: signos de exclamación, palabras emocionales

### Patrones temporales
- **Chronotype**: persona matutina/nocturna (según las horas de los mensajes)
- **Consistency**: patrones de mensajería regulares frente a esporádicos
- **Responsiveness**: patrones de respuesta a mensajes

### Comportamiento social
- **Extroversion**: número de conversaciones, volumen de mensajes
- **Group Orientation**: preferencia entre chats individuales y de grupo
- **Initiative**: iniciar conversaciones frente a responder

### Patrones de contenido
- **Topics**: a partir de las palabras y frases usadas
- **Self-Disclosure**: compartición de información personal
- **Supportiveness**: respuestas de ánimo, mensajes útiles

## Formatos de exportación admitidos

### Formatos soportados

| Formato | Extensión | Estado | Notas |
|--------|-----------|--------|-------|
| Exportación de chat por correo | `.txt` | ✅ Soportado | Método principal |
| Exportación de base de datos JSON | `.json` | 🚧 Previsto | Para v1.1 |
| Copia de seguridad Crypt12 | `.db` | 🚧 Previsto | Para v1.2 |
| Sesión de whatsapp-web.js | `.json` | 🚧 Previsto | Para v2.0 |

### Formato del archivo de exportación de WhatsApp

El adaptador espera el formato estándar de exportación por correo de WhatsApp:

```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Messages to this chat are now secured with end-to-end encryption.
[12/31/23, 9:43:00 AM] Jane Smith: This is a reply with an emoji 😀
[12/31/23, 9:44:30 AM] John Doe: Check this link! https://example.com
```

**Características clave:**
- Formato de fecha: M/D/YY o M/D/YYYY
- Formato de hora: H:MM:SS AM/PM
- Nombre del autor seguido de dos puntos
- Los mensajes del sistema se filtran automáticamente

## Opciones de configuración

### Tipos de autenticación

```typescript
interface WhatsAppAuth {
  type: 'local-export' | 'session-file' | 'qr-code' | 'paired-device'
  exportPath?: string      // For local-export: path to file or directory
  sessionPath?: string     // For session-file: path to saved session
  phoneNumber?: string     // For qr-code/paired: phone to link
  clientId?: string        // Optional: session identifier
}
```

### Opciones de fetch

```typescript
interface FetchOptions {
  limit?: number           // Max messages to fetch
  startDate?: Date         // Start of date range
  endDate?: Date           // End of date range
  includeReplies?: boolean // Include quoted/replied messages
}
```

## Formato de salida

### Estructura del contenido en bruto

Cada mensaje se convierte en:

```typescript
{
  id: string              // Unique message ID
  type: 'message' | 'reply'
  text: string            // Message text content
  created_at: string      // ISO timestamp
  author: {
    id: string
    username: string
    name: string
  }
  metadata: {
    chatId: string
    isFromMe: boolean
    isQuoted: boolean
    isQuestion: boolean
    exclamationCount: number
    emojiCount: number
    emojis: string[]
    hourOfDay: number
    dayOfWeek: number
    messageLength: number
    wordCount: number
  }
}
```

### Salida del adaptador

```typescript
interface WhatsAppAdapterOutput {
  rawContent: string[]
  metadata: {
    sampleSize: number
    timeframe: { from: string; to: string }
    sources: string[]
    communicationPatterns?: {
      messageFrequency: {
        daily: number
        hourly: Record<number, number>
      }
      avgResponseTime: number
      avgMessageLength: number
      emojiUsage: number
      activeHours: Record<number, number>
    }
  }
}
```

## Gestión de errores

```typescript
import { WhatsAppAdapterError } from '@idiomark/adapter-whatsapp'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof WhatsAppAdapterError) {
    switch (error.code) {
      case 'FILE_NOT_FOUND':
        console.error('Export file not found:', error.message)
        break
      case 'INVALID_EXPORT_FORMAT':
        console.error('Invalid WhatsApp export format')
        break
      case 'PARSE_ERROR':
        console.error('Failed to parse export:', error.details)
        break
      case 'AUTH_FAILED':
        console.error('Authentication failed')
        break
      case 'UNSUPPORTED_FORMAT':
        console.error('This format is not yet supported')
        break
    }
  }
}
```

## Ejemplos

### Extracción completa de personalidad

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractWhatsAppPersonality(exportPath: string) {
  const adapter = new WhatsAppAdapter({
    type: 'local-export',
    exportPath
  })

  await adapter.authenticate()

  // Get last 6 months of messages
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 2000
  })

  // Use Idiomark extractor to analyze
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: 'WhatsApp User',
      type: 'human',
      sources: ['whatsapp']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return {
    idiomark,
    communicationPatterns: metadata.communicationPatterns
  }
}
```

### Comparar estilos de comunicación

```typescript
async function compareCommunicationStyles(
  user1Path: string,
  user2Path: string
) {
  const [user1, user2] = await Promise.all([
    analyzeUser(user1Path),
    analyzeUser(user2)
  ])

  return {
    user1: {
      avgMessageLength: user1.metadata.communicationPatterns?.avgMessageLength,
      emojiUsage: user1.metadata.communicationPatterns?.emojiUsage,
      activeHours: user1.metadata.communicationPatterns?.activeHours
    },
    user2: {
      avgMessageLength: user2.metadata.communicationPatterns?.avgMessageLength,
      emojiUsage: user2.metadata.communicationPatterns?.emojiUsage,
      activeHours: user2.metadata.communicationPatterns?.activeHours
    }
  }
}

async function analyzeUser(path: string) {
  const adapter = new WhatsAppAdapter({ type: 'local-export', exportPath: path })
  await adapter.authenticate()
  return adapter.extractRawText({ limit: 1000 })
}
```

### Analizar la actividad del chat a lo largo del tiempo

```typescript
async function analyzeActivityTrends(exportPath: string) {
  const adapter = new WhatsAppAdapter({ type: 'local-export', exportPath })
  await adapter.authenticate()

  const stats = await adapter.getStatistics()
  const messages = await adapter.getMyMessages()

  // Group by hour of day
  const hourlyActivity = new Map<number, number>()
  for (const msg of messages) {
    const hour = new Date(msg.timestamp).getHours()
    hourlyActivity.set(hour, (hourlyActivity.get(hour) || 0) + 1)
  }

  // Find peak hours
  const sortedHours = Array.from(hourlyActivity.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)

  return {
    totalMessages: stats.totalMessages,
    myMessages: stats.myMessages,
    dateRange: stats.dateRange,
    peakHours: sortedHours,
    hourlyDistribution: Object.fromEntries(hourlyActivity)
  }
}
```

## Referencia de la API

### Métodos

| Método | Descripción |
|--------|-------------|
| `authenticate()` | Carga y valida los datos exportados |
| `fetchData(options)` | Obtiene los mensajes como RawContent |
| `normalize(raw)` | Convierte a NormalizedContent |
| `extractRawText(options)` | Devuelve el texto y los patrones de comunicación |
| `getChats()` | Obtiene los metadatos de todas las conversaciones |
| `getContacts()` | Obtiene todos los contactos |
| `getChatMessages(chatId)` | Obtiene los mensajes de un chat concreto |
| `getMyMessages()` | Obtiene solo los mensajes enviados por el usuario |
| `getStatistics()` | Obtiene estadísticas globales |
| `healthCheck()` | Comprueba el estado del adaptador |
| `reset()` | Borra los datos en caché |
| `dispose()` | Libera los recursos |

## Limitaciones

1. **Sin acceso en tiempo real**: solo funciona con datos exportados, no con WhatsApp en vivo
2. **Exportación manual requerida**: el usuario debe exportar los chats manualmente
3. **Sin archivos multimedia**: los archivos multimedia no se analizan (solo texto)
4. **Una sola dirección**: actualmente solo analiza los mensajes enviados POR ti, no los recibidos
5. **Tiempos de respuesta**: el cálculo preciso del tiempo de respuesta requiere mensajes consecutivos
6. **Cifrado**: el cifrado de extremo a extremo implica que no hay acceso del lado del servidor

## Privacidad y seguridad

- Todo el procesamiento ocurre localmente en tu máquina
- No se envían datos a servidores externos
- Los archivos exportados contienen solo tus propios mensajes (ya los has compartido con tus contactos)
- Considera eliminar la información sensible antes del análisis
- Respeta la privacidad de los demás en tus chats

## Hoja de ruta

### v1.1 (previsto)
- Soporte del formato de exportación de base de datos JSON
- Agrupación de contactos y análisis de relaciones
- Integración del análisis de sentimiento

### v1.2 (previsto)
- Soporte de archivos de copia de seguridad Crypt12
- Detección multilingüe
- Agrupación temática

### v2.0 (futuro)
- Integración de whatsapp-web.js para acceso en vivo
- Monitorización en tiempo real
- Análisis específico por grupo
- Detección de bots

## Contribuir

¡Las contribuciones son bienvenidas! Áreas de interés:
- Analizadores adicionales de formatos de exportación
- Algoritmos mejorados de detección de patrones
- Mejoras de análisis específicas por idioma
- Optimizaciones de rendimiento para exportaciones grandes

Consulta el repositorio principal de Idiomark para conocer las directrices de contribución.

## Licencia

BUSL 1.1

## Enlaces

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [Guía de exportación de WhatsApp](https://faq.whatsapp.com/general/how-to-save-and-export-your-chat-history/)
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) (integración futura)

## Agradecimientos

Este adaptador funciona con el formato estándar de exportación por correo de WhatsApp. WhatsApp es una marca registrada de WhatsApp Inc.
