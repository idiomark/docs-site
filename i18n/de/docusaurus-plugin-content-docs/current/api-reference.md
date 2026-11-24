# Idiomark – API-Referenz

Vollständige API-Dokumentation für alle Idiomark-Dienste.

## Inhaltsverzeichnis

1. [Storage-API](#storage-api)
2. [Sync-WebSocket-API](#sync-websocket-api)
3. [Identity-API](#identity-api)
4. [Teams-API](#teams-api)
5. [Inference-API](#inference-api)

---

## Storage-API {#storage-api}

Cloud-Storage-Endpunkte für Idiomark-Dateien.

### Basis-URL

```
https://api.idiomark.org/storage
```

### Authentifizierung

Alle Anfragen erfordern einen API-Key im Authorization-Header:

```
Authorization: Bearer YOUR_API_KEY
```

### Endpunkte

#### Dateien auflisten

```http
GET /api/storage/files
```

**Query-Parameter:**

| Parameter | Typ | Standard | Beschreibung |
|-----------|------|---------|-------------|
| limit | integer | 100 | Maximale Anzahl zurückgegebener Dateien |
| offset | integer | 0 | Anzahl zu überspringender Dateien |
| sortBy | string | created | Sortierfeld (created, updated, name) |
| order | string | desc | Sortierrichtung (asc, desc) |

**Antwort:**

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

#### Datei abrufen

```http
GET /api/storage/files/:id
```

**Antwort:**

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

#### Datei erstellen

```http
POST /api/storage/files
```

**Request-Body:**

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

**Antwort:**

```json
{
  "id": "uuid-v4",
  "version": "1",
  "etag": "abc123...",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### Datei aktualisieren

```http
PUT /api/storage/files/:id
```

**Request-Body:** Wie bei „Datei erstellen"

**Antwort:** Wie bei „Datei erstellen"

#### Datei löschen

```http
DELETE /api/storage/files/:id
```

**Antwort:**

```json
{
  "success": true
}
```

#### Existenz prüfen

```http
HEAD /api/storage/files/:id
```

**Antwort:**
- `200 OK` - Datei existiert
- `404 Not Found` - Datei existiert nicht

#### Sync auslösen

```http
POST /api/storage/sync
```

**Request-Body:**

```json
{
  "fileId": "uuid-v4"
}
```

**Antwort:**

```json
{
  "success": true,
  "syncedAt": "2024-01-01T00:00:00Z"
}
```

#### Health Check

```http
GET /api/storage/health
```

**Antwort:**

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

## Sync-WebSocket-API {#sync-websocket-api}

Echtzeit-Synchronisation über WebSockets.

### Server-URL

```
wss://api.idiomark.org/sync
```

### Authentifizierung

Verbinde mit Token in der URL oder als erste Nachricht:

```
wss://api.idiomark.org/sync?token=YOUR_TOKEN
```

### Client → Server-Nachrichten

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

#### Sync anfordern (Pull)

```json
{
  "type": "sync:pull",
  "since": 1234567890,
  "timestamp": 1234567890
}
```

#### Presence aktualisieren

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

### Server → Client-Nachrichten

#### Datei erstellt

```json
{
  "type": "file:created",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### Datei aktualisiert

```json
{
  "type": "file:updated",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### Datei gelöscht

```json
{
  "type": "file:deleted",
  "fileId": "uuid-v4",
  "timestamp": 1234567890
}
```

#### Sync gestartet

```json
{
  "type": "sync:started",
  "files": 5,
  "timestamp": 1234567890
}
```

#### Sync abgeschlossen

```json
{
  "type": "sync:completed",
  "files": 5,
  "errors": 0,
  "timestamp": 1234567890
}
```

#### Sync-Konflikt

```json
{
  "type": "sync:conflict",
  "fileId": "uuid-v4",
  "localVersion": "2",
  "remoteVersion": "3",
  "timestamp": 1234567890
}
```

#### Presence Online

```json
{
  "type": "presence:online",
  "userId": "user-id",
  "device": "browser",
  "timestamp": 1234567890
}
```

#### Presence Offline

```json
{
  "type": "presence:offline",
  "userId": "user-id",
  "timestamp": 1234567890
}
```

#### Presence Tippen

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

#### Fehler

```json
{
  "type": "error",
  "message": "Error description",
  "code": 4000,
  "timestamp": 1234567890
}
```

### Kanäle

| Muster | Beschreibung | Beispiel |
|---------|-------------|---------|
| `idiomark:{fileId}` | Updates für eine bestimmte Datei | `idiomark:abc-123-def` |
| `user:{userId}` | Alle Dateien des Nutzers | `user:user-123` |
| `presence:{userId}` | Nutzer-Präsenz | `presence:user-123` |

---

## Identity-API {#identity-api}

Identitätsverifizierung mit Zero-Knowledge-Proofs.

### Basis-URL

```
https://api.idiomark.org/identity
```

### Endpunkte

#### Schlüsselpaar generieren

```http
POST /api/identity/generate
```

**Request-Body:**

```json
{
  "type": "ed25519"
}
```

**Antwort:**

```json
{
  "did": "did:idiomark:abc123...",
  "publicKey": "base64-public-key",
  "keyId": "abc123",
  "keyType": "ed25519",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

#### Claim ausstellen

```http
POST /api/identity/issue
```

**Request-Body:**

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

**Antwort:**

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

#### Claim widerrufen

```http
DELETE /api/identity/claims/:id
```

**Request-Body:**

```json
{
  "reason": "No longer valid"
}
```

**Antwort:**

```json
{
  "success": true,
  "claim": { /* revoked claim */ }
}
```

#### Claims abrufen

```http
GET /api/identity/claims?subject=:subject
```

**Antwort:**

```json
{
  "subject": "did:idiomark:user-id",
  "claims": [ /* IdentityClaim[] */ ],
  "count": 5
}
```

#### Claim verifizieren

```http
POST /api/identity/verify
```

**Request-Body:**

```json
{
  "claimId": "claim-id"
}
```

**Antwort:**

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

#### Trust Score abrufen

```http
GET /api/identity/trust/:subject
```

**Antwort:**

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

#### ZK-Proof generieren

```http
POST /api/identity/prove
```

**Request-Body:**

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

**Antwort:**

```json
{
  "proof": { /* ZeroKnowledgeProof */ },
  "type": "ownership",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

---

## Teams-API {#teams-api}

Team-Zusammenarbeit und Zugriffskontrolle.

### Basis-URL

```
https://api.idiomark.org/teams
```

### Endpunkte

#### Teams auflisten

```http
GET /api/teams
```

**Antwort:**

```json
{
  "teams": [ /* Team[] */ ],
  "count": 5
}
```

#### Team erstellen

```http
POST /api/teams
```

**Request-Body:**

```json
{
  "name": "My Team",
  "description": "Team for AI personalities",
  "slug": "my-team",
  "tier": "pro"
}
```

**Antwort:** Team-Objekt

#### Team abrufen

```http
GET /api/teams/:slug
```

**Antwort:** Team-Objekt

#### Team aktualisieren

```http
PUT /api/teams/:slug
```

**Request-Body:**

```json
{
  "name": "Updated Team Name",
  "description": "New description"
}
```

**Antwort:** Aktualisiertes Team-Objekt

#### Team löschen

```http
DELETE /api/teams/:slug
```

**Antwort:**

```json
{
  "success": true
}
```

#### Mitglieder auflisten

```http
GET /api/teams/:slug/members
```

**Query-Parameter:**

| Parameter | Typ | Beschreibung |
|-----------|------|-------------|
| status | string | Nach Status filtern (active, pending usw.) |
| roleId | string | Nach Rolle filtern |
| limit | integer | Max. Ergebnisse |
| offset | integer | Offset für Pagination |

**Antwort:**

```json
{
  "members": [ /* TeamMember[] */ ],
  "count": 10
}
```

#### Mitglied hinzufügen

```http
POST /api/teams/:slug/members
```

**Request-Body:**

```json
{
  "userId": "user-id",
  "roles": ["member"],
  "email": "user@example.com",
  "displayName": "User Name"
}
```

**Antwort:** TeamMember-Objekt

#### Mitglied entfernen

```http
DELETE /api/teams/:slug/members/:memberId
```

**Antwort:**

```json
{
  "success": true
}
```

#### Mitgliederrollen aktualisieren

```http
PUT /api/teams/:slug/members/:memberId/roles
```

**Request-Body:**

```json
{
  "roles": ["admin", "member"]
}
```

**Antwort:** Aktualisiertes TeamMember-Objekt

#### Ressourcen auflisten

```http
GET /api/teams/:slug/resources
```

**Query-Parameter:**

| Parameter | Typ | Beschreibung |
|-----------|------|-------------|
| type | string | Nach Ressourcentyp filtern |
| scope | string | Nach Scope filtern |
| limit | integer | Max. Ergebnisse |
| offset | integer | Offset für Pagination |

**Antwort:**

```json
{
  "resources": [ /* SharedResource[] */ ],
  "count": 25
}
```

#### Ressource teilen

```http
POST /api/teams/:slug/resources
```

**Request-Body:**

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

**Antwort:** SharedResource-Objekt

#### Freigabe einer Ressource aufheben

```http
DELETE /api/teams/:slug/resources/:resourceId
```

**Antwort:**

```json
{
  "success": true
}
```

#### Einladungen auflisten

```http
GET /api/teams/:slug/invitations
```

**Antwort:**

```json
{
  "invitations": [ /* Invitation[] */ ],
  "count": 3
}
```

#### Einladung erstellen

```http
POST /api/teams/:slug/invitations
```

**Request-Body:**

```json
{
  "email": "user@example.com",
  "roles": ["member"],
  "message": "Join our team!",
  "expiresInSeconds": 604800
}
```

**Antwort:** Einladungsobjekt mit Token

#### Einladung annehmen

```http
POST /api/invitations/:token/accept
```

**Antwort:**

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

#### Einladung ablehnen

```http
POST /api/invitations/:token/decline
```

**Antwort:**

```json
{
  "success": true
}
```

#### Einladung widerrufen

```http
DELETE /api/teams/:slug/invitations/:invitationId
```

**Antwort:**

```json
{
  "success": true
}
```

#### Berechtigung prüfen

```http
POST /api/teams/:slug/permissions/check
```

**Request-Body:**

```json
{
  "userId": "user-id",
  "resource": "idiomark:files",
  "action": "read",
  "resourceId": "file-id"
}
```

**Antwort:**

```json
{
  "result": "allowed",
  "matchedPermissions": [ /* Permission[] */ ],
  "userRoles": ["member"],
  "error": null
}
```

---

## Inference-API {#inference-api}

Persönlichkeitsgestützte Antworten generieren.

### Basis-URL

```
https://api.idiomark.org/inference
```

### Endpunkte

#### Antwort generieren

```http
POST /api/inference/generate
```

**Request-Body:**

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

**Antwort:**

```json
{
  "response": "Hello! I'm doing well, thanks for asking!",
  "personalityId": "file-id",
  "model": "claude-3-opus",
  "tokensUsed": 45,
  "timestamp": "2024-01-01T00:00:00Z"
}
```

#### Antwort streamen

```http
POST /api/inference/stream
```

**Request-Body:** Wie bei „Antwort generieren"

**Antwort:** Server-Sent-Events-(SSE)-Stream

```
data: {"delta": "Hello", "done": false, "personalityId": "file-id"}
data: {"delta": "!", "done": false, "personalityId": "file-id"}
data: {"delta": "", "done": true, "personalityId": "file-id"}
```

---

## Fehlercodes

| Code | Beschreibung |
|------|-------------|
| 4000 | Ungültige Anfrage |
| 4001 | Authentifizierung fehlgeschlagen |
| 4002 | Nicht autorisiert |
| 4003 | Rate Limit erreicht |
| 4004 | Nicht gefunden |
| 4005 | Validierungsfehler |
| 5000 | Interner Serverfehler |
| 5001 | Dienst nicht verfügbar |

---

## Rate Limits

| Tarif | Anfragen/Minute | Burst |
|------|-----------------|-------|
| Free | 60 | 10 |
| Pro | 600 | 100 |
| Enterprise | 6000 | 1000 |

Rate-Limit-Header sind in den Antworten enthalten:

```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1234567890
```
