---
title: Gmail
sidebar_label: Gmail
---

# @idiomark/adapter-gmail

Adaptador de Gmail para Idiomark. Este adaptador extrae comunicaciones por correo, hilos, borradores y patrones de organización de cuentas de Gmail para el análisis de personalidad.

## Características

- **Extracción de correo**: obtiene correos enviados, recibidos y borradores
- **Análisis de hilos**: analiza los hilos de correo en busca de patrones de conversación
- **Organización por etiquetas**: extrae las etiquetas definidas por el usuario para analizar preferencias de organización
- **Señales de personalidad**: detecta patrones de comunicación, estilo de escritura y preferencias de interacción
- **Autenticación OAuth2**: autenticación segura con la API de Gmail
- **Límites de tasa**: respeta el límite de 250 unidades de cuota diarias de Gmail

## Instalación

```bash
pnpm install @idiomark/adapter-gmail
```

## Autenticación

Este adaptador requiere un token de acceso OAuth2 de Gmail. Necesitarás:

1. Crear un proyecto en [Google Cloud Console](https://console.cloud.google.com/)
2. Habilitar la Gmail API
3. Crear credenciales OAuth 2.0
4. Obtener un token de acceso

### Configuración de OAuth2

Sigue la [guía de autenticación de la Gmail API](https://developers.google.com/gmail/api/quickstart/nodejs) para configurar la autenticación OAuth2.

## Uso

### Uso básico

```typescript
import { GmailAdapter } from '@idiomark/adapter-gmail'

// Initialize with OAuth2 access token
const adapter = new GmailAdapter({
  accessToken: 'your-oauth2-access-token'
})

// Authenticate (optional - will happen automatically on first request)
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Authentication failed')
}

// Fetch data for personality analysis
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Normalize content
const normalized = content.map(item => adapter.normalize(item))
```

### Uso avanzado

```typescript
// Fetch specific types of content
const sentMessages = await adapter.fetchMessages({
  query: 'in:sent',
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

const threads = await adapter.fetchThreads({
  query: 'in:inbox',
  limit: 20
})

const drafts = await adapter.fetchDrafts({ limit: 10 })

const labels = await adapter.fetchLabels()

// Extract personality signals
const signals = adapter.extractPersonalitySignals(sentMessages, threads)
console.log('Writing style:', signals.writingStyle)
console.log('Communication patterns:', signals.communicationPatterns)
```

### Análisis del contenido de los mensajes

```typescript
// Parse individual message for detailed analysis
const message = await adapter.fetchMessageById('message-id')
const parsed = adapter.parseMessageContent(message)

console.log('From:', parsed.from)
console.log('To:', parsed.to)
console.log('Subject:', parsed.subject)
console.log('Body:', parsed.bodyPlain)
console.log('Signature:', parsed.signature)
console.log('Attachments:', parsed.attachments)
```

## Referencia de la API

### GmailAdapter

#### Constructor

```typescript
constructor(auth: GmailAuth)
```

**Parámetros:**
- `auth.accessToken`: token de acceso OAuth2 para la API de Gmail
- `auth.userId`: ID de usuario (por defecto: `'me'` para el usuario autenticado)

#### Métodos

##### `authenticate()`

Se autentica en Gmail y obtiene el perfil del usuario.

```typescript
async authenticate(): Promise<boolean>
```

**Devuelve:** `true` si la autenticación tuvo éxito, `false` en caso contrario

##### `fetchData(options)`

Obtiene todos los datos relevantes para el análisis de personalidad.

```typescript
async fetchData(options: FetchOptions): Promise<RawContent[]>
```

**Parámetros:**
- `options.limit`: número máximo de elementos a obtener (por defecto: 100)
- `options.startDate`: fecha de inicio para filtrar mensajes
- `options.endDate`: fecha de fin para filtrar mensajes
- `options.includeReplies`: si se incluyen los mensajes recibidos (por defecto: true)

**Devuelve:** array de elementos de contenido en bruto

##### `fetchMessages(options)`

Obtiene mensajes con una consulta opcional.

```typescript
async fetchMessages(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailMessage[]>
```

**Ejemplos de consulta:**
- `in:sent` - Mensajes en la carpeta Enviados
- `in:inbox` - Mensajes en la bandeja de entrada
- `is:unread` - Mensajes no leídos
- `has:attachment` - Mensajes con adjuntos
- `from:example@gmail.com` - Mensajes de un remitente concreto
- `subject:important` - Mensajes con un asunto concreto

##### `fetchThreads(options)`

Obtiene hilos de correo para el análisis de conversaciones.

```typescript
async fetchThreads(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailThread[]>
```

##### `fetchDrafts(options)`

Obtiene los borradores de correo.

```typescript
async fetchDrafts(options: {
  limit?: number
}): Promise<GmailDraft[]>
```

##### `fetchLabels()`

Obtiene todas las etiquetas definidas por el usuario.

```typescript
async fetchLabels(): Promise<GmailLabel[]>
```

##### `parseMessageContent(message)`

Analiza un mensaje de Gmail para extraer contenido estructurado.

```typescript
parseMessageContent(message: GmailMessage): GmailParsedContent | null
```

**Devuelve:** contenido analizado que incluye:
- `from`: dirección de correo del remitente
- `to`: direcciones de correo de los destinatarios
- `cc`: destinatarios en CC
- `bcc`: destinatarios en CCO
- `subject`: asunto del correo
- `bodyPlain`: cuerpo en texto plano
- `bodyHtml`: cuerpo en HTML
- `date`: fecha de envío
- `signature`: firma detectada
- `attachments`: información de los adjuntos

##### `extractPersonalitySignals(messages, threads)`

Extrae señales de personalidad del contenido de Gmail.

```typescript
extractPersonalitySignals(
  messages: GmailMessage[],
  threads: GmailThread[]
): GmailPersonalitySignals
```

**Devuelve:** señales de personalidad que incluyen:
- `communicationPatterns`: tiempos de respuesta, frecuencia de correo, preferencias horarias
- `writingStyle`: patrones de saludo/despedida, nivel de formalidad, longitud típica
- `interactionPatterns`: destinatarios, frecuencia de respuesta/reenvío
- `topicPreferences`: asuntos habituales, palabras clave, dominios

##### `healthCheck()`

Comprueba la salud del adaptador y la conectividad con la API.

```typescript
async healthCheck(): Promise<{
  healthy: boolean
  latency?: number
  error?: string
}>
```

##### `getMetrics()`

Obtiene las métricas actuales y el uso de cuota.

```typescript
getMetrics(): {
  quotaUsed: number
  quotaLimit: number
  quotaRemaining: number
  requests: number
  resetTime: string
}
```

##### `reset()`

Reinicia los datos en caché.

```typescript
async reset(): Promise<void>
```

##### `dispose()`

Libera los recursos.

```typescript
async dispose(): Promise<void>
```

## Señales de personalidad detectadas

### Patrones de comunicación

- **Frecuencia de correo**: con qué frecuencia el usuario envía correos
- **Preferencias horarias**: cuándo se envían los correos habitualmente
- **Preferencias por día de la semana**: qué días son los más activos
- **Tiempo medio de respuesta**: tiempo que tarda en responder a los correos

### Estilo de escritura

- **Patrones de saludo**: frases de saludo habituales (Hi, Hello, Dear, etc.)
- **Patrones de despedida**: frases de cierre habituales (Regards, Thanks, etc.)
- **Uso de firmas**: firmas de correo detectadas
- **Nivel de formalidad**: formal, informal o mixto
- **Longitud típica**: longitud mínima, máxima y media de los correos

### Patrones de interacción

- **Destinatarios directos**: personas a las que se escribe con frecuencia
- **Destinatarios en CC**: personas que se añaden con frecuencia en CC
- **Frecuencia de respuesta**: con qué frecuencia responde frente a iniciar
- **Frecuencia de reenvío**: con qué frecuencia reenvía correos
- **Inicio de hilos**: si el usuario inicia conversaciones o se une a ellas

### Preferencias temáticas

- **Asuntos**: asuntos de correo habituales
- **Palabras clave frecuentes**: palabras utilizadas con frecuencia
- **Dominios**: organizaciones contactadas con frecuencia

## Límites de tasa

La API de Gmail tiene un límite de cuota de **250 unidades de cuota por día y por usuario**. Las distintas operaciones consumen diferentes cantidades de cuota:

| Operación | Coste de cuota |
|-----------|------------|
| Get message | 1 |
| List messages | 1-100 |
| Get thread | 10 |
| List threads | 1-100 |
| Get draft | 5 |
| List drafts | 1-100 |
| Get attachment | 5 |
| Get labels | 1 |

Este adaptador registra automáticamente el uso de la cuota y avisará al acercarse al límite. Si la cuota se agota, tendrás que esperar hasta la medianoche (hora del Pacífico) para que la cuota se restablezca.

## Gestión de errores

```typescript
try {
  const content = await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error.message.includes('quota exhausted')) {
    console.error('Gmail quota exhausted. Please try again tomorrow.')
  } else if (error.message.includes('Authentication failed')) {
    console.error('Invalid or expired access token')
  } else {
    console.error('Error fetching Gmail data:', error.message)
  }
}
```

## Tipos

### GmailAuth

```typescript
interface GmailAuth {
  accessToken: string
  userId?: string // Default: 'me'
}
```

### GmailProfile

```typescript
interface GmailProfile {
  emailAddress: string
  messagesTotal: number
  threadsTotal: number
  historyId: string
}
```

### GmailMessage

```typescript
interface GmailMessage {
  id: string
  threadId: string
  labelIds: string[]
  snippet: string
  historyId: string
  internalDate: string
  payload?: GmailMessagePayload
  sizeEstimate: number
}
```

### GmailThread

```typescript
interface GmailThread {
  id: string
  historyId: string
  messages: GmailMessage[]
}
```

### GmailPersonalitySignals

Consulta la sección "Señales de personalidad detectadas" anterior para ver la estructura completa.

## Referencia de consultas de Gmail

El adaptador admite la sintaxis de búsqueda de Gmail para filtrar mensajes:

| Consulta | Descripción |
|-------|-------------|
| `in:sent` | Mensajes en la carpeta Enviados |
| `in:inbox` | Mensajes en la bandeja de entrada |
| `is:unread` | Mensajes no leídos |
| `is:read` | Mensajes leídos |
| `is:starred` | Mensajes destacados |
| `has:attachment` | Mensajes con adjuntos |
| `from:email@example.com` | De un remitente concreto |
| `to:email@example.com` | A un destinatario concreto |
| `subject:keyword` | El asunto contiene la palabra clave |
| `after:YYYY/MM/DD` | Después de una fecha concreta |
| `before:YYYY/MM/DD` | Antes de una fecha concreta |
| `label:label-name` | Mensajes con una etiqueta concreta |

Para ver más operadores de búsqueda, consulta la [documentación de operadores de búsqueda de Gmail](https://support.google.com/mail/answer/7190).

## Privacidad y seguridad

- Este adaptador requiere autenticación OAuth2; nunca compartas los tokens de acceso
- El contenido del correo puede contener información sensible
- Obtén siempre el consentimiento adecuado antes de analizar los correos de otra persona
- Considera anonimizar u ocultar la información sensible antes de almacenarla
- Cumple las leyes de privacidad aplicables (GDPR, CCPA, etc.)

## Contribuir

¡Las contribuciones son bienvenidas! Lee las [directrices de contribución de Idiomark](../contributing.md) para más detalles.

## Licencia

BUSL 1.1

## Enlaces

- [Documentación de la Gmail API](https://developers.google.com/gmail/api/guides/)
- [Referencia de la Gmail API](https://developers.google.com/gmail/api/reference/rest)
- [Documentación de Idiomark](../)
- [Guía de desarrollo de adaptadores](../adapter-framework.md)
