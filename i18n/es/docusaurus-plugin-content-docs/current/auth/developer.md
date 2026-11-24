# Guía para desarrolladores de autenticación y cifrado

**Versión:** 1.0.0
**Última actualización:** 2025-02-13
**Audiencia objetivo:** Contribuidores, Mantenedores

---

## Directrices de contribución

### Proceso de revisión de código

Todos los cambios en el código de autenticación/cifrado requieren:

1. **Revisión de seguridad** (automática: revisor de seguridad)
2. **Cumplimiento de la especificación** (automático: revisor de especificaciones)
3. **Implementación** (aprobación del mantenedor)

### Checklist de PR

- [ ] Tests añadidos/actualizados (se requiere cobertura del 100%)
- [ ] Documentación actualizada
- [ ] Impacto de seguridad evaluado
- [ ] Migraciones incluidas (si hay cambio de esquema)
- [ ] Compatibilidad hacia atrás verificada (salvo versión mayor)

---

## Estructura del proyecto

```
packages/api/src/
├── lib/                      # Core libraries
│   ├── crypto.ts              # Password hashing (scrypt)
│   ├── session-store.ts        # Guest session CRUD (Redis)
│   ├── totp.ts                # TOTP generation/verification
│   └── user-store.ts          # User CRUD (PostgreSQL)
│
├── middleware/                 # Request middleware
│   ├── auth.middleware.ts     # JWT verification
│   └── guest-rate-limit.ts    # Rate limiting (Redis INCR)
│
├── routes/                     # API endpoints
│   └── api/
│       ├── auth/
│       │   ├── signup.ts      # User registration
│       │   ├── login.ts       # User login
│       │   └── logout.ts      # User logout
│       └── guest-session.ts  # Guest sessions
│
├── services/                   # Business logic
│   └── profile-encrypted.service.ts  # Encrypted profile CRUD
│
├── utils/                      # Utilities
│   ├── aes-gcm.ts            # AES-256-GCM encryption
│   └── encryption.ts         # Legacy libsodium (deprecated)
│
└── __tests__/                  # Test suites
    ├── utils/aes-gcm.test.ts
    ├── middleware/guest-rate-limit.test.ts
    └── api/...

web/
├── app/
│   ├── account/page.tsx       # Settings & Billing
│   ├── signup/page.tsx        # User registration
│   └── providers/
│       └── auth-provider.tsx  # Auth context & hooks
│
└── components/
    └── playground/
        └── save-button.tsx    # Auth-aware save component
```

---

## Conceptos clave

### Ciclo de vida de la sesión de invitado

```typescript
// 1. Create guest session
const session = await createGuestSession({
  idiomarkData: myPersonalityData,
  results: extractionResults,
})

// 2. Update during usage
await updateGuestSession(session.id, {
  results: newResults,
})

// 3. Migrate to user account (on signup)
const user = await createUser(email, passwordHash, consents)
const migrated = await saveMigratedData(user.id, {
  idiomarkData: session.idiomarkData,
  results: session.results,
})
await expireGuestSession(session.id)

// 4. Session auto-expires after 1 hour (Redis TTL)
```

**Puntos clave:**
- Las sesiones se guardan en Redis (no en la base de datos)
- TTL de 1 hora con expiración automática
- Se migran a PostgreSQL cuando el usuario se registra
- Los datos se cifran con la clave del usuario durante la migración

---

### Flujo de autenticación de usuario

```typescript
// 1. User signs up
const { userId, sessionToken } = await signup(email, password, consents)

// 2. JWT stored in httpOnly cookie
reply.cookie('session_token', sessionToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60, // 7 days
})

// 3. Subsequent requests verified by middleware
fastify.addHook('onRequest', authenticateToken)

// 4. Protected routes access user
const { userId } = request.user
```

**Puntos clave:**
- Las contraseñas se hashean con scrypt (N=16384)
- Los tokens JWT caducan tras 30 días
- httpOnly impide el acceso vía XSS
- SameSite=lax previene CSRF

---

### Cifrado por usuario

```typescript
// 1. User signup generates unique encryption key
const encryptionKey = generateEncryptionKey() // 32 random bytes
await pg.query(
  'INSERT INTO user_encryption_keys (user_id, key, algorithm) VALUES ($1, $2, $3)',
  [user.id, encryptionKey, 'aes-256-gcm']
)

// 2. Profile data encrypted with user's key
const encrypted = encrypt(personalityData, userKey)
await pg.query(
  'INSERT INTO profiles (user_id, personality_encrypted, iv, tag) VALUES ($1, $2, $3, $4)',
  [userId, encrypted.ciphertext, encrypted.iv, encrypted.tag]
)

// 3. Data decrypted on access (only for user)
const userKey = await getUserEncryptionKey(userId)
const decrypted = decrypt({ iv, ciphertext, tag }, userKey)
```

