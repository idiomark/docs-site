# Inicio rápido de autenticación y cifrado

**Versión:** 1.0.0
**Última actualización:** 2025-02-13
**Tiempo de lectura:** ~10 minutos

---

## Descripción general

Idiomark implementa un **sistema de autenticación y cifrado personalizado** con estas funciones principales:

| Funcionalidad | Implementación |
|----------|----------------|
| **Modo invitado** | Sesiones en Redis (TTL de 1 hora) |
| **Autenticación** | Hash de contraseñas con scrypt + tokens JWT |
| **Cifrado** | AES-256-GCM (claves por usuario) |
| **MFA** | TOTP (RFC 6238) - compatible con Google Authenticator |
| **Cumplimiento normativo** | GDPR, BIPA y CCPA cumplidos desde el diseño |

**Decisión de diseño clave:** el cifrado por usuario significa que **ni siquiera nosotros podemos leer los datos de los usuarios**.

---

## Configuración en 5 minutos

### 1. Clonar e instalar

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
pnpm install
```

### 2. Iniciar los servicios (Docker)

```bash
docker-compose up -d
# Starts PostgreSQL (port 5432) and Redis (port 6379)
```

### 3. Inicializar la base de datos

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 4. Iniciar los servidores de desarrollo

```bash
# Terminal 1: servidor de la API (puerto 3000)
cd packages/api && pnpm dev

# Terminal 2: aplicación web (puerto 3001)
cd web && pnpm dev
```

### 5. Verificar la configuración

```bash
# Comprobar la salud de la API
curl http://localhost:3000/api/health

# Abrir la aplicación web
open http://localhost:3001
```

---

## Conceptos clave (en 5 minutos)

### Flujo de invitado

```
El usuario sube un archivo Idiomark
    ↓
Se crea una sesión de invitado (Redis, TTL de 1 hora)
    ↓
Se extrae la personalidad
    ↓
Los resultados se guardan en la sesión de invitado
    ↓
Prompt: "Crea una cuenta para guardar"
    ↓
[El usuario hace clic en registrarse → Migración]
```

Las **sesiones de invitado** son un almacenamiento temporal en Redis. Cuando los usuarios se registran, sus datos:
1. Se migran a PostgreSQL
2. Se cifran con su clave personal
3. La sesión de invitado expira

---

### Flujo de autenticación

```
El usuario introduce email/contraseña
    ↓
Verificación scrypt (N=16384)
    ↓
Se genera un token JWT (caduca en 30 días)
    ↓
El token se guarda en una cookie httpOnly
    ↓
Las solicitudes posteriores se verifican
```

**Puntos clave:**
- Las contraseñas se hashean con **scrypt** (resistente a memoria, dificulta el ataque por fuerza bruta)
- Los tokens JWT se guardan en **cookies httpOnly** (XSS no puede robarlos)
- Los tokens caducan tras **30 días**

---

### Flujo de cifrado

```
Registro del usuario
    ↓
Se genera una clave de cifrado única de 32 bytes
    ↓
La clave se guarda en la tabla user_encryption_keys
    ↓
[El usuario crea un perfil]
    ↓
Los datos de personalidad se cifran con la clave del usuario
    ↓
Solo se guarda el texto cifrado en la base de datos
    ↓
[El usuario inicia sesión más tarde]
    ↓
Los datos se descifran con la clave del usuario
```

**Crítico:** cada usuario tiene su propia clave. Ni siquiera los administradores de la base de datos pueden leer los datos de personalidad.

---

## Tareas habituales (copiar y pegar)

### Crear una sesión de invitado

```typescript
// packages/api/src/lib/session-store.ts
import { createGuestSession } from './session-store'

const session = await createGuestSession({
  idiomarkData: { ... },
  results: { ... },
})

// Response:
{
  "id": "guest_abc123...",
  "expiresAt": "2025-02-13T11:00:00.000Z"
}
```

**Endpoint de la API:** `POST /api/v1/guest-sessions`

---

### Registrar a un usuario

```bash
curl -X POST http://localhost:3000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123",
    "consents": {
      "dataProcessing": true,
      "marketing": false
    }
  }'
```

**Respuesta:**
```json
{
  "userId": "550e8400-...",
  "sessionToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Traspaso de invitado:** incluye `Cookie: guest_session_id=<id>` para migrar los datos de invitado.

---

### Iniciar sesión con un usuario

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }'
```

**Respuesta:** establece la cookie `session_token` (httpOnly)

---

### Crear un perfil cifrado

```typescript
// packages/api/src/utils/aes-gcm.ts
import { encrypt, generateKey } from './aes-gcm'

