# Resumo de Implementação do Idiomark Cloud

**Data:** 2026-02-19
**Status:** V1 Completa

---

## Visão Geral

O Idiomark Cloud fornece infraestrutura de identidade self-sovereign para o Idiomark. Os usuários são donos de suas chaves criptográficas e podem se autenticar em qualquer plataforma de IA usando uma única identidade.

---

## Arquitetura

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │────▶│   PostgreSQL    │
│  (Next.js)      │     │   (Fastify)     │     │   Database      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │────▶│   Cabinet API   │
│   (Chrome/FF)   │     │   (Profile Sync)│
└─────────────────┘     └─────────────────┘
```

---

## Componentes Construídos

### 1. API do Backend (`packages/api`)

| Componente | Arquivo | Descrição |
|-----------|------|-------------|
| Geração de Identidade | `lib/identity.ts` | Geração de chaves Ed25519, assinatura, verificação |
| Cadastro via Adaptador | `routes/api/auth/adapter-signup.ts` | Criação de conta via OAuth |
| Autenticação por Challenge | `routes/api/auth/challenge.ts` | Autenticação por challenge-response |
| GitHub OAuth | `routes/api/auth/oauth-github.ts` | Fluxo real de GitHub OAuth |
| Serviço de Perfil | `services/profile.service.ts` | Operações CRUD para perfis |

### 2. Frontend Web (`web/app/cloud`)

| Página | Rota | Descrição |
|------|-------|-------------|
| Dashboard | `/cloud` | Cadastro via adaptador com status da extensão |
| Dashboard | `/cloud/dashboard` | Handler de callback OAuth |
| Perfil | `/cloud/profile` | Visualizar/editar perfil de personalidade |
| Conta | `/cloud/account` | Gerenciamento de identidade e adaptadores |
| Layout | `layout.tsx` | Navegação compartilhada com logout |

### 3. Extensão de Navegador (`packages/browser-extension`)

| Componente | Descrição |
|-----------|-------------|
| `cloud-api.ts` | Cliente da API com autenticação challenge-response |
| `background.ts` | Worker de background da extensão |
| `idiomark-web.ts` | Content script para comunicação com o web app |

### 4. Documentação (`docs/cloud`)

| Documento | Descrição |
|----------|-------------|
| `README.md` | Guia do usuário |
| `API.md` | Integração para desenvolvedores |
| `DEVELOPER.md` | Implementação técnica |
| `SECURITY.md` | Medidas de segurança |

---

## Recursos de Segurança

### Autenticação

| Recurso | Implementação |
|---------|---------------|
| Identidade self-sovereign | Chaves Ed25519 geradas no cliente |
| Armazenamento da chave privada | chrome.storage da extensão de navegador |
| Challenge-response | Autenticação sem senha |
| Sessões JWT | Expiração de 7 dias |
| Logout | Limpa a sessão, redireciona para a home |

### Medidas de Proteção

| Recurso | Implementação |
|---------|---------------|
| Confirmação de exclusão | Deve digitar "DELETE MY IDENTITY" |
| Alternância de JSON bruto | Oculto por padrão |
| Validação de origem | Apenas origens autorizadas para postMessage |
| Cookies de sessão | httpOnly, secure em produção |

---

## Fluxos de Usuário

### Cadastro de Novo Usuário

```
1. User visits /cloud
2. Clicks GitHub adapter
3. Redirects to GitHub OAuth
4. Authorizes on GitHub
5. Redirects to /cloud/dashboard
6. Identity created, session stored
7. Extension receives identity via postMessage
```

### Usuário Recorrente

```
1. User visits /cloud
2. Extension detected, shows "connected" status
3. Extension auto-authenticates via challenge-response
4. Profile synced from Cabinet API
```

### Criação de Perfil

```
1. User visits /cloud/profile (no profile)
2. Clicks "Create Profile"
3. Redirects to /extract
4. Selects platforms, authenticates
5. Personality extracted
6. Profile saved to cloud
```

---

## Variáveis de Ambiente

### Backend (`packages/api/.env`)

```bash
# GitHub OAuth
GITHUB_CLIENT_ID=your-client-id
GITHUB_CLIENT_SECRET=your-client-secret

# URLs
FRONTEND_URL=http://localhost:3001

# Auth
JWT_SECRET=your-jwt-secret
COOKIE_SECRET=your-cookie-secret