**Puntos clave:**
- Cada usuario tiene su propia clave de 32 bytes
- Ni siquiera los administradores pueden descifrar los datos de usuario
- AES-256-GCM proporciona cifrado autenticado
- Las claves se guardan en una tabla separada (user_encryption_keys)

---

## Tareas habituales

### Añadir un nuevo endpoint de la API

**Archivo:** `packages/api/src/routes/feature/`

```typescript
// routes/feature/routes.ts
import { FastifyInstance } from 'fastify'
import { authenticateToken } from '../../middleware/auth.middleware'

export async function featureRoutes(fastify: FastifyInstance) {
  // Require authentication
  fastify.addHook('onRequest', authenticateToken)

  // GET /feature
  fastify.get('/', async (request, reply) => {
    const { userId } = request as any).user

    // Business logic here
    const data = await getFeatureData(userId)

    reply.send(data)
  })
}
```

**Registrarlo en el servidor principal:**

```typescript
// server.ts
import { featureRoutes } from './routes/feature/routes'

async function startServer() {
  await fastify.register(featureRoutes)
}
```

---

### Añadir limitación de tasa

**Archivo:** `packages/api/src/middleware/feature-rate-limit.ts`

```typescript
import type { Context } from 'fastify'

interface RateLimitConfig {
  endpoint: string
  limit: number
  window: number // seconds
}

export async function featureRateLimit(
  config: RateLimitConfig
) {
  return async (request: any, reply: any) => {
    const redis = request.server.redis
    const ip = request.ip

    const key = `rate:${config.endpoint}:${ip}`
    const result = await redis.incr(key)

    if (result === 1) {
      await redis.expire(key, config.window)
    }

    reply.header('X-RateLimit-Limit', config.limit.toString())
    reply.header('X-RateLimit-Remaining', Math.max(0, config.limit - result).toString())
    reply.header('X-RateLimit-Reset', (Date.now() + config.window * 1000).toString())

    if (result > config.limit) {
      return reply.status(429).send({
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please try again later.',
        retryAfter: config.window,
      })
    }
  }
}
```

**Uso:**

```typescript
import { featureRateLimit } from '../../middleware/feature-rate-limit'

export async function featureRoutes(fastify: FastifyInstance) {
  fastify.addHook('onRequest', featureRateLimit({
    endpoint: 'feature',
    limit: 100,
    window: 3600, // 1 hour
  }))

  // ... routes
}
```

---

### Añadir migraciones de base de datos

**Archivo:** `packages/api/src/db/migrations/002_feature.sql`

```sql
-- Migration: Add feature columns
-- Author: Your Name <you@example.com>
-- Date: 2025-02-13

-- Add new table
CREATE TABLE IF NOT EXISTS user_features (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  feature_key VARCHAR(100) NOT NULL,
  feature_value TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, feature_key)
);

-- Create index
CREATE INDEX IF NOT EXISTS idx_user_features_user_id ON user_features(user_id);
```

**Ejecutar la migración:**

```bash
cd packages/api
pnpm db:migrate
```

**Reversión (si es necesario):**

```sql
DROP TABLE IF EXISTS user_features CASCADE;
```

---

### Extender el Auth Provider

**Archivo:** `web/app/providers/auth-provider.tsx`

```typescript
// Add new function to context
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

// Add new capability
const loginWithMFA = async (email: string, password: string, code: string) => {
  setIsLoading(true)
  setError(null)

  try {
    const response = await fetch(`${authConfig.endpoints.login}/mfa`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password, code }),
    })

    if (!response.ok) {
      throw new Error(await response.json().error)
    }

    // Update state...
  } catch (err: any) {
    setError(err.message)
  } finally {
    setIsLoading(false)
  }
}

// Expose in context value
<AuthContext.Provider value={{ ..., loginWithMFA }}>
  {children}
</AuthContext.Provider>
```

**Uso en un componente:**

```typescript
import { useAuth } from '@/app/providers/auth-provider'

function MyComponent() {
  const { loginWithMFA, isAuthenticated } = useAuth()

  const handleLogin = async () => {
    await loginWithMFA('user@example.com', 'password', '123456')
  }

  return <button onClick={handleLogin}>Login with MFA</button>
}
```

---

## Directrices de testing

### Tests unitarios

**Archivo:** `packages/api/src/__tests__/lib/crypto.test.ts`