// Get user's encryption key
const userKey = await getUserEncryptionKey(userId)

// Encrypt personality data
const encrypted = encrypt(personalityData, userKey)

// Store in database
await pg.query(
  'INSERT INTO profiles (user_id, personality_encrypted, iv, tag) VALUES ($1, $2, $3, $4)',
  [userId, encrypted.ciphertext, encrypted.iv, encrypted.tag]
)
```

**Endpoint de la API:** `POST /api/v1/profiles` (requiere autenticación)

---

### Activar MFA (TOTP)

```bash
# Step 1: Initiate setup
curl -X POST http://localhost:3000/api/v1/mfa/setup \
  -H "Cookie: session_token=<token>"

# Response: { "token": "verification_token_from_email" }

# Step 2: Complete setup (with TOTP code)
curl -X POST http://localhost:3000/api/v1/mfa/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: session_token=<token>" \
  -d '{
    "token": "verification_token_from_email",
    "code": "123456"
  }'
```

**Respuesta:**
```json
{
  "secret": "encrypted_secret...",
  "uri": "otpauth://totp/...",
  "backupCodes": ["12345678", ...]
}
```

---

## Integración en el frontend

### Usar el contexto de autenticación

```typescript
// web/app/page.tsx
'use client'

import { useAuth } from '@/app/providers/auth-provider'

export default function MyPage() {
  const { user, isAuthenticated, isLoading } = useAuth()

  if (isLoading) return <div>...</div>
  if (!isAuthenticated) return <div>Please sign in</div>

  return <div>Welcome, {user.email}</div>
}
```

### Botón de guardado consciente de la autenticación

```typescript
// web/components/playground/save-button.tsx
import { SaveButton } from '@/components/playground/save-button'

<SaveButton
  idiomarkData={myPersonalityData}
  filename="my-profile.idiomark.json"
/>
```

**Comportamiento:**
- **Invitados:** prompt de descarga + llamada a crear una cuenta
- **Sesión iniciada:** guarda en el almacenamiento cifrado en la nube

---

## Variables de entorno

**Mínimo para desarrollo:**

```bash
# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=idiomark_protocol
POSTGRES_USER=idiomark_user
POSTGRES_PASSWORD=dev_password_123

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=dev_password_123
REDIS_DB=0

# API
API_PORT=3000
NODE_ENV=development
JWT_SECRET=dev_jwt_secret_minimum_32_characters

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**Generar secretos:**

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database password (24+ bytes)
openssl rand -base64 24

# Redis password (24+ bytes)
openssl rand -base64 24
```

---

## Esquema de la base de datos

### users

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  gdpr_consent_at TIMESTAMPTZ,
  marketing_consent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### user_encryption_keys

```sql
CREATE TABLE user_encryption_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key TEXT NOT NULL,          -- Base64-encoded 32-byte key
  algorithm VARCHAR(50) NOT NULL DEFAULT 'aes-256-gcm',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### profiles

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  cloud_id VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  idiomark_version VARCHAR(50) NOT NULL,
  personality_encrypted TEXT NOT NULL,  -- AES-256-GCM ciphertext
  iv VARCHAR(255) NOT NULL,               -- Initialization vector
  tag VARCHAR(255) NOT NULL,              -- Authentication tag
  encrypted_at TIMESTAMPTZ NOT NULL,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### user_mfa

