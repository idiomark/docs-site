---
title: Outlook
sidebar_label: Outlook
---

# @idiomark/adapter-outlook

Adaptador de Outlook/Microsoft 365 para [Idiomark](https://github.com/your-repo/idiomark). Este adaptador obtiene datos de Microsoft 365 mediante la Microsoft Graph API para el análisis de personalidad.

## Características

- **Análisis de correo**: obtiene correos enviados, recibidos y borradores con contenido y metadatos completos
- **Información del calendario**: recupera eventos de calendario, reuniones y citas
- **Red de contactos**: importa contactos con información profesional y personal
- **Gestión de tareas**: analiza las tareas de Outlook y los elementos de Microsoft Todo
- **Metadatos enriquecidos**: extrae categorías, marcas, niveles de importancia y más

## Señales de personalidad

Este adaptador extrae datos relevantes para la personalidad de:

### Estilo de escritura de correo
- **Formalidad**: recuento de palabras, estructura de las frases y patrones de puntuación
- **Patrones de respuesta**: frecuencia de correo, tiempos de respuesta y comportamiento de hilos
- **Análisis del tono**: asuntos, saludos y despedidas
- **Organización**: uso de carpetas, categorías y reglas

### Organización del calendario
- **Horizonte de planificación**: con cuánta antelación se programan los eventos
- **Preferencias horarias**: horas y días preferidos para reuniones
- **Patrones de reunión**: frecuencia de reuniones individuales frente a grupales
- **Puntualidad**: asistencia a reuniones y patrones de respuesta

### Gestión de tareas
- **Tasa de finalización**: proporción entre tareas completadas y activas
- **Gestión de prioridades**: distribución de tareas de prioridad alta/media/baja
- **Seguimiento**: antigüedad de las tareas y patrones de retraso
- **Estilo organizativo**: uso de categorías y recordatorios

### Preferencias de comunicación
- **Directividad**: longitud y complejidad de los correos
- **Tamaño de la red**: número de contactos y su distribución
- **Profesional frente a personal**: equilibrio entre contactos laborales y personales
- **Capacidad de respuesta**: tiempos medios de respuesta

## Instalación

```bash
npm install @idiomark/adapter-outlook
# or
pnpm add @idiomark/adapter-outlook
# or
yarn add @idiomark/adapter-outlook
```

## Autenticación

Este adaptador usa tokens de acceso OAuth 2.0 para autenticarse con la Microsoft Graph API.

### Obtener un token de acceso

1. **Registra tu aplicación** en [Azure Portal](https://portal.azure.com/)
   - Ve a Azure Active Directory > App registrations
   - Crea un registro nuevo
   - Anota el Application (client) ID

2. **Configura los permisos de API**:
   - Añade permisos de Microsoft Graph
   - Permisos delegados (para datos de usuario):
     - `Mail.Read`
     - `Mail.ReadWrite`
     - `Calendar.Read`
     - `Contacts.Read`
     - `Tasks.Read`
     - `Tasks.ReadWrite`
   - O permisos de aplicación para comunicaciones servicio a servicio

3. **Obtén un token de acceso** usando tu flujo OAuth preferido:
   - Authorization Code Flow (recomendado para aplicaciones web)
   - Client Credentials Flow (para servicios en segundo plano)
   - Device Code Flow (para herramientas de CLI)

### Uso del adaptador

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: 'your-oauth2-access-token',
  userId: 'optional-user-id',  // Will be fetched automatically
  tenantId: 'optional-tenant-id'  // For multi-tenant scenarios
})

// Authenticate
const isAuthenticated = await adapter.authenticate()

if (!isAuthenticated) {
  console.error('Authentication failed')
}
```

## Uso

### Uso básico

```typescript
import { OutlookAdapter, type OutlookFetchOptions } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: process.env.MICROSOFT_ACCESS_TOKEN!
})

// Fetch data with default options
const data = await adapter.fetchData({
  limit: 200,
  includeReplies: true
})

// Extract raw text with personality insights
const result = await adapter.extractRawText({
  limit: 200,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeSentEmails: true,
  includeReceivedEmails: true,
  includeCalendar: true,
  includeContacts: true,
  includeTasks: true,
  includeTodo: true
})

console.log(result.metadata.personalityInsights)
```

### Opciones avanzadas

```typescript
const options: OutlookFetchOptions = {
  // General options
  limit: 500,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,

  // Outlook-specific options
  includeSentEmails: true,      // Fetch sent emails
  includeReceivedEmails: true,   // Fetch received emails
  includeCalendar: true,         // Fetch calendar events
  includeContacts: true,         // Fetch contacts
  includeTasks: true,            // Fetch Outlook tasks
  includeTodo: true,             // Fetch Microsoft Todo items
  includeDrafts: false,          // Include draft emails
  folderNames: [],               // Specific mail folders
  categories: []                 // Filter by categories
}

