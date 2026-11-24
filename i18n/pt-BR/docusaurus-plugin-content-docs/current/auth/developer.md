# Guia do Desenvolvedor de Autenticação e Criptografia

**Versão:** 1.0.0
**Última atualização:** 2025-02-13
**Público-alvo:** Contribuidores, mantenedores

---

## Diretrizes de contribuição

### Processo de code review

Todas as alterações no código de autenticação/criptografia exigem:

1. **Revisão de segurança** (automática: security reviewer)
2. **Conformidade com a especificação** (automática: spec reviewer)
3. **Implementação** (aprovação do mantenedor)

### Checklist de PR

- [ ] Testes adicionados/atualizados (100% de cobertura exigida)
- [ ] Documentação atualizada
- [ ] Impacto de segurança avaliado
- [ ] Migrações incluídas (se houver mudança de esquema)
- [ ] Compatibilidade com versões anteriores verificada (exceto versão major)

---

## Estrutura do projeto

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

## Conceitos principais

### Ciclo de vida da sessão de convidado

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

**Pontos principais:**
- Sessões armazenadas no Redis (não no banco de dados)
- TTL de 1 hora com expiração automática
- Migradas para o PostgreSQL no cadastro do usuário
- Dados criptografados com a chave do usuário durante a migração

---

### Fluxo de autenticação de usuário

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

**Pontos principais:**
- Senhas com hash scrypt (N=16384)
- Tokens JWT expiram após 30 dias
- httpOnly impede acesso via XSS
- SameSite=lax previne CSRF

---

### Criptografia por usuário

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

**Pontos principais:**
- Cada usuário tem a própria chave de 32 bytes
- Nem administradores conseguem descriptografar dados de usuários
- AES-256-GCM fornece criptografia autenticada
- Chaves armazenadas em tabela separada (user_encryption_keys)

---

## Tarefas comuns

### Adicionar um novo endpoint de API

**Arquivo:** `packages/api/src/routes/feature/`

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

**Registro no servidor principal:**

```typescript
// server.ts
import { featureRoutes } from './routes/feature/routes'

async function startServer() {
  await fastify.register(featureRoutes)
}
```

---

### Adicionar rate limiting

**Arquivo:** `packages/api/src/middleware/feature-rate-limit.ts`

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

### Adicionar migrações de banco de dados

**Arquivo:** `packages/api/src/db/migrations/002_feature.sql`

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

**Executar migração:**

```bash
cd packages/api
pnpm db:migrate
```

**Rollback (se necessário):**

```sql
DROP TABLE IF EXISTS user_features CASCADE;
```

---

### Estender o Auth Provider

**Arquivo:** `web/app/providers/auth-provider.tsx`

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

**Uso em um componente:**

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

## Diretrizes de teste

### Testes unitários

**Arquivo:** `packages/api/src/__tests__/lib/crypto.test.ts`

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

**Executar testes:**

```bash
cd packages/api
pnpm test crypto
```

---

### Testes de integração

**Arquivo:** `packages/api/src/__tests__/api/auth/login.test.ts`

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

**Executar testes:**

```bash
cd packages/api
pnpm test:coverage
```

---

## Padrões de segurança

### Sanitização de entrada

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

### Tratamento de erros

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

### Operações com tempo seguro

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

### Diretrizes TypeScript

**Use tipos estritos:**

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

**Evite asserções de tipo:**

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

### Convenções de nomenclatura

| Tipo | Convenção | Exemplo |
|------|-------------|---------|
| Interfaces | PascalCase | `UserProfile` |
| Types | PascalCase | `SignupRequest` |
| Funções | camelCase | `hashPassword` |
| Constantes | SCREAMING_SNAKE | `MAX_LOGIN_ATTEMPTS` |
| Privado | Underscore inicial | `_internalHelper` |

---

## Otimização de desempenho

### Consultas ao banco de dados

**Use índices:**

```sql
-- Add index for common query pattern
CREATE INDEX idx_profiles_user_updated
  ON profiles(user_id, updated_at DESC);
```

**Selecione apenas as colunas necessárias:**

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

### Operações no Redis

**Use pipelines:**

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

**Defina TTLs apropriados:**

```typescript
// Guest sessions: 1 hour
await redis.setex(sessionKey, JSON.stringify(data), 3600)

// Rate limiting: 1 hour
await redis.setex(rateKey, count, 3600)

// Cache: 5 minutes
await redis.setex(cacheKey, value, 300)
```

---

### Desempenho da criptografia

**Reutilize a geração de IV:**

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

## Depuração

### Ativar logs detalhados

```bash
# Set debug environment variable
DEBUG=* pnpm dev
```

### Consultas ao banco de dados

```typescript
// Enable query logging
const pg = fastify.pg
pg.on('query', (query) => {
  console.log('SQL:', query.sql)
  console.log('Params:', query.params)
})
```

### Comandos do Redis

```bash
# Monitor Redis operations
redis-cli monitor
```

---

## Implantação

### Compilar para produção

```bash
cd packages/api
pnpm build
```

### Verificação do ambiente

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

### Health checks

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

## Problemas comuns

### Erro "Module not found"

**Causa:** dependências circulares

**Solução:**
```typescript
// BAD: Direct import causing cycle
import { encrypt } from './utils/encryption'

// GOOD: Dynamic import
const { encrypt } = await import('./utils/aes-gcm')
```

---

### Erro "JWT verification failed"

**Causa:** token expirado ou malformado

**Depuração:**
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

### "Rate limit exceeded" durante testes

**Causa:** Redis não foi limpo entre os testes

**Solução:**
```typescript
afterEach(async () => {
  await redis.flushall() // Clear all keys
})
```

---

## Recursos

### Internos

- [Arquitetura](./architecture) - Design do sistema
- **Referência da API** - Documentação dos endpoints
- **Segurança** - Análise de segurança
- [Implantação](./deployment) - Guia de configuração

### Externos

- [Documentação do Fastify](https://fastify.io/docs/latest/)
- [Documentação do PostgreSQL](https://www.postgresql.org/docs/)
- [Documentação do Redis](https://redis.io/docs/)
- [JWT.io](https://jwt.io/)
- [NIST SP 800-38B](https://csrc.nist.gov/pubs/detail/SP-800-38B)

---

## Como obter ajuda

### Dúvidas?

- 📧 Crie uma issue no GitHub (não relacionada a segurança)
- 💬 Participe do `#idiomark` no Discord
- 📧 E-mail: dev@idiomark.org

### Problemas de segurança?

- 🔒 E-mail: security@idiomark.org
- 🔑 PGP: `0xABCD1234...` (publicado)
- ⏱️ Divulgação: janela de 90 dias

---

## Changelog

| Versão | Data | Alterações |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | Guia do desenvolvedor inicial |
