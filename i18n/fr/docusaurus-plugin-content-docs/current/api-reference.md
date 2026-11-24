# Idiomark — Référence API

Documentation API complète de tous les services Idiomark.

## Table des matières

1. [API de stockage](#storage-api)
2. [API WebSocket de synchronisation](#sync-websocket-api)
3. [API d'identité](#identity-api)
4. [API d'équipes](#teams-api)
5. [API d'inférence](#inference-api)

---

## API de stockage {#storage-api}

Points d'entrée de stockage cloud pour les fichiers Idiomark.

### URL de base

```
https://api.idiomark.org/storage
```

### Authentification

Toutes les requêtes nécessitent une clé API dans l'en-tête Authorization :

```
Authorization: Bearer YOUR_API_KEY
```

### Points d'entrée

#### Lister les fichiers

```http
GET /api/storage/files
```

**Paramètres de requête :**

| Paramètre | Type | Défaut | Description |
|-----------|------|---------|-------------|
| limit | integer | 100 | Nombre maximum de fichiers à renvoyer |
| offset | integer | 0 | Nombre de fichiers à ignorer |
| sortBy | string | created | Champ de tri (created, updated, name) |
| order | string | desc | Ordre de tri (asc, desc) |

**Réponse :**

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

#### Obtenir un fichier

```http
GET /api/storage/files/:id
```

**Réponse :**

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

#### Créer un fichier

```http
POST /api/storage/files
```

**Corps de la requête :**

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

**Réponse :**

```json
{
  "id": "uuid-v4",
  "version": "1",
  "etag": "abc123...",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### Mettre à jour un fichier

```http
PUT /api/storage/files/:id
```

**Corps de la requête :** identique à la création de fichier

**Réponse :** identique à la création de fichier

#### Supprimer un fichier

```http
DELETE /api/storage/files/:id
```

**Réponse :**

```json
{
  "success": true
}
```

#### Vérifier l'existence

```http
HEAD /api/storage/files/:id
```

**Réponse :**
- `200 OK` - Le fichier existe
- `404 Not Found` - Le fichier n'existe pas

#### Déclencher une synchronisation

```http
POST /api/storage/sync
```

**Corps de la requête :**

```json
{
  "fileId": "uuid-v4"
}
```

**Réponse :**

```json
{
  "success": true,
  "syncedAt": "2024-01-01T00:00:00Z"
}
```

#### Vérification de santé

```http
GET /api/storage/health
```

**Réponse :**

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

## API WebSocket de synchronisation {#sync-websocket-api}

Synchronisation en temps réel via WebSockets.

### URL du serveur

```
wss://api.idiomark.org/sync
```

### Authentification

Connectez-vous avec le jeton dans l'URL ou en premier message :

```
wss://api.idiomark.org/sync?token=YOUR_TOKEN
```

### Messages client → serveur

#### S'abonner

```json
{
  "type": "subscribe",
  "channel": "idiomark:file-id",
  "timestamp": 1234567890
}
```

#### Se désabonner

```json
{
  "type": "unsubscribe",
  "channel": "idiomark:file-id",
  "timestamp": 1234567890
}
```

#### Demander une synchronisation (pull)

```json
{
  "type": "sync:pull",
  "since": 1234567890,
  "timestamp": 1234567890
}
```

#### Mettre à jour la présence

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

### Messages serveur → client

#### Fichier créé

```json
{
  "type": "file:created",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### Fichier mis à jour

```json
{
  "type": "file:updated",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### Fichier supprimé

```json
{
  "type": "file:deleted",
  "fileId": "uuid-v4",
  "timestamp": 1234567890
}
```

#### Synchronisation démarrée

```json
{
  "type": "sync:started",
  "files": 5,
  "timestamp": 1234567890
}
```

#### Synchronisation terminée

```json
{
  "type": "sync:completed",
  "files": 5,
  "errors": 0,
  "timestamp": 1234567890
}
```

#### Conflit de synchronisation

```json
{
  "type": "sync:conflict",
  "fileId": "uuid-v4",
  "localVersion": "2",
  "remoteVersion": "3",
  "timestamp": 1234567890
}
```

#### Présence en ligne

```json
{
  "type": "presence:online",
  "userId": "user-id",
  "device": "browser",
  "timestamp": 1234567890
}
```

#### Présence hors ligne

```json
{
  "type": "presence:offline",
  "userId": "user-id",
  "timestamp": 1234567890
}
```

#### Présence en train de taper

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

#### Erreur

```json
{
  "type": "error",
  "message": "Error description",
  "code": 4000,
  "timestamp": 1234567890
}
```

### Canaux

| Pattern | Description | Exemple |
|---------|-------------|---------|
| `idiomark:{fileId}` | Mises à jour d'un fichier spécifique | `idiomark:abc-123-def` |
| `user:{userId}` | Tous les fichiers d'un utilisateur | `user:user-123` |
| `presence:{userId}` | Présence de l'utilisateur | `presence:user-123` |

---

## API d'identité {#identity-api}

Vérification d'identité avec preuves à divulgation nulle.

### URL de base

```
https://api.idiomark.org/identity
```

### Points d'entrée

#### Générer une paire de clés

```http
POST /api/identity/generate
```

**Corps de la requête :**

```json
{
  "type": "ed25519"
}
```

**Réponse :**

```json
{
  "did": "did:idiomark:abc123...",
  "publicKey": "base64-public-key",
  "keyId": "abc123",
  "keyType": "ed25519",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

#### Émettre un claim

```http
POST /api/identity/issue
```

**Corps de la requête :**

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

**Réponse :**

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

#### Révoquer un claim

```http
DELETE /api/identity/claims/:id
```

**Corps de la requête :**

```json
{
  "reason": "No longer valid"
}
```

**Réponse :**

```json
{
  "success": true,
  "claim": { /* revoked claim */ }
}
```

#### Obtenir les claims

```http
GET /api/identity/claims?subject=:subject
```

**Réponse :**

```json
{
  "subject": "did:idiomark:user-id",
  "claims": [ /* IdentityClaim[] */ ],
  "count": 5
}
```

#### Vérifier un claim

```http
POST /api/identity/verify
```

**Corps de la requête :**

```json
{
  "claimId": "claim-id"
}
```

**Réponse :**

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

#### Obtenir le score de confiance

```http
GET /api/identity/trust/:subject
```

**Réponse :**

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

#### Générer une preuve ZK

```http
POST /api/identity/prove
```

**Corps de la requête :**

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

**Réponse :**

```json
{
  "proof": { /* ZeroKnowledgeProof */ },
  "type": "ownership",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

---

## API d'équipes {#teams-api}

Collaboration d'équipe et contrôle d'accès.

### URL de base

```
https://api.idiomark.org/teams
```

### Points d'entrée

#### Lister les équipes

```http
GET /api/teams
```

**Réponse :**

```json
{
  "teams": [ /* Team[] */ ],
  "count": 5
}
```

#### Créer une équipe

```http
POST /api/teams
```

**Corps de la requête :**

```json
{
  "name": "My Team",
  "description": "Team for AI personalities",
  "slug": "my-team",
  "tier": "pro"
}
```

**Réponse :** objet Team

#### Obtenir une équipe

```http
GET /api/teams/:slug
```

**Réponse :** objet Team

#### Mettre à jour une équipe

```http
PUT /api/teams/:slug
```

**Corps de la requête :**

```json
{
  "name": "Updated Team Name",
  "description": "New description"
}
```

**Réponse :** objet Team mis à jour

#### Supprimer une équipe

```http
DELETE /api/teams/:slug
```

**Réponse :**

```json
{
  "success": true
}
```

#### Lister les membres

```http
GET /api/teams/:slug/members
```

**Paramètres de requête :**

| Paramètre | Type | Description |
|-----------|------|-------------|
| status | string | Filtrer par statut (active, pending, etc.) |
| roleId | string | Filtrer par rôle |
| limit | integer | Nombre max de résultats |
| offset | integer | Décalage pour la pagination |

**Réponse :**

```json
{
  "members": [ /* TeamMember[] */ ],
  "count": 10
}
```

#### Ajouter un membre

```http
POST /api/teams/:slug/members
```

**Corps de la requête :**

```json
{
  "userId": "user-id",
  "roles": ["member"],
  "email": "user@example.com",
  "displayName": "User Name"
}
```

**Réponse :** objet TeamMember

#### Retirer un membre

```http
DELETE /api/teams/:slug/members/:memberId
```

**Réponse :**

```json
{
  "success": true
}
```

#### Mettre à jour les rôles d'un membre

```http
PUT /api/teams/:slug/members/:memberId/roles
```

**Corps de la requête :**

```json
{
  "roles": ["admin", "member"]
}
```

**Réponse :** objet TeamMember mis à jour

#### Lister les ressources

```http
GET /api/teams/:slug/resources
```

**Paramètres de requête :**

| Paramètre | Type | Description |
|-----------|------|-------------|
| type | string | Filtrer par type de ressource |
| scope | string | Filtrer par périmètre |
| limit | integer | Nombre max de résultats |
| offset | integer | Décalage pour la pagination |

**Réponse :**

```json
{
  "resources": [ /* SharedResource[] */ ],
  "count": 25
}
```

#### Partager une ressource

```http
POST /api/teams/:slug/resources
```

**Corps de la requête :**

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

**Réponse :** objet SharedResource

#### Ne plus partager une ressource

```http
DELETE /api/teams/:slug/resources/:resourceId
```

**Réponse :**

```json
{
  "success": true
}
```

#### Lister les invitations

```http
GET /api/teams/:slug/invitations
```

**Réponse :**

```json
{
  "invitations": [ /* Invitation[] */ ],
  "count": 3
}
```

#### Créer une invitation

```http
POST /api/teams/:slug/invitations
```

**Corps de la requête :**

```json
{
  "email": "user@example.com",
  "roles": ["member"],
  "message": "Join our team!",
  "expiresInSeconds": 604800
}
```

**Réponse :** objet Invitation avec jeton

#### Accepter une invitation

```http
POST /api/invitations/:token/accept
```

**Réponse :**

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

#### Refuser une invitation

```http
POST /api/invitations/:token/decline
```

**Réponse :**

```json
{
  "success": true
}
```

#### Révoquer une invitation

```http
DELETE /api/teams/:slug/invitations/:invitationId
```

**Réponse :**

```json
{
  "success": true
}
```

#### Vérifier une permission

```http
POST /api/teams/:slug/permissions/check
```

**Corps de la requête :**

```json
{
  "userId": "user-id",
  "resource": "idiomark:files",
  "action": "read",
  "resourceId": "file-id"
}
```

**Réponse :**

```json
{
  "result": "allowed",
  "matchedPermissions": [ /* Permission[] */ ],
  "userRoles": ["member"],
  "error": null
}
```

---

## API d'inférence {#inference-api}

Générez des réponses propulsées par la personnalité.

### URL de base

```
https://api.idiomark.org/inference
```

### Points d'entrée

#### Générer une réponse

```http
POST /api/inference/generate
```

**Corps de la requête :**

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

**Réponse :**

```json
{
  "response": "Hello! I'm doing well, thanks for asking!",
  "personalityId": "file-id",
  "model": "claude-3-opus",
  "tokensUsed": 45,
  "timestamp": "2024-01-01T00:00:00Z"
}
```

#### Réponse en streaming

```http
POST /api/inference/stream
```

**Corps de la requête :** identique à la génération de réponse

**Réponse :** flux d'événements envoyés par le serveur (SSE)

```
data: {"delta": "Hello", "done": false, "personalityId": "file-id"}
data: {"delta": "!", "done": false, "personalityId": "file-id"}
data: {"delta": "", "done": true, "personalityId": "file-id"}
```

---

## Codes d'erreur

| Code | Description |
|------|-------------|
| 4000 | Requête invalide |
| 4001 | Échec d'authentification |
| 4002 | Non autorisé |
| 4003 | Limite de débit atteinte |
| 4004 | Introuvable |
| 4005 | Erreur de validation |
| 5000 | Erreur interne du serveur |
| 5001 | Service indisponible |

---

## Limites de débit

| Palier | Requêtes/minute | Rafale |
|------|-----------------|-------|
| Free | 60 | 10 |
| Pro | 600 | 100 |
| Enterprise | 6000 | 1000 |

Les en-têtes de limite de débit sont inclus dans les réponses :

```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1234567890
```
