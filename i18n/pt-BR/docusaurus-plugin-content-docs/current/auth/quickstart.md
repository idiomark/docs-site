# Guia Rápido de Autenticação e Criptografia

**Versão:** 1.0.0
**Última atualização:** 2025-02-13
**Tempo de leitura:** ~10 minutos

---

## Visão geral

A Idiomark implementa um **sistema de autenticação e criptografia próprio** com estes recursos principais:

| Recurso | Implementação |
|----------|----------------|
| **Modo convidado** | Sessões Redis (TTL de 1 hora) |
| **Autenticação** | Hash de senha com scrypt + tokens JWT |
| **Criptografia** | AES-256-GCM (chaves por usuário) |
| **MFA** | TOTP (RFC 6238) - compatível com Google Authenticator |
| **Conformidade** | GDPR, BIPA e CCPA por design |

**Decisão-chave de design:** criptografia por usuário significa que **nem nós conseguimos ler os dados do usuário**.

---

## Configuração em 5 minutos

### 1. Clone e instale

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
pnpm install
```

### 2. Inicie os serviços (Docker)

```bash
docker-compose up -d
# Inicia PostgreSQL (porta 5432) e Redis (porta 6379)
```

### 3. Inicialize o banco de dados

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 4. Inicie os servidores de desenvolvimento

```bash
# Terminal 1: servidor da API (porta 3000)
cd packages/api && pnpm dev

# Terminal 2: aplicação web (porta 3001)
cd web && pnpm dev
```

### 5. Verifique a configuração

```bash
# Verifique a saúde da API
curl http://localhost:3000/api/health

# Abra a aplicação web
open http://localhost:3001
```

---

## Conceitos principais (em 5 minutos)

### Fluxo de convidado

```
Usuário envia arquivo Idiomark
    ↓
Sessão de convidado criada (Redis, TTL de 1 hora)
    ↓
Personalidade extraída
    ↓
Resultados salvos na sessão de convidado
    ↓
Prompt: "Crie uma conta para salvar"
    ↓
[Usuário clica em cadastro → Migração]
```

**Sessões de convidado** são armazenamento temporário no Redis. Quando os usuários se cadastram, seus dados são:
1. Migrados para o PostgreSQL
2. Criptografados com a chave pessoal deles
3. A sessão de convidado expira

---

### Fluxo de autenticação

```
Usuário informa e-mail/senha
    ↓
Verificação scrypt (N=16384)
    ↓
Token JWT gerado (expiração em 30 dias)
    ↓
Token armazenado em cookie httpOnly
    ↓
Requisições subsequentes verificadas
```

**Pontos principais:**
- Senhas com hash **scrypt** (resistente a memória, contra força bruta)
- Tokens JWT armazenados em **cookies httpOnly** (XSS não consegue roubá-los)
- Tokens expiram após **30 dias**

---

### Fluxo de criptografia

```
Cadastro do usuário
    ↓
Chave de criptografia única de 32 bytes gerada
    ↓
Chave armazenada na tabela user_encryption_keys
    ↓
[Usuário cria perfil]
    ↓
Dados de personalidade criptografados com a chave do usuário
    ↓
Apenas ciphertext armazenado no banco de dados
    ↓
[Usuário faz login depois]
    ↓
Dados descriptografados com a chave do usuário
```

**Crítico:** cada usuário tem a própria chave. Nem administradores do banco conseguem ler os dados de personalidade.

---

## Tarefas comuns (copiar e colar)

### Criar uma sessão de convidado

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

**Endpoint da API:** `POST /api/v1/guest-sessions`

---

### Cadastrar um usuário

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

**Resposta:**
```json
{
  "userId": "550e8400-...",
  "sessionToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Transferência de convidado:** inclua `Cookie: guest_session_id=<id>` para migrar os dados do convidado.

---

### Fazer login de um usuário

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }'
```

**Resposta:** define o cookie `session_token` (httpOnly)

---

### Criar um perfil criptografado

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

**Endpoint da API:** `POST /api/v1/profiles` (requer autenticação)

---

### Ativar MFA (TOTP)

```bash
# Passo 1: iniciar configuração
curl -X POST http://localhost:3000/api/v1/mfa/setup \
  -H "Cookie: session_token=<token>"

# Response: { "token": "verification_token_from_email" }

# Passo 2: concluir configuração (com código TOTP)
curl -X POST http://localhost:3000/api/v1/mfa/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: session_token=<token>" \
  -d '{
    "token": "verification_token_from_email",
    "code": "123456"
  }'
```

**Resposta:**
```json
{
  "secret": "encrypted_secret...",
  "uri": "otpauth://totp/...",
  "backupCodes": ["12345678", ...]
}
```

---

## Integração com o frontend

### Usar o contexto de autenticação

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

### Botão de salvar consciente de autenticação

```typescript
// web/components/playground/save-button.tsx
import { SaveButton } from '@/components/playground/save-button'

<SaveButton
  idiomarkData={myPersonalityData}
  filename="my-profile.idiomark.json"
/>
```

**Comportamento:**
- **Convidados:** prompt de download + CTA de criação de conta
- **Logados:** salvar no armazenamento criptografado na nuvem

---

## Variáveis de ambiente

**Mínimo para desenvolvimento:**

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

**Gere segredos:**

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database password (24+ bytes)
openssl rand -base64 24

# Redis password (24+ bytes)
openssl rand -base64 24
```

---

