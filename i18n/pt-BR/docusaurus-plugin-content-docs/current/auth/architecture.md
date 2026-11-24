# Arquitetura de Autenticação e Criptografia

**Versão:** 1.0.0
**Última atualização:** 2025-02-13
**Status:** Pronta para produção

## Visão geral

Este documento descreve a **arquitetura própria de autenticação e criptografia** da Idiomark. Optamos por construir do zero em vez de usar serviços gerenciados (Clerk, NextAuth.js, Auth0) para obter controle máximo, conformidade de segurança e independência de longo prazo.

### Decisões-chave de design

| Decisão | Justificativa |
|----------|------------|
| **NextAuth.js v5 personalizado** | Controle total sobre gerenciamento de sessão, implementação de JWT e pontos de integração OAuth |
| **Criptografia AES-256-GCM** | Criptografia autenticada padrão da indústria; compatível com o crypto nativo do Node.js (sem problemas de dependência libsodium) |
| **Chaves de criptografia por usuário** | Nem nós conseguimos ler os dados do usuário; GDPR/BIPA por design |
| **Migração de convidado para usuário** | Lançamento sem atrito: usuários extraem a personalidade como convidados e migram para conta paga sem interrupção |
| **Redis para sessões de convidado** | Sessões rápidas com TTL e expiração automática; compatível com rate limiting |
| **PostgreSQL para dados persistentes** | Conformidade ACID, suporte a JSON, ecossistema maduro |

---

## Arquitetura do sistema

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   Next.js     │  │   Next.js     │  │   Next.js     │       │
│  │   Web App     │  │   Web App     │  │   Web App     │       │
│  │   (Playground) │  │   (Signup)    │  │   (Account)    │       │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘       │
│          │                     │                     │                     │
│          │ useAuth() Hook      │ authConfig          │ useAuth() Hook      │
│          │                     │                     │                     │
└──────────┼─────────────────────┼─────────────────────┼─────────────────────┘
           │                     │                     │
           ▼                     ▼                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        API GATEWAY                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │   Fastify     │  │   Fastify     │  │   Fastify     │  │  Fastify │  │