```typescript
import { describe, it, expect } from 'vitest'
import { hashPassword, verifyPassword } from '../../lib/crypto'

describe('Password Hashing', () => {
  it('should hash password correctly', async () => {
    const password =
      'securePassword123'
    const hash = await hashPassword(password)

    expect(hash).toBeTruthy()
    expect(hash).toMatch(/^[a-f0-9]+:[a-f0-9]+$/) // salt:hash format
  })

  it('should verify correct password', async () => {
    const password =
      'securePassword123'
    const hash = await hashPassword(password)
    const isValid = await verifyPassword(password, hash)

    expect(isValid).toBe(true)
  })

  it('should reject wrong password', async () => {
    const password =
      'securePassword123'
    const wrongPassword =
      'wrongPassword'
    const hash = await hashPassword(password)
    const isValid = await verifyPassword(wrongPassword, hash)

    expect(isValid).toBe(false)
  })

  it('should generate unique hashes for same password', async () => {
    const password =
      'securePassword123'
    const hash1 = await hashPassword(password)
    const hash2 = await hashPassword(password)

    expect(hash1).not.toBe(hash2) // Different salts
  })
})
```

**Ejecutar los tests:**

```bash
cd packages/api
pnpm test crypto
```

---

### Tests de integración

**Archivo:** `packages/api/src/__tests__/api/auth/login.test.ts`

```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { buildTestServer } from '../helpers'

describe('POST /api/v1/auth/login', () => {
  let server: any

  beforeAll(async () => {
    server = await buildTestServer()
  })

  afterAll(async () => {
    await server.close()
  })

  it('should login with valid credentials', async () => {
    const response = await server.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: {
        email: 'test@example.com',
        password: 'password123',
      },
    })

    expect(response.statusCode).toBe(200)
    expect(response.json()).toMatchObject({
      userId: expect.any(String),
      email: 'test@example.com',
      sessionToken: expect.any(String),
    })
  })

  it('should reject invalid credentials', async () => {
    const response = await server.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: {
        email: 'test@example.com',
        password: 'wrongpassword',
      },
    })

    expect(response.statusCode).toBe(401)
    expect(response.json()).toMatchObject({
      error: 'Invalid email or password',
    })
  })
})
```

**Ejecutar los tests:**

```bash
cd packages/api
pnpm test:coverage
```

---

## Patrones de seguridad

### Saneamiento de entrada

```typescript
// BAD: Unsanitized input
const query = `SELECT * FROM users WHERE email = '${email}'`

// GOOD: Parameterized query
const result = await pg.query(
  'SELECT * FROM users WHERE email = $1',
  [email]
)
```

---

### Gestión de errores

```typescript
// BAD: Exposing internal errors
reply.send({ error: err.message })

// GOOD: Generic error messages, logging details
try {
  await sensitiveOperation()
} catch (error) {
  request.log.error(error) // Log details
  reply.status(500).send({
    error: 'Operation failed',
    message: 'Please try again later',
  })
}
```

---

### Operaciones con seguridad temporal

```typescript
// BAD: Vulnerable to timing attacks
if (user.passwordHash === storedHash) {
  // Login
}

// GOOD: timingSafeEqual (crypto module)
import { timingSafeEqual } from 'crypto'
return timingSafeEqual(user.passwordHash, storedHash)
```

---

## Estilo de código

### Directrices de TypeScript

**Usa tipos estrictos:**

```typescript
// BAD: `any`
function processData(data: any) {
  return data.value
}

// GOOD: Explicit types
interface UserData {
  value: string
  timestamp: number
}

function processData(data: UserData): string {
  return data.value
}
```

**Evita las aserciones de tipo:**

```typescript
// BAD: Type assertion
const user = data as User

// GOOD: Type guard
function isUser(data: unknown): data is User {
  return typeof data === 'object' &&
    data !== null &&
    'email' in data &&
    'id' in data
}

if (isUser(data)) {
  // TypeScript knows `data` is User
}
```

---

### Convenciones de nombres

| Tipo | Convención | Ejemplo |
|------|-------------|---------|
| Interfaces | PascalCase | `UserProfile` |
| Tipos | PascalCase | `SignupRequest` |
| Funciones | camelCase | `hashPassword` |
| Constantes | SCREAMING_SNAKE | `MAX_LOGIN_ATTEMPTS` |
| Privados | Guión bajo inicial | `_internalHelper` |

---

## Optimización de rendimiento

### Consultas a la base de datos

**Usa índices:**

```sql
-- Add index for common query pattern
CREATE INDEX idx_profiles_user_updated
  ON profiles(user_id, updated_at DESC);
```

**Selecciona solo las columnas necesarias:**