# Database
DATABASE_URL=postgres://...
```

### Frontend (`web/.env.local`)

```bash
NEXT_PUBLIC_API_URL=http://localhost:3002
```

---

## Esquema do Banco de Dados

### users
```sql
id              UUID PRIMARY KEY
github_id       TEXT UNIQUE
username        TEXT
email           TEXT
avatar_url      TEXT
created_at      TIMESTAMP
```

### profiles
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
name            TEXT
personality     JSONB
public_key      TEXT UNIQUE
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

### refresh_tokens
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
token           TEXT UNIQUE
expires_at      TIMESTAMP
created_at      TIMESTAMP
```

---

## Endpoints da API

### Autenticação

| Método | Endpoint | Descrição |
|--------|----------|-------------|
| POST | `/api/v1/auth/adapter-signup` | Criar conta via OAuth |
| POST | `/api/v1/auth/challenge` | Obter challenge para assinatura |
| POST | `/api/v1/auth/verify-challenge` | Verificar challenge assinada |
| GET | `/api/v1/auth/me` | Obter usuário atual |
| POST | `/api/v1/auth/logout` | Encerrar sessão |
| GET | `/api/v1/auth/oauth/github` | Iniciar GitHub OAuth |
| GET | `/api/v1/auth/oauth/github/callback` | Callback OAuth |

### Perfis

| Método | Endpoint | Descrição |
|--------|----------|-------------|
| GET | `/api/v1/profiles` | Listar perfis do usuário |
| POST | `/api/v1/profiles` | Criar perfil |
| GET | `/api/v1/profiles/:id` | Obter perfil |
| PUT | `/api/v1/profiles/:id` | Atualizar perfil |
| DELETE | `/api/v1/profiles/:id` | Excluir perfil |
| POST | `/api/v1/profiles/:id/share` | Gerar token de compartilhamento |

---

## Comunicação da Extensão

### Tipos de Mensagem

| Tipo | Direção | Descrição |
|------|-----------|-------------|
| `Idiomark_CHECK_EXTENSION` | Web → Extensão | Verificar se está instalada |
| `Idiomark_EXTENSION_READY` | Extensão → Web | Status da extensão |
| `Idiomark_IDENTITY_TRANSFER` | Web → Extensão | Enviar identidade após OAuth |
| `Idiomark_IDENTITY_TRANSFER_RESULT` | Extensão → Web | Resultado da transferência |
| `Idiomark_REQUEST_SYNC` | Web → Extensão | Disparar sincronização do perfil |
| `Idiomark_SYNC_RESULT` | Extensão → Web | Resultado da sincronização |

---

## Limitações Conhecidas

| Limitação | Status | Plano |
|------------|--------|------|
| Apenas GitHub OAuth | Atual | Adicionar Twitter, Discord, etc. |
| Sem rate limiting | TODO | Adicionar antes da produção |
| Armazenamento de challenge em memória | Atual | Substituir por Redis |
| Sem 2FA | Futuro | Q2 2026 |
| Sem UI de gerenciamento de sessão | Futuro | Verificar/revogar sessões |

---

## Testes

### Testes Unitários

```bash
cd packages/api && pnpm test
```

### Testes E2E

```bash
cd web && pnpm e2e cloud
```

### Testes Manuais

1. Inicie a API: `cd packages/api && pnpm dev`
2. Inicie o Web: `cd web && pnpm dev`
3. Acesse: http://localhost:3001/cloud
4. Clique em GitHub → Conclua o OAuth
5. Verifique se o dashboard mostra as informações do usuário

---

## Checklist de Implantação

- [ ] Configurar o GitHub OAuth App
- [ ] Definir variáveis de ambiente
- [ ] Executar as migrations do banco de dados
- [ ] Habilitar HTTPS
- [ ] Configurar origens CORS
- [ ] Configurar Redis para challenges
- [ ] Adicionar rate limiting
- [ ] Configurar logging

---

## Histórico de Commits

| SHA | Descrição |
|-----|-------------|
| `437d131` | Challenge-based authentication |
| `55e5d5a` | Cloud nav link |
| `a4cb3ad` | Cloud dashboard page |
| `c0788f0` | Extension identity storage |
| `e726621` | Simplified popup UI |
| `982517f` | Integration tests |
| `4d4eb92` | Match main site aesthetic |
| `9097814` | Raw JSON toggle |
| `e5ab0c2` | Logout + delete confirmation |
| `cf5d8c0` | Frontend redesign |

---

## Próximos Passos

1. **OAuth Real** — Adicionar Twitter, Discord, Bluesky
2. **Rate Limiting** — Proteger endpoints de autenticação
3. **Redis** — Substituir armazenamento de challenge em memória
4. **2FA** — Autenticação de dois fatores
5. **Gerenciamento de Sessão** — Verificar/revogar sessões
6. **Log de Auditoria** — Rastreamento de eventos de segurança
