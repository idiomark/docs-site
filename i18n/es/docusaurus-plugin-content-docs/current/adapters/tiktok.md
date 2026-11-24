---
title: Tiktok
sidebar_label: Tiktok
---

# @idiomark/adapter-tiktok

Adaptador de TikTok para la extracción de Idiomark (Personality from Content Protocol) mediante web scraping.

## Visión general

TikTok no ofrece una API pública para aplicaciones de terceros. Este adaptador utiliza técnicas de web scraping para extraer datos de la interfaz web de TikTok, con cabeceras adecuadas, límites de tasa y gestión de errores para garantizar un funcionamiento fiable.

**Nota:** Debido a la agresiva limitación de tasa de TikTok y a sus medidas anti-scraping, este adaptador debe usarse con moderación y puede requerir actualizaciones a medida que TikTok cambie su interfaz web.

## Características

- **Perfiles de usuario**: obtiene información del usuario, incluyendo bio, número de seguidores y estado de verificación
- **Vídeos**: extrae contenido de vídeo, descripciones y estadísticas (vistas, likes, compartidos, comentarios)
- **Comentarios**: recupera comentarios de los vídeos para extraer señales de personalidad
- **Música**: registra las elecciones musicales y el uso de sonidos en los vídeos
- **Hashtags**: analiza patrones de hashtags y contenido en tendencia
- **Efectos**: extrae patrones de uso de filtros y efectos
- **Señales de personalidad**: análisis completo que incluye:
  - Voice (uso de emojis, estilo de las descripciones, jerga)
  - Communication (frecuencia de publicación, nivel de interacción)
  - Interests (géneros musicales, hashtags, temas)
  - Values (creatividad, autenticidad, compromiso con la comunidad)
  - Humor (patrones de emojis, participación en tendencias y challenges)
  - Behavior (horario de publicación, frecuencia de duetos/stitches)

## Instalación

```bash
npm install @idiomark/adapter-tiktok
```

## Autenticación

La autenticación de TikTok requiere una cookie de sesión obtenida de tu navegador:

### Cómo obtener tu cookie de sesión

1. Inicia sesión en TikTok en tu navegador web
2. Abre las herramientas de desarrollo (F12)
3. Ve a la pestaña Network
4. Recarga la página
5. Busca cualquier petición a tiktok.com
6. Copia el valor de la cabecera `Cookie`

### Uso del adaptador

```typescript
import { TikTokAdapter, createTikTokAdapter } from '@idiomark/adapter-tiktok'

// Método 1: usando la clase
const adapter = new TikTokAdapter({
  sessionCookie: 'your_session_cookie_here',
  username: 'target_username', // Optional - can use '@username' format
  csrfToken: 'optional_csrf_token'
})

// Método 2: usando la función de factoría
const adapter = createTikTokAdapter('your_session_cookie', {
  username: 'target_username',
  csrfToken: 'optional_csrf_token'
})

// Autenticar
await adapter.authenticate()

// Obtener datos
const result = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true
})
```

## Referencia de la API

### TikTokAdapter

#### Constructor

```typescript
new TikTokAdapter(auth: TikTokAuth)
```

**Parámetros:**
- `sessionCookie`: obligatorio. Cookie de sesión de la autenticación en el navegador
- `username`: nombre de usuario objetivo (sin @)
- `apiKey`: opcional. Clave de API para algunos endpoints
- `csrfToken`: opcional. Token CSRF para peticiones POST

#### Métodos

##### `authenticate(): Promise<boolean>`

Valida la autenticación y obtiene el perfil del usuario.

```typescript
const authenticated = await adapter.authenticate()
console.log(authenticated) // true if successful
```

##### `fetchData(options?: FetchOptions): Promise<RawContent[]>`

Obtiene todo el contenido disponible del usuario objetivo.

```typescript
const content = await adapter.fetchData({
  limit: 50,
  includeVideos: true,
  includeComments: true
})
```

##### `fetchVideos(options?: TikTokFetchOptions): Promise<TikTokVideo[]>`

Obtiene los vídeos del perfil del usuario.

```typescript
const videos = await adapter.fetchVideos({
  limit: 30
})
```

##### `fetchComments(options?: TikTokFetchOptions): Promise<TikTokComment[]>`

