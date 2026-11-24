# Construcción de adaptadores de plataforma

Guía para crear adaptadores de plataforma de Idiomark para la extracción de datos.

## Resumen {#overview}

Un **adaptador de Idiomark** obtiene datos de una plataforma y los normaliza para la extracción de personalidad.

## Arquitectura de los adaptadores

```
┌─────────────────────────────────────────────────────────────┐
│                    Platform Adapter                          │
├─────────────────────────────────────────────────────────────┤
│  1. OAuth authentication                                     │
│  2. Data fetching (posts, comments, reactions)              │
│  3. Normalization to intermediate format                    │
│  4. Metadata enrichment                                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                     Idiomark Core                                │
├─────────────────────────────────────────────────────────────┤
│  • Aggregates data from all adapters                        │
│  • Runs personality analysis                                │
│  • Generates .idiomark file                                      │
└─────────────────────────────────────────────────────────────┘
```

## Creación de un adaptador

### 1. Estructura del paquete

```bash
mkdir -p packages/adapters/myplatform/src
cd packages/adapters/myplatform

# package.json
cat > package.json << 'EOF'
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark extraction",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch"
  },
  "dependencies": {
    "@idiomark/core": "workspace:*"
  },
  "devDependencies": {
    "typescript": "^5.7.3",
    "tsup": "^8.4.0"
  }
}
EOF
```

### 2. Implementar la interfaz

```typescript
// src/index.ts
import type { PlatformAdapter, NormalizedContent } from '@idiomark/core'

export interface MyPlatformAuth {
  accessToken: string
  userId: string
}

export class MyPlatformAdapter implements PlatformAdapter {
  readonly name = 'myplatform'
  private auth: MyPlatformAuth

  constructor(auth: MyPlatformAuth) {
    this.auth = auth
  }

  async authenticate(): Promise<boolean> {
    // Validar los tokens de autenticación
    try {
      const response = await fetch('https://api.myplatform.com/verify', {
        headers: {
          'Authorization': `Bearer ${this.auth.accessToken}`
        }
      })
      return response.ok
    } catch {
      return false
    }
  }

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    const { limit = 100, startDate, endDate } = options

    // Obtener posts, comentarios, reacciones
    const posts = await this.fetchPosts(limit, startDate, endDate)
    const comments = await this.fetchComments(limit, startDate, endDate)

    return [...posts, ...comments]
  }

  normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: this.name,
      type: raw.type, // 'post' | 'comment' | 'reply'
      text: raw.text,
      timestamp: raw.created_at,
      author: {
        id: raw.author.id,
        username: raw.author.username,
        name: raw.author.name
      },
      metrics: {
        likes: raw.likes_count,
        shares: raw.shares_count,
        replies: raw.replies_count
      },
      raw: raw // Conservar el original para depuración
    }
  }

  private async fetchPosts(limit: number, start?: Date, end?: Date) {
    // Llamadas a la API específicas de la plataforma
    const response = await fetch(
      `https://api.myplatform.com/users/${this.auth.userId}/posts?limit=${limit}`,
      {
        headers: {
          'Authorization': `Bearer ${this.auth.accessToken}`
        }
      }
    )
    return response.json()
  }

  private async fetchComments(limit: number, start?: Date, end?: Date) {
    // Implementación similar
  }
}
```

### 3. Registrar en Core

```typescript
// En tu app o CLI
import { IdiomarkExtractor } from '@idiomark/core'
import { MyPlatformAdapter } from '@idiomark/adapter-myplatform'

const extractor = new IdiomarkExtractor({
  sources: ['myplatform'],
  sampleSize: 1000
})

// Registrar el adaptador
extractor.registerAdapter('myplatform', new MyPlatformAdapter({
  accessToken: process.env.MYPLATFORM_TOKEN,
  userId: 'user123'
}))

const result = await extractor.extract()
```

## Interfaz de adaptador

```typescript
interface PlatformAdapter {
  readonly name: string

  // Autenticarse con la plataforma
  authenticate(): Promise<boolean>

  // Obtener datos en crudo de la plataforma
  fetchData(options: FetchOptions): Promise<RawContent[]>

  // Normalizar al formato intermedio de Idiomark
  normalize(raw: RawContent): NormalizedContent
}

interface FetchOptions {
  limit?: number
  startDate?: Date
  endDate?: Date
  includeReplies?: boolean
  includeReactions?: boolean
}

interface RawContent {
  id: string
  type: string
  text: string
  created_at: string
  author: {
    id: string
    username: string
    name: string
  }
  [key: string]: any
}