│  │   /guest/*    │  │   /auth/*     │  │   /profiles/*  │  │  /mfa   │  │
│  │   Routes      │  │   Routes       │  │   Routes       │  │ Routes  │  │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘  └───┬────┘  │
│          │                     │                     │              │        │
│          ▼                     ▼                     ▼              ▼        │
└──────────┼─────────────────────┼─────────────────────┼──────────────┼────────┘
           │                     │                     │              │
           │              ┌─────────────────────────┐       │              │
           │              │  MIDDLEWARE LAYER         │       │              │
           │              │  ┌───────────────────┐ │       │              │
           │              │  │  authenticateToken   │ │       │              │
           │              │  │  guestRateLimit    │ │       │              │
           │              │  └───────────────────┘ │       │              │
           │              └─────────────────────────┘       │              │
           │                                        │              │
┌─────────────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │  PostgreSQL   │  │    Redis      │  │    Redis      │  │PostgreSQL │  │
│  │  - users       │  │ - guest:*    │  │ - rate:*     │  │ - profiles │  │
│  │  - user_mfa    │  │ Sessions     │  │ Rate Limiting │  │ - user_*  │  │
│  │  - profiles    │  │ (1hr TTL)   │  │ (1hr window)  │  │ Tables   │  │
│  └───────────────┘  └──────────────┘  └──────────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Fluxo de dados

### Fluxo de convidado (não autenticado)

```
Usuário envia arquivo Idiomark
    │
    ▼
┌───────────────────┐
│  Web Playground    │
│  - Guest Session    │
│  - localStorage     │
└────────┬───────────┘
         │
         ▼ POST /api/v1/guest-sessions
┌─────────────────────────────┐
│  Guest Session Middleware     │
│  - Rate Limit Check          │
│  - Create Redis Entry          │
└────────┬────────────────────┘
         │
         ▼ Personality Extraction API
┌──────────────────────────────────┐
│  Core Package                   │
│  - Extract Personality            │
│  - Generate Results             │
└────────┬─────────────────────────┘
         │
         ▼ Save to Guest Session (Redis)
         │
         ▼ Show "Create Account" Prompt
         │
         ▼ User Clicks Signup → Migration Flow
```

### Fluxo de cadastro (transferência de convidado)

```
Usuário envia o formulário de cadastro
    │
    ▼ POST /api/v1/auth/signup
┌────────────────────────────────┐
│  Signup Handler                 │
│  1. Validate Email/Password     │
│  2. Hash Password (scrypt)       │
│  3. Create User Record           │
│  4. Generate Encryption Key      │
│  ┌─────────────────────────┐    │
│  │  GUEST SESSION HANDOFF  │    │
│  │  5. Check guest_session  │    │
│  │     cookie              │    │
│  │  6. Get guest data from  │    │
│  │     Redis              │    │
│  │  7. Encrypt with user's │    │
│  │     key               │    │
│  │  8. Create profile      │    │
│  │  9. Expire guest sess  │    │
│  └─────────────────────────┘    │
│  10. Generate JWT Token          │
│  11. Set session_cookie          │
└────────┬───────────────────────┘
         │
         ▼ 201 Created + Redirect to /account
```

### Fluxo de usuário autenticado

```
Usuário faz login
    │
    ▼ POST /api/v1/auth/login
┌────────────────────────────┐
│  Login Handler               │
│  1. scrypt Verify           │
│  2. Generate JWT Token        │
│  3. Set session_cookie        │
└────────┬────────────────────┘
         │
         ▼ Redirect to /account
         │
    ┌──┴─────────────────────────┐
    │  Authenticated User Session  │
    │  - JWT in httpOnly cookie  │
    │  - /account Settings         │
    │  - /account Billing          │
    │  - Cloud Save Button         │
    └──┬─────────────────────────┘
         │
         ▼ POST /api/v1/profiles (Save to Cloud)
┌───────────────────────────────────────┐
│  Profile Service                          │
│  1. authenticateToken Middleware          │
│  2. Get user's encryption key           │
│  3. AES-256-GCM encrypt personality      │
│  4. Store in PostgreSQL                  │
└─────────────────────────────────────────────┘
```

---

## Camadas de segurança

### Camada 1: Segurança de rede
- **Rate limiting**: por IP, específico por endpoint (Redis INCR)
- **CORS**: configurado para o domínio de produção
- **Cookies httpOnly**: tokens de sessão inacessíveis via XSS
- **Flag Secure**: cookies enviados apenas por HTTPS (produção)

### Camada 2: Autenticação
- **Hash de senhas**: scrypt com N=16384, saída de 64 bytes
- **Tokens JWT**: expiração de 30 dias, renovação contínua a cada 24 horas
- **Gerenciamento de sessão**: validação no servidor, apenas httpOnly
- **Suporte a MFA**: TOTP (RFC 6238) para 2FA

### Camada 3: Criptografia
- **Algoritmo**: AES-256-GCM (criptografia autenticada)
- **Gerenciamento de chaves**: chaves por usuário (32 bytes, aleatórias)
- **IV/Nonce**: IV aleatório de 96 bits por criptografia
- **Auth tag**: tag de autenticação de 128 bits (detecção de adulteração)
- **Armazenamento de chaves**: chaves criptografadas no PostgreSQL (tabela user_encryption_keys)

### Camada 4: Proteção de dados
- **Conformidade GDPR**: dados do usuário criptografados, exportáveis e apagáveis
- **Conformidade BIPA**: dados biométricos criptografados, consentimento rastreado
- **Privacidade por design**: nem o servidor consegue ler os dados de personalidade
- **Direito ao esquecimento**: DELETE /api/v1/profiles/:id remove todos os dados

---

## Modelo de ameaças

| Ameaça | Mitigação |
|--------|------------|
| **Força bruta em senhas** | Hash scrypt (lento), rate limiting (5/hora) |
| **Sequestro de sessão** | Cookies httpOnly, SameSite=lax, validação de JWT |
| **Roubo de sessão via XSS** | httpOnly impede acesso via JavaScript, expiração curta de token |
| **Ataques CSRF** | Atributo SameSite no cookie, validação de token em mudanças de estado |
| **Injeção de SQL** | Consultas parametrizadas (PostgreSQL $1, $2, etc.) |
| **Vazamento de dados** | Criptografia AES-256-GCM por usuário (banco roubado = inútil) |
| **Ameaça interna** | Chaves por usuário; nem administradores conseguem descriptografar dados de usuários |
| **Ataques de replay** | Expiração de JWT, verificação TOTP com janela de tempo |
| **Ataques MITM** | Apenas HTTPS, certificate pinning (produção) |

---

## Stack tecnológico

### Frontend
- **Framework**: Next.js 15+ (App Router)
- **UI**: Tailwind CSS + componentes shadcn/ui
- **Estado**: React Context (hook useAuth)
- **Armazenamento**: localStorage (sessões de convidado)

### Backend
- **Runtime**: Node.js 20+
- **Framework**: Fastify 4+
- **Banco de dados**: PostgreSQL 16+ (via @fastify/postgres)
- **Cache**: Redis 7+ (via ioredis)
- **Criptografia**: crypto nativo do Node.js (sem dependências externas)

### Bibliotecas
```json
{
  "dependencies": {
    "fastify": "^4.0.0",
    "@fastify/jwt": "^7.0.0",
    "@fastify/postgres": "^5.0.0",
    "ioredis": "^5.0.0",
    "next": "^15.0.0",
    "react": "^19.0.0"
  }
}
```

---

## Conformidade

### GDPR (Regulamento Geral de Proteção de Dados)
- ✅ **Base legal**: consentimento explícito no cadastro (checkbox obrigatório)
- ✅ **Minimização de dados**: apenas dados de personalidade armazenados
- ✅ **Direito de acesso**: GET /api/v1/profiles retorna os dados do usuário
- ✅ **Portabilidade de dados**: download do arquivo .idiomark a qualquer momento
- ✅ **Direito ao esquecimento**: DELETE /api/v1/profiles/:id remove todos os dados
- ✅ **Rastreamento de consentimento**: timestamps gdpr_consent_at, marketing_consent_at
- ✅ **Criptografia**: AES-256-GCM fornece medidas de segurança adequadas

### BIPA (Biometric Information Privacy Act - Illinois)
- ✅ **Consentimento por escrito**: checkbox explícito no cadastro
- ✅ **Retenção de dados**: o usuário pode excluir a qualquer momento
- ✅ **Criptografia**: dados biométricos criptografados em repouso
- ✅ **Sem venda**: consentimento de marketing opcional, rastreado separadamente
- ✅ **Sem divulgação**: flag is_public com padrão false

### CCPA (California Consumer Privacy Act)
- ✅ **Direito de saber**: página /account mostra todos os dados armazenados
- ✅ **Direito de exclusão**: opção de exclusão da conta
- ✅ **Direito de cancelamento**: checkbox de consentimento de marketing
- ✅ **Sem venda**: dados nunca vendidos a terceiros

---

## Documentação relacionada

- **Referência da API** - Todos os endpoints e esquemas
- [Documentação de segurança](/SECURITY) - Análise detalhada de segurança
- [Guia de implantação](./deployment) - Configuração e instalação
- [Guia do desenvolvedor](./developer) - Contribuição e extensão

---

## Changelog

| Versão | Data | Alterações |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | Implementação inicial de autenticação própria |