const data = await adapter.fetchData(options)
```

### Obtención individual de datos

También puedes obtener tipos de datos concretos:

```typescript
// Fetch only sent emails
const sentEmails = await adapter.fetchSentEmails({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch calendar events
const events = await adapter.fetchEvents({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch contacts
const contacts = await adapter.fetchContacts({
  limit: 200
})

// Fetch tasks
const tasks = await adapter.fetchTasks({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch inbox rules (organizational patterns)
const rules = await adapter.fetchInboxRules()

// Fetch categories (how user organizes information)
const categories = await adapter.fetchCategories()
```

### Health check

```typescript
const health = await adapter.healthCheck()
console.log(health)
// { healthy: true, latency: 245 }
```

### Obtención de métricas

```typescript
const metrics = adapter.getMetrics()
console.log(metrics)
// {
//   requests: 45,
//   cacheHits: 1,
//   cacheMisses: 0,
//   retries: 0,
//   errors: 0,
//   avgLatency: 0
// }
```

## Datos devueltos

Cada elemento de datos incluye:

- **id**: identificador único
- **type`: tipo de contenido (email, event, contact, task, todo)
- **text**: contenido de texto para el análisis
- **created_at**: fecha y hora de creación
- **author**: información del autor
- **metrics**: métricas de interacción (cuando están disponibles)
- **metadata**: metadatos específicos de la plataforma

### Metadatos de correo

```typescript
{
  subject: string
  importance: 'low' | 'normal' | 'high'
  isRead: boolean
  isDraft: boolean
  hasAttachments: boolean
  from: string
  sender: string
  toRecipients: string
  ccRecipients: string
  bccRecipients: string
  sentDateTime: string
  receivedDateTime: string
  conversationId: string
  webLink: string
  wordCount: number
  sentenceCount: number
}
```

### Metadatos de eventos

```typescript
{
  subject: string
  location: string
  isAllDay: boolean
  showAs: string
  importance: string
  start: string
  end: string
  duration: number  // minutes
  attendeeCount: number
  attendees: string
  isOrganizer: boolean
  responseRequested: boolean
  recurrence: string
  webLink: string
  onlineMeetingUrl: string
}
```

### Metadatos de tareas

```typescript
{
  title: string
  status: 'notStarted' | 'inProgress' | 'completed' | 'waitingOnOthers' | 'deferred'
  importance: string
  dueDateTime: string
  startDateTime: string
  completedDateTime: string
  hasAttachments: boolean
  isReminderOn: boolean
  recurrence: string
}
```

## Perspectivas de personalidad

El adaptador calcula automáticamente perspectivas de personalidad:

```typescript
{
  emailStyle: {
    avgWordCount: 45,
    avgSentenceCount: 3,
    formalityScore: 0.7,
    responsePattern: 'frequent'  // 'frequent' | 'moderate' | 'selective'
  },
  calendarOrganization: {
    avgMeetingsPerDay: 3.2,
    preferredMeetingTimes: ['9:00', '10:00', '14:00'],
    planningHorizon: 'long-term'  // 'long-term' | 'medium-term' | 'short-term'
  },
  taskManagement: {
    completionRate: 85,
    priorityPattern: 'balanced',
    organizationalStyle: 'highly-organized'
  },
  communicationPreferences: {
    directness: 0.6,
    emailFrequency: 'moderate',
    contactNetworkSize: 234
  }
}
```

## Límites de tasa

La Microsoft Graph API tiene límites de tasa generosos:
- **Permisos delegados**: 20.000 peticiones cada 10 minutos
- **Permisos de aplicación**: 10.000 peticiones cada 10 minutos

Este adaptador gestiona automáticamente los límites de tasa mediante:
- Throttling de peticiones al acercarse a los límites
- Reintentos automáticos con backoff exponencial
- Gestión adecuada de las respuestas 429 (Too Many Requests)

## Gestión de errores

```typescript
try {
  const data = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    // Handle auth errors
  } else if (error.message.includes('rate limit')) {
    // The adapter handles this automatically
  } else {
    console.error('Error:', error)
  }
}
```

## Referencia de la API

### `OutlookAdapter`

#### Constructor

```typescript
constructor(auth: OutlookAuth)
```

#### Métodos

- **`authenticate(): Promise<boolean>`** - Authenticate with Microsoft Graph API
- **`fetchData(options): Promise<RawContent[]>`** - Fetch all data
- **`normalize(raw): NormalizedContent`** - Normalize content to standard format
- **`extractRawText(options): Promise<OutlookAdapterOutput>`** - Extract text with personality insights
- **`fetchUserProfile(): Promise<OutlookUser | null>`** - Fetch user profile
- **`fetchSentEmails(options): Promise<OutlookMessage[]>`** - Fetch sent emails
- **`fetchReceivedEmails(options): Promise<OutlookMessage[]>`** - Fetch received emails
- **`fetchDrafts(options): Promise<OutlookMessage[]>`** - Fetch draft emails
- **`fetchEvents(options): Promise<OutlookEvent[]>`** - Fetch calendar events
- **`fetchContacts(options): Promise<OutlookContact[]>`** - Fetch contacts
- **`fetchTasks(options): Promise<OutlookTask[]>`** - Fetch tasks
- **`fetchTodoTasks(options): Promise<OutlookTodoTask[]>`** - Fetch todo items
- **`fetchInboxRules(): Promise<OutlookRule[]>`** - Fetch inbox rules
- **`fetchCategories(): Promise<OutlookCategory[]>`** - Fetch categories
- **`healthCheck(): Promise<object>`** - Check adapter health
- **`getMetrics(): object`** - Get usage metrics
- **`reset(): Promise<void>`** - Reset cached data
- **`dispose(): Promise<void>`** - Dispose of resources

## Definiciones de tipos

```typescript
interface OutlookAuth {
  accessToken: string
  userId?: string
  tenantId?: string
}

interface OutlookFetchOptions extends FetchOptions {
  includeSentEmails?: boolean
  includeReceivedEmails?: boolean
  includeCalendar?: boolean
  includeContacts?: boolean
  includeTasks?: boolean
  includeTodo?: boolean
  includeDrafts?: boolean
  folderNames?: string[]
  categories?: string[]
}

interface OutlookAdapterOutput {
  rawContent: string[]
  metadata: {
    sampleSize: number
    timeframe: { from: string; to: string }
    sources: string[]
    personalityInsights?: PersonalityInsights
  }
}
```

## Ejemplos

### Ejemplo 1: analizar el estilo de escritura de correo

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({ accessToken: token })
await adapter.authenticate()

// Fetch only sent emails for writing style analysis
const emails = await adapter.fetchSentEmails({ limit: 200 })

// Calculate writing metrics
const totalWords = emails.reduce((sum, email) => {
  const text = email.body?.content || ''
  return sum + text.split(/\s+/).length
}, 0)

const avgWordsPerEmail = totalWords / emails.length
console.log(`Average: ${avgWordsPerEmail} words per email`)
```

### Ejemplo 2: análisis de la organización del calendario

```typescript
// Fetch calendar events for the past year
const events = await adapter.fetchEvents({
  limit: 100,
  startDate: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000),
  endDate: new Date()
})

// Analyze meeting patterns
const hourCounts: Record<number, number> = {}
events.forEach(event => {
  if (event.start?.dateTime) {
    const hour = new Date(event.start.dateTime).getHours()
    hourCounts[hour] = (hourCounts[hour] || 0) + 1
  }
})

console.log('Meeting frequency by hour:', hourCounts)
```

### Ejemplo 3: tasa de finalización de tareas

```typescript
// Fetch tasks
const tasks = await adapter.fetchTasks({ limit: 100 })

// Calculate completion rate
const completed = tasks.filter(t => t.status === 'completed').length
const rate = (completed / tasks.length) * 100

console.log(`Task completion rate: ${rate.toFixed(1)}%`)
```

## Documentación de la Microsoft Graph API

- [Microsoft Graph API Overview](https://docs.microsoft.com/graph/overview)
- [Mail API](https://docs.microsoft.com/graph/api/resources/mail-api-overview)
- [Calendar API](https://docs.microsoft.com/graph/api/resources/calendar-api-overview)
- [Contacts API](https://docs.microsoft.com/graph/api/resources/contacts-api)
- [Tasks API](https://docs.microsoft.com/graph/api/resources/task-api-overview)
- [Authentication](https://docs.microsoft.com/graph/auth/auth-concepts)

## Licencia

BUSL 1.1

## Contribuir

Las contribuciones son bienvenidas. Lee nuestras directrices de contribución antes de enviar PRs.

## Soporte

Para problemas y preguntas:
- GitHub Issues: [Crear un issue](https://github.com/your-repo/idiomark/issues)
- Documentación: [Idiomark Docs](https://docs.idiomark.org)
