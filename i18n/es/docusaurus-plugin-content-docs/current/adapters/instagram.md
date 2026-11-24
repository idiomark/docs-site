---
title: Instagram
sidebar_label: Instagram
---

# @idiomark/adapter-instagram

Adaptador de Instagram para la extracción de Idiomark mediante la Instagram Graph API.

## Características

- **Perfil de usuario**: biografía, sitio web, recuentos de seguidores/seguidos, número de publicaciones
- **Posts**: fotos, vídeos y álbumes carrusel con descripciones y hashtags
- **Stories**: contenido efímero de 24 horas con menciones y stickers
- **Comentarios**: discusión e interacción con soporte de respuestas
- **Reels**: filtrado de contenido de vídeo corto
- **Hashtags**: extracción y análisis del uso de hashtags

## Autenticación

Usa OAuth 2.0 con un access token de la Instagram Graph API.

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

const adapter = new InstagramAdapter({
  accessToken: 'your_access_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## Límites de tasa

- **Peticiones**: 200 por hora por access token de usuario
- **Cabecera de límite de tasa**: `x-ratelimit-remaining` y `x-ratelimit-reset`
- **Reintentos**: reintento automático con backoff exponencial al superar el límite de tasa
- **Documentación**: https://developers.facebook.com/docs/instagram-api/

## Uso

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

// Initialize adapter
const adapter = new InstagramAdapter({
  accessToken: process.env.INSTAGRAM_ACCESS_TOKEN
})

// Authenticate
await adapter.authenticate()

// Fetch data for personality analysis
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true,
  includeStories: true,
  includeReels: true,
  includeComments: true
})

// Or use specific methods
const posts = await adapter.fetchPosts({ limit: 50 })
const stories = await adapter.fetchStories({ limit: 25 })
const comments = await adapter.fetchComments({ limit: 100 })
const reels = await adapter.fetchReels({ limit: 25 })

// Extract raw text for personality analysis
const result = await adapter.extractRawText({ limit: 100 })
console.log(result.rawContent)
console.log(result.metadata)

// Health check
const health = await adapter.healthCheck()

// Get metrics
const metrics = adapter.getMetrics()
console.log(`Requests: ${metrics.requests}`)
console.log(`Calls remaining: ${metrics.callsRemaining}`)
console.log(`Reset time: ${new Date(metrics.resetTime)}`)
```

## Tipos de datos

| Tipo | Descripción |
|------|-------------|
| `profile` | Información del perfil de usuario |
| `post` | Posts (fotos, vídeos, álbumes carrusel) |
| `story` | Stories efímeras |
| `comment` | Comentarios y respuestas |
| `reel` | Contenido de vídeo corto |

## Referencia de la API

### `authenticate(): Promise<boolean>`

Valida el access token y obtiene el perfil de usuario.

### `fetchData(options: FetchOptions): Promise<RawContent[]>`

Obtiene todos los tipos de contenido para el análisis de personalidad.

Opciones:
- `limit`: número máximo de elementos a obtener (por defecto: 50)
- `startDate`: filtra el contenido posterior a esta fecha
- `endDate`: filtra el contenido anterior a esta fecha
- `includeReplies`: incluye las respuestas a comentarios (por defecto: true)
- `includeStories`: incluye las stories (por defecto: true)
- `includeReels`: incluye los reels (por defecto: true)
- `includeComments`: incluye los comentarios (por defecto: true)

### `fetchPosts(options): Promise<InstagramMedia[]>`

Obtiene los posts multimedia del usuario, incluyendo fotos, vídeos y álbumes carrusel.

### `fetchStories(options): Promise<InstagramStory[]>`

Obtiene las stories efímeras del usuario (caducan a las 24 horas).

### `fetchComments(options): Promise<InstagramComment[]>`

Obtiene los comentarios en el contenido del usuario con respuestas anidadas.

### `fetchReels(options): Promise<InstagramMedia[]>`

Obtiene los reels (contenido de vídeo corto).

### `normalize(raw: RawContent): NormalizedContent`

Convierte el contenido en bruto de Instagram al formato normalizado de Idiomark.

### `healthCheck(): Promise<{ healthy: boolean; latency?: number; error?: string }>`

Comprueba la salud del adaptador y la conectividad con la API.

### `getMetrics(): Metrics`

Obtiene las métricas actuales del límite de tasa y las estadísticas de peticiones.

### `reset(): Promise<void>`

Restablece el estado del adaptador y el seguimiento del límite de tasa.

### `dispose(): Promise<void>`

Borra los datos sensibles y restablece el estado.

## Estructura del contenido

Cada elemento de contenido incluye:
- `id`: identificador único
- `type`: tipo de contenido (profile, post, comment)
- `text`: descripción, texto del comentario o información del perfil
- `created_at`: marca de tiempo ISO
- `author`: información del usuario
- `metrics`: likes, comentarios, compartidos
- `metadata`: datos específicos de la plataforma (tipo de medio, hashtags, etc.)

## Gestión de errores

El adaptador gestiona:
- Errores de límite de tasa (429) con reintento automático
- Errores de autenticación (401) con mensajes claros
- Errores de red con registro
- Datos inválidos con degradación elegante

## Licencia

BUSL 1.1
