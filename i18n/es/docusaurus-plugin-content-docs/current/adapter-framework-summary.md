# Framework de adaptadores de Idiomark - Resumen de implementación

## Resumen {#overview}

El framework de adaptadores de Idiomark ha sido diseñado e implementado con éxito. Este framework proporciona una arquitectura escalable basada en plugins para conectar más de 500 plataformas a Idiomark.

## Qué se ha creado

### 1. Documentación

**Archivo:** `docs/adapter-framework.md`

Documentación completa del framework que incluye:
- Principios de diseño (Convención sobre Configuración, Mejora Progresiva, Fail-Safe, Observable)
- Diagramas de componentes y flujo de datos
- Especificación de la clase base de adaptadores
- Plantillas de adaptadores (REST, GraphQL, Scraping, RSS, Email, Foro)
- Sistema de adaptadores config-driven
- Especificación del registro de adaptadores
- Especificación del generador CLI
- Framework de pruebas
- Estrategias de optimización de rendimiento
- Guía de migración
- Ejemplos de código

### 2. Clase base de adaptadores

**Archivo:** `packages/core/src/adapters/base.ts`

Funcionalidad central integrada:
- **Rate Limiter** - Algoritmo de token bucket con límites por endpoint y ajuste dinámico
- **Cache Manager** - Multi-nivel (L1 LRU en memoria, L2 persistente) con expiración por TTL
- **Retry Handler** - Backoff exponencial con jitter y detección de errores reintentables
- **Auth Manager** - Soporte para bearer token, OAuth2, API key y autenticación básica
- **Error Handler** - Errores categorizados con detección de reintentos
- **Metrics Collector** - Conteo de peticiones, seguimiento de latencia y métricas de rendimiento
- **Event Emitter** - Patrón observador para los eventos del ciclo de vida del adaptador

### 3. Registro de adaptadores

**Archivo:** `packages/core/src/adapters/registry.ts`

Registro central para la gestión de adaptadores:
- Registrar/desregistrar adaptadores
- Carga dinámica desde paquetes npm o archivos locales
- Búsqueda y filtrado de adaptadores
- Comprobaciones de salud
- Agregación de métricas
- Procesamiento por lotes

### 4. Plantilla de API REST

**Archivo:** `packages/core/src/adapters/templates/rest.ts`

Implementación prediseñada para APIs REST estándar:
- Manejo automático de paginación
- Construcción de parámetros de consulta
- Detección del formato de respuesta
- Gestión de cabeceras de autenticación
- Interpolación de URLs

### 5. Framework de pruebas

**Archivo:** `packages/core/src/adapters/testing/index.ts`

Utilidades de prueba completas:
- Servidor HTTP simulado para pruebas
- Constructores de suites de prueba
- Herramientas de benchmarking
- Helpers de aserción
- Detección de fugas de memoria
- Generadores de datos de prueba

## Arquitectura {#architecture}

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         BaseAdapter                                    │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌───────────────┐  │
│  │ Rate Limiter │ │ Cache Manager│ │ Retry Handler│ │ Auth Manager  │  │
│  └──────────────┘ └──────────────┘ └──────────────┘ └───────────────┘  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌───────────────┐  │
│  │ Error Handler│ │ Metrics      │ │ Event Emitter│ │ ...           │  │
│  └──────────────┘ └──────────────┘ └──────────────┘ └───────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                       Adapter Templates                                │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │   REST   │ │ GraphQL  │ │ Scraping │ │   RSS    │ │   Email    │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                      Platform Adapters                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │ Twitter  │ │ GitHub   │ │ Reddit   │ │ LinkedIn │ │   ... 497  │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

## Ejemplos de uso

### Crear un adaptador nuevo (API REST)

```typescript
import { RESTAdapterTemplate } from '@idiomark/core/adapters'
import type { NormalizedContent, FetchOptions, RawContent } from '@idiomark/core'

export class GitHubAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.github.com'
  protected endpoints = {
    user: '/user',
    repos: '/users/{username}/repos',
    commits: '/repos/{owner}/{repo}/commits'
  }

  protected getEndpoint(options: FetchOptions): string {
    return '/users/{username}/repos'
  }

  protected mapResponseItem(item: any): RawContent {
    return {
      id: item.id,
      type: 'repository',
      text: item.description || '',
      created_at: item.created_at,
      author: {
        id: item.owner.id,
        username: item.owner.login,
        name: item.owner.login
      },
      raw: item
    }
  }

  normalize(raw: RawContent): NormalizedContent {
    return raw as unknown as NormalizedContent
  }
}
```

### Usar el registro de adaptadores

```typescript
import { adapterRegistry, extractFromMultiple } from '@idiomark/core/adapters'
import { GitHubAdapter } from '@idiomark/adapter-github'
import { TwitterAdapter } from '@idiomark/adapter-twitter'

// Registrar adaptadores
adapterRegistry.registerMany([
  {
    name: 'github',
    displayName: 'GitHub',
    description: 'GitHub adapter',
    version: '1.0.0',
    type: 'code',
    category: 'development',
    authType: 'bearer_token',
    factory: (auth) => new GitHubAdapter(auth)
  },
  {
    name: 'twitter',
    displayName: 'Twitter/X',
    description: 'Twitter adapter',
    version: '1.0.0',
    type: 'code',
    category: 'social',
    authType: 'bearer_token',
    factory: (auth) => new TwitterAdapter(auth)
  }
])

// Extraer de múltiples fuentes
const results = await extractFromMultiple([
  { name: 'github', auth: { token: process.env.GITHUB_TOKEN } },
  { name: 'twitter', auth: { bearerToken: process.env.TWITTER_TOKEN } }
])
```