Obtiene los comentarios de los vídeos del usuario.

```typescript
const comments = await adapter.fetchComments({
  videoLimit: 5,
  commentLimit: 100
})
```

##### `getStructuredOutput(options?: TikTokFetchOptions): Promise<TikTokAdapterOutput>`

Devuelve datos estructurados optimizados para el análisis de personalidad de Idiomark.

```typescript
const output = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log(output.personalitySignals)
```

##### `getRateLimitStats()`

Devuelve el estado actual de los límites de tasa.

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   requestsMade: 15,
//   maxRequests: 30,
//   remaining: 15,
//   resetsAt: Date
// }
```

### TikTokFetchOptions

```typescript
interface TikTokFetchOptions {
  limit?: number              // Max items to fetch (default: 30)
  startDate?: Date            // Start date for content filtering
  endDate?: Date              // End date for content filtering
  includeVideos?: boolean     // Include videos (default: true)
  includeComments?: boolean   // Include comments (default: false)
  includeReplies?: boolean    // Include comment replies
  includeMusic?: boolean      // Include music metadata
  includeHashtags?: boolean   // Include hashtag data
  includeEffects?: boolean     // Include effect data
  includeDuets?: boolean       // Include duet videos
  includeStitches?: boolean   // Include stitch videos
  videoLimit?: number         // Limit videos to process
  commentLimit?: number       // Limit comments per video
  scrapeLikes?: boolean       // Attempt to scrape liked videos
  scrapeShares?: boolean      // Attempt to scrape shared videos
}
```

## Señales de personalidad

El adaptador extrae las siguientes señales de personalidad:

### Voice
- **Uso de emojis**: frecuencia y tipos de emojis utilizados
- **Frases habituales**: frases repetidas en las descripciones
- **Detección de jerga**: patrones de jerga propios de TikTok
- **Estilo de descripción**: categorización (humorística, inspiradora, informativa, etc.)

### Communication
- **Frecuencia de publicación**: media de publicaciones por día
- **Estilo de comentario**: patrones de interacción en los comentarios
- **Nivel de interacción**: compromiso general con la audiencia

### Interests
- **Géneros musicales**: pistas de audio y artistas utilizados
- **Patrones de hashtags**: hashtags más frecuentes
- **Uso de efectos**: preferencias de filtros y efectos
- **Temas del contenido**: temas dominantes en el contenido

### Values
- **Puntuación de creatividad**: basada en el uso de efectos y la originalidad
- **Puntuación de autenticidad**: basada en la jerga y los patrones de lenguaje natural
- **Compromiso con la comunidad**: métricas de interacción en comentarios
- **Nivel de colaboración**: participación en duetos y stitches

### Humor
- **Patrones de emojis**: uso de emojis relacionados con el humor
- **Participación en tendencias**: seguimiento de tendencias virales
- **Participación en challenges**: participación en challenges de hashtags
- **Patrones de humor**: detección de patrones de contenido humorístico

### Behavior
- **Horario de publicación**: horas y días de mayor publicación
- **Frecuencia de duetos**: colaboración mediante duetos
- **Frecuencia de stitches**: contenido de respuesta y reacción
- **Tiempo de respuesta**: tiempo que tarda en responder a los comentarios
- **Uso de efectos**: estadísticas de uso de filtros y efectos
- **Puntuación de consistencia**: regularidad del horario de publicación

## Límites de tasa

TikTok es muy estricto con los límites de tasa. El adaptador incluye limitación de tasa integrada:

- **Máximo de peticiones**: 30 por minuto (configuración conservadora)
- **Espera automática**: espera automáticamente cuando se alcanza el límite
- **Backoff exponencial**: para errores de límite de tasa

### Buenas prácticas

1. **Peticiones por lotes**: obtén tantos datos como sea posible en cada sesión
2. **Almacena en caché**: guarda los datos obtenidos localmente para evitar peticiones repetidas
3. **Supervisa los límites**: usa `getRateLimitStats()` para seguir el uso
4. **Gestiona los errores**: captura y gestiona siempre `TikTokRateLimitError`

```typescript
try {
  const data = await adapter.fetchData({ limit: 50 })
} catch (error) {
  if (error instanceof TikTokRateLimitError) {
    console.log('Rate limited. Wait before retrying.')
    // Wait for retryAfter duration
    await new Promise(resolve => setTimeout(resolve, error.retryAfter || 60000))
  }
}
```

## Gestión de errores

El adaptador proporciona tipos de error específicos:

```typescript
import {
  TikTokAdapterError,
  TikTokRateLimitError,
  TikTokAuthError,
  TikTokFetchError
} from '@idiomark/adapter-tiktok'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof TikTokAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof TikTokRateLimitError) {
    console.error('Rate limited. Wait:', error.retryAfter)
  } else if (error instanceof TikTokFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## Tipos de datos

### TikTokUser

```typescript
interface TikTokUser {
  id: string
  username: string
  displayName: string
  avatarUrl: string
  bio: string
  verified: boolean
  followerCount: number
  followingCount: number
  likesCount: number
  videoCount: number
  isPrivate: boolean
  isBusiness: boolean
}
```

### TikTokVideo

```typescript
interface TikTokVideo {
  id: string
  desc: string
  createTime: string
  author: TikTokUser
  music: TikTokMusic
  stats: TikTokVideoStats
  duration: number
  hashtags: TikTokHashtag[]
  effects: TikTokEffect[]
  duetEnabled: boolean
  stitchEnabled: boolean
}
```

### TikTokComment

```typescript
interface TikTokComment {
  id: string
  text: string
  user: TikTokUser
  createTime: string
  likes: number
  isPinned: boolean
  isReply: boolean
  replies?: TikTokComment[]
}
```

## Ejemplos de uso

### Análisis básico del perfil

```typescript
import { TikTokAdapter } from '@idiomark/adapter-tiktok'

const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'example_user'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({
  limit: 50,
  includeVideos: true,
  includeComments: true
})

console.log('Personality Signals:', result.personalitySignals)
console.log('Metadata:', result.metadata)
```

### Análisis de tendencias

```typescript
const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'trending_creator'
})

const { personalitySignals } = await adapter.getStructuredOutput({
  limit: 100
})

// Analyze trend participation
console.log('Trend Participation:', personalitySignals.humor.trendParticipation)
console.log('Challenge Participation:', personalitySignals.humor.challengeParticipation)
console.log('Top Hashtags:', personalitySignals.interests.hashtags)
```

### Análisis de preferencias musicales

```typescript
const { personalitySignals } = await adapter.getStructuredOutput()

// Analyze music choices
console.log('Music Genres:', personalitySignals.interests.musicGenres)

// Correlate with posting style
console.log('Caption Style:', personalitySignals.voice.captionStyle)
console.log('Posting Schedule:', personalitySignals.behavior.postingSchedule)
```

## Limitaciones

1. **Sin API oficial**: depende del web scraping, que puede romperse si TikTok cambia su interfaz
2. **Límites de tasa**: los límites agresivos exigen un uso conservador
3. **Autenticación**: las cookies de sesión caducan y necesitan renovarse
4. **Cuentas privadas**: no se puede acceder al contenido de cuentas privadas que no sigues
5. **Datos históricos**: acceso limitado a contenido antiguo

## Contribuir

Al contribuir a este adaptador:

1. **Prueba con moderación**: usa límites de tasa realistas
2. **Documenta los cambios**: actualiza el README para cualquier funcionalidad nueva
3. **Gestiona los errores**: implementa siempre una gestión de errores adecuada
4. **Respeta la privacidad**: no expongas credenciales de usuarios

## Aviso legal

Este adaptador es solo para fines educativos y de investigación. Los usuarios son responsables de:
- Cumplir los Términos de Servicio de TikTok
- Respetar la privacidad de los usuarios y los derechos de autor
- Usar los datos de forma ética y legal
- Obtener los permisos necesarios para la recolección de datos

## Licencia

BUSL 1.1

## Soporte

Para problemas y preguntas:
- GitHub Issues: [idiomark](https://github.com/idiomark/idiomarkengine)
- Documentación: consulta `/packages/adapters/tiktok/docs`

## Changelog

### v1.0.0
- Lanzamiento inicial
- Implementación de web scraping
- Obtención de perfil, vídeos y comentarios
- Extracción de señales de personalidad
- Límites de tasa y gestión de errores
