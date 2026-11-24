# Idiomark - Estándares de ingeniería

> **Última actualización**: 2026-02-11
> **Mantenedor**: Equipo Central de Ingeniería
> **Estado**: Activo

## Tabla de contenidos

1. [Filosofía de ingeniería](#engineering-philosophy)
2. [Estándares de calidad de código](#code-quality-standards)
3. [Requisitos de testing](#testing-requirements)
4. [Proceso de revisión de código](#code-review-process)
5. [Requisitos de documentación](#documentation-requirements)
6. [Estándares de rendimiento](#performance-standards)
7. [Estándares de seguridad](#security-standards)
8. [Proceso de lanzamiento](#release-process)

---

## Filosofía de ingeniería {#engineering-philosophy}

### Principios centrales

Nuestra cultura de ingeniería se construye sobre estas creencias fundamentales:

1. **Por defecto, abierto** - Toda herramienta interna debería construirse pensando en el uso público
2. **Moverse rápido con infraestructura estable** - Iteración rápida sobre cimientos fiables
3. **Opiniones firmes, mantenidas con flexibilidad** - Tenemos valores por defecto sólidos pero damos la bienvenida a ideas mejores
4. **Enviar es una funcionalidad** - El código sin pulir en producción no ayuda a nadie
5. **Progreso medible** - Si no puedes medirlo, no puedes mejorarlo

### El "por qué" detrás de nuestros estándares

Estos estándares existen para minimizar la carga cognitiva de los ingenieros que trabajan en todo el código. Cuando abras cualquier archivo de este monorepo, deberías poder:

- Entender los patrones arquitectónicos en 5 minutos
- Saber dónde viven los tests y cómo ejecutarlos
- Encontrar la documentación de las APIs públicas
- Entender la estrategia de gestión de errores

---

## Estándares de calidad de código {#code-quality-standards}

### Líneas base de lenguaje y runtime

| Componente | Versión y justificación |
|-----------|-------------------|
| **Node.js** | 18+ LTS - Async cache, fetch nativo, ESM estable |
| **TypeScript** | 5.7+ - Últimos type narrowings, soporte de decoradores |
| **pnpm** | 9+ - Monorepo eficiente, peer deps estrictas |
| **Vitest** | 2+ - ESM nativo, compatible con Jest, ejecuciones más rápidas |

### Estándares de TypeScript

#### Configuración del modo estricto

Todos los paquetes DEBEN usar configuración estricta de TypeScript:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true
  }
}
```

**Justificación**: `noUncheckedIndexedAccess` evita bugs de acceso a undefined que representan ~15% de los errores en runtime en código TypeScript.

#### Imports de tipos

**USA** imports de solo tipos para los tipos:

```typescript
// ✅ GOOD
import type { IdiomarkFile, Personality } from '@idiomark/core';
import { IdiomarkExtractor } from '@idiomark/core';

// ❌ BAD
import { IdiomarkFile, Personality, IdiomarkExtractor } from '@idiomark/core';
```

**Por qué**: permite mejor tree-shaking y evita el uso accidental en runtime de imports de solo tipos.

#### Interface vs Type

| Usar Interface | Usar Type |
|---------------|----------|
| APIs públicas extensibles | Union types, mapped types |
| Contratos de clases | Firmas de funciones, tuplas |
| Formas de objeto extensibles | Transformaciones de tipos complejas |

```typescript
// ✅ GOOD: Interface for public API
export interface PlatformAdapter {
  fetchContent(options: FetchOptions): Promise<NormalizedContent[]>;
  normalize(raw: RawContent): NormalizedContent;
}

// ✅ GOOD: Type for unions
export type AuthType = 'bearer_token' | 'oauth2' | 'api_key' | 'basic';

// ✅ GOOD: Type for mapped types
export type FetchOptionsByPlatform<T extends string> = {
  [K in T]: FetchOptions;
};
```

#### Convenciones de nombres

| Categoría | Convención | Ejemplo |
|----------|------------|---------|
| **Interfaces** | PascalCase, sin prefijo | `PlatformAdapter`, `IdiomarkFile` |
| **Tipos** | PascalCase, sin prefijo | `FetchOptions`, `AuthConfig` |
| **Clases** | PascalCase | `IdiomarkExtractor`, `RateLimiter` |
| **Funciones/Métodos** | camelCase | `fetchContent()`, `normalize()` |
| **Constantes** | UPPER_SNAKE_CASE | `MAX_RETRY_ATTEMPTS`, `DEFAULT_TIMEOUT` |
| **Miembros privados** | camelCase con # | `#cache`, `#authManager` |
| **Nombres de archivo** | kebab-case | `platform-adapter.ts`, `rate-limiter.ts` |

**Excepción**: los parámetros de tipos genéricos usan letras mayúsculas simples `T`, `K`, `V` o descriptivos `TConfig`, `TOptions`.

### Organización del código

#### Estructura de archivos por paquete

```
packages/{package-name}/
├── src/
│   ├── index.ts           # Public API barrel export
│   ├── types.ts           # Public type definitions
│   ├── {feature}.ts       # Feature implementations
│   ├── {feature}.test.ts  # Co-located tests
│   ├── utils/             # Internal utilities
│   │   └── {util}.ts
│   └── errors.ts          # Package-specific errors
├── package.json
├── tsconfig.json
└── README.md
```

#### Barrel exports

Las APIs públicas DEBEN exportarse a través de un archivo barrel (`src/index.ts`):

```typescript
// src/index.ts
export { PlatformAdapter } from './platform-adapter.js';
export { RateLimiter } from './rate-limiter.js';
export type { FetchOptions, NormalizedContent } from './types.js';
export * from './errors.js';
```

**Por qué**: proporciona un único punto de importación para los consumidores y habilita una superficie de API pública explícita.

### Gestión de errores

#### Jerarquía de errores

Todos los paquetes DEBEN definir y lanzar errores tipados:

```typescript
// ✅ GOOD: Typed error with code
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false,
    public cause?: Error
  ) {
    super(message);
    this.name = 'AdapterError';
  }
}

// Usage
throw new AdapterError(
  'Rate limit exceeded',
  'RATE_LIMIT_EXCEEDED',
  true,
  originalError
);
```

#### Patrón de gestión de errores

```typescript
// ✅ GOOD: Explicit error handling
async function fetchWithRetry(url: string): Promise<Response> {
  try {
    return await fetch(url);
  } catch (error) {
    if (error instanceof NetworkError) {
      // Handle network-specific errors
      return handleNetworkError(error);
    }
    // Re-throw with context
    throw new AdapterError(
      `Failed to fetch ${url}`,
      'FETCH_FAILED',
      true,
      error as Error
    );
  }
}
```

### Patrones asíncronos

#### Usar siempre async/await

```typescript
// ✅ GOOD
async function fetchContent(): Promise<Content[]> {
  const response = await fetch(url);
  const data = await response.json();
  return data.items;
}

// ❌ AVOID: Promises chains
function fetchContent(): Promise<Content[]> {
  return fetch(url)
    .then(r => r.json())
    .then(data => data.items);
}
```

#### Promise.all para operaciones paralelas

```typescript
// ✅ GOOD: Parallel fetching
async function fetchAllPlatforms(): Promise<Content[]> {
  const [github, twitter, reddit] = await Promise.all([
    fetchGitHub(),
    fetchTwitter(),
    fetchReddit()
  ]);
  return [...github, ...twitter, ...reddit];
}
```

#### Promise.allSettled para mejor esfuerzo

```typescript
// ✅ GOOD: Best-effort fetching
async function fetchWithFallback(): Promise<Content[]> {
  const results = await Promise.allSettled([
    fetchPrimary(),
    fetchFallback()
  ]);

  return results
    .filter((r): r is PromiseFulfilledResult<Content[]> => r.status === 'fulfilled')
    .map(r => r.value);
}
```

### Comentarios y documentación

#### Cuándo comentar

| Tipo de comentario | Cuándo usarlo |
|--------------|-------------|
| **JSDoc** | Todas las APIs públicas |
| **En línea** | Algoritmos complejos, lógica no obvia |
| **TODO** | Alternativas temporales con issues abiertos |
| **FIXME** | Bugs conocidos con issues |
| **NOTE** | Decisiones arquitectónicas que requieren contexto |

#### Formato de JSDoc

```typescript
/**
 * Fetches content from a platform with rate limiting and retry.
 *
 * @example
 * ```ts
 * const adapter = new GitHubAdapter({ token: 'ghp_xxx' });
 * const content = await adapter.fetchContent({
 *   username: 'torvalds',
 *   limit: 100
 * });
 * ```
 *
 * @throws {AdapterError} When authentication fails
 * @throws {RateLimitError} When rate limit is exceeded (retryable)
 *
 * @param options - Fetch options including username/ID and limits
 * @returns Normalized content items ready for personality extraction
 */
async fetchContent(options: FetchOptions): Promise<NormalizedContent[]>
```

---

## Requisitos de testing {#testing-requirements}

### Objetivos de cobertura

| Tipo de paquete | Objetivo de cobertura | Rutas críticas |
|--------------|-----------------|----------------|
| **Core** | 90%+ | 100% en extracción y validación |
| **Adaptadores** | 80%+ | 100% en normalize() y mocking de fetch() |
| **CLI** | 70%+ | 100% en parsing de comandos |
| **Web** | 60%+ | 100% en rutas de la API |

**Nota**: la cobertura es un suelo, no un techo. Una cobertura alta con tests pobres es peor que una cobertura menor con tests excelentes.

### Organización de los tests

#### Estructura de archivos

```
packages/{package}/
├── src/
│   ├── {feature}.ts
│   └── {feature}.test.ts     # Unit tests (co-located)
└── test/
    ├── fixtures/              # Test data
    │   ├── github-responses.json
    │   └── sample-idiomark.idiomark
    ├── mocks/                 # Mock servers
    │   └── github-mock.ts
    └── integration/           # Integration tests
        └── adapter-flow.test.ts
```

### Categorías de tests

#### Tests unitarios

**Propósito**: probar funciones/clases individuales de forma aislada

```typescript
import { describe, it, expect, vi } from 'vitest';
import { RateLimiter } from './rate-limiter.js';

describe('RateLimiter', () => {
  it('should throttle requests when tokens are depleted', async () => {
    const limiter = new RateLimiter({ tokens: 1, refillRate: 1 });

    // First request succeeds immediately
    await limiter.throttle();

    // Second request waits
    const start = Date.now();
    await limiter.throttle();
    const elapsed = Date.now() - start;

    expect(elapsed).toBeGreaterThanOrEqual(1000);
  });
});
```

#### Tests de integración

**Propósito**: probar las interacciones entre componentes

```typescript
import { describe, it, expect, beforeAll } from 'vitest';
import { GitHubAdapter } from './github-adapter.js';
import { createMockServer } from '../test/mocks/github-mock.js';

describe('GitHubAdapter Integration', () => {
  const mockServer = createMockServer();

  beforeAll(async () => {
    await mockServer.start();
  });

  afterAll(async () => {
    await mockServer.stop();
  });

  it('should fetch and normalize user content', async () => {
    const adapter = new GitHubAdapter({
      token: 'test-token',
      baseUrl: mockServer.url
    });

    const content = await adapter.fetchContent({ username: 'test-user' });

    expect(content).toHaveLength(5);
    expect(content[0]).toMatchObject({
      platform: 'github',
      type: 'commit'
    });
  });
});
```

### Fixtures de test

#### Gestión de fixtures

```typescript
// test/fixtures/github.ts
export const githubUserResponse = {
  login: 'octocat',
  id: 583231,
  // ... full response shape
};

export const githubCommitsResponse = [
  {
    sha: 'abc123',
    commit: { message: 'Initial commit' },
    author: { login: 'octocat' }
  }
];

// Test usage
import { githubUserResponse } from '../../test/fixtures/github.js';

vi.mocked(global.fetch).mockResolvedValueOnce({
  ok: true,
  json: async () => githubUserResponse
} as Response);
```

### Estrategia de mocking

#### Mocking de HTTP

```typescript
import { vi } from 'vitest';
import { createMockFetch } from './test/mock-fetch.js';

const mockFetch = createMockFetch({
  'https://api.github.com/users/octocat': {
    status: 200,
    body: { login: 'octocat', id: 583231 }
  },
  'https://api.github.com/users/octocat/repos': {
    status: 200,
    body: [{ name: 'Hello-World', full_name: 'octocat/Hello-World' }]
  }
});

global.fetch = mockFetch;
```

#### Mocking de adaptadores

```typescript
import { MockAdapter } from './test/mocks/mock-adapter.js';

const mockAdapter = new MockAdapter({
  platform: 'test-platform',
  normalize: (raw) => ({
    platform: 'test-platform',
    type: 'post',
    content: raw.body,
    timestamp: new Date(raw.created_at).toISOString(),
    metadata: {}
  })
});
```

### Nombres de los tests

Usa nombres descriptivos que describan el comportamiento:

```typescript
// ✅ GOOD: Descriptive
it('should retry on 5xx errors up to max attempts', () => {});

// ❌ BAD: Vague
it('retries', () => {});

// ✅ GOOD: Context + behavior
describe('when rate limit is exceeded', () => {
  it('should wait for reset before retrying', () => {});
  it('should emit rate limit event', () => {});
});
```

---

## Proceso de revisión de código {#code-review-process}

### Flujo de revisión

```
[Open PR] → [Auto-checks] → [Reviewer Assigned] → [Review] → [Address] → [Approve] → [Merge]
```

### Comprobaciones automáticas (requeridas antes de la revisión)

Todos los PRs DEBEN pasar:

1. **Pipeline de CI** - Todos los tests pasan en todos los sistemas operativos objetivo
2. **Comprobación de tipos** - `pnpm -r type-check` con cero errores
3. **Lint** - `pnpm -r lint` con cero advertencias (o excepciones documentadas)
4. **Build** - `pnpm -r build` produce artefactos válidos
5. **Cobertura** - La cobertura no disminuye (las excepciones requieren justificación)

### Criterios de revisión

#### Imprescindibles (bloqueantes)

- **Corrección**: el código hace lo que dice hacer
- **Seguridad de tipos**: sin tipos `any` sin justificación documentada
- **Gestión de errores**: manejo adecuado de errores en todos los caminos de fallo
- **Tests**: los tests cubren la funcionalidad nueva
- **Documentación**: las APIs públicas tienen comentarios JSDoc

#### Deseables (no bloqueantes)

- **Rendimiento**: sin regresiones de rendimiento obvias
- **Consistencia**: sigue los patrones existentes del código
- **Legibilidad**: el código es fácil de entender
- **Mantenibilidad**: fácil de modificar en el futuro

### SLA de respuesta a las revisiones

| Solicitante | SLA del revisor | SLA de seguimiento |
|-----------|--------------|---------------|
| Equipo central | 24 horas | 8 horas tras atender |
| Comunidad | 48 horas | 24 horas tras atender |
| Urgente (hotfix) | 2 horas | 1 hora tras atender |

### Formato de la revisión

```markdown
## Review Summary

**Overall**: ✅ Approve | 🔄 Changes Requested | ❌ Not Ready

### Must Fix
- [ ] Item 1 blocking approval

### Suggestions
- [ ] Optional improvement 1

### Nitpicks
- [ ] Minor style point (feel free to ignore)

### Questions
- Question about implementation approach
```

---

## Requisitos de documentación {#documentation-requirements}

### Tipos de documentación

| Tipo | Ubicación | Frecuencia de actualización | Propietario |
|------|----------|------------------|-------|
| **Docs de APIs públicas** | `packages/*/README.md` | Cada cambio de API | Propietario del paquete |
| **Docs de arquitectura** | `docs/engineering/` | Por decisión | Equipo central |
| **Manuales de operaciones** | `docs/operations/` | Por incidente | Equipo de ops |
| **Guía de contribución** | `contributing.md` | Trimestral | Equipo central |
| **Changelog** | `CHANGELOG.md` | Por lanzamiento | Responsable de lanzamientos |

### Estándares de documentación

#### Estructura del README

Cada paquete DEBE tener un README con:

```markdown
# @idiomark/package-name

[One sentence description]

## Installation

\`\`\`bash
pnpm add @idiomark/package-name
\`\`\`

## Quick Start

\`\`\`typescript
import { Feature } from '@idiomark/package-name';

const instance = new Feature();
await instance.doSomething();
\`\`\`

## API Reference

### `Feature.doSomething()`

Description...

**Parameters**:
- `options: FeatureOptions` - Configuration options

**Returns**: `Promise<Result>`

**Throws**:
- `FeatureError` - When...

## Examples

See [examples/](./examples/) for more usage examples.

## Contributing

See [contributing.md](../../contributing.md) for contribution guidelines.
```

#### Estándares de documentación de APIs

Todas las APIs públicas DEBEN documentar:

1. **Propósito** - Qué hace la API
2. **Parámetros** - Con tipos y descripciones
3. **Devuelve** - Con tipo y descripción
4. **Lanza** - Tipos de error y condiciones
5. **Ejemplo** - Fragmento de código de uso
6. **Rendimiento** - Complejidad temporal/espacial cuando sea relevante

#### Architecture Decision Records

Los ADRs DEBEN seguir la plantilla:

```markdown
# ADR-{number}: {Title}

**Status**: Accepted | Proposed | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2

## Context

What is the problem we're trying to solve? What are the constraints?

## Decision

What are we doing? Include technical details.

## Consequences

What are the pros/cons? What does this enable? What constraints does this introduce?

## Alternatives Considered

What other options did we consider and why did we not choose them?
```

---

## Estándares de rendimiento {#performance-standards}

### Objetivos de rendimiento

| Componente | Objetivo | Medición | Umbral de alerta |
|-----------|--------|-------------|----------------|
| **Extract del CLI** | < 30s para 1000 elementos | Tiempo extremo a extremo | > 60s |
| **Obtención del adaptador** | < 5s por 100 elementos | Duración de la petición | > 10s |
| **Normalización** | < 100ms por elemento | Tiempo de CPU | > 200ms |
| **Análisis** | < 60s por 10k caracteres | LLM + procesamiento | > 120s |
| **Respuesta web** | < 200ms p95 | Tiempo de respuesta de la API | > 500ms |
| **Arranque en frío** | < 3s | Inicio del servidor | > 5s |

### Profiling de rendimiento

#### Antes de optimizar

1. **Medir primero**: usa el profiling integrado para confirmar el cuello de botella
2. **Comprobar el impacto**: ¿afectará la optimización a más del 5% de los usuarios?
3. **Considerar la complejidad**: ¿vale la optimización su coste de mantenimiento?

#### Herramientas de profiling

```bash
# Node.js built-in profiler
node --prof script.js
node --prof-process isolate-0xnnnnnnnnnnnn.log > processed.txt

# CPU profiling
clinic doctor -- node-on-'your-command'

# Heap profiling
clinic heapprofiler -- on-the-fly -- node-on-'your-command'

# Flame graphs
0x -p $(pgrep node) --output flamegraph.svg
```

### Buenas prácticas de rendimiento

#### Streaming para datos grandes

```typescript
// ✅ GOOD: Stream large responses
async function fetchLargeFile(url: string): Promise<NodeJS.ReadableStream> {
  const response = await fetch(url);
  return response.body;
}

// ❌ BAD: Load entire file into memory
async function fetchLargeFile(url: string): Promise<Buffer> {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}
```

#### Agrupación para peticiones pequeñas

```typescript
// ✅ GOOD: Batch small requests
async function fetchManyUsers(ids: string[]): Promise<User[]> {
  const batchSize = 100;
  const results = [];

  for (let i = 0; i < ids.length; i += batchSize) {
    const batch = ids.slice(i, i + batchSize);
    const response = await fetch(`/users?ids=${batch.join(',')}`);
    results.push(...await response.json());
  }

  return results;
}
```

#### Estrategia de caché

```typescript
// ✅ GOOD: Multi-level cache
class CacheManager {
  #l1Cache = new Map<string, any>();
  #l2Cache?: Redis;

  async get(key: string): Promise<any | null> {
    // L1: In-memory cache (fastest)
    if (this.#l1Cache.has(key)) {
      return this.#l1Cache.get(key);
    }

    // L2: Redis (fast)
    if (this.#l2Cache) {
      const value = await this.#l2Cache.get(key);
      if (value) {
        this.#l1Cache.set(key, value);
        return value;
      }
    }

    return null;
  }
}
```

---

## Estándares de seguridad {#security-standards}

### Principios de seguridad

1. **Zero Trust** - Verifica todas las entradas, incluso de servicios internos
2. **Defensa en profundidad** - Múltiples capas de controles de seguridad
3. **Seguro por defecto** - Configuraciones seguras de fábrica
4. **Mínimo privilegio** - El acceso mínimo requerido para la funcionalidad

### Gestión de tokens

#### Nunca registrar tokens en los logs

```typescript
// ✅ GOOD: Redact tokens from logs
function sanitizeForLogging(config: Config): string {
  return JSON.stringify(config, (key, value) => {
    if (key.toLowerCase().includes('token') ||
        key.toLowerCase().includes('secret') ||
        key.toLowerCase().includes('password')) {
      return '[REDACTED]';
    }
    return value;
  });
}
```

#### Almacenamiento de tokens

```typescript
// ✅ GOOD: Use environment variables for secrets
const token = process.env.GITHUB_TOKEN;

// ❌ BAD: Never hardcode tokens
const token = 'ghp_1234567890abcdef';

// ❌ BAD: Never commit tokens to git
// Even in comments or examples
```

### Validación de entrada

#### Validar toda entrada externa

```typescript
import { z } from 'zod';

const FetchOptionsSchema = z.object({
  username: z.string().min(1).max(39).regex(/^[a-zA-Z0-9-]+$/),
  limit: z.number().int().min(1).max(1000).default(100),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional()
});

// Always validate
const options = FetchOptionsSchema.parse(input);
```

### Gestión de dependencias

#### Auditoría de dependencias

```bash
# Run before every release
pnpm audit

# Fix vulnerabilities
pnpm audit --fix

# Check for outdated dependencies
pnpm outdated

# Review licenses
pnpm licenses list
```

#### Criterios de aceptación de dependencias

| Tipo de dependencia | Criterios |
|-----------------|----------|
| **Producción** | Mantenimiento activo, licencia compatible, política de seguridad |
| **Desarrollo** | Bien establecida, dependencias mínimas |
| **Peer** | Rango de versiones requerido documentado |

### Checklist de seguridad

Antes de enviar, verifica:

- [ ] Sin secretos hardcodeados en el código
- [ ] Toda entrada de usuario está validada
- [ ] Dependencias auditadas y actualizadas
- [ ] Autenticación implementada correctamente
- [ ] Limitación de tasa configurada
- [ ] Los mensajes de error no filtran información sensible
- [ ] CORS correctamente configurado para las aplicaciones web
- [ ] Las dependencias aceptan PRs de Snyk/Dependabot

---

## Proceso de lanzamiento {#release-process}

### Versionado

Seguimos **Semantic Versioning 2.0.0**:

- **MAJOR** - Cambios con ruptura
- **MINOR** - Funcionalidades nuevas, compatibles hacia atrás
- **PATCH** - Corrección de bugs, compatible hacia atrás

### Checklist de lanzamiento

#### Pre-lanzamiento

- [ ] Todos los tests pasan
- [ ] Objetivos de cobertura alcanzados
- [ ] Documentación actualizada
- [ ] CHANGELOG.md actualizado
- [ ] Versión incrementada en todos los paquetes
- [ ] Auditoría de seguridad superada

#### Lanzamiento

- [ ] Tag de Git creado: `v{version}`
- [ ] Release de GitHub publicado
- [ ] Paquetes publicados en npm
- [ ] Registro actualizado
- [ ] Anuncios publicados

#### Post-lanzamiento

- [ ] Monitorear regresiones (24 horas)
- [ ] Seguir las tasas de error
- [ ] Recoger feedback de los usuarios
- [ ] Documentar cualquier problema

### Proceso de hotfix

```mermaid
graph LR
    A[Issue Found] --> B[Create Hotfix Branch]
    B --> C[Fix + Tests]
    C --> D[PR to Main]
    D --> E[Quick Review]
    E --> F[Merge]
    F --> G[Tag + Publish]
    G --> H[Backport to Release Branch]
```

Los hotfixes se saltan los SLA normales de revisión pero aún requieren:

- [ ] Tests añadidos/actualizados
- [ ] Al menos una aprobación
- [ ] CHANGELOG actualizado

### Plan de rollback

Cada lanzamiento debe tener un procedimiento de rollback documentado:

1. **npm deprecate** - Marcar la versión rota
2. **Revertir el commit** - Si es posible, revertir el cambio con ruptura
3. **Hotfix** - Parchear hacia delante si el revert no es posible
4. **Comunicar** - Notificar a los usuarios la alternativa

---

## Apéndice: referencia rápida

### Comandos habituales

```bash
# Development
pnpm dev                    # Start all packages in watch mode
pnpm -r dev                 # Start all packages in watch mode
pnpm --filter @idiomark/core dev # Start specific package

# Building
pnpm -r build               # Build all packages
pnpm -r --filter ./packages/* build  # Build specific packages

# Testing
pnpm test                   # Run all tests
pnpm -r test                # Run tests in all packages
pnpm test --coverage        # Run tests with coverage

# Type Checking
pnpm -r type-check          # Type check all packages

# Linting
pnpm -r lint                # Lint all packages
pnpm -r lint --fix          # Auto-fix lint issues

# Release
pnpm release                # Interactive release workflow
pnpm release patch          # Bump patch version
```

### Configuración del editor

#### Ajustes de VS Code (.vscode/settings.json)

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },
  "files.associations": {
    "*.idiomark": "json"
  }
}
```

#### Extensiones recomendadas

- **TypeScript** - Microsoft
- **ESLint** - Microsoft
- **Prettier** - Prettier
- **Vitest** - Vitest
- **Error Lens** - Alexander
- **GitLens** - GitKraken

---

**Para preguntas sobre estos estándares, por favor abre una discusión o contacta con el equipo central.**