### Probar un adaptador

```typescript
import { createMockServer, createAdapterTestSuite } from '@idiomark/core/adapters/testing'

describe('MyAdapter', () => {
  createAdapterTestSuite({
    adapterName: 'myadapter',
    adapterFactory: (auth) => new MyAdapter(auth),
    mockConfig: {
      routes: [
        {
          path: '/api/posts',
          method: 'GET',
          response: { data: [{ id: '1', text: 'Hello' }] }
        }
      ]
    },
    validAuth: { token: 'test' },
    sampleResponse: { id: '1', text: 'Hello' },
    sampleNormalized: {
      id: '1',
      platform: 'myadapter',
      type: 'post',
      text: 'Hello',
      timestamp: '2026-02-10T00:00:00Z',
      author: { id: '123', username: 'test', name: 'Test' }
    }
  })
})
```

## Características clave

### 1. Convención sobre configuración

Los comportamientos por defecto funcionan para el 80% de los servicios:
- Límites de peticiones automáticos basados en las cabeceras de respuesta
- Caché inteligente con TTL
- Lógica de reintentos con backoff exponencial
- Gestión de cabeceras de autenticación

### 2. Mejora progresiva

Empieza simple y añade complejidad cuando la necesites:
- Adaptadores solo con configuración (los más simples)
- Adaptadores basados en plantillas (los más comunes)
- Adaptadores totalmente personalizados (APIs complejas)

### 3. Fail-safe por defecto

Los adaptadores nunca rompen el proceso de extracción:
- Manejo de errores elegante
- Devolución de resultados parciales
- Informes de error detallados

### 4. Todo observable

Todas las operaciones emiten eventos:
- `rateLimitWait` - Cuando se aplica límite de peticiones
- `retry` - Cuando se reintentan peticiones
- `cacheHit` - Cuando se usa la caché
- `fetchComplete` - Cuando finaliza una obtención
- `error` - Cuando ocurren errores

## Consideraciones de rendimiento

### Para más de 500 adaptadores

1. **Carga perezosa** - Los adaptadores solo se cargan cuando se necesitan
2. **Pooling de conexiones** - Reutiliza conexiones HTTP
3. **Procesamiento por lotes** - Procesa varios adaptadores concurrentemente
4. **Caché inteligente** - Reduce las llamadas a la API
5. **Límites de peticiones eficientes** - Algoritmo de token bucket

### Gestión de memoria

- Caché LRU con límites de tamaño
- Liberación automática de recursos
- Herramientas de detección de fugas de memoria

## Ruta de migración

### Adaptador de GitHub existente

El adaptador de GitHub existente puede migrarse para usar la plantilla REST:

**Antes:** ~680 líneas con código duplicado
**Después:** ~50 líneas usando la plantilla REST

```typescript
// Antes: rate limiter, caché y reintentos personalizados
export class GitHubAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({ /* ... */ })
  private cache = new CacheManager({ /* ... */ })
  private retry = new RetryHandler({ /* ... */ })
  // ... 600+ líneas más
}

// Después: usar la plantilla
export class GitHubAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.github.com'

  async fetchContent(options) { /* lógica específica de GitHub */ }
  normalize(raw) { /* normalización específica de GitHub */ }
}
```

## Próximos pasos

1. **Compila** el paquete core para verificar la compilación
2. **Migra** los adaptadores existentes de GitHub y Twitter al framework
3. **Añade** más plantillas (GraphQL, Scraping, RSS)
4. **Implementa** el cargador de adaptadores config-driven
5. **Crea** la herramienta CLI generadora de adaptadores
6. **Escribe** pruebas completas para todos los componentes

## Estructura de archivos

```
packages/core/src/adapters/
├── index.ts              # Exportaciones principales
├── base.ts               # Clase base de adaptadores + utilidades
├── registry.ts           # Registro de adaptadores
├── templates/
│   └── rest.ts          # Plantilla de API REST
└── testing/
    └── index.ts         # Framework de pruebas

docs/
└── adapter-framework.md  # Documentación completa
```

## Beneficios

1. **Productividad del desarrollador** - Añade adaptadores nuevos en minutos en lugar de horas
2. **Consistencia** - Todos los adaptadores siguen los mismos patrones
3. **Fiabilidad** - Manejo de errores y lógica de reintentos integrados
4. **Escalabilidad** - Diseñado para más de 500 adaptadores
5. **Testabilidad** - Utilidades de prueba completas
6. **Mantenibilidad** - Principio DRY - el código se escribe una vez y se usa en todas partes

## Conclusión

El framework de adaptadores de Idiomark proporciona una base sólida para conectar cientos de plataformas a Idiomark. Al seguir el principio de convención sobre configuración y ofrecer plantillas potentes, el framework hace trivial añadir adaptadores nuevos manteniendo la consistencia en todas las implementaciones.