```typescript
// BAD: SELECT *
const result = await pg.query('SELECT * FROM profiles WHERE user_id = $1', [userId])

// GOOD: SELECT specific columns
const result = await pg.query(
  'SELECT id, cloud_id, name, updated_at FROM profiles WHERE user_id = $1',
  [userId]
)
```

---

### Operaciones de Redis

**Usa pipelines:**

```typescript
// BAD: Multiple round-trips
await redis.incr(key)
await redis.expire(key, 3600)

// GOOD: Pipeline (single round-trip)
const multi = redis.multi()
multi.incr(key)
multi.expire(key, 3600)
await multi.exec()
```

**Establece TTLs apropiados:**

```typescript
// Guest sessions: 1 hour
await redis.setex(sessionKey, JSON.stringify(data), 3600)

// Rate limiting: 1 hour
await redis.setex(rateKey, count, 3600)

// Cache: 5 minutes
await redis.setex(cacheKey, value, 300)
```

---

### Rendimiento del cifrado

**Reutiliza la generación de IV:**

```typescript
// BAD: Generate IV per character (slow)
for (const char of plaintext) {
  const iv = generateIV() // Too many IVs
}

// GOOD: One IV per encryption
const iv = generateIV()
const cipher = createCipheriv('aes-256-gcm', key, iv)
```

---

## Depuración

### Activar el registro detallado

```bash
# Set debug environment variable
DEBUG=* pnpm dev
```

### Consultas a la base de datos

```typescript
// Enable query logging
const pg = fastify.pg
pg.on('query', (query) => {
  console.log('SQL:', query.sql)
  console.log('Params:', query.params)
})
```

### Comandos de Redis

```bash
# Monitor Redis operations
redis-cli monitor
```

---

## Despliegue

### Compilar para producción

```bash
cd packages/api
pnpm build
```

### Verificación del entorno

```typescript
// Fail fast if required env vars missing
const required = [
  'POSTGRES_HOST',
  'POSTGRES_PASSWORD',
  'REDIS_HOST',
  'JWT_SECRET',
]

for (const env of required) {
  if (!process.env[env]) {
    throw new Error(`Missing required environment variable: ${env}`)
  }
}
```

### Comprobaciones de salud

```typescript
// Add to server.ts
fastify.get('/health', async (request, reply) => {
  // Check database
  try {
    await fastify.pg.query('SELECT 1')
  } catch (error) {
    return reply.status(503).send({ status: 'unhealthy', database: 'disconnected' })
  }

  // Check Redis
  try {
    await fastify.redis.ping()
  } catch (error) {
    return reply.status(503).send({ status: 'unhealthy', redis: 'disconnected' })
  }

  reply.send({ status: 'healthy', timestamp: new Date().toISOString() })
})
```

---

## Problemas comunes

### Error "Module not found"

**Causa:** dependencias circulares

**Solución:**
```typescript
// BAD: Direct import causing cycle
import { encrypt } from './utils/encryption'

// GOOD: Dynamic import
const { encrypt } = await import('./utils/aes-gcm')
```

---

### Error "JWT verification failed"

**Causa:** token caducado o malformado

**Depuración:**
```typescript
try {
  const decoded = fastify.jwt.verify(token)
} catch (error: any) {
  console.error('JWT Error:', {
    name: error.name,
    message: error.message,
    expired: error.expiredAt,
  })
}
```

---

### "Rate limit exceeded" durante las pruebas

**Causa:** Redis no se vacía entre tests

**Solución:**
```typescript
afterEach(async () => {
  await redis.flushall() // Clear all keys
})
```

---

## Recursos

### Internos

- [Arquitectura](./architecture) - Diseño del sistema
- **Referencia de la API** - Documentación de endpoints
- **Seguridad** - Análisis de seguridad
- [Despliegue](./deployment) - Guía de configuración

### Externos

- [Documentación de Fastify](https://fastify.io/docs/latest/)
- [Documentación de PostgreSQL](https://www.postgresql.org/docs/)
- [Documentación de Redis](https://redis.io/docs/)
- [JWT.io](https://jwt.io/)
- [NIST SP 800-38B](https://csrc.nist.gov/pubs/detail/SP-800-38B)

---

## Obtener ayuda

### ¿Preguntas?

- 📧 Crea un issue en GitHub (no relacionado con seguridad)
- 💬 Únete a `#idiomark` en Discord
- 📧 Email: dev@idiomark.org

### ¿Problemas de seguridad?

- 🔒 Email: security@idiomark.org
- 🔑 PGP: `0xABCD1234...` (publicado)
- ⏱️ Divulgación: ventana de 90 días

---

## Registro de cambios

| Versión | Fecha | Cambios |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | Guía para desarrolladores inicial |
