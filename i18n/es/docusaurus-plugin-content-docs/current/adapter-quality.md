# Estándares de calidad de adaptadores

Este documento define los criterios de calidad que todos los adaptadores de Idiomark deben cumplir para ser aceptados en el repositorio oficial.

## Resumen {#overview}

Los adaptadores de Idiomark deben cumplir estándares de calidad estrictos para garantizar fiabilidad, seguridad y mantenibilidad. Estos estándares se aplican mediante comprobaciones automatizadas de CI/CD y revisión manual de código.

## Lista de verificación de calidad

### 1. Implementación de la interfaz

- [ ] **Implementa la interfaz BaseAdapter**
  - La propiedad `name` es un identificador de cadena único
  - El método `authenticate()` devuelve `Promise<boolean>`
  - El método `fetchData()` devuelve `Promise<RawContent[]>`
  - El método `normalize()` devuelve `NormalizedContent`

```typescript
// Implementación de interfaz requerida
export class MyAdapter implements PlatformAdapter {
  readonly name: string = 'myplatform'
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

### 2. Tipos de TypeScript

- [ ] **Definiciones de tipos completas**
  - Todos los tipos de respuesta de la API están definidos en `types.ts`
  - No se usan tipos `any` (excepto en el campo de datos `raw`)
  - Modo strict habilitado en `tsconfig.json`
  - Todas las funciones exportadas tienen anotaciones de tipo
  - Los tipos genéricos están correctamente restringidos

```typescript
// Bien: correctamente tipado
interface APIResponse<T> {
  data: T[]
  pagination: PaginationInfo
}

