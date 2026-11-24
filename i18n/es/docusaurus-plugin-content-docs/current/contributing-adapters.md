# Guía de contribución de adaptadores

¡Gracias por tu interés en contribuir un adaptador de plataforma a Idiomark! Esta guía te llevará por el proceso de crear, probar y enviar un adaptador nuevo.

## Tabla de contenidos

1. [Resumen](#overview)
2. [Elegir un adaptador para construir](#choosing-an-adapter-to-build)
3. [Usar la CLI generadora](#using-the-generator-cli)
4. [Estructura de un adaptador](#adapter-structure)
5. [Pautas de implementación](#implementation-guidelines)
6. [Probar tu adaptador](#testing-your-adapter)
7. [Enviar tu adaptador](#submitting-your-adapter)
8. [Proceso de revisión de código](#code-review-process)
9. [Qué hace un adaptador "bueno"](#what-makes-a-good-adapter)

## Resumen {#overview}

Los adaptadores de Idiomark conectan el protocolo con diversas plataformas, permitiendo la extracción de personalidad de fuentes variadas. ¡Al contribuir un adaptador ayudas a que Idiomark sea más útil para todos!

### ¿Por qué contribuir?

- **Reconocimiento**: Tu nombre en el Hall of Fame y en el README del adaptador
- **Recompensas de bounty**: Gana bounties por adaptadores de alta prioridad (ver [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml))
- **Impacto**: Ayuda a miles de usuarios a extraer su personalidad de tu plataforma favorita
- **Aprendizaje**: Gana experiencia con TypeScript, integración de APIs y contribución open source

### Diagrama de flujo de contribución

```
                    Start
                      |
                      v
           Check [bounties.yaml] or open issues
                      |
                      v
              Claim adapter (comment on issue)
                      |
                      v
        Use generator CLI: pnpm cli generate adapter
                      |
                      v
            Implement adapter logic
                      |
                      v
              Write tests (>80% coverage)
                      |
                      v
           Test locally: pnpm test --adapter <name>
                      |
                      v
            Validate: pnpm adapter validate <name>
                      |
                      v
                Submit PR
                      |
                      v
             Code review (2+ approvals)
                      |
                      v
                   Merge!
                      |
                      v
            Update Hall of Fame + Bounty
```

## Elegir un adaptador para construir {#choosing-an-adapter-to-build}

### Comprueba si ya existen adaptadores

Antes de empezar, comprueba si ya existe un adaptador:

```bash
# Listar todos los adaptadores
pnpm ls --filter @idiomark/adapter-*

# O revisar el directorio de adaptadores
ls packages/adapters/
```

### Explora las solicitudes de adaptadores abiertas

Consulta los [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues?q=label%3Aadapter-request) con la etiqueta `adapter-request`.

### Revisa los bounties

Los adaptadores de alta prioridad con bounties están listados en [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml):

```bash
# Ver los bounties disponibles
cat bounties.yaml
```

### Reclama un adaptador

Para evitar trabajo duplicado:

1. **Encuentra un issue abierto** para el adaptador que quieres construir
2. **Comenta `/claim`** para asignártelo
3. **Si no existe un issue**, crea uno con la [plantilla de solicitud de adaptador](https://github.com/idiomark/idiomarkengine/blob/main/.github/ISSUE_TEMPLATE/adapter_request.md)

## Usar la CLI generadora {#using-the-generator-cli}

La forma más rápida de crear un adaptador nuevo es usar nuestra CLI generadora:

```bash
# Desde la raíz del proyecto
pnpm cli generate adapter

# Preguntas interactivas:
# ? Adapter name (e.g., reddit): _
# ? Platform display name (e.g., Reddit): _
# ? API documentation URL: _
# ? Authentication method: _
#   - OAuth 2.0
#   - API Key
#   - Bearer Token
#   - None (public scraping)
# ? Rate limit (requests per window): _
# ? Rate limit window (seconds): _
# ? Include example README in generated adapter? Yes
```

El generador hará lo siguiente:

- Crear la estructura del paquete del adaptador
- Generar los tipos de TypeScript para la API
- Implementar la interfaz `PlatformAdapter`
- Añadir un límite de peticiones básico
- Crear el scaffolding de pruebas
- Generar una plantilla de README

## Estructura de un adaptador {#adapter-structure}

Un adaptador típico tiene esta estructura:

```
packages/adapters/myplatform/
├── src/
│   ├── index.ts           # Implementación principal del adaptador
│   ├── types.ts           # Tipos de TypeScript específicos de la plataforma
│   ├── api.ts             # Envoltorio del cliente de la API
│   ├── auth.ts            # Lógica de autenticación
│   ├── normalizer.ts      # Normalización de datos
│   └── __tests__/
│       ├── adapter.test.ts
│       ├── auth.test.ts
│       └── normalizer.test.ts
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md
└── .env.example           # Credenciales de ejemplo (¡NUNCA hagas commit de claves reales!)
```

### Ejemplo de package.json

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark extraction",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "test": "vitest",
    "test:coverage": "vitest --coverage",
    "lint": "eslint src",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@idiomark/core": "workspace:*"
  },
  "devDependencies": {
    "@idiomark/tsconfig": "workspace:*",
    "typescript": "^5.7.3",
    "tsup": "^8.4.0",
    "vitest": "^2.0.0",
    "@vitest/coverage-v8": "^2.0.0"
  }
}
```

## Pautas de implementación {#implementation-guidelines}

### 1. Implementa la interfaz PlatformAdapter

```typescript
// src/index.ts
import type {
  PlatformAdapter,
  NormalizedContent,
  RawContent,
  FetchOptions
} from '@idiomark/core'

export interface MyPlatformAuth {
  accessToken: string
  userId?: string
}

export class MyPlatformAdapter implements PlatformAdapter {
  readonly name = 'myplatform'
  private auth: MyPlatformAuth
  private baseUrl = 'https://api.myplatform.com'

  constructor(auth: MyPlatformAuth) {
    this.auth = auth
  }

  async authenticate(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/verify`, {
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

    // Obtener datos de la plataforma
    const posts = await this.fetchPosts(limit, startDate, endDate)
    const comments = await this.fetchComments(limit, startDate, endDate)

    return [...posts, ...comments]
  }

  normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: this.name,
      type: raw.type,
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
      raw: raw
    }
  }

  private async fetchPosts(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Implementación específica de la plataforma
  }

  private async fetchComments(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Implementación específica de la plataforma
  }
}
```

### 2. Añade tipos de TypeScript adecuados

```typescript
// src/types.ts
export interface MyPlatformUser {
  id: string
  username: string
  display_name: string
  avatar_url: string
  created_at: string
}

export interface MyPlatformPost {
  id: string
  text: string
  created_at: string
  author: MyPlatformUser
  likes_count: number
  shares_count: number
  replies_count: number
  type: 'post' | 'comment' | 'reply'
}

export interface MyPlatformResponse<T> {
  data: T[]
  pagination?: {
    next_cursor?: string
    has_more: boolean
  }
}
```

### 3. Maneja los límites de peticiones

```typescript
// src/rate-limiter.ts
export class RateLimiter {
  private requests: number[] = []
  private readonly maxRequests: number
  private readonly windowMs: number

  constructor(maxRequests: number, windowSeconds: number) {
    this.maxRequests = maxRequests
    this.windowMs = windowSeconds * 1000
  }

  async wait(): Promise<void> {
    const now = Date.now()
    this.requests = this.requests.filter(t => now - t < this.windowMs)

    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0]
      const waitTime = this.windowMs - (now - oldestRequest)
      await new Promise(resolve => setTimeout(resolve, waitTime))
    }

    this.requests.push(Date.now())
  }
}

// Uso en el adaptador
private rateLimiter = new RateLimiter(300, 900) // 300 peticiones cada 15 minutos

async fetchData(options: FetchOptions): Promise<RawContent[]> {
  await this.rateLimiter.wait()
  // ... hacer la petición
}
```

### 4. Añade manejo de errores

```typescript
// src/errors.ts
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false
  ) {
    super(message)
    this.name = 'AdapterError'
  }
}

export class AuthError extends AdapterError {
  constructor(message: string) {
    super(message, 'AUTH_ERROR', false)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends AdapterError {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded', 'RATE_LIMIT', true)
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

// Uso
if (response.status === 401) {
  throw new AuthError('Invalid access token')
}

if (response.status === 429) {
  const retryAfter = response.headers.get('Retry-After')
  throw new RateLimitError(retryAfter ? parseInt(retryAfter) : undefined)
}
```

### 5. Añade enriquecimiento de metadatos

```typescript
// src/normalizer.ts
export function enrichMetadata(
  normalized: NormalizedContent,
  raw: any
): NormalizedContent {
  return {
    ...normalized,
    metadata: {
      language: raw.lang || 'en',
      has_media: !!raw.media?.length,
      hashtags: raw.entities?.hashtags?.map((h: any) => h.text) || [],
      mentions: raw.entities?.mentions?.map((m: any) => m.username) || [],
      urls: raw.entities?.urls?.map((u: any) => u.expanded_url) || [],
      is_reply: !!raw.in_reply_to_id,
      is_quote: !!raw.quoted_post_id,
      platform_specific: {
        // Añade aquí cualquier campo específico de la plataforma
      }
    }
  }
}
```

## Probar tu adaptador {#testing-your-adapter}

### Pruebas unitarias

Crea pruebas unitarias completas:

```typescript
// src/__tests__/adapter.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MyPlatformAdapter } from '../index'

describe('MyPlatformAdapter', () => {
  let adapter: MyPlatformAdapter
  let mockAuth = {
    accessToken: 'test-token',
    userId: 'test-user'
  }

  beforeEach(() => {
    adapter = new MyPlatformAdapter(mockAuth)
    vi.clearAllMocks()
  })

  describe('authenticate()', () => {
    it('should return true for valid credentials', async () => {
      const result = await adapter.authenticate()
      expect(result).toBe(true)
    })

    it('should return false for invalid credentials', async () => {
      const badAdapter = new MyPlatformAdapter({ accessToken: 'bad' })
      const result = await badAdapter.authenticate()
      expect(result).toBe(false)
    })
  })

  describe('normalize()', () => {
    it('should normalize a post correctly', () => {
      const raw = {
        id: '123',
        type: 'post',
        text: 'Hello world',
        created_at: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        likes_count: 10,
        shares_count: 5,
        replies_count: 2
      }

      const normalized = adapter.normalize(raw)

      expect(normalized).toEqual({
        id: '123',
        platform: 'myplatform',
        type: 'post',
        text: 'Hello world',
        timestamp: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        metrics: {
          likes: 10,
          shares: 5,
          replies: 2
        },
        raw: raw
      })
    })
  })

  describe('fetchData()', () => {
    it('should fetch data within date range', async () => {
      const start = new Date('2026-01-01')
      const end = new Date('2026-01-31')

      const data = await adapter.fetchData({
        limit: 50,
        startDate: start,
        endDate: end
      })

      expect(data.length).toBeGreaterThan(0)
      data.forEach(item => {
        const date = new Date(item.created_at)
        expect(date.getTime()).toBeGreaterThanOrEqual(start.getTime())
        expect(date.getTime()).toBeLessThanOrEqual(end.getTime())
      })
    })

    it('should handle rate limiting', async () => {
      // Simular muchas peticiones para probar el límite
      const promises = Array.from({ length: 350 }, (_, i) =>
        adapter.fetchData({ limit: 1 })
      )

      await expect(Promise.all(promises)).resolves.toBeDefined()
    })
  })
})
```

### Cobertura de pruebas

Requerimos una **cobertura de pruebas >80%** para todos los adaptadores:

```bash
# Ejecutar las pruebas con cobertura
pnpm test:coverage

# Ver el informe de cobertura
open coverage/index.html
```

### Pruebas de integración

Prueba con credenciales reales de la API (solo localmente):

```typescript
// src/__tests__/integration.test.ts
import { describe, it, expect } from 'vitest'

describe.runIf(process.env.TEST_ADAPTER === 'myplatform')(
  'MyPlatformAdapter Integration',
  () => {
    it('should fetch real data from the platform', async () => {
      const adapter = new MyPlatformAdapter({
        accessToken: process.env.MYPLATFORM_TOKEN!,
        userId: process.env.MYPLATFORM_USER_ID!
      })

      const isValid = await adapter.authenticate()
      expect(isValid).toBe(true)

      const data = await adapter.fetchData({ limit: 10 })
      expect(data.length).toBeGreaterThan(0)
    })
  }
)
```

## Enviar tu adaptador {#submitting-your-adapter}

### Lista de verificación previa

Antes de enviar, verifica:

- [ ] El adaptador implementa la interfaz `PlatformAdapter`
- [ ] Todos los tipos de TypeScript están definidos
- [ ] El límite de peticiones está implementado
- [ ] El manejo de errores cubre todos los casos límite
- [ ] La cobertura de pruebas es >80%
- [ ] README con documentación de la API y ejemplos
- [ ] Sin credenciales incrustadas en el código
- [ ] Compila sin avisos
- [ ] El lint pasa
- [ ] Todas las pruebas pasan

### Comando de validación

Ejecuta el script de validación de adaptadores:

```bash
# Validar tu adaptador
pnpm adapter validate myplatform

# Salida esperada:
# ✅ Adapter implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is implemented
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials found
# ✅ Build succeeds
#
# Adapter is ready for submission! 🎉
```

### Crear un pull request

1. **Crea una rama de característica**:
   ```bash
   git checkout -b adapter/myplatform
   ```

2. **Haz commit de tus cambios**:
   ```bash
   git add packages/adapters/myplatform
   git commit -m "feat: add MyPlatform adapter

   - Implements OAuth 2.0 authentication
   - Fetches posts and comments
   - Handles rate limiting (300 req/15min)
   - Test coverage: 87%

   Closes #123"
   ```

3. **Sube a tu fork**:
   ```bash
   git push origin adapter/myplatform
   ```

4. **Crea un PR** usando la [plantilla de PR de adaptadores](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md)

## Proceso de revisión de código {#code-review-process}

### Cronograma de revisión

- **Revisión inicial**: 2-3 días hábiles
- **Atender la retroalimentación**: 1 semana
- **Revisión final**: 2-3 días hábiles
- **Merge**: Tras 2+ aprobaciones de maintainers

### Criterios de revisión

Los maintainers comprobarán:

1. **Cumplimiento de la interfaz**: ¿Implementa `PlatformAdapter` correctamente?
2. **Seguridad de tipos**: ¿Están todos los tipos bien definidos?
3. **Manejo de errores**: ¿Están cubiertos los casos límite?
4. **Límites de peticiones**: ¿Respeta los límites de la API?
5. **Cobertura de pruebas**: ¿Es >80%?
6. **Documentación**: ¿Está completo el README?
7. **Seguridad**: ¿Se manejan las credenciales de forma segura?

### Retroalimentación habitual

| Problema | Solución |
|-------|----------|
| Manejo de errores ausente | Añade try/catch con tipos de error específicos |
| Cobertura de pruebas baja | Añade pruebas para casos límite y rutas de error |
| Credenciales incrustadas | Usa variables de entorno o archivos de configuración |
| Tipos incompletos | Define todos los campos de respuesta de la API |
| Problemas de límites de peticiones | Implementa una clase rate limiter adecuada |

## Qué hace un adaptador "bueno" {#what-makes-a-good-adapter}

### Cualidades esenciales

- **Fiable**: Funciona consistentemente con distintas entradas
- **Eficiente**: Minimiza las llamadas a la API y usa caché
- **Resiliente**: Maneja los errores con elegancia y se recupera
- **Bien documentado**: README claro con ejemplos
- **Bien probado**: Cobertura de pruebas completa
- **Type-safe**: Definiciones de TypeScript completas

### Anti-patrones que evitar

- Incrustar credenciales en el código
- Ignorar los límites de peticiones
- Tragar errores en silencio
- Hacer llamadas a la API innecesarias
- Duplicar código (usa utilidades compartidas)
- Convenciones de nombres inconsistentes

### Buenas prácticas

1. **Usa el rate limiter compartido** de `@idiomark/core`
2. **Sigue la estructura** de la plantilla de adaptadores
3. **Añade comentarios JSDoc** para todos los métodos públicos
4. **Proporciona salida de ejemplo** en el README
5. **Incluye una sección de resolución de problemas** para los problemas habituales
6. **Enlaza a la documentación oficial de la API** con la guía de autenticación
7. **Especifica la política de retención de datos** (qué se cachea)

### Ejemplos de buenos adaptadores

- [`@idiomark/adapter-github`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/github) - OAuth 2.0, paginación, tipos completos
- [`@idiomark/adapter-twitter`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/twitter) - Límites de peticiones, manejo de errores, caché

## Obtener ayuda {#getting-help}

### Recursos {#resources}

- [adapters-guide.md](./adapters-guide.md) - Guía detallada de implementación de adaptadores
- [adapter-quality.md](adapter-quality.md) - Lista de verificación de estándares de calidad
- [Tipos de Idiomark Core](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - Definiciones de tipos
- [Adaptadores de ejemplo](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters) - Implementaciones de referencia

### Comunidad

- **GitHub Issues**: Reportes de bugs y solicitudes de características
- **GitHub Discussions**: Preguntas generales e ideas
- **Discord**: (enlace al servidor de Discord)

### Contacto

Para asuntos urgentes o preocupaciones de seguridad, escribe a: security@idiomark.org

---

**¿Listo para contribuir? ¡Mira [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) y reclama un adaptador hoy mismo!**