## Esquema do banco de dados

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
  key TEXT NOT NULL,          -- chave de 32 bytes codificada em Base64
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
  personality_encrypted TEXT NOT NULL,  -- ciphertext AES-256-GCM
  iv VARCHAR(255) NOT NULL,               -- vetor de inicialização
  tag VARCHAR(255) NOT NULL,              -- tag de autenticação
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
  secret_encrypted TEXT NOT NULL,     -- segredo TOTP (criptografado)
  uri_encrypted TEXT NOT NULL,        -- URI otpauth:// (criptografada)
  backup_codes_encrypted TEXT,       -- códigos de backup (criptografados)
  iv VARCHAR(255) NOT NULL,
  tag VARCHAR(255) NOT NULL,
  verified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## Referência rápida de endpoints da API

### Sessões de convidado

| Método | Endpoint | Auth | Descrição |
|--------|----------|------|-------------|
| POST | /api/v1/guest-sessions | ❌ | Criar sessão de convidado |
| GET | /api/v1/guest-sessions/:id | ❌ | Obter sessão de convidado |
| PATCH | /api/v1/guest-sessions/:id | ❌ | Atualizar sessão de convidado |
| DELETE | /api/v1/guest-sessions/:id | ❌ | Expirar sessão de convidado |

### Autenticação

| Método | Endpoint | Auth | Descrição |
|--------|----------|------|-------------|
| POST | /api/v1/auth/signup | ❌ | Criar conta |
| POST | /api/v1/auth/login | ❌ | Fazer login |
| POST | /api/v1/auth/logout | ❌ | Fazer logout |

### Perfis

| Método | Endpoint | Auth | Descrição |
|--------|----------|------|-------------|
| GET | /api/v1/profiles | ✅ | Listar perfis |
| GET | /api/v1/profiles/:id | ✅ | Obter perfil (descriptografa) |
| POST | /api/v1/profiles | ✅ | Criar perfil (criptografa) |
| PUT | /api/v1/profiles/:id | ✅ | Atualizar perfil |
| DELETE | /api/v1/profiles/:id | ✅ | Excluir perfil |
| POST | /api/v1/profiles/:id/share | ✅ | Gerar token de compartilhamento |
| GET | /api/v1/profiles/import/:token | ✅ | Importar perfil compartilhado |

### MFA

| Método | Endpoint | Auth | Descrição |
|--------|----------|------|-------------|
| GET | /api/v1/mfa/status | ✅ | Verificar se MFA está ativado |
| POST | /api/v1/mfa/setup | ✅ | Iniciar configuração do MFA |
| POST | /api/v1/mfa/enable | ✅ | Concluir configuração do MFA |
| POST | /api/v1/mfa/disable | ✅ | Desativar MFA |
| POST | /api/v1/mfa/verify | ✅ | Verificar código TOTP |

---

## Limites de taxa

| Endpoint | Limite | Janela | Escopo |
|----------|-------|--------|-------|
| POST /auth/signup | 5/hora | 1 hora | Endereço IP |
| POST /auth/login | 20/hora | 1 hora | Endereço IP |
| POST /guest-sessions | 5/hora | 1 hora | Endereço IP |
| PATCH /guest-sessions/:id | 20/hora | 1 hora | Endereço IP |

**Cabeçalhos de resposta (quando limitado):**
```http
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 3
X-RateLimit-Reset: 1739462400
```

---

## Checklist de segurança

### Desenvolvimento

- [ ] Variáveis de ambiente configuradas (use `.env` localmente)
- [ ] Senha do PostgreSQL NÃO é `dev_password_123` (gere uma nova)
- [ ] Senha do Redis NÃO é `dev_password_123` (gere uma nova)
- [ ] JWT_SECRET NÃO é `dev_jwt_secret_...` (gere um novo)
- [ ] `NODE_ENV=development` (evita flags de produção)

### Produção

- [ ] `NODE_ENV=production`
- [ ] Senha do banco de dados: 24+ bytes aleatórios
- [ ] Senha do Redis: 24+ bytes aleatórios
- [ ] JWT_SECRET: 32+ bytes aleatórios
- [ ] HTTPS ativado (certificado SSL/TLS)
- [ ] firewall configurado (UFW ou provedor de nuvem)
- [ ] backups automatizados (diários)
- [ ] monitoramento configurado (Datadog/NewRelic)
- [ ] fail2ban instalado (proteção contra força bruta)
- [ ] cabeçalhos CSP configurados
- [ ] acesso ao banco de dados restrito (whitelist de IPs)

---

## Solução de problemas

### Erro "Module not found"

**Causa:** dependências circulares

**Solução:** use import dinâmico
```typescript
// Before
import { encrypt } from './utils/aes-gcm'

// After
const { encrypt } = await import('./utils/aes-gcm')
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

### Erro "Guest session not found"

**Causa:** sessão expirada (TTL de 1 hora) ou ID inválido

**Depuração:**
```bash
redis-cli
> GET guest:abc123...
(nil)  # Session doesn't exist
```

---

### Erro "Authentication tag mismatch"

**Causa:** dados adulterados OU chave de criptografia errada

**Depuração:**
```typescript
// Verify key retrieval
const userKey = await getUserEncryptionKey(userId)
console.log('Key found:', !!userKey)

// Verify IV format
const ivBuffer = Buffer.from(encrypted.iv, 'base64')
console.log('IV length:', ivBuffer.length) // Should be 12
```

---

## Próximos passos

1. **Leia a arquitetura** - [Documentação completa da arquitetura](./architecture)
2. **Revise a API** - Referência da API (ainda não publicada)
3. **Entenda a segurança** - [Documentação de segurança](/SECURITY)
4. **Faça o deploy** - [Guia de implantação](./deployment)
5. **Contribua** - [Diretrizes para desenvolvedores](./developer)

---

## Suporte

- 📧 **Problemas:** [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- 💬 **Discord:** canal `#idiomark`
- 📧 **E-mail:** dev@pcol.org

---

## Changelog

| Versão | Data | Alterações |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | Guia rápido inicial |
