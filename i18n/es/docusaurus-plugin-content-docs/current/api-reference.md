# Idiomark - Referencia de la API

Documentación completa de la API para todos los servicios de Idiomark.

## Tabla de contenidos

1. [API de almacenamiento](#storage-api)
2. [API de sync por WebSocket](#sync-websocket-api)
3. [API de identidad](#identity-api)
4. [API de equipos](#teams-api)
5. [API de inferencia](#inference-api)

---

## API de almacenamiento {#storage-api}

Endpoints de almacenamiento en la nube para archivos Idiomark.

### URL base

```
https://api.idiomark.org/storage
```

### Autenticación

Todas las peticiones requieren una API key en la cabecera Authorization:

```
Authorization: Bearer YOUR_API_KEY
```

### Endpoints

#### Listar archivos

```http
GET /api/storage/files
```

**Parámetros de consulta:**

| Parámetro | Tipo | Por defecto | Descripción |
|-----------|------|---------|-------------|
| limit | integer | 100 | Número máximo de archivos a devolver |
| offset | integer | 0 | Número de archivos a saltar |
| sortBy | string | created | Campo de ordenación (created, updated, name) |
| order | string | desc | Sentido de ordenación (asc, desc) |

**Respuesta:**

```json
{
  "files": [
    {
      "idiomark": "1.0.0",
      "id": "uuid-v4",
      "created": "2024-01-01T00:00:00Z",
      "updated": "2024-01-01T00:00:00Z",
      "metadata": { ... },
      "personality": { ... }
    }
  ],
  "total": 100,
  "limit": 100,
  "offset": 0
}
```

#### Obtener archivo

```http
GET /api/storage/files/:id
```

**Respuesta:**

```json
{
  "idiomark": "1.0.0",
  "id": "uuid-v4",
  "created": "2024-01-01T00:00:00Z",
  "updated": "2024-01-01T00:00:00Z",
  "metadata": { ... },
  "personality": { ... },
  "signature": "..."
}
```

#### Crear archivo

```http
POST /api/storage/files
```

**Cuerpo de la petición:**

```json
{
  "idiomark": "1.0.0",
  "id": "uuid-v4",
  "created": "2024-01-01T00:00:00Z",
  "updated": "2024-01-01T00:00:00Z",
  "metadata": { ... },
  "personality": { ... }
}
```

**Respuesta:**

```json
{
  "id": "uuid-v4",
  "version": "1",
  "etag": "abc123...",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### Actualizar archivo

```http
PUT /api/storage/files/:id
```

**Cuerpo de la petición:** Igual que Crear archivo

**Respuesta:** Igual que Crear archivo

#### Eliminar archivo

```http
DELETE /api/storage/files/:id
```

**Respuesta:**

```json
{
  "success": true
}
```

#### Comprobar existencia

```http
HEAD /api/storage/files/:id
```

**Respuesta:**
- `200 OK` - El archivo existe
- `404 Not Found` - El archivo no existe

#### Lanzar sync

```http
POST /api/storage/sync
```

**Cuerpo de la petición:**

```json
{
  "fileId": "uuid-v4"
}
```

**Respuesta:**

```json
{
  "success": true,
  "syncedAt": "2024-01-01T00:00:00Z"
}
```

#### Health check

```http
GET /api/storage/health
```

**Respuesta:**

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00Z",
  "storage": {
    "type": "s3",
    "bucket": "idiomark-files",
    "region": "us-east-1"
  }
}
```

---

## API de sync por WebSocket {#sync-websocket-api}

Sincronización en tiempo real usando WebSockets.

### URL del servidor

```
wss://api.idiomark.org/sync
```

### Autenticación

Conéctate con el token en la URL o como primer mensaje:

```
wss://api.idiomark.org/sync?token=YOUR_TOKEN
```

### Mensajes Cliente → Servidor

#### Subscribe

```json
{
  "type": "subscribe",
  "channel": "idiomark:file-id",
  "timestamp": 1234567890
}
```

#### Unsubscribe

```json
{
  "type": "unsubscribe",
  "channel": "idiomark:file-id",
  "timestamp": 1234567890
}
```

#### Solicitar sync (pull)

```json
{
  "type": "sync:pull",
  "since": 1234567890,
  "timestamp": 1234567890
}
```

#### Actualizar presencia

```json
{
  "type": "presence:update",
  "status": "online",
  "data": {
    "typing": true
  },
  "timestamp": 1234567890
}
```

#### Ping

```json
{
  "type": "ping",
  "timestamp": 1234567890
}
```

### Mensajes Servidor → Cliente

#### Archivo creado

```json
{
  "type": "file:created",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### Archivo actualizado

```json
{
  "type": "file:updated",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### Archivo eliminado

```json
{
  "type": "file:deleted",
  "fileId": "uuid-v4",
  "timestamp": 1234567890
}
```

#### Sync iniciado

```json
{
  "type": "sync:started",
  "files": 5,
  "timestamp": 1234567890
}
```

#### Sync completado

```json
{
  "type": "sync:completed",
  "files": 5,
  "errors": 0,
  "timestamp": 1234567890
}
```

#### Conflicto de sync

```json
{
  "type": "sync:conflict",
  "fileId": "uuid-v4",
  "localVersion": "2",
  "remoteVersion": "3",
  "timestamp": 1234567890
}
```

#### Presencia online

```json
{
  "type": "presence:online",
  "userId": "user-id",
  "device": "browser",
  "timestamp": 1234567890
}
```

#### Presencia offline

```json
{
  "type": "presence:offline",
  "userId": "user-id",
  "timestamp": 1234567890
}
```

#### Presencia escribiendo

```json
{
  "type": "presence:typing",
  "userId": "user-id",
  "isTyping": true,
  "timestamp": 1234567890
}
```

#### Pong

```json
{
  "type": "pong",
  "timestamp": 1234567890
}
```

#### Error

```json
{
  "type": "error",
  "message": "Error description",
  "code": 4000,
  "timestamp": 1234567890
}
```

### Canales

| Patrón | Descripción | Ejemplo |
|---------|-------------|---------|
| `idiomark:{fileId}` | Actualizaciones de un archivo específico | `idiomark:abc-123-def` |
| `user:{userId}` | Todos los archivos del usuario | `user:user-123` |
| `presence:{userId}` | Presencia del usuario | `presence:user-123` |

---

## API de identidad {#identity-api}

Verificación de identidad con pruebas de conocimiento cero.

### URL base

```
https://api.idiomark.org/identity
```

### Endpoints

#### Generar par de claves

```http
POST /api/identity/generate
```

**Cuerpo de la petición:**

```json
{
  "type": "ed25519"
}
```

**Respuesta:**

```json
{
  "did": "did:idiomark:abc123...",
  "publicKey": "base64-public-key",
  "keyId": "abc123",
  "keyType": "ed25519",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

#### Emitir claim

```http
POST /api/identity/issue
```

**Cuerpo de la petición:**

```json
{
  "subject": "did:idiomark:user-id",
  "type": "platform:ownership",
  "data": {
    "platform": "twitter",
    "username": "@user",
    "userId": "123456",
    "profileUrl": "https://twitter.com/user"
  },
  "expiresAt": "2024-12-31T23:59:59Z"
}
```

**Respuesta:**

```json
{
  "claim": { /* IdentityClaim */ },
  "id": "claim-id",
  "type": "platform:ownership",
  "subject": "did:idiomark:user-id",
  "issuer": "did:idiomark:issuer-id",
  "issuedAt": "2024-01-01T00:00:00Z",
  "expiresAt": "2024-12-31T23:59:59Z"
}
```

#### Revocar claim

```http
DELETE /api/identity/claims/:id
```

**Cuerpo de la petición:**

```json
{
  "reason": "No longer valid"
}
```

**Respuesta:**

```json
{
  "success": true,
  "claim": { /* revoked claim */ }
}
```

#### Obtener claims

```http
GET /api/identity/claims?subject=:subject
```

**Respuesta:**

```json
{
  "subject": "did:idiomark:user-id",
  "claims": [ /* IdentityClaim[] */ ],
  "count": 5
}
```

#### Verificar claim

```http
POST /api/identity/verify
```

**Cuerpo de la petición:**

```json
{
  "claimId": "claim-id"
}
```

**Respuesta:**

```json
{
  "claimId": "claim-id",
  "valid": true,
  "trustLevel": "high",
  "verifiedAt": "2024-01-01T00:00:00Z",
  "verifier": "idiomark-identity-verifier",
  "metadata": {
    "checks": ["revocation_check", "proof_verification", ...],
    "proofValid": true,
    "signatureValid": true,
    "notExpired": true,
    "notRevoked": true
  }
}
```

#### Obtener puntuación de confianza

```http
GET /api/identity/trust/:subject
```

**Respuesta:**

```json
{
  "subject": "did:idiomark:user-id",
  "score": 85,
  "level": "high",
  "breakdown": {
    "platformScore": 80,
    "ageScore": 60,
    "claimScore": 40,
    "proofScore": 90,
    "peerScore": 50
  },
  "calculatedAt": "2024-01-01T00:00:00Z"
}
```

#### Generar prueba ZK

```http
POST /api/identity/prove
```

**Cuerpo de la petición:**

```json
{
  "type": "ownership",
  "publicInputs": {
    "username": "@user"
  },
  "privateInputs": {
    "privateKey": "..."
  },
  "verifier": "did:idiomark:verifier-id"
}
```

**Respuesta:**

```json
{
  "proof": { /* ZeroKnowledgeProof */ },
  "type": "ownership",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

---

## API de equipos {#teams-api}

Colaboración en equipo y control de acceso.

### URL base

```
https://api.idiomark.org/teams
```

### Endpoints

#### Listar equipos

```http
GET /api/teams
```

**Respuesta:**

```json
{
  "teams": [ /* Team[] */ ],
  "count": 5
}
```

#### Crear equipo

```http
POST /api/teams
```

**Cuerpo de la petición:**

```json
{
  "name": "My Team",
  "description": "Team for AI personalities",
  "slug": "my-team",
  "tier": "pro"
}
```

**Respuesta:** Objeto Team

#### Obtener equipo

```http
GET /api/teams/:slug
```

**Respuesta:** Objeto Team

#### Actualizar equipo

```http
PUT /api/teams/:slug
```

**Cuerpo de la petición:**

```json
{
  "name": "Updated Team Name",
  "description": "New description"
}
```

**Respuesta:** Objeto Team actualizado

#### Eliminar equipo

```http
DELETE /api/teams/:slug
```

**Respuesta:**

```json
{
  "success": true
}
```

#### Listar miembros

```http
GET /api/teams/:slug/members
```

**Parámetros de consulta:**

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| status | string | Filtrar por estado (active, pending, etc.) |
| roleId | string | Filtrar por rol |
| limit | integer | Máximo de resultados |
| offset | integer | Offset para paginación |

**Respuesta:**

```json
{
  "members": [ /* TeamMember[] */ ],
  "count": 10
}
```

#### Añadir miembro

```http
POST /api/teams/:slug/members
```

**Cuerpo de la petición:**

```json
{
  "userId": "user-id",
  "roles": ["member"],
  "email": "user@example.com",
  "displayName": "User Name"
}
```

**Respuesta:** Objeto TeamMember

#### Quitar miembro

```http
DELETE /api/teams/:slug/members/:memberId
```

**Respuesta:**

```json
{
  "success": true
}
```

#### Actualizar roles de un miembro

```http
PUT /api/teams/:slug/members/:memberId/roles
```

**Cuerpo de la petición:**

```json
{
  "roles": ["admin", "member"]
}
```

**Respuesta:** Objeto TeamMember actualizado

#### Listar recursos

```http
GET /api/teams/:slug/resources
```

**Parámetros de consulta:**

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| type | string | Filtrar por tipo de recurso |
| scope | string | Filtrar por alcance |
| limit | integer | Máximo de resultados |
| offset | integer | Offset para paginación |

**Respuesta:**

```json
{
  "resources": [ /* SharedResource[] */ ],
  "count": 25
}
```

#### Compartir recurso

```http
POST /api/teams/:slug/resources
```

**Cuerpo de la petición:**

```json
{
  "type": "idiomark:files",
  "resourceId": "file-id",
  "name": "My Personality",
  "scope": "roles",
  "allowedRoles": ["admin", "member"],
  "description": "Shared personality"
}
```

**Respuesta:** Objeto SharedResource

#### Dejar de compartir recurso

```http
DELETE /api/teams/:slug/resources/:resourceId
```

**Respuesta:**

```json
{
  "success": true
}
```

#### Listar invitaciones

```http
GET /api/teams/:slug/invitations
```

**Respuesta:**

```json
{
  "invitations": [ /* Invitation[] */ ],
  "count": 3
}
```

#### Crear invitación

```http
POST /api/teams/:slug/invitations
```

**Cuerpo de la petición:**

```json
{
  "email": "user@example.com",
  "roles": ["member"],
  "message": "Join our team!",
  "expiresInSeconds": 604800
}
```

**Respuesta:** Objeto Invitation con token

#### Aceptar invitación

```http
POST /api/invitations/:token/accept
```

**Respuesta:**

```json
{
  "team": {
    "id": "team-id",
    "name": "Team Name",
    "slug": "team-slug"
  },
  "member": { /* TeamMember */ }
}
```

#### Rechazar invitación

```http
POST /api/invitations/:token/decline
```

**Respuesta:**

```json
{
  "success": true
}
```

#### Revocar invitación

```http
DELETE /api/teams/:slug/invitations/:invitationId
```

**Respuesta:**

```json
{
  "success": true
}
```

#### Comprobar permiso

```http
POST /api/teams/:slug/permissions/check
```

**Cuerpo de la petición:**

```json
{
  "userId": "user-id",
  "resource": "idiomark:files",
  "action": "read",
  "resourceId": "file-id"
}
```

**Respuesta:**

```json
{
  "result": "allowed",
  "matchedPermissions": [ /* Permission[] */ ],
  "userRoles": ["member"],
  "error": null
}
```

---

## API de inferencia {#inference-api}

Genera respuestas potenciadas por personalidad.

### URL base

```
https://api.idiomark.org/inference
```

### Endpoints

#### Generar respuesta

```http
POST /api/inference/generate
```

**Cuerpo de la petición:**

```json
{
  "message": "Hello! How are you today?",
  "personalityId": "file-id",
  "context": [
    {
      "role": "user",
      "content": "Hi there!",
      "timestamp": 1234567890
    }
  ],
  "options": {
    "temperature": 0.7,
    "maxTokens": 500
  }
}
```

**Respuesta:**

```json
{
  "response": "Hello! I'm doing well, thanks for asking!",
  "personalityId": "file-id",
  "model": "claude-3-opus",
  "tokensUsed": 45,
  "timestamp": "2024-01-01T00:00:00Z"
}
```

#### Respuesta en streaming

```http
POST /api/inference/stream
```

**Cuerpo de la petición:** Igual que Generar respuesta

**Respuesta:** Stream de eventos enviados por el servidor (SSE)

```
data: {"delta": "Hello", "done": false, "personalityId": "file-id"}
data: {"delta": "!", "done": false, "personalityId": "file-id"}
data: {"delta": "", "done": true, "personalityId": "file-id"}
```

---

## Códigos de error

| Código | Descripción |
|------|-------------|
| 4000 | Petición inválida |
| 4001 | Fallo de autenticación |
| 4002 | No autorizado |
| 4003 | Límite de peticiones alcanzado |
| 4004 | No encontrado |
| 4005 | Error de validación |
| 5000 | Error interno del servidor |
| 5001 | Servicio no disponible |

---

## Límites de peticiones

| Tier | Peticiones/Minuto | Ráfaga |
|------|-----------------|-------|
| Free | 60 | 10 |
| Pro | 600 | 100 |
| Enterprise | 6000 | 1000 |

Las cabeceras de límite de peticiones se incluyen en las respuestas:

```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1234567890
```
