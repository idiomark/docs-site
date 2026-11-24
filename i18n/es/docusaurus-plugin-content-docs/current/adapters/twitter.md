---
title: Twitter
sidebar_label: Twitter
---

# @idiomark/adapter-twitter

Adaptador de Twitter/X para el sistema de extracción de Idiomark (Personality Profile Protocol).

## Visión general

Este adaptador obtiene datos de la API v2 de Twitter y extrae señales de personalidad para su análisis. Permite obtener:

- Información del perfil de usuario
- Tweets del usuario (con filtrado por fechas)
- Respuestas a tweets
- Retweets (como señales de intereses)
- Tweets con like (como señales de valores)

## Instalación

```bash
npm install @idiomark/adapter-twitter
```

## Autenticación

### Cómo obtener un Bearer Token de Twitter

Para usar este adaptador necesitas un Bearer Token de la API de Twitter del Twitter Developer Portal:

1. Ve a [developer.twitter.com](https://developer.twitter.com/)
2. Crea una cuenta de desarrollador o inicia sesión
3. Crea un nuevo Project/App
4. Ve a **Keys and tokens**
5. Genera un **Bearer Token** (en "Authentication tokens")
6. Copia el token; lo necesitarás para inicializar el adaptador

### Niveles de acceso a la API

La API v2 de Twitter tiene distintos niveles de acceso con diferentes límites de tasa:

| Nivel | Peticiones | Ventana | Coste | Funciones |
|------|----------|--------|------|----------|
| **Free** | 15 | 15 minutos | Gratis | Tweet lookup, user lookup |
| **Basic** | 100 | 24 horas | $100/mes | Búsqueda, retweets, likes |
| **Pro** | 300 | 3 horas | $5.000/mes | Búsqueda completa, filtrado |
| **Enterprise** | 1000+ | 1 hora | Personalizado | Todo + streaming |

**Nota:** Indica tu nivel al crear el adaptador para que la limitación de tasa sea precisa:

```typescript
const adapter = createTwitterAdapter(bearerToken, { tier: 'free' })
```

## Inicio rápido

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

// Initialize with your bearer token
const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!, {
  tier: 'free' // or 'basic', 'pro', 'enterprise'
})

// Fetch structured output for personality analysis
const result = await adapter.getStructuredOutput({
  limit: 100,              // Maximum tweets to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})

console.log(result)
```

## Referencia de la API

### TwitterAdapter

Clase principal para obtener datos de Twitter.

#### Constructor

```typescript
new TwitterAdapter(auth: TwitterAuth, tier?: TwitterAPITier)
```

**Parámetros:**
- `auth.bearerToken` - Tu Bearer Token de la API de Twitter
- `auth.userId` - (opcional) ID de usuario de Twitter
- `auth.username` - (opcional) nombre de usuario de Twitter
- `tier` - Nivel de acceso a la API: `'free' | 'basic' | 'pro' | 'enterprise'` (por defecto: `'free'`)

#### Métodos

##### `authenticate()`

Se autentica en la API de Twitter y obtiene la información del usuario.

```typescript
await adapter.authenticate()
```

Devuelve `Promise<boolean>`: true si la autenticación tiene éxito.

##### `fetchData(options)`

Obtiene contenido en bruto de Twitter.

```typescript
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})
```

Devuelve `Promise<RawContent[]>`

##### `fetchUser()`

Obtiene información detallada del perfil de usuario.

```typescript
const user = await adapter.fetchUser()
console.log(user) // TwitterUser
```

##### `normalize(raw)`

Normaliza un tweet en bruto al formato estándar de Idiomark.

```typescript
const normalized = adapter.normalize(rawTweet)
```

##### `getStructuredOutput(options)`

Obtiene y devuelve una salida estructurada con señales de personalidad.

```typescript
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true
})

console.log(output)
// {
//   rawContent: string[],
//   metadata: { sampleSize, timeframe, sources, ... },
//   personalitySignals: { voice, communication, interests, values, humor }
// }
```

##### `getRateLimitStats()`

Obtiene el estado actual del límite de tasa.

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   tier: 'free',
//   requestsMade: 5,
//   maxRequests: 15,
//   remaining: 10,
//   resetsAt: Date
// }
```

### Funciones de conveniencia

#### `createTwitterAdapter(bearerToken, options)`

Función de factoría para crear una nueva instancia del adaptador.

```typescript
const adapter = createTwitterAdapter(bearerToken, {
  userId: '123456789',
  username: 'username',
  tier: 'free'
})
```

#### `fetchUserTweets(bearerToken, options)`

Obtención rápida sin crear una instancia del adaptador.

```typescript
const result = await fetchUserTweets(bearerToken, {
  limit: 50,
  includeLikes: true
})
```

## Tipos de datos

### TwitterAdapterOutput

