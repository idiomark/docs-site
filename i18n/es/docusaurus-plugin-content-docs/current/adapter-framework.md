# Framework de adaptadores de Idiomark

> Una arquitectura escalable y basada en plugins para conectar más de 500 plataformas a Idiomark

## Tabla de contenidos

1. [Resumen](#overview)
2. [Principios de diseño](#design-principles)
3. [Arquitectura](#architecture)
4. [Clase base de adaptadores](#base-adapter-class)
5. [Plantillas de adaptadores](#adapter-templates)
6. [Adaptadores config-driven](#config-driven-adapters)
7. [Registro de adaptadores](#adapter-registry)
8. [CLI generadora de adaptadores](#adapter-generator-cli)
9. [Framework de pruebas](#testing-framework)
10. [Optimización de rendimiento](#performance-optimization)
11. [Guía de migración](#migration-guide)
12. [Ejemplos](#examples)

---

## Resumen {#overview}

El framework de adaptadores de Idiomark es un sistema completo para crear y gestionar adaptadores de plataforma que extraen datos de personalidad de cualquier fuente. Escala para soportar más de 500 servicios manteniendo la simplicidad para los desarrolladores.

### Características clave

- **Convención sobre configuración** - Comportamientos por defecto que funcionan para el 80% de los servicios
- **Arquitectura de plugins** - Adaptadores drop-in con una configuración mínima
- **Interfaz unificada** - Todos los adaptadores generan el mismo formato `NormalizedContent`
- **Límites de peticiones integrados** - Manejo automático de límites por servicio
- **Recuperación de errores** - Degradación elegante cuando los servicios fallan
- **Caché inteligente** - Reduce las llamadas a la API cacheando resultados
- **Seguridad de tipos** - Soporte completo de TypeScript con tipos generados
- **Infraestructura de pruebas** - Pruebas automatizadas para todos los adaptadores

### Por qué importa esta arquitectura

```
Traditional Approach:
┌─────────────────────────────────────────────────────────────────┐
│ Twitter Adapter │ GitHub Adapter │ Reddit Adapter │ ... 497 more │
│ ├─fetch()        │ ├─fetch()      │ ├─fetch()       │             │
│ ├─normalize()    │ ├─normalize()  │ ├─normalize()   │             │
│ ├─rate limit     │ ├─rate limit   │ ├─rate limit    │             │
│ ├─cache          │ ├─cache        │ ├─cache         │             │
│ ├─retry          │ ├─retry        │ ├─retry         │             │
│ └─auth           │ └─auth         │ └─auth          │             │
└─────────────────────────────────────────────────────────────────┘
Result: 500 x 6 = 3,000 implementations to maintain

Idiomark Framework Approach:
┌─────────────────────────────────────────────────────────────────┐
│                    BaseAdapter (Core)                           │
│  ├─ Rate Limiter  ├─ Cache Manager  ├─ Retry Handler  ├─ Auth   │
│  └─ Error Handler  └─ Metrics       └─ Logger         └─ ...     │
└─────────────────────────────────────────────────────────────────┘
         ↓              ↓               ↓                ↓
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Twitter      │ │ GitHub       │ │ Reddit       │ │ ... 497 more │
│ ├─fetch()    │ │ ├─fetch()    │ │ ├─fetch()    │ │              │
│ └─normalize()│ │ └─normalize()│ │ └─normalize()│ │              │
└──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
Result: 1 core + 500 x 2 = 1,001 implementations to maintain
```

---

## Principios de diseño {#design-principles}

### 1. Convención sobre configuración

El framework ofrece valores por defecto inteligentes para los patrones comunes:

```typescript
// Comportamiento automático para el 80% de las APIs
class MyAdapter extends RESTAdapterTemplate {
  // Solo especifica lo que es diferente
  baseURL = 'https://api.example.com'
  defaultLimit = 100

  // Todo lo demás (auth, límites, caché) funciona de fábrica
}
```

### 2. Mejora progresiva

Empieza simple y añade complejidad solo cuando la necesites:

```typescript
// Nivel 1: Solo configuración (el más simple)
export const redditAdapter = defineAdapter({
  name: 'reddit',
  api: 'https://www.reddit.com/r/${subreddit}/hot.json',
  extract: { /* ... */ }
})

// Nivel 2: Basado en plantillas (el más común)
export const githubAdapter = class extends RESTAdapterTemplate {
  // Lógica de obtención personalizada
}

// Nivel 3: Totalmente personalizado (APIs complejas)
export const twitterAdapter = class extends BaseAdapter {
  // Implementación completamente personalizada
}
```

### 3. Fail-safe por defecto

```typescript
// Los adaptadores nunca rompen el proceso de extracción
try {
  const content = await adapter.fetchData()
} catch (error) {
  // Registrar el error, devolver resultados parciales, continuar la extracción
  return adapter.fetchFallbackData()
}
```

### 4. Todo observable

```typescript
// Todas las operaciones de los adaptadores son observables
adapter.on('rateLimit', (waitTime) => console.log(`Waiting ${waitTime}ms`))
adapter.on('error', (error) => console.error(error))
adapter.on('fetch', (item) => metrics.increment('items.fetched'))
```

---

## Arquitectura {#architecture}

### Diagrama de componentes

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           Idiomark Adapter Framework                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                         Adapter Registry                              │    │
│  │  - Discover adapters                                                  │    │
│  │  - Load adapters dynamically                                          │    │
│  │  - Manage adapter lifecycle                                           │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                    ↓                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                         Base Adapter                                 │    │
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌─────────────┐  │    │
│  │  │ Rate Limiter │ │ Cache Mgr    │ │ Retry Handler│ │ Auth Mgr    │  │    │
│  │  └──────────────┘ └──────────────┘ └──────────────┘ └─────────────┘  │    │
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌─────────────┐  │    │
│  │  │ Error Handler│ │ Metrics      │ │ Logger       │ │ Events      │  │    │
│  │  └──────────────┘ └──────────────┘ └──────────────┘ └─────────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                    ↓                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                       Adapter Templates                              │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐  │    │
│  │  │   REST   │ │ GraphQL  │ │ Scraping │ │   RSS    │ │   Email   │  │    │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └───────────┘  │    │
│  │  ┌──────────┐ ┌──────────┐                                                │    │
│  │  │  Forum   │ │  Custom  │                                                │    │
│  │  └──────────┘ └──────────┘                                                │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                    ↓                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                    Config-Driven Adapters                             │    │
│  │  - YAML/JSON definitions                                              │    │
│  │  - Auto-generate adapter code                                         │    │
│  │  - Hot-reload configs                                                 │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                    ↓                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                      Platform Adapters                               │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐  │    │
│  │  │ Twitter  │ │ GitHub   │ │ Reddit   │ │ LinkedIn │ │   ...     │  │    │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └───────────┘  │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Flujo de datos

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                           Data Extraction Flow                               │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  User Request                                                                │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │ Adapter Registry  │ → Get/Load adapter                                   │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │   Base Adapter   │ → Initialize (auth, rate limiter, cache)              │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │  fetchContent()  │ → Fetch from platform (with retry, rate limit)        │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │   normalize()    │ → Transform to NormalizedContent                      │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │  validate()      │ → Validate output format                              │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  ┌──────────────────┐                                                        │
│  │  enrich()        │ → Add metadata, metrics                               │
│  └──────────────────┘                                                        │
│       ↓                                                                      │
│  NormalizedContent[] → Return to extractor                                   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## Clase base de adaptadores {#base-adapter-class}

La clase `BaseAdapter` proporciona toda la funcionalidad común. Los adaptadores específicos de plataforma solo necesitan implementar la lógica de obtención y normalización.

### Definición de la clase

```typescript
/**
 * Clase base de adaptadores con funcionalidad integrada
 *
 * Proporciona:
 * - Límites de peticiones (algoritmo de token bucket)
 * - Caché de respuestas (basada en TTL)
 * - Reintentos de peticiones (backoff exponencial)
 * - Gestión de autenticación
 * - Manejo y recuperación de errores
 * - Métricas y logging
 * - Emisión de eventos
 */
export abstract class BaseAdapter implements PlatformAdapter {
  // ============================================================
  // Métodos abstractos (deben implementarse en las subclases)
  // ============================================================

  /**
   * Obtiene contenido en crudo de la plataforma
   * @param options - Opciones de obtención (límite, rango de fechas, etc.)
   * @returns Promise de un array de contenido en crudo
   */
  abstract fetchContent(options: FetchOptions): Promise<RawContent[]>

  /**
   * Normaliza el contenido en crudo al formato Idiomark
   * @param raw - Contenido en crudo de la plataforma
   * @returns Contenido normalizado en formato Idiomark
   */
  abstract normalize(raw: RawContent): NormalizedContent

  // ============================================================
  // Overrides opcionales (ofrecen valores por defecto razonables)
  // ============================================================

  /**
   * Autentica con la plataforma
   * Por defecto: devuelve true (no se requiere auth)
   */
  async authenticate(): Promise<boolean> {
    return true
  }

  /**
   * Valida la configuración antes de obtener datos
   * Por defecto: comprueba los campos de auth requeridos
   */
  async validate(): Promise<boolean> {
    return true
  }

  // ============================================================
  // Funcionalidad integrada (no requiere implementación)
  // ============================================================

  /**
   * Instancia del limitador de peticiones (autoconfigurado)
   */
  protected readonly rateLimiter: RateLimiter

  /**
   * Instancia del gestor de caché (autoconfigurado)
   */
  protected readonly cache: CacheManager

  /**
   * Instancia del manejador de reintentos (autoconfigurado)
   */
  protected readonly retry: RetryHandler

  /**
   * Instancia del gestor de autenticación (autoconfigurado)
   */
  protected readonly auth: AuthManager

  /**
   * Event emitter para los eventos del ciclo de vida del adaptador
   */
  protected readonly emitter: EventEmitter

  // ============================================================
  // Métodos de alto nivel (usan la funcionalidad integrada)
  // ============================================================

  /**
   * Método principal de extracción con reintento, caché y límites automáticos
   */
  async extract(options: FetchOptions): Promise<NormalizedContent[]> {
    // 1. Comprobar caché
    const cached = await this.cache.get(options)
    if (cached) {
      this.emitter.emit('cacheHit', { options })
      return cached
    }

    // 2. Aplicar límite
    await this.rateLimiter.throttle()

    // 3. Obtener con reintentos
    const raw = await this.retry.execute(() => this.fetchContent(options))

    // 4. Normalizar
    const normalized = raw.map(item => this.normalize(item))

    // 5. Cachear el resultado
    await this.cache.set(options, normalized)

    // 6. Devolver
    return normalized
  }

  /**
   * Obtiene con callback de progreso para conjuntos de datos grandes
   */
  async extractWithProgress(
    options: FetchOptions,
    onProgress: (progress: ExtractionProgress) => void
  ): Promise<NormalizedContent[]> {
    let fetched = 0
    const total = options.limit || 100

    const results: NormalizedContent[] = []

    // Obtener por lotes
    for await (const batch of this.fetchInBatches(options)) {
      results.push(...batch.map(item => this.normalize(item)))
      fetched += batch.length

      onProgress({
        fetched,
        total,
        percent: (fetched / total) * 100,
        currentBatch: batch
      })
    }

    return results
  }

  /**
   * Comprobación de salud del adaptador
   */
  async healthCheck(): Promise<AdapterHealth> {
    const start = Date.now()

    try {
      const isAuthenticated = await this.authenticate()
      const latency = Date.now() - start

      return {
        healthy: isAuthenticated,
        latency,
        rateLimit: this.rateLimiter.getStatus(),
        cache: this.cache.getStats(),
        retry: this.retry.getStats()
      }
    } catch (error) {
      return {
        healthy: false,
        latency: Date.now() - start,
        error: error instanceof Error ? error.message : String(error)
      }
    }
  }

  // ============================================================
  // Métodos de utilidad
  // ============================================================

  /**
   * Obtiene las métricas del adaptador
   */
  getMetrics(): AdapterMetrics {
    return {
      requests: this.rateLimiter.getRequestCount(),
      cacheHits: this.cache.getHitCount(),
      cacheMisses: this.cache.getMissCount(),
      retries: this.retry.getRetryCount(),
      errors: this.errorHandler.getErrorCount(),
      avgLatency: this.metrics.getAverageLatency()
    }
  }

  /**
   * Restablece el estado del adaptador (vaciar caché, restablecer límites, etc.)
   */
  async reset(): Promise<void> {
    await this.cache.clear()
    this.rateLimiter.reset()
    this.retry.reset()
    this.emitter.emit('reset')
  }

  /**
   * Libera los recursos del adaptador
   */
  async dispose(): Promise<void> {
    await this.cache.close()
    this.emitter.removeAllListeners()
    this.emitter.emit('dispose')
  }
}
```

### Rate Limiter

```typescript
/**
 * Limitador de peticiones de tipo token bucket
 *
 * Características:
 * - Algoritmo de token bucket
 * - Límites por endpoint
 * - Ajuste dinámico de límites basado en cabeceras
 * - Predicción del tiempo de espera
 */
export class RateLimiter {
  private tokens: number
  private lastRefill: number
  private config: RateLimiterConfig

  constructor(config: RateLimiterConfig) {
    this.config = config
    this.tokens = config.maxTokens
    this.lastRefill = Date.now()
  }

  /**
   * Espera hasta que haya un token disponible
   */
  async throttle(): Promise<void> {
    this.refill()

    if (this.tokens >= 1) {
      this.tokens--
      return
    }

    // Calcular el tiempo de espera
    const waitTime = this.calculateWaitTime()
    this.emitter.emit('rateLimitWait', { waitTime })

    await sleep(waitTime)
    await this.throttle() // Reintentar tras esperar
  }

  /**
   * Actualiza los límites desde las cabeceras de respuesta (p. ej. X-RateLimit-Remaining)
   */
  updateFromHeaders(headers: Headers): void {
    const remaining = headers.get('x-ratelimit-remaining')
    const reset = headers.get('x-ratelimit-reset')
    const limit = headers.get('x-ratelimit-limit')

    if (remaining !== null) {
      this.tokens = parseInt(remaining, 10)
    }

    if (reset !== null) {
      this.lastRefill = parseInt(reset, 10) * 1000
    }

    if (limit !== null) {
      this.config.maxTokens = parseInt(limit, 10)
    }
  }

  /**
   * Obtiene el estado actual del límite de peticiones
   */
  getStatus(): RateLimitStatus {
    return {
      tokensRemaining: this.tokens,
      maxTokens: this.config.maxTokens,
      resetAt: new Date(this.lastRefill + this.config.refillInterval),
      waitTime: this.calculateWaitTime()
    }
  }
}
```

### Cache Manager

```typescript
/**
 * Gestor de caché multi-nivel
 *
 * Características:
 * - Caché L1 en memoria (rápida)
 * - Caché L2 persistente (Redis/sistema de archivos)
 * - Expiración basada en TTL
 * - Generación de claves de caché
 * - Prevención del cache stampede
 */
export class CacheManager {
  private l1Cache: LRUCache<string, CachedData>
  private l2Cache?: RedisCache | FileCache

  constructor(config: CacheConfig) {
    this.l1Cache = new LRUCache({ max: 1000, ttl: config.ttl })
    this.l2Cache = config.persistent ? createPersistentCache(config) : undefined
  }

  /**
   * Obtiene datos cacheados
   */
  async get(key: string | FetchOptions): Promise<NormalizedContent[] | null> {
    const cacheKey = this.generateKey(key)

    // Probar la caché L1
    const l1Data = this.l1Cache.get(cacheKey)
    if (l1Data && !this.isExpired(l1Data)) {
      this.metrics.recordHit('l1')
      return l1Data.data
    }

    // Probar la caché L2
    if (this.l2Cache) {
      const l2Data = await this.l2Cache.get(cacheKey)
      if (l2Data && !this.isExpired(l2Data)) {
        this.metrics.recordHit('l2')
        // Promocionar a L1
        this.l1Cache.set(cacheKey, l2Data)
        return l2Data.data
      }
    }

    this.metrics.recordMiss()
    return null
  }

  /**
   * Almacena datos en la caché
   */
  async set(key: string | FetchOptions, data: NormalizedContent[]): Promise<void> {
    const cacheKey = this.generateKey(key)
    const cachedData: CachedData = {
      data,
      cachedAt: Date.now(),
      ttl: this.config.ttl
    }

    // Almacenar en L1
    this.l1Cache.set(cacheKey, cachedData)

    // Almacenar en L2
    if (this.l2Cache) {
      await this.l2Cache.set(cacheKey, cachedData)
    }
  }

  /**
   * Genera la clave de caché a partir de las opciones
   */
  private generateKey(key: string | FetchOptions): string {
    if (typeof key === 'string') return key

    return crypto
      .createHash('sha256')
      .update(JSON.stringify(key))
      .digest('hex')
  }
}
```

### Retry Handler

```typescript
/**
 * Manejador de reintentos con backoff exponencial
 *
 * Características:
 * - Backoff exponencial con jitter
 * - Límite máximo de reintentos
 * - Detección de errores reintentables
 * - Callbacks de condición de reintento
 */
export class RetryHandler {
  private config: RetryConfig
  private attemptCount: number = 0

  async execute<T>(
    fn: () => Promise<T>,
    options?: { isRetryable?: (error: Error) => boolean }
  ): Promise<T> {
    let lastError: Error | undefined

    for (let attempt = 0; attempt < this.config.maxRetries; attempt++) {
      this.attemptCount++

      try {
        return await fn()
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error))

        // Comprobar si el error es reintentable
        const isRetryable = options?.isRetryable
          ? options.isRetryable(lastError)
          : this.isRetryableError(lastError)

        if (!isRetryable || attempt === this.config.maxRetries - 1) {
          throw lastError
        }

        // Calcular el backoff con jitter
        const backoff = this.calculateBackoff(attempt)
        this.emitter.emit('retry', { attempt, backoff, error: lastError })

        await sleep(backoff)
      }
    }

    throw lastError
  }

  /**
   * Comprueba si un error es reintentable
   */
  private isRetryableError(error: Error): boolean {
    // Reintentar en errores de red, límites de peticiones y errores del servidor
    const retryablePatterns = [
      /ECONNRESET/,
      /ETIMEDOUT/,
      /ENOTFOUND/,
      /429/, // Límite de peticiones
      /50[0-4]/ // Errores del servidor
    ]

    return retryablePatterns.some(pattern =>
      pattern.test(error.message) || pattern.test(error.name)
    )
  }

  /**
   * Calcula el backoff exponencial con jitter
   */
  private calculateBackoff(attempt: number): number {
    const baseDelay = this.config.baseDelay
    const maxDelay = this.config.maxDelay

    // Backoff exponencial
    const exponentialDelay = baseDelay * Math.pow(2, attempt)

    // Añadir jitter (aleatorio +/- 25%)
    const jitter = exponentialDelay * 0.25 * (Math.random() * 2 - 1)

    return Math.min(exponentialDelay + jitter, maxDelay)
  }
}
```

---

## Plantillas de adaptadores {#adapter-templates}

Las plantillas ofrecen implementaciones prediseñadas para los patrones de API comunes. Solo tienes que extenderlas y personalizarlas.

### Plantilla de API REST

Para APIs REST estándar con paginación:

```typescript
/**
 * Plantilla de adaptador de API REST
 *
 * Para: APIs REST estándar con respuestas JSON
 * Características: Paginación automática, construcción de consultas, parseo de respuestas
 */
export abstract class RESTAdapterTemplate extends BaseAdapter {
  protected abstract baseURL: string
  protected abstract endpoints: Record<string, string>

  /**
   * Implementación de obtención por defecto con paginación
   */
  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const results: RawContent[] = []
    let page = 1
    let hasMore = true

    while (hasMore && results.length < (options.limit || 100)) {
      const response = await this.makeRequest({
        endpoint: this.endpoint,
        params: {
          page,
          per_page: Math.min(100, (options.limit || 100) - results.length),
          ...this.buildQueryParams(options)
        }
      })

      results.push(...response.data)

      hasMore = response.data.length > 0 && this.hasMorePages(response)
      page++
    }

    return results
  }

  /**
   * Realiza una petición autenticada
   */
  protected async makeRequest(config: RequestConfig): Promise<ApiResponse> {
    const headers = await this.getHeaders()

    const response = await fetch(
      this.buildURL(config.endpoint, config.params),
      { headers, ...config.options }
    )

    // Actualizar los límites desde las cabeceras
    this.rateLimiter.updateFromHeaders(response.headers)

    if (!response.ok) {
      throw new APIError(response.statusText, response.status)
    }

    return response.json()
  }

  /**
   * Construye la URL a partir del endpoint y los parámetros
   */
  protected buildURL(endpoint: string, params?: Record<string, any>): string {
    const url = new URL(endpoint, this.baseURL)

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value))
        }
      })
    }

    return url.toString()
  }

  /**
   * Comprueba si la respuesta tiene más páginas
   */
  protected hasMorePages(response: ApiResponse): boolean {
    // Comprobar los patrones de paginación habituales
    return !!(
      response.links?.next ||
      response.meta?.has_more ||
      response.pagination?.hasNext
    )
  }

  /**
   * Construye los parámetros de consulta a partir de las opciones de obtención
   */
  protected buildQueryParams(options: FetchOptions): Record<string, any> {
    const params: Record<string, any> = {}

    if (options.startDate) {
      params.since = options.startDate.toISOString()
    }

    if (options.endDate) {
      params.until = options.endDate.toISOString()
    }

    return params
  }
}
```

**Ejemplo de uso:**

```typescript
// Adaptador de GitHub usando la plantilla REST
export class GitHubAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.github.com'
  protected endpoints = {
    user: '/user',
    repos: '/users/{username}/repos',
    commits: '/repos/{owner}/{repo}/commits'
  }

  normalize(raw: RawContent): NormalizedContent {
    // Normalización específica de GitHub
    return {
      id: raw.id,
      platform: 'github',
      type: raw.type,
      text: raw.message || raw.body || raw.content,
      timestamp: raw.created_at,
      author: {
        id: raw.author?.id,
        username: raw.author?.login,
        name: raw.author?.name
      },
      raw
    }
  }
}
```

### Plantilla GraphQL

Para APIs GraphQL:

```typescript
/**
 * Plantilla de adaptador GraphQL
 *
 * Para: endpoints GraphQL
 * Características: Construcción de consultas, parseo de respuestas, paginación automática por cursores
 */
export abstract class GraphQLAdapterTemplate extends BaseAdapter {
  protected abstract baseURL: string
  protected abstract queryBuilder: QueryBuilder

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const results: RawContent[] = []
    let cursor: string | null = null
    let hasMore = true

    while (hasMore && results.length < (options.limit || 100)) {
      const query = this.queryBuilder.build({
        cursor,
        first: Math.min(100, (options.limit || 100) - results.length),
        ...this.buildQueryVariables(options)
      })

      const response = await this.makeRequest(query)

      const data = this.queryBuilder.parse(response)
      results.push(...data.items)

      hasMore = data.pageInfo.hasNextPage
      cursor = data.pageInfo.endCursor
    }

    return results
  }

  protected async makeRequest(query: string): Promise<any> {
    const response = await fetch(this.baseURL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(await this.getHeaders())
      },
      body: JSON.stringify({ query })
    })

    if (!response.ok) {
      throw new APIError(response.statusText, response.status)
    }

    const json = await response.json()

    if (json.errors) {
      throw new GraphQLError(json.errors[0].message)
    }

    return json.data
  }
}
```

### Plantilla de scraping

Para sitios sin APIs:

```typescript
/**
 * Plantilla de adaptador de scraping
 *
 * Para: Sitios web sin APIs públicas
 * Características: Parseo de HTML, paginación, límites de peticiones, renderizado de JavaScript
 */
export abstract class ScrapingAdapterTemplate extends BaseAdapter {
  protected abstract baseURL: string
  protected abstract selectors: Record<string, string>

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const results: RawContent[] = []
    let page = 1
    let hasMore = true

    while (hasMore && results.length < (options.limit || 100)) {
      const url = this.buildURL(page, options)
      const html = await this.fetchHTML(url)
      const items = this.parseHTML(html)

      results.push(...items)
      hasMore = this.hasNextPage(html)
      page++

      // Sé especialmente educado al hacer scraping
      await sleep(this.getPoliteDelay())
    }

    return results
  }

  protected async fetchHTML(url: string): Promise<string> {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Idiomark-Protocol/1.0)',
        ...(await this.getHeaders())
      }
    })

    if (!response.ok) {
      throw new ScrapingError(`Failed to fetch ${url}`, response.status)
    }

    return response.text()
  }

  protected parseHTML(html: string): RawContent[] {
    const $ = cheerio.load(html)
    const items: RawContent[] = []

    $(this.selectors.item).each((_, element) => {
      const $item = $(element)

      items.push({
        id: $item.attr(this.selectors.id) || generateId(),
        type: 'post',
        text: $item.find(this.selectors.text).text().trim(),
        created_at: $item.find(this.selectors.timestamp).attr('datetime') || new Date().toISOString(),
        author: {
          id: $item.find(this.selectors.authorId).text() || 'unknown',
          username: $item.find(this.selectors.authorName).text() || 'unknown',
          name: $item.find(this.selectors.authorName).text() || 'unknown'
        },
        raw: $.html($item)
      })
    })

    return items
  }

  protected getPoliteDelay(): number {
    // Retraso aleatorio de entre 1 y 3 segundos para ser educados
    return 1000 + Math.random() * 2000
  }
}
```

### Plantilla RSS/Feed

Para feeds RSS/Atom:

```typescript
/**
 * Plantilla de adaptador RSS/Feed
 *
 * Para: Feeds RSS y Atom
 * Características: Parseo de feeds, manejo automático de codificación, descubrimiento de feeds
 */
export abstract class RSSTemplate extends BaseAdapter {
  protected abstract feedURL: string

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const feed = await this.fetchFeed()
    const items = this.parseFeed(feed)

    return items
      .filter(item => this.filterByDate(item, options))
      .slice(0, options.limit || 100)
  }

  protected async fetchFeed(): Promise<string> {
    const response = await fetch(this.feedURL, {
      headers: {
        'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml'
      }
    })

    if (!response.ok) {
      throw new FeedError(`Failed to fetch feed: ${response.statusText}`)
    }

    return response.text()
  }

  protected parseFeed(xml: string): RawContent[] {
    const feed = parser.parse(xml)

    return feed.items.map(item => ({
      id: item.guid || item.link || generateId(),
      type: 'post',
      text: `${item.title}\n\n${item.content || item.contentSnippet || ''}`,
      created_at: item.pubDate || item.isoDate || new Date().toISOString(),
      author: {
        id: item.creator || 'unknown',
        username: item.creator || 'unknown',
        name: item.creator || 'unknown'
      },
      metadata: {
        link: item.link,
        categories: item.categories || [],
        enclosure: item.enclosure
      },
      raw: item
    }))
  }

  private filterByDate(item: RawContent, options: FetchOptions): boolean {
    const date = new Date(item.created_at)

    if (options.startDate && date < options.startDate) return false
    if (options.endDate && date > options.endDate) return false

    return true
  }
}
```

### Plantilla de email

Para proveedores de correo (IMAP/Gmail API):

```typescript
/**
 * Plantilla de adaptador de email
 *
 * Para: Proveedores de correo vía IMAP o API
 * Características: Escaneo de carpetas, manejo de adjuntos, hilos
 */
export abstract class EmailTemplate extends BaseAdapter {
  protected abstract connection: EmailConnection

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const emails = await this.fetchEmails(options)
    return emails.map(email => this.emailToRawContent(email))
  }

  protected async fetchEmails(options: FetchOptions): Promise<Email[]> {
    const limit = options.limit || 100
    const startDate = options.startDate || new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)

    return this.connection.search({
      since: startDate,
      limit
    })
  }

  protected emailToRawContent(email: Email): RawContent {
    // Extraer el texto del correo (preferir texto plano, con HTML como alternativa)
    const text = email.text || email.html?.replace(/<[^>]*>/g, '') || ''

    return {
      id: email.messageId,
      type: 'email',
      text: `${email.subject}\n\n${text}`,
      created_at: email.date.toISOString(),
      author: {
        id: email.from.address,
        username: email.from.address,
        name: email.from.name || email.from.address
      },
      metadata: {
        subject: email.subject,
        to: email.to.map(t => t.address),
        cc: email.cc?.map(t => t.address) || [],
        hasAttachments: email.attachments?.length > 0
      },
      raw: email
    }
  }
}
```

### Plantilla de foros

Para software de foros (Discourse, phpBB, etc.):

```typescript
/**
 * Plantilla de adaptador de foros
 *
 * Para: Software de foros (Discourse, phpBB, xenForo, etc.)
 * Características: Escaneo de hilos, parseo de posts, contexto de usuario
 */
export abstract class ForumTemplate extends BaseAdapter {
  protected abstract baseURL: string
  protected abstract forumType: 'discourse' | 'phpbb' | 'xenforo' | 'custom'

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const results: RawContent[] = []

    // Obtener los posts del usuario
    const posts = await this.fetchPosts(options)
    results.push(...posts)

    // Obtener los hilos iniciados por el usuario
    if (options.includeThreads !== false) {
      const threads = await this.fetchThreads(options)
      results.push(...threads)
    }

    return results
  }

  protected async fetchPosts(options: FetchOptions): Promise<RawContent[]> {
    // La implementación varía según el tipo de foro
    switch (this.forumType) {
      case 'discourse':
        return this.fetchDiscoursePosts(options)
      case 'phpbb':
        return this.fetchPhpBBPosts(options)
      default:
        return this.fetchCustomPosts(options)
    }
  }

  protected async fetchDiscoursePosts(options: FetchOptions): Promise<RawContent[]> {
    const username = this.auth.username
    const url = `${this.baseURL}/user_actions.json?username=${username}&filter=5`

    const response = await fetch(url)
    const data = await response.json()

    return data.user_actions.map(action => ({
      id: `post_${action.post_id}`,
      type: 'post',
      text: action.cooked?.replace(/<[^>]*>/g, '') || action.raw || '',
      created_at: action.created_at,
      author: {
        id: action.user_id.toString(),
        username: action.username,
        name: action.username
      },
      metadata: {
        topicId: action.topic_id,
        postId: action.post_id
      },
      raw: action
    }))
  }
}
```

---

## Adaptadores config-driven {#config-driven-adapters}

Para APIs simples, define todo en un archivo de configuración - sin necesidad de código.

### Esquema de configuración

```yaml
# adapters/reddit/config.yml
name: reddit
displayName: Reddit
description: Reddit adapter for Idiomark extraction

# API Configuration
api:
  baseURL: https://www.reddit.com
  format: json

# Authentication
auth:
  type: none  # none, bearer_token, oauth2, api_key, basic

# Rate Limiting
rateLimit:
  requests: 30
  window: minute
  strategy: token_bucket

# Endpoints
endpoints:
  userPosts:
    path: /user/${username}/submitted.json
    method: GET
  userComments:
    path: /user/${username}/comments.json
    method: GET

# Extraction Configuration
extraction:
  # How to extract data from responses
  mapping:
    userPosts:
      arrayPath: data.children[*].data
      fields:
        id:
          source: id
          required: true
        text:
          source: selftext
          fallback: title
        timestamp:
          source: created_utc
          transform: timestamp_to_iso
        author:
          id:
            source: author
          username:
            source: author
          name:
            source: author
        metrics:
          likes:
            source: score
          replies:
            source: num_comments

    userComments:
      arrayPath: data.children[*].data
      fields:
        id:
          source: id
          required: true
        text:
          source: body
        timestamp:
          source: created_utc
          transform: timestamp_to_iso
        type:
          value: comment

# Post-processing
postProcess:
  # Remove [deleted] posts
  filter: text != '[deleted]' && author != '[deleted]'

  # Decode HTML entities
  transforms:
    - name: decode_html_entities
      field: text

  # Remove URLs
  transforms:
    - name: remove_urls
      field: text

# Caching
cache:
  enabled: true
  ttl: 300  # 5 minutes
```

### Cargador de configuración

```typescript
/**
 * Carga un adaptador desde un archivo de configuración
 */
export async function loadConfigAdapter(configPath: string): Promise<BaseAdapter> {
  const config = await parseAdapterConfig(configPath)

  // Generar la clase del adaptador a partir de la configuración
  const adapterClass = generateAdapterClass(config)

  // Instanciar con auth si es necesario
  const auth = await resolveAuth(config.auth)
  return new adapterClass(auth)
}

/**
 * Genera la clase del adaptador a partir de la configuración
 */
function generateAdapterClass(config: AdapterConfig): new (auth?: any) => BaseAdapter {
  return class extends RESTAdapterTemplate {
    protected baseURL = config.api.baseURL

    async fetchContent(options: FetchOptions): Promise<RawContent[]> {
      const results: RawContent[] = []

      for (const [endpointName, endpointConfig] of Object.entries(config.endpoints)) {
        const mapping = config.extraction.mapping[endpointName]
        const url = this.interpolateURL(endpointConfig.path, options)

        const response = await fetch(url)
        const data = await response.json()

        const items = this.extractData(data, mapping)
        results.push(...items)
      }

      return applyPostProcessing(results, config.postProcess)
    }

    normalize(raw: RawContent): NormalizedContent {
      return raw as unknown as NormalizedContent
    }

    private extractData(data: any, mapping: ExtractionMapping): RawContent[] {
      // Navegar al array usando un JSON path
      const items = JSONPath({ path: mapping.arrayPath, json: data })

      return items.map((item: any) => {
        const result: any = {}

        for (const [field, fieldConfig] of Object.entries(mapping.fields)) {
          result[field] = this.extractField(item, fieldConfig)
        }

        return result as RawContent
      })
    }

    private extractField(item: any, config: FieldConfig): any {
      let value

      // Obtener el valor de la fuente
      if (config.source) {
        value = get(item, config.source)
      } else if (config.value !== undefined) {
        value = config.value
      }

      // Aplicar la transformación
      if (config.transform) {
        value = applyTransform(value, config.transform)
      }

      // Alternativa
      if (value === undefined && config.fallback) {
        value = this.extractField(item, config.fallback as FieldConfig)
      }

      return value
    }
  }
}
```

### Funciones de transformación

Transformaciones integradas para las manipulaciones de datos habituales:

```typescript
const transforms = {
  timestamp_to_iso: (value: number) => new Date(value * 1000).toISOString(),
  iso_to_timestamp: (value: string) => new Date(value).getTime() / 1000,
  decode_html_entities: (value: string) => he.decode(value),
  encode_html_entities: (value: string) => he.encode(value),
  strip_html: (value: string) => value.replace(/<[^>]*>/g, ''),
  strip_markdown: (value: string) => marked(value).replace(/<[^>]*>/g, ''),
  remove_urls: (value: string) => value.replace(/https?:\/\/\S+/g, ''),
  truncate: (value: string, maxLength: number) =>
    value.length > maxLength ? value.slice(0, maxLength) + '...' : value,
  lowercase: (value: string) => value.toLowerCase(),
  uppercase: (value: string) => value.toUpperCase(),
  trim: (value: string) => value.trim(),
  split: (value: string, delimiter: string) => value.split(delimiter),
  join: (value: string[], delimiter: string) => value.join(delimiter),
  first: (value: any[]) => value[0],
  last: (value: any[]) => value[value.length - 1],
  length: (value: any[] | string) => value.length,
  default: (value: any, defaultValue: any) =>
    value !== undefined && value !== null ? value : defaultValue
}
```

---

## Registro de adaptadores {#adapter-registry}

Registro central para descubrir, cargar y gestionar adaptadores.

### Implementación del registro

```typescript
/**
 * Registro de adaptadores
 *
 * Gestiona el descubrimiento, la carga y el ciclo de vida de los adaptadores.
 */
export class AdapterRegistry {
  private adapters: Map<string, AdapterInfo> = new Map()
  private instances: Map<string, PlatformAdapter> = new Map()

  /**
   * Registra un adaptador
   */
  register(info: AdapterInfo): void {
    this.adapters.set(info.name, info)
    this.emitter.emit('register', info)
  }

  /**
   * Registra varios adaptadores
   */
  registerMany(adapters: AdapterInfo[]): void {
    adapters.forEach(adapter => this.register(adapter))
  }

  /**
   * Obtiene la instancia de un adaptador
   */
  async get(name: string, auth?: any): Promise<PlatformAdapter> {
    // Comprobar si ya está instanciado
    if (this.instances.has(name)) {
      return this.instances.get(name)!
    }

    // Cargar el adaptador
    const info = this.adapters.get(name)
    if (!info) {
      throw new AdapterNotFoundError(name)
    }

    const adapter = await this.loadAdapter(info, auth)
    this.instances.set(name, adapter)

    return adapter
  }

  /**
   * Lista todos los adaptadores registrados
   */
  list(options?: { filter?: { category?: string; authType?: string } }): AdapterInfo[] {
    let adapters = Array.from(this.adapters.values())

    if (options?.filter) {
      adapters = adapters.filter(adapter => {
        if (options.filter?.category && adapter.category !== options.filter.category) {
          return false
        }
        if (options.filter?.authType && adapter.authType !== options.filter.authType) {
          return false
        }
        return true
      })
    }

    return adapters
  }

  /**
   * Busca adaptadores por consulta
   */
  search(query: string): AdapterInfo[] {
    const lowerQuery = query.toLowerCase()

    return Array.from(this.adapters.values()).filter(adapter =>
      adapter.name.toLowerCase().includes(lowerQuery) ||
      adapter.displayName.toLowerCase().includes(lowerQuery) ||
      adapter.description?.toLowerCase().includes(lowerQuery)
    )
  }

  /**
   * Carga adaptadores desde un directorio
   */
  async loadFromDirectory(directory: string): Promise<void> {
    const files = await fs.readdir(directory, { recursive: true })

    for (const file of files) {
      if (file.match(/config\.(ya?ml|json)$/)) {
        const config = await this.loadAdapterConfig(path.join(directory, file))
        this.register({
          name: config.name,
          displayName: config.displayName,
          description: config.description,
          version: config.version || '1.0.0',
          type: 'config',
          category: config.category || 'social',
          authType: config.auth?.type || 'none'
        })
      }
    }
  }

  /**
   * Carga adaptadores desde paquetes npm
   */
  async loadFromPackages(patterns: string[]): Promise<void> {
    for (const pattern of patterns) {
      const packageNames = await this.findPackages(pattern)

      for (const packageName of packageNames) {
        try {
          const adapterModule = await import(packageName)
          const adapter = adapterModule.default || adapterModule

          this.register({
            name: adapter.name,
            displayName: adapter.displayName || adapter.name,
            description: adapter.description,
            version: adapter.version || '1.0.0',
            type: 'code',
            category: adapter.category || 'social',
            authType: adapter.authType || 'custom'
          })
        } catch (error) {
          console.warn(`Failed to load adapter ${packageName}:`, error)
        }
      }
    }
  }

  /**
   * Obtiene la salud de un adaptador
   */
  async healthCheck(name: string): Promise<AdapterHealth> {
    const adapter = await this.get(name)
    return adapter.healthCheck()
  }

  /**
   * Obtiene las métricas de todos los adaptadores
   */
  getAllMetrics(): Record<string, AdapterMetrics> {
    const metrics: Record<string, AdapterMetrics> = {}

    for (const [name, adapter] of this.instances) {
      metrics[name] = adapter.getMetrics()
    }

    return metrics
  }

  /**
   * Descarga un adaptador
   */
  async unload(name: string): Promise<void> {
    const adapter = this.instances.get(name)
    if (adapter) {
      await adapter.dispose()
      this.instances.delete(name)
    }
  }

  /**
   * Descarga todos los adaptadores
   */
  async unloadAll(): Promise<void> {
    await Promise.all(
      Array.from(this.instances.keys()).map(name => this.unload(name))
    )
  }
}
```

### Uso del registro

```typescript
// Crear el registro
const registry = new AdapterRegistry()

// Registrar adaptadores manualmente
registry.register({
  name: 'twitter',
  displayName: 'Twitter/X',
  description: 'Twitter adapter for Idiomark extraction',
  version: '1.0.0',
  type: 'code',
  category: 'social',
  authType: 'bearer_token'
})

// Cargar desde un directorio
await registry.loadFromDirectory('./adapters')

// Cargar desde paquetes npm
await registry.loadFromPackages(['@idiomark/adapter-*'])

// Listar todos los adaptadores
const allAdapters = registry.list()

// Buscar adaptadores
const socialAdapters = registry.list({ filter: { category: 'social' } })

// Obtener la instancia de un adaptador
const twitter = await registry.get('twitter', { bearerToken: 'xxx' })

// Obtener contenido
const content = await twitter.extract({ limit: 100 })

// Comprobar la salud
const health = await registry.healthCheck('twitter')
```

---

## CLI generadora de adaptadores {#adapter-generator-cli}

Herramienta CLI para crear el scaffolding de adaptadores nuevos rápidamente.

### Implementación de la CLI

```typescript
#!/usr/bin/env node
/**
 * CLI generadora de adaptadores de Idiomark
 *
 * Uso:
 *   idiomark adapter create my-service --template rest
 *   idiomark adapter create my-service --template graphql --auth oauth2
 */

import { Command } from 'commander'
import inquirer from 'inquirer'
import ora from 'ora'
import fs from 'fs-extra'
import path from 'path'

const program = new Command()

program
  .name('idiomark-adapter')
  .description('Generate new Idiomark adapters')
  .version('1.0.0')

program
  .command('create')
  .description('Create a new adapter')
  .argument('<name>', 'Adapter name (e.g., twitter, github)')
  .option('-t, --template <type>', 'Template type (rest, graphql, scraping, rss, email, forum)', 'rest')
  .option('-a, --auth <type>', 'Auth type (none, bearer_token, oauth2, api_key, basic)', 'none')
  .option('-b, --base-url <url>', 'Base URL for API')
  .option('-d, --directory <path>', 'Output directory', './packages/adapters')
  .option('--config-only', 'Generate config-only adapter')
  .action(createAdapter)

program.parse()

async function createAdapter(name: string, options: any) {
  const spinner = ora('Creating adapter...').start()

  try {
    // Normalizar el nombre
    const adapterName = name.toLowerCase().replace(/[^a-z0-9]/g, '-')
    const className = toPascalCase(adapterName) + 'Adapter'

    // Si no se proporcionan opciones, preguntar por ellas
    if (!process.stdin.isTTY) {
      const answers = await inquirer.prompt([
        {
          type: 'list',
          name: 'template',
          message: 'Select template type:',
          choices: ['rest', 'graphql', 'scraping', 'rss', 'email', 'forum', 'config']
        },
        {
          type: 'list',
          name: 'auth',
          message: 'Select auth type:',
          choices: ['none', 'bearer_token', 'oauth2', 'api_key', 'basic']
        },
        {
          type: 'input',
          name: 'baseURL',
          message: 'Enter base URL:',
          when: (answers) => ['rest', 'graphql', 'scraping'].includes(answers.template),
          validate: (input) => isValidURL(input) || 'Please enter a valid URL'
        }
      ])

      Object.assign(options, answers)
    }

    const adapterDir = path.join(options.directory, adapterName)
    await fs.ensureDir(adapterDir)

    // Generar los archivos
    if (options.template === 'config' || options.configOnly) {
      await generateConfigAdapter(adapterName, adapterDir, options, spinner)
    } else {
      await generateCodeAdapter(className, adapterName, adapterDir, options, spinner)
    }

    spinner.succeed(`Adapter created at ${adapterDir}`)
    console.log('\nNext steps:')
    console.log(`  1. cd ${adapterDir}`)
    console.log(`  2. Implement the fetchContent() and normalize() methods`)
    console.log(`  3. Run tests: npm test`)
    console.log(`  4. Build: npm run build`)

  } catch (error) {
    spinner.fail('Failed to create adapter')
    console.error(error)
    process.exit(1)
  }
}

async function generateCodeAdapter(
  className: string,
  adapterName: string,
  dir: string,
  options: any,
  spinner: Ora
) {
  // Generar package.json
  spinner.text = 'Generating package.json...'
  await fs.writeJson(
    path.join(dir, 'package.json'),
    {
      name: `@idiomark/adapter-${adapterName}`,
      version: '1.0.0',
      description: `${adapterName} adapter for Idiomark extraction`,
      main: './dist/index.js',
      types: './dist/index.d.ts',
      scripts: {
        build: 'tsup',
        dev: 'tsup --watch',
        test: 'vitest',
        lint: 'eslint src/'
      },
      dependencies: {
        '@idiomark/core': 'workspace:*'
      },
      devDependencies: {
        typescript: '^5.7.3',
        tsup: '^8.4.0',
        vitest: '^3.0.7'
      }
    },
    { spaces: 2 }
  )

  // Generar tsconfig.json
  spinner.text = 'Generating tsconfig.json...'
  await fs.writeJson(
    path.join(dir, 'tsconfig.json'),
    {
      extends: '../../tsconfig.json',
      compilerOptions: {
        outDir: './dist',
        rootDir: './src'
      },
      include: ['./src']
    },
    { spaces: 2 }
  )

  // Generar los archivos fuente
  const srcDir = path.join(dir, 'src')
  await fs.ensureDir(srcDir)

  // Generar types.ts
  spinner.text = 'Generating types...'
  await fs.writeFile(
    path.join(srcDir, 'types.ts'),
    generateTypesFile(adapterName, options.auth)
  )

  // Generar index.ts
  spinner.text = 'Generating index.ts...'
  await fs.writeFile(
    path.join(srcDir, 'index.ts'),
    generateIndexFile(className, adapterName, options)
  )

  // Generar el archivo de pruebas
  spinner.text = 'Generating tests...'
  const testDir = path.join(srcDir, '__tests__')
  await fs.ensureDir(testDir)
  await fs.writeFile(
    path.join(testDir, 'adapter.test.ts'),
    generateTestFile(className, adapterName, options)
  )

  // Generar el README
  spinner.text = 'Generating README...'
  await fs.writeFile(
    path.join(dir, 'README.md'),
    generateReadme(adapterName, options)
  )
}

function generateTypesFile(name: string, authType: string): string {
  return `/**
 * ${toPascalCase(name)} Adapter Types
 */

export interface ${toPascalCase(name)}Auth {
${getAuthInterface(authType)}
}

export interface ${toPascalCase(name)}Post {
  id: string
  text: string
  created_at: string
  author: {
    id: string
    username: string
    name: string
  }
  [key: string]: any
}
`
}

function generateIndexFile(className: string, name: string, options: any): string {
  const templateImports = {
    rest: 'RESTAdapterTemplate',
    graphql: 'GraphQLAdapterTemplate',
    scraping: 'ScrapingAdapterTemplate',
    rss: 'RSSTemplate',
    email: 'EmailTemplate',
    forum: 'ForumTemplate'
  }

  const template = templateImports[options.template] || 'RESTAdapterTemplate'

  return `/**
 * ${toPascalCase(name)} Adapter for Idiomark
 */

import type {
  PlatformAdapter,
  NormalizedContent,
  FetchOptions,
  RawContent
} from '@idiomark/core'

import type { ${toPascalCase(name)}Auth, ${toPascalCase(name)}Post } from './types'
${options.template === 'rest' || options.template === undefined ? `import { RESTAdapterTemplate } from '@idiomark/core/adapters'` : ''}

export type { ${toPascalCase(name)}Auth, ${toPascalCase(name)}Post }
export { ${className} }

/**
 * ${toPascalCase(name)} Adapter
 */
export class ${className} extends ${options.template === 'rest' || options.template === undefined ? 'RESTAdapterTemplate' : 'BaseAdapter'} implements PlatformAdapter {
  readonly name = '${name}'
${options.template === 'rest' || options.template === undefined ? `  protected baseURL = '${options.baseURL || 'https://api.' + name + '.com'}'` : ''}

  private auth: ${toPascalCase(name)}Auth

  constructor(auth: ${toPascalCase(name)}Auth) {
    super()
    this.auth = auth
  }

  /**
   * Obtiene contenido de ${name}
   */
  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    // TODO: Implementar la lógica de obtención
    const { limit = 100 } = options

${getFetchImplementation(options.template)}
  }

  /**
   * Normaliza el contenido en crudo al formato Idiomark
   */
  normalize(raw: RawContent): NormalizedContent {
    const post = raw as ${toPascalCase(name)}Post

    return {
      id: post.id,
      platform: this.name,
      type: 'post',
      text: post.text,
      timestamp: post.created_at,
      author: {
        id: post.author.id,
        username: post.author.username,
        name: post.author.name
      },
      raw: post
    }
  }
}
`
}

function getAuthInterface(authType: string): string {
  switch (authType) {
    case 'bearer_token':
      return '  bearerToken: string\n  userId?: string\n  username?: string'
    case 'oauth2':
      return '  accessToken: string\n  refreshToken?: string\n  clientId: string\n  clientSecret: string'
    case 'api_key':
      return '  apiKey: string\n  apiSecret?: string'
    case 'basic':
      return '  username: string\n  password: string'
    default:
      return '  // No auth required'
  }
}

function getFetchImplementation(template: string): string {
  switch (template) {
    case 'rest':
      return `    const endpoint = \`/posts?limit=\${limit}\`
    const response = await this.makeRequest({ endpoint })
    return response.data || []`
    case 'graphql':
      return `    const query = \`query { posts(limit: \${limit}) { id text created_at author } }\`
    const response = await this.makeRequest(query)
    return response.posts || []`
    case 'scraping':
      return `    const html = await this.fetchHTML(\`/posts\`)
    return this.parseHTML(html)`
    default:
      return `    // Fetch posts from ${name}\n    return []`
  }
}

function generateTestFile(className: string, name: string, options: any): string {
  return `import { describe, it, expect, vi } from 'vitest'
import { ${className} } from '../index'

describe('${className}', () => {
  it('should have correct name', () => {
    const adapter = new ${className}({})
    expect(adapter.name).toBe('${name}')
  })

  it('should normalize content correctly', () => {
    const adapter = new ${className}({})

    const raw = {
      id: '123',
      text: 'Test post',
      created_at: '2026-02-10T00:00:00Z',
      author: {
        id: '456',
        username: 'testuser',
        name: 'Test User'
      }
    }

    const normalized = adapter.normalize(raw as any)

    expect(normalized.id).toBe('123')
    expect(normalized.text).toBe('Test post')
    expect(normalized.platform).toBe('${name}')
  })

  // TODO: Añadir más pruebas
  // - Probar la autenticación
  // - Probar fetchContent
  // - Probar el manejo de errores
  // - Probar los límites de peticiones
})
`
}

function generateReadme(name: string, options: any): string {
  return `# ${toPascalCase(name)} Adapter

Idiomark adapter for ${name}.

## Installation

\`\`\`bash
npm install @idiomark/adapter-${name}
\`\`\`

## Usage

\`\`\`\`typescript
import { ${toPascalCase(name)}Adapter } from '@idiomark/adapter-${name}'

const adapter = new ${toPascalCase(name)}Adapter({
${getAuthExample(options.auth)}
})

const content = await adapter.extract({
  limit: 100,
  startDate: new Date('2026-01-01'),
  endDate: new Date()
})
\`\`\`\`

## Configuration

${getAuthConfigDocs(options.auth)}

## Rate Limits

TODO: Add rate limit information for ${name}

## License

BUSL 1.1
`
}

function getAuthExample(authType: string): string {
  switch (authType) {
    case 'bearer_token':
      return '  bearerToken: process.env.${NAME.toUpperCase()}_TOKEN'
    case 'oauth2':
      return '  accessToken: process.env.${NAME.toUpperCase()}_ACCESS_TOKEN,\n  clientId: process.env.${NAME.toUpperCase()}_CLIENT_ID,\n  clientSecret: process.env.${NAME.toUpperCase()}_CLIENT_SECRET'
    case 'api_key':
      return '  apiKey: process.env.${NAME.toUpperCase()}_API_KEY'
    case 'basic':
      return '  username: process.env.${NAME.toUpperCase()}_USERNAME,\n  password: process.env.${NAME.toUpperCase()}_PASSWORD'
    default:
      return '  // No auth required'
  }
}

function getAuthConfigDocs(authType: string): string {
  switch (authType) {
    case 'bearer_token':
      return `Requires a bearer token. Set the \`${name.toUpperCase()}_TOKEN\` environment variable.`
    case 'oauth2':
      return `Requires OAuth2 credentials. Set the following environment variables:\n- \`${name.toUpperCase()}_ACCESS_TOKEN\`\n- \`${name.toUpperCase()}_CLIENT_ID\`\n- \`${name.toUpperCase()}_CLIENT_SECRET\``
    case 'api_key':
      return `Requires an API key. Set the \`${name.toUpperCase()}_API_KEY\` environment variable.`
    case 'basic':
      return `Requires basic auth credentials. Set the following environment variables:\n- \`${name.toUpperCase()}_USERNAME\`\n- \`${name.toUpperCase()}_PASSWORD\``
    default:
      return 'No authentication required.'
  }
}

// Funciones auxiliares
function toPascalCase(str: string): string {
  return str
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')
}

function isValidURL(str: string): boolean {
  try {
    new URL(str)
    return true
  } catch {
    return false
  }
}
```

### Ejemplos de uso de la CLI

```bash
# Modo interactivo (pregunta por las opciones)
idiomark adapter create my-service

# Adaptador rápido de API REST
idiomark adapter create stripe --template rest --auth api_key --base-url https://api.stripe.com/v1

# API GraphQL
idiomark adapter create shopify --template graphql --auth oauth2

# Web scraping
idiomark adapter create news-site --template scraping --base-url https://example.com

# Adaptador solo con configuración (el más simple)
idiomark adapter create reddit --template config --config-only
```

---

## Framework de pruebas {#testing-framework}

Infraestructura de pruebas completa para los adaptadores.

### Utilidades de prueba

```typescript
/**
 * Utilidades de prueba de adaptadores
 */
import { describe, it, expect, beforeAll, afterAll } from 'vitest'

/**
 * Servidor HTTP simulado para pruebas
 */
export class MockServer {
  private server: any

  constructor(private config: MockServerConfig) {}

  async start(): Promise<string> {
    this.server = await createTestServer((req, res) => {
      const route = this.config.routes.find(r =>
        r.method === req.method && r.path === req.url
      )

      if (route) {
        res.statusCode = route.status || 200
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(route.response))
      } else {
        res.statusCode = 404
        res.end(JSON.stringify({ error: 'Not found' }))
      }
    })

    return `http://localhost:${this.server.port}`
  }

  async stop(): Promise<void> {
    await this.server.close()
  }
}

/**
 * Constructor de suites de prueba de adaptadores
 */
export function createAdapterTestSuite(options: {
  adapterName: string
  adapterFactory: (auth: any) => PlatformAdapter
  mockConfig: MockServerConfig
  validAuth: any
  sampleResponse: any
  sampleNormalized: NormalizedContent
}) {
  describe(options.adapterName, () => {
    let adapter: PlatformAdapter
    let serverUrl: string

    beforeAll(async () => {
      const server = new MockServer(options.mockConfig)
      serverUrl = await server.start()

      // Sobrescribir la URL base
      adapter = options.adapterFactory({
        ...options.validAuth,
        baseURL: serverUrl
      })
    })

    afterAll(async () => {
      if (adapter.dispose) {
        await adapter.dispose()
      }
    })

    describe('authentication', () => {
      it('should authenticate successfully', async () => {
        const isAuthenticated = await adapter.authenticate()
        expect(isAuthenticated).toBe(true)
      })

      it('should fail with invalid credentials', async () => {
        const badAdapter = options.adapterFactory({
          ...options.validAuth,
          token: 'invalid'
        })

        const isAuthenticated = await badAdapter.authenticate()
        expect(isAuthenticated).toBe(false)
      })
    })

    describe('fetching', () => {
      it('should fetch content', async () => {
        const content = await adapter.fetchContent({ limit: 10 })
        expect(content).toBeDefined()
        expect(content.length).toBeGreaterThan(0)
      })

      it('should respect limit option', async () => {
        const content = await adapter.fetchContent({ limit: 5 })
        expect(content.length).toBeLessThanOrEqual(5)
      })

      it('should handle rate limits gracefully', async () => {
        // Realizar varias peticiones
        const requests = Array.from({ length: 10 }, () =>
          adapter.fetchContent({ limit: 1 })
        )

        const results = await Promise.all(requests)
        expect(results).toHaveLength(10)
      })

      it('should retry on failure', async () => {
        // Probar la lógica de reintentos
        const content = await adapter.fetchContent({ limit: 1 })
        expect(content).toBeDefined()
      })
    })

    describe('normalization', () => {
      it('should normalize content correctly', () => {
        const normalized = adapter.normalize(options.sampleResponse)
        expect(normalized).toMatchObject(options.sampleNormalized)
      })

      it('should include required fields', () => {
        const normalized = adapter.normalize(options.sampleResponse)
        expect(normalized.id).toBeDefined()
        expect(normalized.platform).toBeDefined()
        expect(normalized.type).toBeDefined()
        expect(normalized.text).toBeDefined()
        expect(normalized.timestamp).toBeDefined()
        expect(normalized.author).toBeDefined()
      })
    })

    describe('rate limiting', () => {
      it('should respect rate limits', async () => {
        const start = Date.now()
        await adapter.fetchContent({ limit: 100 })
        const duration = Date.now() - start

        // Debería tardar al menos lo que exija el límite de peticiones
        expect(duration).toBeGreaterThan(0)
      })
    })

    describe('caching', () => {
      it('should cache responses', async () => {
        const options = { limit: 10 }

        // Primera llamada
        await adapter.fetchContent(options)

        // La segunda llamada debería ser más rápida (cacheada)
        const start = Date.now()
        await adapter.fetchContent(options)
        const duration = Date.now() - start

        expect(duration).toBeLessThan(100)
      })
    })

    describe('error handling', () => {
      it('should handle network errors gracefully', async () => {
        // Probar con una URL inválida
        const badAdapter = options.adapterFactory({
          ...options.validAuth,
          baseURL: 'http://invalid-url-that-does-not-exist.local'
        })

        const content = await badAdapter.fetchContent({ limit: 10 })
        expect(content).toEqual([])
      })

      it('should handle invalid responses', async () => {
        // Probar con una respuesta malformada
        const content = await adapter.fetchContent({ limit: 10 })
        expect(content).toBeDefined()
      })
    })
  })
}

/**
 * Utilidades de pruebas de rendimiento
 */
export async function benchmarkAdapter(
  adapter: PlatformAdapter,
  options: {
    requests: number
    concurrency: number
  }
): Promise<BenchmarkResult> {
  const { requests, concurrency } = options
  const start = Date.now()

  // Crear los lotes
  const batchSize = Math.ceil(requests / concurrency)
  const batches = Array.from({ length: concurrency }, () =>
    Array.from({ length: batchSize }, () => adapter.fetchContent({ limit: 10 }))
  )

  // Ejecutar los lotes concurrentemente
  const results = await Promise.all(
    batches.map(batch => Promise.all(batch))
  )

  const duration = Date.now() - start
  const totalRequests = results.flat().length

  return {
    totalRequests,
    duration,
    avgLatency: duration / totalRequests,
    requestsPerSecond: (totalRequests / duration) * 1000
  }
}
```

### Ejemplo de prueba

```typescript
// packages/adapters/twitter/src/__tests__/adapter.test.ts
import { describe, it, expect } from 'vitest'
import { TwitterAdapter } from '../index'
import { createAdapterTestSuite, MockServer } from '@idiomark/core/testing'

describe('TwitterAdapter', () => {
  createAdapterTestSuite({
    adapterName: 'twitter',
    adapterFactory: (auth) => new TwitterAdapter(auth),
    mockConfig: {
      routes: [
        {
          path: '/2/users/me',
          method: 'GET',
          response: {
            data: {
              id: '123',
              username: 'testuser',
              name: 'Test User'
            }
          }
        },
        {
          path: '/2/users/123/tweets',
          method: 'GET',
          response: {
            data: [
              {
                id: '456',
                text: 'Hello world!',
                created_at: '2026-02-10T00:00:00Z',
                author_id: '123',
                public_metrics: {
                  like_count: 10,
                  retweet_count: 5,
                  reply_count: 2
                }
              }
            ]
          }
        }
      ]
    },
    validAuth: {
      bearerToken: 'test-token'
    },
    sampleResponse: {
      id: '456',
      text: 'Hello world!',
      created_at: '2026-02-10T00:00:00Z',
      author_id: '123',
      public_metrics: {
        like_count: 10,
        retweet_count: 5,
        reply_count: 2
      }
    },
    sampleNormalized: {
      id: '456',
      platform: 'twitter',
      type: 'post',
      text: 'Hello world!',
      timestamp: '2026-02-10T00:00:00Z',
      author: {
        id: '123',
        username: 'testuser',
        name: 'Test User'
      }
    }
  })

  // Pruebas específicas de Twitter
  describe('Twitter-specific features', () => {
    it('should extract hashtags', () => {
      const adapter = new TwitterAdapter({ bearerToken: 'test' })

      const tweet = {
        id: '123',
        text: 'Hello #world!',
        entities: {
          hashtags: [{ tag: 'world' }]
        }
      }

      const normalized = adapter.normalize(tweet as any)
      expect(normalized.metadata?.hashtags).toEqual(['world'])
    })

    it('should detect replies', () => {
      const adapter = new TwitterAdapter({ bearerToken: 'test' })

      const tweet = {
        id: '123',
        text: '@user Hello!',
        in_reply_to_user_id: '456'
      }

      const normalized = adapter.normalize(tweet as any)
      expect(normalized.type).toBe('reply')
    })
  })
})
```

---

## Optimización de rendimiento {#performance-optimization}

Estrategias para manejar más de 500 adaptadores de forma eficiente.

### Carga perezosa

```typescript
/**
 * Carga perezosa de adaptadores
 */
export class LazyAdapterRegistry extends AdapterRegistry {
  private lazyAdapters: Map<string, () => Promise<PlatformAdapter>> = new Map()

  registerLazy(name: string, loader: () => Promise<PlatformAdapter>): void {
    this.lazyAdapters.set(name, loader)
  }

  override async get(name: string, auth?: any): Promise<PlatformAdapter> {
    if (this.instances.has(name)) {
      return this.instances.get(name)!
    }

    const loader = this.lazyAdapters.get(name)
    if (loader) {
      const adapter = await loader()
      this.instances.set(name, adapter)
      return adapter
    }

    return super.get(name, auth)
  }
}
```

### Pooling de conexiones

```typescript
/**
 * Pool de conexiones para peticiones HTTP
 */
export class ConnectionPool {
  private pools: Map<string, Pool> = new Map()

  async getConnection(url: string): Promise<Connection> {
    const origin = new URL(url).origin

    if (!this.pools.has(origin)) {
      this.pools.set(origin, new Pool({
        maxConnections: 100,
        maxFree: 10,
        keepAlive: true
      }))
    }

    return this.pools.get(origin)!.acquire()
  }

  release(connection: Connection): void {
    connection.release()
  }
}
```

### Procesamiento por lotes

```typescript
/**
 * Procesador por lotes para múltiples adaptadores
 */
export class BatchProcessor {
  async process(
    adapters: PlatformAdapter[],
    options: FetchOptions,
    concurrency: number = 10
  ): Promise<Map<string, NormalizedContent[]>> {
    const results = new Map<string, NormalizedContent[]>()
    const queue = [...adapters]
    const workers: Promise<void>[] = []

    for (let i = 0; i < concurrency; i++) {
      workers.push(this.worker(queue, options, results))
    }

    await Promise.all(workers)
    return results
  }

  private async worker(
    queue: PlatformAdapter[],
    options: FetchOptions,
    results: Map<string, NormalizedContent[]>
  ): Promise<void> {
    while (queue.length > 0) {
      const adapter = queue.shift()
      if (!adapter) break

      try {
        const content = await adapter.extract(options)
        results.set(adapter.name, content)
      } catch (error) {
        console.error(`Failed to process ${adapter.name}:`, error)
        results.set(adapter.name, [])
      }
    }
  }
}
```

---

## Guía de migración {#migration-guide}

### Migrar el adaptador de GitHub

```typescript
// Antes: adaptador de GitHub con código duplicado
export class GitHubAdapter implements PlatformAdapter {
  readonly name = 'github'
  private auth: GitHubAuth
  private rateLimiter = new RateLimiter({ /* ... */ })
  private cache = new CacheManager({ /* ... */ })
  private retry = new RetryHandler({ /* ... */ })

  // ... mucho código duplicado
}

// Después: usando la plantilla REST
export class GitHubAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.github.com'
  protected endpoints = {
    user: '/user',
    repos: '/users/{username}/repos',
    commits: '/repos/{owner}/{repo}/commits'
  }

  // Solo implementar lo que es único de GitHub
  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    // Lógica de obtención específica de GitHub
  }

  normalize(raw: RawContent): NormalizedContent {
    // Normalización específica de GitHub
  }
}
```

### Migrar el adaptador de Twitter

```typescript
// Antes: implementación personalizada de límites, reintentos y caché
export class TwitterAdapter implements PlatformAdapter {
  // ... 800+ líneas de código repetitivo
}

// Después: centrarse en la lógica específica de Twitter
export class TwitterAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.twitter.com/2'

  // Solo el manejo de límites específico de Twitter
  protected async handleRateLimit(headers: Headers): Promise<void> {
    const tierLimits = {
      free: { requests: 15, window: 15 * 60 * 1000 },
      basic: { requests: 100, window: 24 * 60 * 60 * 1000 }
    }

    // Actualizar el limitador desde las cabeceras de Twitter
    const remaining = headers.get('x-rate-limit-remaining')
    if (remaining) {
      this.rateLimiter.updateFromHeaders(headers)
    }
  }

  normalize(raw: RawContent): NormalizedContent {
    // Normalización específica de Twitter (hashtags, menciones, etc.)
  }
}
```

---

## Ejemplos {#examples}

### Ejemplo 1: Adaptador simple de API REST

```typescript
import { RESTAdapterTemplate } from '@idiomark/core/adapters'

export class ProductHuntAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.producthunt.com/v2'
  protected endpoints = {
    posts: '/posts'
  }

  async authenticate(): Promise<boolean> {
    const response = await fetch(`${this.baseURL}/api/v2/me`, {
      headers: {
        'Authorization': `Bearer ${this.auth.token}`
      }
    })

    return response.ok
  }

  async fetchContent(options: FetchOptions): Promise<RawContent[]> {
    const response = await this.makeRequest({
      endpoint: this.endpoints.posts,
      params: {
        per_page: options.limit || 100
      }
    })

    return response.posts.map((post: any) => ({
      id: post.id,
      type: 'post',
      text: `${post.name}\n\n${post.tagline}\n\n${post.description}`,
      created_at: post.created_at,
      author: {
        id: post.user.id,
        username: post.user.username,
        name: post.user.name
      },
      metrics: {
        likes: post.votes_count
      },
      raw: post
    }))
  }

  normalize(raw: RawContent): NormalizedContent {
    return raw as unknown as NormalizedContent
  }
}
```

### Ejemplo 2: Adaptador config-driven

```yaml
# adapters/hackernews/config.yml
name: hackernews
displayName: Hacker News
description: Hacker News adapter for Idiomark extraction

api:
  baseURL: https://hacker-news.firebaseio.com/v0
  format: json

auth:
  type: none

rateLimit:
  requests: 1000
  window: hour

extraction:
  userPosts:
    endpoint: /user/{id}/submitted
    isArray: true
    fields:
      id:
        source: (item) => item
        required: true
      text:
        source: title
      timestamp:
        source: time
        transform: timestamp_to_iso
      type:
        value: post
      author:
        id:
          source: by
        username:
          source: by
        name:
          source: by
      metadata:
        url:
          source: url
        score:
          source: score
```

### Ejemplo 3: Usar varios adaptadores

```typescript
import { AdapterRegistry } from '@idiomark/core/adapters'
import { GitHubAdapter } from '@idiomark/adapter-github'
import { TwitterAdapter } from '@idiomark/adapter-twitter'
import { RedditAdapter } from '@idiomark/adapter-reddit'

// Crear el registro
const registry = new AdapterRegistry()

// Registrar los adaptadores
registry.registerMany([
  { name: 'github', factory: (auth) => new GitHubAdapter(auth) },
  { name: 'twitter', factory: (auth) => new TwitterAdapter(auth) },
  { name: 'reddit', factory: (auth) => new RedditAdapter(auth) }
])

// Obtener todos los adaptadores
const github = await registry.get('github', { token: process.env.GITHUB_TOKEN })
const twitter = await registry.get('twitter', { bearerToken: process.env.TWITTER_TOKEN })
const reddit = await registry.get('reddit') // No se necesita auth

// Obtener contenido de todos
const options = { limit: 100 }

const [githubData, twitterData, redditData] = await Promise.all([
  github.extract(options),
  twitter.extract(options),
  reddit.extract(options)
])

// Combinar para la extracción
const allContent = [
  ...githubData,
  ...twitterData,
  ...redditData
]

// Extraer la personalidad
const extractor = new IdiomarkExtractor({
  sources: ['github', 'twitter', 'reddit'],
  sampleSize: allContent.length
})

const result = await extractor.extractFromContent(allContent)
```

---

## Resumen

El framework de adaptadores de Idiomark proporciona:

1. **Clase base de adaptadores** - Toda la funcionalidad común integrada
2. **Plantillas de adaptadores** - Prediseñadas para REST, GraphQL, scraping, RSS, email y foros
3. **Config-driven** - YAML/JSON para APIs simples
4. **Registro de adaptadores** - Descubrimiento y carga de más de 500 adaptadores
5. **CLI generadora** - Scaffolding de adaptadores nuevos en segundos
6. **Framework de pruebas** - Utilidades de prueba completas
7. **Optimización de rendimiento** - Carga perezosa, pooling y procesamiento por lotes

Esta arquitectura hace trivial añadir adaptadores nuevos manteniendo la consistencia en los más de 500 servicios.
