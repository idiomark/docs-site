# Documentación de seguridad de Idiomark

**Versión**: 1.0.0 | **Última actualización**: 2026-02-10

Este documento describe las consideraciones de seguridad, buenas prácticas y pautas de implementación para Idiomark.

---

## Tabla de contenidos

1. [Resumen](#overview)
2. [Privacidad de los datos](#data-privacy)
3. [Seguridad de OAuth](#oauth-security)
4. [Seguridad de archivos](#file-security)
5. [Seguridad de la API](#api-security)
6. [Buenas prácticas de privacidad](#privacy-best-practices)
7. [Lista de verificación de auditoría de seguridad](#security-audit-checklist)
8. [Reporte de vulnerabilidades](#vulnerability-reporting)

---

## Resumen {#overview}

Idiomark está diseñado con una arquitectura de **privacidad primero**. El protocolo prioriza el control del usuario, la minimización de datos y el manejo transparente de los datos a lo largo del ciclo de vida de extracción, análisis e inferencia.

### Principios de seguridad

1. **Control del usuario**: Los usuarios son dueños de sus datos y perfiles de personalidad
2. **Minimización de datos**: Solo se recogen y procesan los datos necesarios
3. **Transparencia**: Toda la recogida y el procesamiento de datos está divulgado
4. **Sin almacenamiento en crudo permanente**: Los datos de plataformas se procesan, no se archivan
5. **Seguro por defecto**: Todas las implementaciones siguen las buenas prácticas de seguridad

---

## Privacidad de los datos {#data-privacy}

### Qué datos se recogen

Idiomark recoge **datos de personalidad derivados** de contenido público o propiedad del usuario de las plataformas. El protocolo no almacena el contenido en crudo de las plataformas de forma permanente.

| Tipo de dato | Fuente | Duración del almacenamiento | Política de retención |
|-----------|--------|------------------|------------------|
| **Contenido público** | Twitter, GitHub, Reddit | Transitorio (procesado inmediatamente) | No retenido |
| **Metadatos de usuario** | APIs de plataformas | Solo sesión | Eliminado al completar |
| **Tokens de OAuth** | Autorización de plataforma | Solo almacenamiento seguro | Revocable |
| **Archivos Idiomark** | Análisis generado | Controlado por el usuario | Gestionado por el usuario |

### Clasificación de los datos

```
┌─────────────────────────────────────────────────────────────┐
│                    DATA CLASSIFICATION                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  PUBLIC DATA         ← Tweets, issues, comments (public)    │
│       ↓                                                    │
│  DERIVED DATA        ← Personality metrics (aggregated)     │
│       ↓                                                    │
│  SENSITIVE DATA      ← OAuth tokens, credentials (protected)│
│       ↓                                                    │
│  PERSONAL DATA       ← User identity, preferences (private) │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Pautas de almacenamiento de datos

#### Datos de plataforma en crudo

**NO DEBEN** almacenarse de forma permanente. El contenido en crudo de las plataformas (tweets, issues, comentarios) debe:

1. Obtenerse y procesarse en memoria
2. Convertirse a formato normalizado inmediatamente
3. Descartarse tras la extracción de personalidad

```typescript
// MAL: almacenar datos de plataforma en crudo
const rawTweets = await fetchTweets()
await db.save('raw_tweets', rawTweets) // ❌ Viola la privacidad

// BIEN: procesar y descartar
const rawTweets = await fetchTweets()
const normalized = rawTweets.map(t => normalize(t))
const personality = await analyze(normalized)
// rawTweets es recogido por el recolector de basura ✅
```

#### Almacenamiento de archivos Idiomark

Los archivos Idiomark contienen **métricas de personalidad derivadas**, no contenido en crudo. Al almacenar archivos Idiomark:

1. Usa almacenamiento controlado por el usuario (sistema de archivos local, nube proporcionada por el usuario)
2. Implementa cifrado opcional para despliegues sensibles
3. Incluye la marca de tiempo en los metadatos para trazabilidad

```typescript
// Almacenamiento recomendado de archivos Idiomark
interface IdiomarkStorage {
  save(file: IdiomarkFile, options: {
    encrypt?: boolean,
    key?: string,
    location: 'local' | 'user-cloud'
  }): Promise<void>
}
```

### Política de retención

| Tipo de dato | Periodo de retención | Mecanismo de eliminación |
|-----------|------------------|--------------------|
| Contenido de plataforma en crudo | 0 segundos | Inmediato tras el procesamiento |
| Datos de sesión | 24 horas | Limpieza automática de sesión |
| Tokens de OAuth | Hasta la revocación | Revocación iniciada por el usuario |
| Archivos Idiomark | Indefinido | Eliminación controlada por el usuario |
| Resultados de jobs | 7 días | Limpieza automática |

---

## Seguridad de OAuth {#oauth-security}

### Flujo PKCE (recomendado)

Las implementaciones de Idiomark DEBEN usar **PKCE (Proof Key for Code Exchange)** para todos los flujos de OAuth 2.0 donde esté soportado.

#### Ejemplo de implementación

```typescript
// Generar code verifier y code challenge
async function generatePKCE() {
  // 1. Crear el code verifier (aleatorio criptográficamente)
  const codeVerifier = generateRandomString(43)

  // 2. Crear el code challenge (hash SHA-256)
  const encoder = new TextEncoder()
  const data = encoder.encode(codeVerifier)
  const digest = await crypto.subtle.digest('SHA-256', data)
  const codeChallenge = base64URLEncode(digest)

  return { codeVerifier, codeChallenge }
}

// Petición de autorización
const authUrl = `https://platform.com/oauth/authorize?` + new URLSearchParams({
  response_type: 'code',
  client_id: CLIENT_ID,
  redirect_uri: REDIRECT_URI,
  scope: 'tweet.read users.read',
  state: generateState(),
  code_challenge: codeChallenge,
  code_challenge_method: 'S256'
})
```

### Manejo de tokens

#### Almacenamiento seguro

Los tokens de OAuth DEBEN almacenarse de forma segura:

```typescript
// Configuración basada en variables de entorno
const oauthConfig = {
  clientId: process.env.PLATFORM_CLIENT_ID,
  clientSecret: process.env.PLATFORM_CLIENT_SECRET, // Solo en el servidor
  redirectUri: process.env.PLATFORM_REDIRECT_URI
}

// Almacenamiento de tokens (nunca exponerlo al cliente)
interface TokenStorage {
  getToken(userId: string): Promise<string | null>
  setToken(userId: string, token: string): Promise<void>
  deleteToken(userId: string): Promise<void>
}
```

#### Ciclo de vida de los tokens

```typescript
// Refresco de tokens con manejo de errores
async function refreshAccessToken(refreshToken: string) {
  try {
    const response = await fetch(tokenEndpoint, {
      method: 'POST',
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
        client_id: clientId,
        client_secret: clientSecret
      })
    })

    if (!response.ok) {
      // Revocar el token si el refresco falla
      await revokeToken(refreshToken)
      throw new Error('Token refresh failed')
    }

    return await response.json()
  } catch (error) {
    // Limpiar el almacenamiento local de tokens
    await tokenStorage.delete(userId)
    throw error
  }
}
```

### Limitaciones de scopes

Las implementaciones de Idiomark DEBEN solicitar los **scopes mínimos necesarios**:

| Plataforma | Scopes requeridos | Propósito |
|----------|-----------------|---------|
| Twitter | `tweet.read`, `users.read` | Leer tweets y perfil de usuario |
| GitHub | `read:user`, `repo` (solo estado) | Leer perfil de usuario y metadatos de repos |
| Reddit | `history`, `read` | Leer el historial de posts del usuario |

```typescript
// Configuración de scopes por plataforma
const SCOPE_LIMITS = {
  twitter: ['tweet.read', 'users.read', 'like.read'],
  github: ['read:user', 'read:org', 'public_repo'],
  reddit: ['history', 'read', 'subscribe']
}

function validateScopes(platform: string, scopes: string[]) {
  const allowed = SCOPE_LIMITS[platform]
  const invalid = scopes.filter(s => !allowed.includes(s))

  if (invalid.length > 0) {
    throw new Error(`Invalid scopes for ${platform}: ${invalid.join(', ')}`)
  }
}
```

### Seguridad del parámetro state

Usa siempre un parámetro state seguro e impredecible:

```typescript
// Generación de state criptográficamente segura
function generateState(): string {
  const array = new Uint8Array(16)
  crypto.getRandomValues(array)
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

// Almacenar el state en el servidor para verificación
interface StateStore {
  set(state: string, timestamp: number): void
  get(state: string): { timestamp: number } | null
  delete(state: string): void
}

// Verificar el state en el callback
async function handleCallback(code: string, state: string, redirectUri: string) {
  const stored = stateStore.get(state)

  if (!stored) {
    throw new Error('Invalid state parameter')
  }

  // Comprobar la antigüedad del state (rechazar tras 10 minutos)
  if (Date.now() - stored.timestamp > 10 * 60 * 1000) {
    stateStore.delete(state)
    throw new Error('State expired')
  }

  stateStore.delete(state)

  // Continuar con el intercambio de tokens...
}
```

---

## Seguridad de archivos {#file-security}

### Estructura del archivo Idiomark

El formato de archivo `.idiomark` está diseñado para ser **autocontenido** y **seguro**:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 1250,
      "timeframe": {
        "from": "2023-01-01T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": {},
    "patterns": {},
    "domains": [],
    "values": [],
    "knowledge": {}
  },
  "signature": "<hash>"
}
```

### Integridad de archivos

Los archivos Idiomark DEBERÍAN incluir una firma para la verificación de integridad:

```typescript
// Generación de la firma
import { createHash } from 'crypto'

function signIdiomarkFile(idiomarkData: IdiomarkFile): string {
  // Excluir el campo signature del hash
  const { signature, ...dataToSign } = idiomarkData

  // Ordenar las claves para un hash consistente
  const normalized = JSON.stringify(dataToSign, Object.keys(dataToSign).sort())

  // Crear el hash SHA-256
  return createHash('sha256').update(normalized).digest('hex')
}

// Verificación de la firma
function verifyIdiomarkFile(idiomarkData: IdiomarkFile): boolean {
  const { signature } = idiomarkData

  if (!signature) {
    return false // Los archivos sin firmar no son de confianza
  }

  const computed = signIdiomarkFile(idiomarkData)
  return computed === signature
}
```

### Manejo de datos sensibles

Los archivos Idiomark NO DEBERÍAN contener:

- **Contenido de plataforma en crudo** (tweets, posts y comentarios literales)
- **Credenciales privadas** (API keys, tokens)
- **Información de Identificación Personal** (PII) más allá de los metadatos necesarios
- **Contenido de terceros** (contenido de usuarios distintos de la entidad)

```typescript
// Saneamiento de contenido antes de generar el Idiomark
function sanitizeContent(content: NormalizedContent[]): SanitizedContent[] {
  return content.map(item => ({
    id: item.id,
    text: item.text,
    // Eliminar los datos de plataforma en crudo
    timestamp: item.timestamp,
    metrics: item.metrics,
    metadata: {
      language: item.metadata?.language,
      // Eliminar metadatos sensibles
      hashtags: item.metadata?.hashtags,
      mentions: item.metadata?.mentions
    }
  }))
}
```

### Cifrado de archivos (opcional)

Para despliegues sensibles, los archivos Idiomark pueden cifrarse:

```typescript
// Cifrado opcional AES-256-GCM
import { createCipheriv, createDecipheriv, randomBytes, scrypt } from 'crypto'

async function encryptIdiomarkFile(
  idiomarkData: IdiomarkFile,
  password: string
): Promise<{ data: Buffer; iv: Buffer; salt: Buffer }> {
  const salt = randomBytes(16)
  const iv = randomBytes(16)

  // Derivar la clave desde la contraseña
  const key = await scrypt(password, salt, 32) as Buffer

  // Cifrar los datos
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const plaintext = JSON.stringify(idiomarkData)
  const encrypted = Buffer.concat([
    cipher.update(plaintext, 'utf8'),
    cipher.final()
  ])
  const authTag = cipher.getAuthTag()

  return {
    data: Buffer.concat([encrypted, authTag]),
    iv,
    salt
  }
}
```

---

## Seguridad de la API {#api-security}

### Límites de peticiones

Todos los adaptadores de plataforma DEBEN respetar los límites de peticiones de las plataformas:

```typescript
// Límites de Twitter (300 peticiones cada 3 horas)
interface RateLimiter {
  requests: number
  maxRequests: number
  windowStart: number
  windowDuration: number
}

async function checkRateLimit(limiter: RateLimiter): Promise<void> {
  const now = Date.now()
  const windowElapsed = now - limiter.windowStart

  // Restablecer la ventana si ha expirado
  if (windowElapsed > limiter.windowDuration) {
    limiter.requests = 0
    limiter.windowStart = now
  }

  // Esperar si se alcanzó el límite
  if (limiter.requests >= limiter.maxRequests) {
    const waitTime = limiter.windowDuration - windowElapsed
    await sleep(waitTime)
    limiter.requests = 0
    limiter.windowStart = Date.now()
  }

  limiter.requests++
}
```

#### Límites específicos por plataforma

| Plataforma | Límite de peticiones | Implementación |
|----------|-----------|----------------|
| Twitter | 300 req / 3 h | Ventana deslizante |
| GitHub | 5000 req / h | Basado en cabeceras |
| Reddit | 60 req / min | Ventana fija |

### Validación de entradas

Todas las entradas de la API DEBEN validarse:

```typescript
// Validación de plataformas
const SUPPORTED_PLATFORMS = ['twitter', 'github', 'reddit'] as const

function validatePlatforms(platforms: string[]): ValidationResult {
  if (!platforms || platforms.length === 0) {
    return { valid: false, error: 'At least one platform required' }
  }

  const invalid = platforms.filter(p => !SUPPORTED_PLATFORMS.includes(p as any))
  if (invalid.length > 0) {
    return { valid: false, error: `Invalid platforms: ${invalid.join(', ')}` }
  }

  return { valid: true }
}

// Validación del tamaño de muestra
function validateSampleSize(size: number): ValidationResult {
  if (size < 10) return { valid: false, error: 'Minimum 10 items required' }
  if (size > 10000) return { valid: false, error: 'Maximum 10000 items allowed' }
  return { valid: true }
}

// Validación de nombres de archivo
function validateFilename(filename: string): ValidationResult {
  if (!filename || filename.length === 0 || filename.length > 255) {
    return { valid: false, error: 'Filename must be 1-255 characters' }
  }

  // Prevenir path traversal
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    return { valid: false, error: 'Invalid filename characters' }
  }

  // Prevenir extensiones ejecutables
  if (/\.(exe|sh|bat|cmd|ps1)$/i.test(filename)) {
    return { valid: false, error: 'Executable files not allowed' }
  }

  return { valid: true }
}
```

### Autenticación

Para despliegues en producción, implementa autenticación de API:

```typescript
// Middleware de autenticación por API key
interface APIKey {
  key: string
  userId: string
  rateLimit: number
  scopes: string[]
}

async function authenticateAPI(request: Request): Promise<APIKey | null> {
  const apiKey = request.headers.get('X-API-Key')

  if (!apiKey) {
    return null
  }

  // Buscar la clave en la base de datos
  const key = await db.apiKeys.findUnique({ where: { key: apiKey } })

  if (!key || key.revoked) {
    return null
  }

  // Comprobar el límite de peticiones
  const usage = await db.apiUsage.count({
    where: { apiKeyId: key.id, timestamp: { gte: Date.now() - 3600000 } }
  })

  if (usage >= key.rateLimit) {
    throw new Error('Rate limit exceeded')
  }

  return key
}
```

### Manejo de errores

Nunca expongas información sensible en los mensajes de error:

```typescript
// MAL: exponer detalles internos
return NextResponse.json({
  error: 'Database connection failed: Connection refused at localhost:5432'
}, { status: 500 })

// BIEN: mensaje de error genérico
return NextResponse.json({
  error: 'Internal server error',
  code: 'INTERNAL_ERROR'
}, { status: 500 })

// Para desarrollo, usa logging detallado en el servidor
console.error('Database error:', {
  message: error.message,
  stack: error.stack,
  timestamp: new Date().toISOString()
})
```

---

## Buenas prácticas de privacidad {#privacy-best-practices}

### Consentimiento del usuario

DEBE obtenerse consentimiento explícito antes de la extracción de datos:

```typescript
interface ConsentRecord {
  userId: string
  platforms: string[]
  timestamp: number
  ipAddress: string
  userAgent: string
}

// Seguimiento del consentimiento
async function recordConsent(
  userId: string,
  platforms: string[],
  request: Request
): Promise<void> {
  const consent: ConsentRecord = {
    userId,
    platforms,
    timestamp: Date.now(),
    ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
    userAgent: request.headers.get('user-agent') || 'unknown'
  }

  await db.consents.create({ data: consent })
}

// Verificación del consentimiento
async function checkConsent(userId: string, platform: string): Promise<boolean> {
  const consent = await db.consents.findFirst({
    where: {
      userId,
      platforms: { has: platform }
    }
  })

  return !!consent
}
```

### Derecho a la eliminación

Los usuarios DEBEN poder eliminar sus datos:

```typescript
// Cumplimiento de GDPR/CCPA
async function deleteUserData(userId: string): Promise<void> {
  // Eliminar los archivos Idiomark
  await db.idiomarkFiles.deleteMany({ where: { userId } })

  // Eliminar los registros de consentimiento
  await db.consents.deleteMany({ where: { userId } })

  // Eliminar los tokens de OAuth
  await db.oauthTokens.deleteMany({ where: { userId } })

  // Eliminar el historial de jobs
  await db.extractionJobs.deleteMany({ where: { userId } })

  // Registrar la eliminación para auditoría
  await db.auditLog.create({
    data: {
      action: 'DELETE_USER_DATA',
      userId,
      timestamp: Date.now(),
      reason: 'User request'
    }
  })
}
```

### Portabilidad de datos

Los usuarios DEBEN poder exportar sus datos:

```typescript
// Funcionalidad de exportación de datos
async function exportUserData(userId: string): Promise<DataExport> {
  const [idiomarkFiles, consents, jobs] = await Promise.all([
    db.idiomarkFiles.findMany({ where: { userId } }),
    db.consents.findMany({ where: { userId } }),
    db.extractionJobs.findMany({ where: { userId } })
  ])

  return {
    format: 'idiomark-export',
    version: '1.0',
    exportedAt: new Date().toISOString(),
    data: {
      idiomarkFiles,
      consents,
      jobs
    }
  }
}
```

### Análisis que preserva la privacidad

Usa agregación y anonimización:

```typescript
// Métricas anonimizadas
interface AnonymizedMetrics {
  sampleSize: number
  timeframe: { from: string; to: string }
  platform: string
  // Sin identificadores de usuario
}

// Privacidad diferencial para métricas
function addNoise(value: number, epsilon: number = 0.1): number {
  // Añadir ruido de Laplace para privacidad diferencial
  const scale = 1 / epsilon
  const u = Math.random() - 0.5
  return value + -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u))
}
```

---

## Lista de verificación de auditoría de seguridad {#security-audit-checklist}

### Revisión de implementación

- [ ] OAuth 2.0 con PKCE implementado
- [ ] Validación del parámetro state
- [ ] El almacenamiento de tokens es seguro (nunca expuesto al cliente)
- [ ] Límites de peticiones implementados por plataforma
- [ ] Validación de entradas en todos los endpoints de la API
- [ ] Codificación de salidas para prevenir XSS
- [ ] Prevención de inyección SQL (consultas parametrizadas)
- [ ] Protección CSRF para operaciones que cambian estado

### Protección de datos

- [ ] Los datos de plataforma en crudo no se almacenan permanentemente
- [ ] Los archivos Idiomark no contienen contenido en crudo
- [ ] Consentimiento del usuario obtenido antes de la extracción
- [ ] Derecho a la eliminación implementado
- [ ] Funcionalidad de exportación de datos disponible
- [ ] Opciones de cifrado disponibles para despliegues sensibles
- [ ] Logging de auditoría para eventos de seguridad

### Seguridad de la API

- [ ] Autenticación por API key para producción
- [ ] Límites de peticiones por API key
- [ ] Límites de tamaño de petición
- [ ] Configuraciones de timeout
- [ ] Los mensajes de error no exponen detalles internos
- [ ] Cabeceras de seguridad (CORS, CSP, etc.)
- [ ] Solo HTTPS en producción

### Adaptadores de plataforma

- [ ] Scopes mínimos solicitados
- [ ] Límites de peticiones de las plataformas respetados
- [ ] Refresco de tokens implementado
- [ ] Manejo de errores para fallos de la API
- [ ] Soporte de paginación para conjuntos de datos grandes
- [ ] Manejo de timeouts para peticiones de red

### Cumplimiento

- [ ] Cumplimiento de GDPR (usuarios de la UE)
- [ ] Cumplimiento de CCPA (usuarios de California)
- [ ] Política de privacidad publicada
- [ ] Términos de servicio publicados
- [ ] Política de cookies (si aplica)
- [ ] Acuerdo de tratamiento de datos disponible

---

## Reporte de vulnerabilidades {#vulnerability-reporting}

### Divulgación responsable

Si descubres una vulnerabilidad de seguridad, repórtala de forma responsable.

### Proceso de reporte

1. **Email**: Envía los detalles a `security@idiomark.org`
2. **Incluye**: Descripción, pasos para reproducirlo, evaluación del impacto
3. **Cronograma**: Aspiramos a responder en 48 horas
4. **Divulgación**: Divulgación coordinada tras desplegar la corrección

### Política de seguridad

- Investigamos todas las vulnerabilidades reportadas
- Acreditamos a los investigadores en nuestros avisos de seguridad
- Trabajamos con los investigadores para entender y arreglar los problemas
- Mantenemos la confidencialidad durante el proceso de corrección

### Bug bounty

Actualmente no tenemos un programa formal de bug bounty. Sin embargo, reconocemos la divulgación responsable y podemos ofrecer recompensas por vulnerabilidades críticas a nuestra discreción.

### Avisos de seguridad

Los avisos de seguridad anteriores se publicarán en:
```
https://github.com/idiomark/security-advisories
```

---

## Recursos adicionales

### Documentación relacionada

- [Especificación de Idiomark](./spec.md) - Especificación completa del protocolo
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [PKCE RFC 7636](https://datatracker.ietf.org/doc/html/rfc7636)

### Estándares de seguridad

- **OWASP Top 10**: Riesgos de seguridad de aplicaciones web
- **OWASP ASVS**: Estándar de verificación de seguridad de aplicaciones
- **GDPR**: Reglamento General de Protección de Datos
- **CCPA**: California Consumer Privacy Act

### Contacto

Para preguntas o preocupaciones de seguridad:
- Email: `security@idiomark.org`
- Clave PGP: Disponible en el keyserver

---

**Copyright (C) 2026 Idiomark contributors. Licensed under BUSL 1.1.**
