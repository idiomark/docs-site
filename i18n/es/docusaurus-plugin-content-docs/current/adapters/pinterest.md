---
title: Pinterest
sidebar_label: Pinterest
---

# @idiomark/adapter-pinterest

Adaptador de Pinterest para la extracción de Idiomark (Personality & Communication Protocol).

## Características

- **Pins**: marcadores visuales con descripciones, enlaces y metadatos
- **Tableros**: colecciones organizadas que muestran intereses y patrones de organización
- **Secciones de tableros**: subcolecciones dentro de los tableros
- **Comentarios**: discusiones sobre los pins
- **Perfil de usuario**: información y estadísticas de la cuenta
- **Señales de personalidad**: análisis de preferencias estéticas, intereses y patrones de comunicación

## Autenticación

Usa OAuth 2.0 con un access token de la Pinterest API v5.

### Obtener un Access Token

1. Crea una cuenta de desarrollador de Pinterest en https://developers.pinterest.com/
2. Crea una app nueva en el portal de Pinterest Developers
3. Usa el flujo OAuth 2.0 para obtener un access token
4. Pasa el access token al adaptador

## Límites de tasa

La Pinterest API v5 permite:
- **1.000 peticiones por hora** para peticiones autenticadas
- El limitador de tasa gestiona automáticamente la espera al acercarse a los límites
- Usa `getRateLimitStats()` para comprobar el estado actual del límite de tasa

Documentación: https://developers.pinterest.com/docs/api/v5/

## Uso

### Uso básico

```typescript
import { PinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = new PinterestAdapter({
  accessToken: 'your_access_token'
})

// Authenticate
await adapter.authenticate()

// Fetch data
const result = await adapter.fetchData({ limit: 100 })

// Get structured output with personality signals
const structured = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeLikes: true
})

console.log(structured.metadata)
console.log(structured.personalitySignals)
```

### Uso de la función de factoría

```typescript
import { createPinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = createPinterestAdapter('your_access_token', {
  userId: 'optional_user_id',
  username: 'optional_username'
})

const data = await adapter.fetchData({ limit: 50 })
```

### Obtención rápida de datos

```typescript
import { fetchUserPinterestData } from '@idiomark/adapter-pinterest'

const result = await fetchUserPinterestData('your_access_token', {
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeComments: true,
  includeBoards: true
})
```

## Métodos

### `authenticate(): Promise<boolean>`

Autentica con la Pinterest API y obtiene el perfil de usuario.

### `fetchData(options): Promise<RawContent[]>`

Obtiene todos los datos relevantes para el análisis de personalidad.

**Opciones:**
- `limit`: número máximo de elementos a obtener (por defecto: 100)
- `startDate`: filtra el contenido creado después de esta fecha
- `endDate`: filtra el contenido creado antes de esta fecha
- `includeComments`: incluye los comentarios en los pins (por defecto: false)
- `includeLikes`: incluye los pins marcados con like (por defecto: false)
- `includeBoards`: incluye los tableros del usuario (por defecto: true)
- `maxPins`: número máximo de pins a obtener
- `maxBoards`: número máximo de tableros a obtener
- `maxComments`: número máximo de comentarios a obtener
- `maxLikes`: número máximo de likes a obtener

### `fetchPins(options): Promise<PinterestPin[]>`

Obtiene los pins del perfil del usuario con soporte de paginación.

### `fetchBoards(options): Promise<PinterestBoard[]>`

Obtiene los tableros del perfil del usuario con soporte de paginación.

### `fetchBoardSections(boardId, options): Promise<PinterestBoardSection[]>`

Obtiene las secciones de un tablero concreto.

### `fetchBoardPins(boardId, options): Promise<PinterestPin[]>`

Obtiene los pins de un tablero concreto.

### `fetchComments(options): Promise<PinterestComment[]>`

Obtiene los comentarios en los pins del usuario.

### `fetchLikes(options): Promise<PinterestLike[]>`

Obtiene los pins que el usuario ha marcado con like o ha guardado.

### `fetchUser(): Promise<PinterestUser>`

Obtiene la información del perfil de usuario.

### `getStructuredOutput(options): Promise<PinterestAdapterOutput>`

Obtiene los datos y devuelve una salida estructurada con las señales de personalidad.

### `getRateLimitStats()`

Devuelve las estadísticas actuales del límite de tasa:
- `requestsMade`: número de peticiones realizadas en la ventana actual
- `maxRequests`: número máximo de peticiones permitidas por ventana
- `remaining`: peticiones restantes en la ventana actual
- `resetsAt`: cuándo se restablece la ventana del límite de tasa

### `normalize(raw): NormalizedContent`

Normaliza el contenido en bruto de Pinterest al formato estándar de Idiomark.

## Tipos de datos

### Pin

Representa un marcador visual con:
- `id`: identificador único
- `title`: título del pin
- `description`: descripción del pin
- `link`: URL de origen
- `media`: información multimedia (imágenes, vídeo)
- `created_at`: fecha y hora de creación
- `metrics`: métricas de interacción (guardados, comentarios)

### Board

Representa una colección curada con:
- `id`: identificador único
- `name`: nombre del tablero
- `description`: descripción del tablero
- `category`: categoría del tablero
- `pin_count`: número de pins en el tablero
- `follower_count`: número de seguidores
- `privacy`: ajuste de privacidad (PUBLIC, SECRET, etc.)

### Comment

Representa una discusión sobre un pin con:
- `id`: identificador único
- `text`: texto del comentario
- `created_at`: fecha y hora de creación
- `likes`: número de likes
- `reply_count`: número de respuestas

### Señales de personalidad

El adaptador extrae señales de personalidad incluyendo:

- **Voice**: frases habituales, longitud de las descripciones, categorías
- **Interests**: nombres de tableros, dominios de los pins, categorías
- **Aesthetic**: recuentos de pins/tableros, uso de multimedia enriquecida, colores favoritos
- **Communication**: patrones de comentarios, análisis de sentimiento

## Gestión de errores

El adaptador proporciona tipos de error específicos:

```typescript
import {
  PinterestAdapterError,
  PinterestRateLimitError,
  PinterestAuthError,
  PinterestFetchError
} from '@idiomark/adapter-pinterest'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof PinterestRateLimitError) {
    console.log('Rate limit exceeded, please wait')
  } else if (error instanceof PinterestAuthError) {
    console.log('Authentication failed, check your token')
  } else if (error instanceof PinterestFetchError) {
    console.log('Fetch error:', error.message)
  }
}
```

## Licencia

BUSL 1.1
