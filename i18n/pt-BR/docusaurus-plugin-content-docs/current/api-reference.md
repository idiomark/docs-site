# Idiomark — Referência da API

Documentação completa da API para todos os serviços do Idiomark.

## Sumário

1. [API de Armazenamento](#storage-api)
2. [API WebSocket de Sincronização](#sync-websocket-api)
3. [API de Identidade](#identity-api)
4. [API de Equipes](#teams-api)
5. [API de Inferência](#inference-api)

---

## API de Armazenamento {#storage-api}

Endpoints de armazenamento em nuvem para arquivos Idiomark.

### URL base

```
https://api.idiomark.org/storage
```

### Autenticação

Todas as requisições exigem uma chave de API no header Authorization:

```
Authorization: Bearer YOUR_API_KEY
```

### Endpoints

#### Listar arquivos

```http
GET /api/storage/files
```

**Parâmetros de consulta:**

| Parâmetro | Tipo | Padrão | Descrição |
|-----------|------|---------|-------------|
| limit | integer | 100 | Número máximo de arquivos a retornar |
| offset | integer | 0 | Número de arquivos a pular |
| sortBy | string | created | Campo de ordenação (created, updated, name) |
| order | string | desc | Direção da ordenação (asc, desc) |

**Resposta:**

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

#### Obter arquivo

```http
GET /api/storage/files/:id
```

**Resposta:**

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

#### Criar arquivo

```http
POST /api/storage/files
```

**Corpo da requisição:**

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

**Resposta:**

```json
{
  "id": "uuid-v4",
  "version": "1",
  "etag": "abc123...",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### Atualizar arquivo

```http
PUT /api/storage/files/:id
```

**Corpo da requisição:** igual ao de Criar arquivo

**Resposta:** igual ao de Criar arquivo

#### Excluir arquivo

```http
DELETE /api/storage/files/:id
```

**Resposta:**

```json
{
  "success": true
}
```

#### Verificar existência

```http
HEAD /api/storage/files/:id
```

**Resposta:**
- `200 OK` — o arquivo existe
- `404 Not Found` — o arquivo não existe

#### Disparar sincronização

```http
POST /api/storage/sync
```

**Corpo da requisição:**

```json
{
  "fileId": "uuid-v4"
}
```

**Resposta:**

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

**Resposta:**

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

## API WebSocket de Sincronização {#sync-websocket-api}

Sincronização em tempo real usando WebSockets.

### URL do servidor

```
wss://api.idiomark.org/sync
```

### Autenticação

Conecte-se com o token na URL ou como primeira mensagem:

```
wss://api.idiomark.org/sync?token=YOUR_TOKEN
```

### Mensagens do cliente → servidor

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

#### Solicitar sincronização (pull)

```json
{
  "type": "sync:pull",
  "since": 1234567890,
  "timestamp": 1234567890
}
```

#### Atualizar presença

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

### Mensagens do servidor → cliente

#### Arquivo criado

```json
{
  "type": "file:created",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### Arquivo atualizado

```json
{
  "type": "file:updated",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### Arquivo excluído

```json
{
  "type": "file:deleted",
  "fileId": "uuid-v4",
  "timestamp": 1234567890
}
```

#### Sincronização iniciada

```json
{
  "type": "sync:started",
  "files": 5,
  "timestamp": 1234567890
}
```

#### Sincronização concluída

```json
{
  "type": "sync:completed",
  "files": 5,
  "errors": 0,
  "timestamp": 1234567890
}
```

#### Conflito de sincronização

```json
{
  "type": "sync:conflict",
  "fileId": "uuid-v4",
  "localVersion": "2",
  "remoteVersion": "3",
  "timestamp": 1234567890
}
```

#### Presença online

```json
{
  "type": "presence:online",
  "userId": "user-id",
  "device": "browser",
  "timestamp": 1234567890
}
```

#### Presença offline

```json
{
  "type": "presence:offline",
  "userId": "user-id",
  "timestamp": 1234567890
}
```

#### Presença digitando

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

#### Erro

```json
{
  "type": "error",
  "message": "Error description",
  "code": 4000,
  "timestamp": 1234567890
}
```

### Canais

| Padrão | Descrição | Exemplo |
|---------|-------------|---------|
| `idiomark:{fileId}` | Atualizações de um arquivo específico | `idiomark:abc-123-def` |
| `user:{userId}` | Todos os arquivos do usuário | `user:user-123` |
| `presence:{userId}` | Presença do usuário | `presence:user-123` |

---

## API de Identidade {#identity-api}

Verificação de identidade com provas de conhecimento zero.

### URL base

```
https://api.idiomark.org/identity
```

### Endpoints

#### Gerar par de chaves

```http
POST /api/identity/generate
```

**Corpo da requisição:**

```json
{
  "type": "ed25519"
}
```

**Resposta:**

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

**Corpo da requisição:**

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

**Resposta:**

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

#### Revogar claim

```http
DELETE /api/identity/claims/:id
```

**Corpo da requisição:**

```json
{
  "reason": "No longer valid"
}
```

**Resposta:**

```json
{
  "success": true,
  "claim": { /* revoked claim */ }
}
```

#### Obter claims

```http
GET /api/identity/claims?subject=:subject
```

**Resposta:**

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

**Corpo da requisição:**

```json
{
  "claimId": "claim-id"
}
```

**Resposta:**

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

#### Obter score de confiança

```http
GET /api/identity/trust/:subject
```

**Resposta:**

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

#### Gerar prova ZK

```http
POST /api/identity/prove
```

**Corpo da requisição:**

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

**Resposta:**

```json
{
  "proof": { /* ZeroKnowledgeProof */ },
  "type": "ownership",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

---

## API de Equipes {#teams-api}

Colaboração em equipe e controle de acesso.

### URL base

```
https://api.idiomark.org/teams
```

### Endpoints

#### Listar equipes

```http
GET /api/teams
```

**Resposta:**

```json
{
  "teams": [ /* Team[] */ ],
  "count": 5
}
```

#### Criar equipe

```http
POST /api/teams
```

**Corpo da requisição:**

```json
{
  "name": "My Team",
  "description": "Team for AI personalities",
  "slug": "my-team",
  "tier": "pro"
}
```

**Resposta:** objeto Team

#### Obter equipe

```http
GET /api/teams/:slug
```

**Resposta:** objeto Team

#### Atualizar equipe

```http
PUT /api/teams/:slug
```

**Corpo da requisição:**

```json
{
  "name": "Updated Team Name",
  "description": "New description"
}
```

**Resposta:** objeto Team atualizado

#### Excluir equipe

```http
DELETE /api/teams/:slug
```

**Resposta:**

```json
{
  "success": true
}
```

#### Listar membros

```http
GET /api/teams/:slug/members
```

**Parâmetros de consulta:**

| Parâmetro | Tipo | Descrição |
|-----------|------|-------------|
| status | string | Filtrar por status (active, pending, etc.) |
| roleId | string | Filtrar por papel (role) |
| limit | integer | Máximo de resultados |
| offset | integer | Offset para paginação |

**Resposta:**

```json
{
  "members": [ /* TeamMember[] */ ],
  "count": 10
}
```

#### Adicionar membro

```http
POST /api/teams/:slug/members
```

**Corpo da requisição:**

```json
{
  "userId": "user-id",
  "roles": ["member"],
  "email": "user@example.com",
  "displayName": "User Name"
}
```

**Resposta:** objeto TeamMember

#### Remover membro

```http
DELETE /api/teams/:slug/members/:memberId
```

**Resposta:**

```json
{
  "success": true
}
```

#### Atualizar papéis do membro

```http
PUT /api/teams/:slug/members/:memberId/roles
```

**Corpo da requisição:**

```json
{
  "roles": ["admin", "member"]
}
```

**Resposta:** objeto TeamMember atualizado

#### Listar recursos

```http
GET /api/teams/:slug/resources
```

**Parâmetros de consulta:**

| Parâmetro | Tipo | Descrição |
|-----------|------|-------------|
| type | string | Filtrar por tipo de recurso |
| scope | string | Filtrar por escopo |
| limit | integer | Máximo de resultados |
| offset | integer | Offset para paginação |

**Resposta:**

```json
{
  "resources": [ /* SharedResource[] */ ],
  "count": 25
}
```

#### Compartilhar recurso

```http
POST /api/teams/:slug/resources
```

**Corpo da requisição:**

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

**Resposta:** objeto SharedResource

#### Remover compartilhamento de recurso

```http
DELETE /api/teams/:slug/resources/:resourceId
```

**Resposta:**

```json
{
  "success": true
}
```

#### Listar convites

```http
GET /api/teams/:slug/invitations
```

**Resposta:**

```json
{
  "invitations": [ /* Invitation[] */ ],
  "count": 3
}
```

#### Criar convite

```http
POST /api/teams/:slug/invitations
```

**Corpo da requisição:**

```json
{
  "email": "user@example.com",
  "roles": ["member"],
  "message": "Join our team!",
  "expiresInSeconds": 604800
}
```

**Resposta:** objeto Invitation com token

#### Aceitar convite

```http
POST /api/invitations/:token/accept
```

**Resposta:**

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

#### Recusar convite

```http
POST /api/invitations/:token/decline
```

**Resposta:**

```json
{
  "success": true
}
```

#### Revogar convite

```http
DELETE /api/teams/:slug/invitations/:invitationId
```

**Resposta:**

```json
{
  "success": true
}
```

#### Verificar permissão

```http
POST /api/teams/:slug/permissions/check
```

**Corpo da requisição:**

```json
{
  "userId": "user-id",
  "resource": "idiomark:files",
  "action": "read",
  "resourceId": "file-id"
}
```

**Resposta:**

```json
{
  "result": "allowed",
  "matchedPermissions": [ /* Permission[] */ ],
  "userRoles": ["member"],
  "error": null
}
```

---

## API de Inferência {#inference-api}

Gera respostas com base em perfis de personalidade.

### URL base

```
https://api.idiomark.org/inference
```

### Endpoints

#### Gerar resposta

```http
POST /api/inference/generate
```

**Corpo da requisição:**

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

**Resposta:**

```json
{
  "response": "Hello! I'm doing well, thanks for asking!",
  "personalityId": "file-id",
  "model": "claude-3-opus",
  "tokensUsed": 45,
  "timestamp": "2024-01-01T00:00:00Z"
}
```

#### Resposta em streaming

```http
POST /api/inference/stream
```

**Corpo da requisição:** igual ao de Gerar resposta

**Resposta:** stream de Server-Sent Events (SSE)

```
data: {"delta": "Hello", "done": false, "personalityId": "file-id"}
data: {"delta": "!", "done": false, "personalityId": "file-id"}
data: {"delta": "", "done": true, "personalityId": "file-id"}
```

---

## Códigos de erro

| Código | Descrição |
|------|-------------|
| 4000 | Requisição inválida |
| 4001 | Falha de autenticação |
| 4002 | Não autorizado |
| 4003 | Rate limit atingido |
| 4004 | Não encontrado |
| 4005 | Erro de validação |
| 5000 | Erro interno do servidor |
| 5001 | Serviço indisponível |

---

## Rate limits

| Plano | Requisições/minuto | Burst |
|------|-----------------|-------|
| Free | 60 | 10 |
| Pro | 600 | 100 |
| Enterprise | 6000 | 1000 |

Os headers de rate limit são incluídos nas respostas:

```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1234567890
```
