# Idiomark Cloud — Integração com a API

Como o frontend se conecta às APIs do backend.

## Arquitetura

```
┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │
│  (Next.js)      │     │   (Fastify)     │
└─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │     │   PostgreSQL    │
│   (Chrome/FF)   │────▶│   Database      │
└─────────────────┘     └─────────────────┘
```

## Fluxo de Autenticação {#authentication-flow}

### Cadastro Inicial

```
1. User clicks adapter button
2. Frontend calls /api/v1/auth/adapter-signup
3. Backend generates Ed25519 key pair
4. Private key returned ONCE to frontend
5. User authenticates with OAuth provider
6. Backend stores public key, user ID, provider
7. JWT token issued
```

### Usuário Recorrente

```
1. User clicks adapter button
2. Frontend requests challenge from /api/v1/auth/challenge
3. Backend returns random challenge string
4. Frontend signs challenge with stored private key
5. Frontend sends signature to /api/v1/auth/verify-challenge
6. Backend verifies signature against public key
7. JWT token issued
```

## Endpoints da API {#api-endpoints}

### Autenticação

| Endpoint | Método | Descrição |
|----------|--------|-------------|
| `/api/v1/auth/adapter-signup` | POST | Criar conta via OAuth |
| `/api/v1/auth/challenge` | POST | Obter challenge para assinatura |
| `/api/v1/auth/verify-challenge` | POST | Verificar challenge assinada |
| `/api/v1/auth/me` | GET | Obter informações do usuário atual |
| `/api/v1/auth/logout` | POST | Encerrar sessão |

### Perfis

| Endpoint | Método | Descrição |
|----------|--------|-------------|
| `/api/v1/profiles` | GET | Listar perfis do usuário |
| `/api/v1/profiles` | POST | Criar novo perfil |
| `/api/v1/profiles/:id` | GET | Obter perfil específico |
| `/api/v1/profiles/:id` | PUT | Atualizar perfil |
| `/api/v1/profiles/:id` | DELETE | Excluir perfil |
| `/api/v1/profiles/:id/share` | POST | Gerar token de compartilhamento |

## Exemplos de Requisição/Resposta

### Cadastro

**Requisição:**
```http
POST /api/v1/auth/adapter-signup
Content-Type: application/json

{
  "provider": "github",
  "code": "abc123-oauth-code"
}
```

**Resposta:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "profile": {
      "id": "user_abc123",
      "identity": {
        "publicKey": "MCowBQYDK2VwAyEA...",
        "privateKey": "MC4CAQAwBQYDK2VwBS..."  // ONLY on signup!
      }
    },
    "isNewUser": true
  }
}
```

### Challenge

**Requisição:**
```http
POST /api/v1/auth/challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA..."
}
```

**Resposta:**
```json
{
  "challenge": "idiomark-challenge-1234567890-abc-xyz"
}
```

### Verificar Challenge

**Requisição:**
```http
POST /api/v1/auth/verify-challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA...",
  "signature": "signature-base64-string"
}
```

**Resposta:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

## Tratamento de Erros

Todos os erros seguem este formato:

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

Códigos de erro comuns:

| Código | Descrição |
|------|-------------|
| `INVALID_PROVIDER` | Provedor OAuth não suportado |
| `INVALID_CODE` | Código OAuth inválido ou expirado |
| `CHALLENGE_EXPIRED` | Challenge expirou |
| `INVALID_SIGNATURE` | Falha na verificação da assinatura |
| `USER_NOT_FOUND` | Chave pública não associada a nenhum usuário |

## Uso do Token

Inclua o JWT no header Authorization:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

O token expira em 7 dias. Renove autenticando novamente pelo fluxo de challenge.