// Mal: usando any
interface APIResponse {
  data: any[]
}
```

- [ ] **Cobertura de tipos**: 100% (todo el código está tipado)

### 3. Límites de peticiones

- [ ] **El límite de peticiones está implementado**
  - Respeta los límites documentados de la plataforma
  - Usa un limitador configurable
  - Maneja las cabeceras `Retry-After` cuando están presentes
  - Implementa backoff exponencial para los reintentos

```typescript
// Límite de peticiones requerido
class MyAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({
    requests: 300,
    window: 15 * 60 * 1000 // 15 minutos
  })

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    await this.rateLimiter.wait() // Limitar siempre
    // ... obtener datos
  }
}
```

### 4. Manejo de errores

- [ ] **Manejo de errores completo**
  - Todas las llamadas a la API envueltas en try/catch
  - Tipos de error específicos para cada modo de fallo
  - Los errores de autenticación se distinguen de los de límite de peticiones
  - Los errores de red se registran y se reintentan cuando procede
  - El usuario recibe mensajes de error claros

```typescript
// Tipos de error requeridos
export class AuthError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends Error {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded')
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

export class NetworkError extends Error {
  constructor(message: string, public retryable: boolean = true) {
    super(message)
    this.name = 'NetworkError'
  }
}
```

- [ ] **Lista de verificación del manejo de errores**:
  - [ ] 401 Unauthorized -> `AuthError` con mensaje claro
  - [ ] 403 Forbidden -> `AuthError` con detalles de permisos
  - [ ] 429 Too Many Requests -> `RateLimitError` con retraso de reintento
  - [ ] Errores 5xx del servidor -> `NetworkError` (reintentable)
  - [ ] Fallos de red -> `NetworkError` (reintentable)
  - [ ] Respuestas malformadas -> Error de validación con detalles

### 5. Cobertura de pruebas

- [ ] **Cobertura de pruebas > 80%**
  - Pruebas unitarias de todos los métodos públicos
  - Pruebas de integración de las llamadas a la API (cuando sea posible)
  - Pruebas de rutas de error
  - Cobertura de casos límite

```bash
# Comandos de prueba requeridos
pnpm test                      # Ejecutar todas las pruebas
pnpm test:coverage            # Generar informe de cobertura
pnpm test:adapter myplatform  # Probar un adaptador específico
```

- [ ] **Requisitos de pruebas**:
  - [ ] Todos los métodos tienen pruebas unitarias
  - [ ] El flujo de autenticación está probado
  - [ ] La normalización de datos está probada con diversas entradas
  - [ ] Los casos de error están probados (401, 429, 500, errores de red)
  - [ ] El límite de peticiones está probado
  - [ ] Los casos límite están probados (respuestas vacías, datos malformados, etc.)

### 6. Documentación

- [ ] **README.md completo**
  - Nombre del adaptador y breve descripción
  - Tipos de datos soportados (posts, comentarios, etc.)
  - Instrucciones de configuración de autenticación
  - Enlace a la documentación de la API
  - Información de límites de peticiones
  - Código de ejemplo de uso
  - Referencia de variables de entorno
  - Sección de resolución de problemas

```markdown
# Plantilla de README.md

## @idiomark/adapter-myplatform

MyPlatform adapter for Idiomark personality extraction.

### Supported Data

- Posts
- Comments
- Reactions

### Authentication

This adapter uses OAuth 2.0. See [MyPlatform OAuth Guide](https://docs.myplatform.com/oauth) for setup.

### Rate Limits

- 300 requests per 15 minutes
- 10,000 requests per day

### Example Usage

\`\`\`typescript
import { MyPlatformAdapter } from '@idiomark/adapter-myplatform'

const adapter = new MyPlatformAdapter({
  accessToken: process.env.MYPLATFORM_TOKEN,
  userId: 'user123'
})

const data = await adapter.fetchData({ limit: 100 })
\`\`\`

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MYPLATFORM_TOKEN` | Yes | OAuth access token |
| `MYPLATFORM_USER_ID` | Yes | Your user ID |

### Troubleshooting

**Issue**: "Invalid access token"
**Solution**: Ensure your token is not expired and has the correct scopes.
```

- [ ] **Comentarios en el código**
  - Todos los métodos públicos tienen comentarios JSDoc
  - La lógica compleja está explicada en comentarios
  - Las llamadas a APIs externas están documentadas con URLs de origen

### 7. Seguridad

- [ ] **Sin credenciales incrustadas en el código**
  - Ni API keys, ni tokens, ni contraseñas en el código fuente
  - Usa variables de entorno para todas las credenciales
  - El archivo `.env.example` muestra las variables requeridas

```typescript
// Bien: usar variables de entorno
const token = process.env.MYPLATFORM_TOKEN

// Mal: credenciales incrustadas
const token = 'sk_live_abc123...'
```

- [ ] **Escaneo de secretos**
  - Todos los PRs se escanean en busca de secretos filtrados
  - Usa `gitleaks` o una herramienta similar
  - Nunca hagas commit de archivos `.env`

- [ ] **Manejo de credenciales**
  - [ ] Las credenciales se pasan vía constructor/config
  - [ ] Las credenciales nunca se registran en logs
  - [ ] Los tokens se validan antes de usarlos
  - [ ] Los datos sensibles se enmascaran en los mensajes de error

### 8. Calidad de compilación

- [ ] **Compila sin avisos**
  - La compilación de TypeScript tiene éxito con `strict: true`
  - Sin avisos de ESLint
  - Sin dependencias sin usar
  - El package.json tiene los campos correctos

```bash
# Comandos de compilación requeridos - todos deben tener éxito
pnpm build          # Compilación de TypeScript
pnpm lint           # Comprobaciones de ESLint
pnpm typecheck      # Comprobación de tipos
```

### 9. Estilo de código

- [ ] **Sigue las convenciones del proyecto**
  - Nombres consistentes (camelCase para variables, PascalCase para tipos)
  - Indentación de 2 espacios
  - Punto y coma obligatorio
  - Comillas dobles para cadenas
  - Longitud máxima de línea: 100 caracteres

```typescript
// Buen estilo
async function fetchData(options: FetchOptions): Promise<RawContent[]> {
  const { limit = 100 } = options
  return await this.api.get('/posts', { limit })
}

// Mal estilo
async function fetch_data(options:any){
  return await this.get('/posts')
}
```

### 10. Rendimiento

- [ ] **Obtención de datos eficiente**
  - Minimiza las llamadas a la API
  - Usa paginación para conjuntos de datos grandes
  - Implementa caché donde sea apropiado
  - Evita obtenciones redundantes de datos

```typescript
// Bien: peticiones en lote cuando sea posible
const posts = await this.fetchPosts(limit)
const comments = await Promise.all(
  posts.map(post => this.fetchComments(post.id))
)

// Mal: peticiones secuenciales
for (const post of posts) {
  await this.fetchComments(post.id) // ¡Lento!
}
```

- [ ] **Eficiente en memoria**
  - Usa streams para respuestas grandes cuando sea posible
  - Libera los recursos tras usarlos
  - Evita fugas de memoria (event listeners, timers)

### 11. Calidad de los datos

- [ ] **Normalización de datos adecuada**
  - Todos los campos requeridos están rellenados
  - Las fechas son cadenas ISO 8601
  - El contenido de texto está limpio (HTML eliminado, etc.)
  - Las métricas son números, no cadenas
  - La información del autor está completa

```typescript
// Formato de normalización requerido
{
  id: string
  platform: 'myplatform'
  type: 'post' | 'comment' | 'reply'
  text: string                    // Contenido de texto limpio
  timestamp: string               // Formato ISO 8601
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
  raw: any                        // Conservar los datos originales
}
```

### 12. Metadatos

- [ ] **Metadatos del paquete**
  - `package.json` tiene todos los campos requeridos
  - La versión sigue semver
  - La descripción es clara y precisa
  - Las keywords incluyen 'idiomark', 'adapter' y el nombre de la plataforma
  - El campo repository apunta al repo de Idiomark

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark personality extraction",
  "keywords": ["idiomark", "adapter", "myplatform", "personality"],
  "repository": {
    "type": "git",
    "url": "https://github.com/idiomark/idiomarkengine.git",
    "directory": "packages/adapters/myplatform"
  }
}
```

## Comprobaciones automatizadas

### Pipeline de CI/CD

Todos los adaptadores se comprueban automáticamente en CI:

```yaml
# .github/workflows/adapter-test.yml
steps:
  - name: Build adapter
    run: pnpm build --filter @idiomark/adapter-${{ adapter }}

  - name: Type check
    run: pnpm typecheck --filter @idiomark/adapter-${{ adapter }}

  - name: Lint
    run: pnpm lint --filter @idiomark/adapter-${{ adapter }}

  - name: Run tests
    run: pnpm test --filter @idiomark/adapter-${{ adapter }}

  - name: Check coverage
    run: pnpm test:coverage --filter @idiomark/adapter-${{ adapter }}
```

### Script de validación

Ejecútalo antes de enviar:

```bash
# Validar el adaptador contra todos los estándares de calidad
pnpm adapter validate myplatform

# Salida:
# ✅ Implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is comprehensive
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials
# ✅ Build succeeds
# ✅ All checks passed!
```

## Criterios de revisión manual

### Lista de verificación de revisión de código

Los maintainers verificarán manualmente:

1. **Arquitectura**
   - Separación limpia de responsabilidades
   - Uso adecuado de la inyección de dependencias
   - Sin duplicación de código
   - Sigue la plantilla de adaptadores

2. **Seguridad**
   - Validación de entradas
   - Codificación de salidas
   - Manejo seguro de credenciales
   - Sin datos sensibles en los logs

3. **Documentación**
   - README claro con ejemplos
   - Comentarios en línea para la lógica compleja
   - Documentación de la API precisa
   - Guía de resolución de problemas útil

4. **Pruebas**
   - Las pruebas cubren los caminos felices
   - Las pruebas cubren los caminos de error
   - Las pruebas son mantenibles
   - Los datos simulados son realistas

## Motivos habituales de rechazo

| Problema | Por qué importa | Cómo arreglarlo |
|-------|----------------|------------|
| Credenciales incrustadas | Riesgo de seguridad | Usa variables de entorno |
| Manejo de errores ausente | El adaptador se romperá | Añade try/catch con errores específicos |
| Sin límite de peticiones | Excederá los límites de la API | Implementa un rate limiter |
| Cobertura de pruebas baja | Los bugs llegarán a los usuarios | Añade más pruebas |
| Tipos ausentes | Errores en tiempo de ejecución | Añade tipos de TypeScript |
| Sin documentación | Nadie más podrá usarlo | Escribe un README completo |
| Compila con avisos | Preocupaciones de calidad | Arregla todos los avisos |

## Plantilla para adaptadores nuevos

Usa la plantilla oficial de adaptadores:

```bash
# Genera un adaptador nuevo con todo el scaffolding requerido
pnpm cli generate adapter

# O copia la plantilla manualmente
cp -r templates/adapter-template packages/adapters/myplatform
```

La plantilla incluye:

- Configuración de TypeScript preconfigurada
- Implementaciones de ejemplo
- Scaffolding de pruebas
- Plantilla de README
- Configuración de CI/CD

## Recursos {#resources}

- [Guía de implementación de adaptadores](./contributing-adapters.md)
- [Interfaz PlatformAdapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts)
- [Adaptadores de ejemplo](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters)
- [Script de validación](https://github.com/idiomark/idiomarkengine/blob/main/scripts/validate-adapter.ts)

---

**Recuerda**: Los estándares de calidad existen para garantizar que los adaptadores de Idiomark sean fiables, seguros y mantenibles. Ante la duda, ¡pregunta en una GitHub Discussion o en un PR!