```sql
CREATE TABLE user_mfa (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  secret_encrypted TEXT NOT NULL,     -- TOTP secret (encrypted)
  uri_encrypted TEXT NOT NULL,        -- otpauth:// URI (encrypted)
  backup_codes_encrypted TEXT,       -- Backup codes (encrypted)
  iv VARCHAR(255) NOT NULL,
  tag VARCHAR(255) NOT NULL,
  verified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## Referencia rápida de endpoints de la API

### Sesiones de invitado

| Método | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| POST | /api/v1/guest-sessions | ❌ | Crear sesión de invitado |
| GET | /api/v1/guest-sessions/:id | ❌ | Obtener sesión de invitado |
| PATCH | /api/v1/guest-sessions/:id | ❌ | Actualizar sesión de invitado |
| DELETE | /api/v1/guest-sessions/:id | ❌ | Expirar sesión de invitado |

### Autenticación

| Método | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| POST | /api/v1/auth/signup | ❌ | Crear cuenta |
| POST | /api/v1/auth/login | ❌ | Iniciar sesión |
| POST | /api/v1/auth/logout | ❌ | Cerrar sesión |

### Perfiles

| Método | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| GET | /api/v1/profiles | ✅ | Listar perfiles |
| GET | /api/v1/profiles/:id | ✅ | Obtener perfil (descifra) |
| POST | /api/v1/profiles | ✅ | Crear perfil (cifra) |
| PUT | /api/v1/profiles/:id | ✅ | Actualizar perfil |
| DELETE | /api/v1/profiles/:id | ✅ | Eliminar perfil |
| POST | /api/v1/profiles/:id/share | ✅ | Generar token de compartición |
| GET | /api/v1/profiles/import/:token | ✅ | Importar perfil compartido |

### MFA

| Método | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| GET | /api/v1/mfa/status | ✅ | Comprobar si MFA está activado |
| POST | /api/v1/mfa/setup | ✅ | Iniciar la configuración de MFA |
| POST | /api/v1/mfa/enable | ✅ | Completar la configuración de MFA |
| POST | /api/v1/mfa/disable | ✅ | Desactivar MFA |
| POST | /api/v1/mfa/verify | ✅ | Verificar código TOTP |

---

## Límites de tasa

| Endpoint | Límite | Ventana | Ámbito |
|----------|-------|--------|-------|
| POST /auth/signup | 5/hora | 1 hora | Dirección IP |
| POST /auth/login | 20/hora | 1 hora | Dirección IP |
| POST /guest-sessions | 5/hora | 1 hora | Dirección IP |
| PATCH /guest-sessions/:id | 20/hora | 1 hora | Dirección IP |

**Cabeceras de respuesta (cuando se alcanza el límite):**
```http
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 3
X-RateLimit-Reset: 1739462400
```

---

## Lista de verificación de seguridad

### Desarrollo

- [ ] Variables de entorno configuradas (usa `.env` en local)
- [ ] Contraseña de PostgreSQL NO es `dev_password_123` (genera una nueva)
- [ ] Contraseña de Redis NO es `dev_password_123` (genera una nueva)
- [ ] JWT_SECRET NO es `dev_jwt_secret_...` (genera uno nuevo)
- [ ] `NODE_ENV=development` (evita flags de producción)

### Producción

- [ ] `NODE_ENV=production`
- [ ] Contraseña de la base de datos: 24+ bytes aleatorios
- [ ] Contraseña de Redis: 24+ bytes aleatorios
- [ ] JWT_SECRET: 32+ bytes aleatorios
- [ ] HTTPS activado (certificado SSL/TLS)
- [ ] Firewall configurado (UFW o el proveedor cloud)
- [ ] Copias de seguridad automatizadas (diarias)
- [ ] Monitoreo configurado (Datadog/NewRelic)
- [ ] fail2ban instalado (protección contra fuerza bruta)
- [ ] Cabeceras CSP configuradas
- [ ] Acceso a la base de datos restringido (lista blanca de IP)

---

## Solución de problemas

### Error "Module not found"

**Causa:** dependencias circulares

**Solución:** usa importación dinámica
```typescript
// Before
import { encrypt } from './utils/aes-gcm'

// After
const { encrypt } = await import('./utils/aes-gcm')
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

### Error "Guest session not found"

**Causa:** la sesión expiró (TTL de 1 hora) o el ID no es válido

**Depuración:**
```bash
redis-cli
> GET guest:abc123...
(nil)  # Session doesn't exist
```

---

### Error "Authentication tag mismatch"

**Causa:** datos manipulados O clave de cifrado incorrecta

**Depuración:**
```typescript
// Verify key retrieval
const userKey = await getUserEncryptionKey(userId)
console.log('Key found:', !!userKey)

// Verify IV format
const ivBuffer = Buffer.from(encrypted.iv, 'base64')
console.log('IV length:', ivBuffer.length) // Should be 12
```

---

## Próximos pasos

1. **Leer la arquitectura** - [Documentación completa de la arquitectura](./architecture)
2. **Revisar la API** - Referencia de la API (aún no publicada)
3. **Entender la seguridad** - [Documentación de seguridad](/SECURITY)
4. **Desplegar** - [Guía de despliegue](./deployment)
5. **Contribuir** - [Guías para desarrolladores](./developer)

---

## Soporte

- 📧 **Incidencias:** [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- 💬 **Discord:** canal `#idiomark`
- 📧 **Email:** dev@pcol.org

---

## Registro de cambios

| Versión | Fecha | Cambios |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | Guía de inicio rápido inicial |