```typescript
interface TwitterAdapterOutput {
  rawContent: string[]              // All tweet text content
  metadata: {
    sampleSize: number              // Total number of items
    timeframe: {
      from: string                  // ISO date
      to: string                    // ISO date
    }
    sources: string[]               // ['twitter']
    tweetCount: number              // Original tweets
    replyCount: number              // Replies
    retweetCount: number            // Retweets
    likeCount: number               // Liked tweets
  }
  personalitySignals?: {
    voice: {
      hashtags: string[]            // Top 20 hashtags
      emojiUsage: Array<{           // Top 10 emojis with counts
        emoji: string
        count: number
      }>
      commonPhrases: string[]       // Common 2-3 word phrases
    }
    communication: {
      threadCount: number           // Self-replies (threads)
      replyCount: number            // Total replies
      selfReplyCount: number        // Replies to own tweets
    }
    interests: {
      hashtags: string[]            // Top hashtags
      mentions: string[]            // Top 20 mentioned accounts
      domains: string[]             // Domains from shared URLs
    }
    values: {
      likedTopics: string[]         // Topics from liked tweets
      retweetedTopics: string[]     // Topics from retweets
    }
    humor: {
      sarcasmIndicators: string[]   // Detected sarcasm patterns
      jokePatterns: string[]        // Joke tweet samples
    }
  }
}
```

### TwitterFetchOptions

```typescript
interface TwitterFetchOptions {
  limit?: number                   // Max tweets (default: 100)
  startDate?: Date                 // Filter by start date
  endDate?: Date                   // Filter by end date
  includeReplies?: boolean         // Fetch replies (default: false)
  includeRetweets?: boolean        // Fetch retweets (default: false)
  includeLikes?: boolean           // Fetch liked tweets (default: false)
  maxRepliesPerTweet?: number      // Max replies per tweet (default: 10)
  maxLikes?: number                // Max likes to fetch (default: 100)
}
```

## Gestión de errores

El adaptador proporciona tipos de error específicos:

```typescript
import {
  TwitterAdapterError,
  TwitterRateLimitError,
  TwitterAuthError,
  TwitterFetchError
} from '@idiomark/adapter-twitter'

try {
  const result = await adapter.getStructuredOutput()
} catch (error) {
  if (error instanceof TwitterRateLimitError) {
    console.log(`Rate limited. Retry after: ${error.retryAfter}ms`)
  } else if (error instanceof TwitterAuthError) {
    console.log('Authentication failed. Check your bearer token.')
  } else if (error instanceof TwitterFetchError) {
    console.log(`Fetch error: ${error.message}`)
  }
}
```

## Límites de tasa

El adaptador incluye limitación de tasa automática:

- Espera automáticamente cuando se alcanzan los límites
- Registra las peticiones restantes
- Configurable según el nivel de API
- Registra avisos al acercarse a los límites

Para consultar tu estado actual:

```typescript
const stats = adapter.getRateLimitStats()
console.log(`${stats.remaining} requests remaining`)
console.log(`Resets at: ${stats.resetsAt}`)
```

## Extracción de señales de personalidad

El adaptador extrae automáticamente señales de personalidad del contenido obtenido:

### Análisis de voice
- Frecuencia y patrones de hashtags
- Uso de emojis por frecuencia
- Frases habituales (extracción de n-gramas)

### Patrones de comunicación
- Detección de threads (autorrespuestas)
- Frecuencia de respuestas
- Patrones de interacción

### Intereses y dominios
- Temas a partir de hashtags
- Menciones influyentes
- Dominios enlazados

### Values
- Temas de los tweets con like
- Temas del contenido retuiteado

### Humor y sarcasmo
- Detección de indicadores de sarcasmo (`/s`, `jk`, etc.)
- Detección de patrones de humor (juegos de palabras, setup/punchline)

## Ejemplos de uso

### Uso básico

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!)

// Fetch last 90 days of tweets
const result = await adapter.getStructuredOutput({
  limit: 200,
  includeReplies: true,
  includeRetweets: true
})

console.log(`Fetched ${result.metadata.sampleSize} items`)
console.log(`Top hashtags: ${result.personalitySignals?.voice.hashtags}`)
```

### Obtención con filtro de fechas

```typescript
// Fetch tweets from a specific date range
const result = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  limit: 500
})
```

### Obtención del perfil de usuario

```typescript
const user = await adapter.fetchUser()
console.log(`@${user.username}: ${user.description}`)
console.log(`Followers: ${user.public_metrics?.followers_count}`)
```

### Normalización de tweets individuales

```typescript
const content = await adapter.fetchData({ limit: 10 })
for (const item of content) {
  const normalized = adapter.normalize(item)
  console.log({
    id: normalized.id,
    type: normalized.type,
    text: normalized.text,
    hashtags: normalized.metadata?.hashtags
  })
}
```

### Ejemplo de gestión de errores

```typescript
import { TwitterRateLimitError, TwitterAuthError } from '@idiomark/adapter-twitter'

async function fetchWithRetry() {
  try {
    return await adapter.getStructuredOutput({ limit: 100 })
  } catch (error) {
    if (error instanceof TwitterRateLimitError) {
      console.log('Rate limited, waiting...')
      await new Promise(r => setTimeout(r, error.retryAfter || 60000))
      return fetchWithRetry() // Retry
    } else if (error instanceof TwitterAuthError) {
      console.error('Invalid credentials')
      throw error
    }
    throw error
  }
}
```

## Limitaciones

- **Nivel Free**: solo 15 peticiones cada 15 minutos
- **Search API**: requiere nivel Basic o superior
- **Full archive**: requiere nivel Enterprise
- **Streaming**: no soportado en este adaptador

## Licencia

BUSL 1.1

## Contribuir

¡Las contribuciones son bienvenidas! Lee primero las directrices de contribución.

## Soporte

Para problemas relacionados con:
- **Este adaptador**: abre un issue en GitHub
- **La API de Twitter**: consulta la [documentación de la Twitter API](https://developer.twitter.com/en/docs/twitter-api)
- **Idiomark**: consulta la documentación del paquete principal