interface NormalizedContent {
  id: string
  platform: string
  type: 'post' | 'comment' | 'reply'
  text: string
  timestamp: string
  author: {
    id: string
    username: string
    name: string
  }
  metrics?: {
    likes?: number
    shares?: number
    replies?: number
  }
  raw: any
}
```

## Consideraciones específicas por plataforma

### Twitter/X

```typescript
// API v2
const response = await fetch('https://api.twitter.com/2/users/:id/tweets', {
  headers: { 'Authorization': `Bearer ${token}` }
})

// Manejo de límites: 300 peticiones cada 3 horas
// Paginación: usa `next_token` del meta de la respuesta
```

### GitHub

```typescript
// Issues y PRs incluyen discusiones
const issues = await fetch('https://api.github.com/user/issues', {
  headers: { 'Authorization': `token ${token}` }
})

// Los comentarios están en los hilos de los issues
// Límite: 5000 peticiones por hora
```

### Reddit

```typescript
// Usa la API JSON (sin OAuth para datos públicos)
const posts = await fetch('https://www.reddit.com/user/:username/posts.json')

// Manejo de límites vía cabecera `x-ratelimit-remaining`
```

### LinkedIn

```typescript
// Requiere OAuth 2.0
const posts = await fetch('https://api.linkedin.com/v2/ugcPosts', {
  headers: { 'Authorization': `Bearer ${token}` }
})

// Límites estrictos: 100+ peticiones por día
```

## Buenas prácticas

### 1. Límites de peticiones

```typescript
class MyPlatformAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({
    requests: 300,
    window: 3 * 60 * 60 * 1000 // 3 horas
  })

  async fetchData(options: FetchOptions) {
    await this.rateLimiter.wait()
    return await this.fetchPosts(options)
  }
}
```

### 2. Manejo de errores

```typescript
async fetchData(options: FetchOptions) {
  try {
    const response = await this.fetchPosts(options)

    if (response.status === 429) {
      // Límite alcanzado - esperar y reintentar
      const retryAfter = response.headers.get('Retry-After')
      await sleep(parseInt(retryAfter) * 1000)
      return this.fetchData(options)
    }

    if (response.status === 401) {
      throw new AuthError('Token expired')
    }

    return response.json()
  } catch (error) {
    if (error instanceof AuthError) {
      // Re-autenticar
    }
    throw error
  }
}
```

### 3. Filtrado de datos

```typescript
async fetchData(options: FetchOptions) {
  let data = await this.fetchPosts(options)

  // Filtrar por rango de fechas
  if (options.startDate || options.endDate) {
    data = data.filter(post => {
      const date = new Date(post.created_at)
      if (options.startDate && date < options.startDate) return false
      if (options.endDate && date > options.endDate) return false
      return true
    })
  }

  // Eliminar reposts/shares
  data = data.filter(post => !post.retweeted_status)

  return data
}
```

### 4. Enriquecimiento de metadatos

```typescript
normalize(raw: RawContent): NormalizedContent {
  return {
    // ... campos base
    metadata: {
      // Metadatos específicos de la plataforma
      language: raw.lang,
      is_reply: !!raw.in_reply_to_status_id,
      is_quote: !!raw.quoted_status_id,
      hashtags: raw.entities?.hashtags?.map((h: any) => h.text),
      mentions: raw.entities?.user_mentions?.map((m: any) => m.screen_name),
      urls: raw.entities?.urls?.map((u: any) => u.expanded_url)
    }
  }
}
```

## Pruebas

```typescript
// src/__tests__/adapter.test.ts
import { MyPlatformAdapter } from '../index'

describe('MyPlatformAdapter', () => {
  it('should authenticate successfully', async () => {
    const adapter = new MyPlatformAdapter({
      accessToken: 'test-token',
      userId: 'test-user'
    })

    const isValid = await adapter.authenticate()
    expect(isValid).toBe(true)
  })

  it('should normalize content correctly', () => {
    const adapter = new MyPlatformAdapter(auth)

    const normalized = adapter.normalize({
      id: '123',
      type: 'post',
      text: 'Hello world',
      created_at: '2026-02-10T00:00:00Z',
      author: { id: '1', username: 'test', name: 'Test User' }
    })

    expect(normalized.platform).toBe('myplatform')
    expect(normalized.text).toBe('Hello world')
  })
})
```

## Publicación

```bash
# Compilar
pnpm build

# Probar
pnpm test

# Publicar en npm (si publicas en el registro público)
npm publish --access public

# O instalar localmente
pnpm install
```

## Contribuir

Al contribuir un adaptador nuevo a Idiomark:

1. Sigue la convención de nombres: `@idiomark/adapter-{platform}`
2. Incluye pruebas y documentación
3. Maneja los límites de peticiones con elegancia
4. Soporta la recuperación de errores
5. Sigue la guía de estilo del código

Consulta [contributing.md](./contributing.md) para más detalles.
