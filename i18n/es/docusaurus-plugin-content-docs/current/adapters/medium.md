---
title: Medium
sidebar_label: Medium
---

# @idiomark/adapter-medium

Adaptador de Medium para la extracción de Idiomark (Personality & Content Profile). Este adaptador obtiene artículos de formato largo, publicaciones e interacciones de usuario de Medium para el análisis de personalidad.

## Características

- **Posts**: artículos completos vía feed RSS (público) o API (autenticado)
- **Publications**: publicaciones curadas a las que contribuye el usuario
- **Comentarios**: respuestas y discusiones en los posts del usuario
- **Highlights**: pasajes destacados por el usuario en artículos
- **Series**: colecciones de historias en varias partes
- **Análisis de estilo de escritura**: recuento de palabras, tiempo de lectura, extracción de temas

## Autenticación

El adaptador de Medium admite dos modos de funcionamiento:

### 1. Modo feed RSS (sin autenticación)

Obtiene los posts públicos mediante los feeds RSS de Medium. Solo requiere el nombre de usuario.

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  username: 'username-here'
})
```

### 2. Modo API OAuth (autenticado)

Acceso completo al contenido del usuario, incluyendo comentarios y highlights, mediante la API OAuth de Medium.

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-medium-access-token',
  username: 'username-here'
})
```

Para obtener un access token, debes registrar una aplicación en Medium y completar el flujo OAuth 2.0. Consulta la [documentación OAuth de Medium](https://docs.medium.com/docs/oauth-20) para más detalles.

## Límites de tasa

El adaptador implementa scraping respetuoso con límites de tasa configurables:

- **Acceso al feed RSS**: 30 peticiones/minuto como máximo
- **Intervalo mínimo entre peticiones**: 1 segundo entre peticiones
- **Gestión automática de límites**: espera cuando se alcanzan los límites

## Uso

### Uso básico (feed RSS)

```typescript
import { MediumAdapter, createMediumAdapter } from '@idiomark/adapter-medium'

// Create adapter with username only
const adapter = new MediumAdapter({
  username: 'johndoe'
})

// Fetch user's posts
await adapter.authenticate()
const content = await adapter.fetchData({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Get structured output for Idiomark analysis
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,
  includeReplies: false,
  includeHighlights: false,
  includeSeries: false
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

### Uso autenticado (acceso completo a la API)

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-access-token',
  username: 'johndoe'
})

await adapter.authenticate()

// Fetch all content types
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,   // Publications user contributes to
  includeReplies: true,        // Comments on user's posts
  includeHighlights: true,     // User's highlights
  includeSeries: true          // Multi-part series
})
```

### Funciones de conveniencia

```typescript
import { fetchUserPosts, fetchAuthenticatedPosts } from '@idiomark/adapter-medium'

// Quick fetch from RSS feed
const result = await fetchUserPosts('johndoe', {
  limit: 50
})

// Quick fetch with authentication
const result = await fetchAuthenticatedPosts('your-access-token', {
  limit: 50,
  includeReplies: true
})
```

## Tipos de datos

| Tipo | Descripción | Requiere autenticación |
|------|-------------|---------------|
| `post` | Artículos y entradas de blog | No (RSS) |
| `publication` | Publicaciones curadas | Parcial |
| `comment` | Discusiones y respuestas | Sí |
| `highlight` | Pasajes destacados | Sí |
| `series` | Colecciones en varias partes | Sí |

## Estructura de salida

```typescript
{
  rawContent: string[]           // Text content for analysis
  metadata: {
    sampleSize: number           // Number of items fetched
    timeframe: {
      from: string              // ISO date start
      to: string                // ISO date end
    }
    sources: string[]           // Data types included
  }
  personalitySignals?: {
    writingStyle: {
      avgWordCount: number      // Average words per article
      avgReadingTime: number    // Average reading time (minutes)
      topics: string[]          // Extracted topics/tags
    }
    interests: {
      tags: string[]            // All tags used
      publications: string[]    // Publications contributed to
    }
    engagement: {
      totalClaps: number       // Total claps received
      totalComments: number    // Total comments made
    }
  }
}
```

## Opciones de obtención

```typescript
interface MediumFetchOptions {
  limit?: number              // Maximum items to fetch (default: 50)
  startDate?: Date           // Filter posts after this date
  endDate?: Date             // Filter posts before this date
  includeReplies?: boolean    // Include comments (default: true)
  includePublications?: boolean // Include publications (default: true)
  includeHighlights?: boolean  // Include highlights (default: false)
  includeSeries?: boolean      // Include series (default: false)
}
```

## Gestión de límites de tasa

```typescript
// Check rate limit status
const stats = adapter.getRateLimitStats()
console.log('Requests remaining:', stats.remainingPerMinute)

// Reset rate limiter (use with caution)
adapter.resetRateLimiter()
```

## Gestión de errores

El adaptador proporciona tipos de error específicos:

```typescript
import {
  MediumAdapterError,
  MediumAuthError,
  MediumFetchError,
  MediumRateLimitError
} from '@idiomark/adapter-medium'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof MediumAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof MediumRateLimitError) {
    console.error('Rate limit exceeded, please wait')
  } else if (error instanceof MediumFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## Limitaciones

1. **Acceso a la API pública**: Medium tiene una funcionalidad de API pública limitada. La mayoría de las funciones requieren autenticación OAuth.

2. **Scraping de publications**: las publicaciones son difíciles de obtener por scraping debido al renderizado con JavaScript. Esta funcionalidad es limitada sin acceso a la API.

3. **Métricas de interacción**: los recuentos de claps y las métricas detalladas requieren acceso a la API y pueden no estar disponibles para todos los posts.

4. **Datos históricos**: los feeds RSS normalmente solo incluyen posts recientes (los últimos 10-20 artículos).

5. **Contenido privado**: solo los posts públicos son accesibles vía RSS. Los posts privados/borradores requieren autenticación OAuth completa.

## Referencia de la API

### Clase: MediumAdapter

Implementa la interfaz `PlatformAdapter` de `@idiomark/core`.

#### Métodos

- `authenticate(): Promise<boolean>` - Autentica con Medium
- `fetchData(options): Promise<RawContent[]>` - Obtiene todo el contenido
- `normalize(raw): NormalizedContent` - Normaliza el contenido al formato estándar
- `fetchPosts(options): Promise<MediumPost[]>` - Obtiene artículos
- `fetchPublications(options): Promise<MediumPublication[]>` - Obtiene publicaciones
- `fetchComments(options): Promise<MediumComment[]>` - Obtiene comentarios
- `fetchHighlights(options): Promise<MediumHighlight[]>` - Obtiene highlights
- `fetchSeries(): Promise<MediumSeries[]>` - Obtiene series
- `getStructuredOutput(options): Promise<MediumAdapterOutput>` - Obtiene la salida formateada
- `getRateLimitStats()` - Obtiene estadísticas de límites de tasa
- `resetRateLimiter()` - Restablece el limitador de tasa

### Funciones de factoría

- `createMediumAdapter(options): MediumAdapter` - Crea una instancia del adaptador
- `fetchUserPosts(username, options): Promise<MediumAdapterOutput>` - Obtención rápida vía RSS
- `fetchAuthenticatedPosts(token, options): Promise<MediumAdapterOutput>` - Obtención rápida autenticada

## Licencia

BUSL 1.1

## Enlaces

- [Medium API Documentation](https://docs.medium.com/docs/api)
- [Medium OAuth Documentation](https://docs.medium.com/docs/oauth-20)
- [RSS Feed Format](https://medium.com/feed/@username)
