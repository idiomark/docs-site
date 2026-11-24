# Documentação de segurança do Idiomark

**Versão**: 1.0.0 | **Última atualização**: 10/02/2026

Este documento descreve considerações de segurança, boas práticas e diretrizes de implementação para o Idiomark.

---

## Tabela de conteúdos

1. [Visão geral](#overview)
2. [Privacidade dos dados](#data-privacy)
3. [Segurança do OAuth](#oauth-security)
4. [Segurança de arquivos](#file-security)
5. [Segurança da API](#api-security)
6. [Boas práticas de privacidade](#privacy-best-practices)
7. [Checklist de auditoria de segurança](#security-audit-checklist)
8. [Reporte de vulnerabilidades](#vulnerability-reporting)

---

## Visão geral {#overview}

O Idiomark foi projetado com uma arquitetura **privacidade em primeiro lugar**. O protocolo prioriza o controle do usuário, a minimização de dados e o tratamento transparente dos dados ao longo de todo o ciclo de extração, análise e inferência.

### Princípios de segurança

1. **Controle do usuário**: os usuários são donos dos seus dados e perfis de personalidade
2. **Minimização de dados**: apenas os dados necessários são coletados e processados
3. **Transparência**: toda coleta e processamento de dados é divulgado
4. **Sem armazenamento bruto permanente**: os dados das plataformas são processados, não arquivados
5. **Seguro por padrão**: todas as implementações seguem boas práticas de segurança

---

## Privacidade dos dados {#data-privacy}

### Quais dados são coletados

O Idiomark coleta **dados de personalidade derivados** de conteúdo público ou de propriedade do usuário nas plataformas. O protocolo não armazena conteúdo bruto das plataformas permanentemente.

| Tipo de dado | Fonte | Duração do armazenamento | Política de retenção |
|-----------|--------|------------------|------------------|
| **Conteúdo público** | Twitter, GitHub, Reddit | Transitório (processado imediatamente) | Não retido |
| **Metadados do usuário** | APIs das plataformas | Apenas na sessão | Limpos ao concluir |
| **Tokens OAuth** | Autorização da plataforma | Apenas armazenamento seguro | Revogáveis |
| **Arquivos Idiomark** | Análise gerada | Controlados pelo usuário | Gerenciados pelo usuário |

### Classificação dos dados

```
┌─────────────────────────────────────────────────────────────┐
│                    CLASSIFICAÇÃO DE DADOS                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  DADOS PÚBLICOS         ← Tweets, issues, comentários (públicos)    │
│       ↓                                                    │
│  DADOS DERIVADOS        ← Métricas de personalidade (agregadas)     │
│       ↓                                                    │
│  DADOS SENSÍVEIS      ← Tokens OAuth, credenciais (protegidos)│
│       ↓                                                    │
│  DADOS PESSOAIS       ← Identidade do usuário, preferências (privados) │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Diretrizes de armazenamento de dados

#### Dados brutos das plataformas

**NÃO DEVEM** ser armazenados permanentemente. O conteúdo bruto das plataformas (tweets, issues, comentários) deve:

1. Ser buscado e processado em memória
2. Ser convertido para o formato normalizado imediatamente
3. Ser descartado após a extração da personalidade

```typescript
// RUIM: armazenar dados brutos das plataformas
const rawTweets = await fetchTweets()
await db.save('raw_tweets', rawTweets) // ❌ Viola a privacidade

// BOM: processar e descartar
const rawTweets = await fetchTweets()
const normalized = rawTweets.map(t => normalize(t))
const personality = await analyze(normalized)
// rawTweets é coletado pelo garbage collector ✅
```

#### Armazenamento de arquivos Idiomark

Os arquivos Idiomark contêm **métricas de personalidade derivadas**, não conteúdo bruto. Ao armazenar arquivos Idiomark:

1. Use armazenamento controlado pelo usuário (sistema de arquivos local, nuvem fornecida pelo usuário)
2. Implemente criptografia opcional para deployments sensíveis
3. Inclua o timestamp nos metadados para fins de responsabilização

```typescript
// Armazenamento recomendado de arquivos Idiomark
interface IdiomarkStorage {
  save(file: IdiomarkFile, options: {
    encrypt?: boolean,
    key?: string,
    location: 'local' | 'user-cloud'
  }): Promise<void>
}
```

### Política de retenção

| Tipo de dado | Período de retenção | Mecanismo de exclusão |
|-----------|------------------|--------------------|
| Conteúdo bruto das plataformas | 0 segundos | Imediato após o processamento |
| Dados de sessão | 24 horas | Limpeza automática da sessão |
| Tokens OAuth | Até a revogação | Revogação iniciada pelo usuário |
| Arquivos Idiomark | Indefinido | Exclusão controlada pelo usuário |
| Resultados de jobs | 7 dias | Limpeza automática |

---

## Segurança do OAuth {#oauth-security}

### Fluxo PKCE (recomendado)

As implementações do Idiomark DEVEM usar **PKCE (Proof Key for Code Exchange)** em todos os fluxos OAuth 2.0 onde houver suporte.

#### Exemplo de implementação

```typescript
// Gera o code verifier e o challenge
async function generatePKCE() {
  // 1. Cria o code verifier (aleatório criptograficamente)
  const codeVerifier = generateRandomString(43)

  // 2. Cria o code challenge (hash SHA-256)
  const encoder = new TextEncoder()
  const data = encoder.encode(codeVerifier)
  const digest = await crypto.subtle.digest('SHA-256', data)
  const codeChallenge = base64URLEncode(digest)

  return { codeVerifier, codeChallenge }
}

// Requisição de autorização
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

### Tratamento de tokens

#### Armazenamento seguro

Os tokens OAuth DEVEM ser armazenados com segurança:

```typescript
// Configuração baseada em variáveis de ambiente
const oauthConfig = {
  clientId: process.env.PLATFORM_CLIENT_ID,
  clientSecret: process.env.PLATFORM_CLIENT_SECRET, // Apenas no servidor
  redirectUri: process.env.PLATFORM_REDIRECT_URI
}

// Armazenamento de tokens (nunca exponha ao cliente)
interface TokenStorage {
  getToken(userId: string): Promise<string | null>
  setToken(userId: string, token: string): Promise<void>
  deleteToken(userId: string): Promise<void>
}
```

#### Ciclo de vida dos tokens

```typescript
// Renovação de token com tratamento de erros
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
      // Revoga o token em caso de falha na renovação
      await revokeToken(refreshToken)
      throw new Error('Token refresh failed')
    }

    return await response.json()
  } catch (error) {
    // Limpa o armazenamento local de tokens
    await tokenStorage.delete(userId)
    throw error
  }
}
```

### Limitação de scopes

As implementações do Idiomark DEVEM solicitar os **scopes mínimos necessários**:

| Plataforma | Scopes exigidos | Propósito |
|----------|-----------------|---------|
| Twitter | `tweet.read`, `users.read` | Ler tweets e perfil do usuário |
| GitHub | `read:user`, `repo` (apenas status) | Ler perfil do usuário e metadados de repos |
| Reddit | `history`, `read` | Ler o histórico de posts do usuário |

```typescript
// Configuração de scopes por plataforma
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

### Segurança do parâmetro state

Sempre use um parâmetro state seguro e imprevisível:

```typescript
// Geração de state criptograficamente segura
function generateState(): string {
  const array = new Uint8Array(16)
  crypto.getRandomValues(array)
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

// Armazena o state no servidor para verificação
interface StateStore {
  set(state: string, timestamp: number): void
  get(state: string): { timestamp: number } | null
  delete(state: string): void
}

// Verifica o state no callback
async function handleCallback(code: string, state: string, redirectUri: string) {
  const stored = stateStore.get(state)

  if (!stored) {
    throw new Error('Invalid state parameter')
  }

  // Verifica a idade do state (rejeita após 10 minutos)
  if (Date.now() - stored.timestamp > 10 * 60 * 1000) {
    stateStore.delete(state)
    throw new Error('State expired')
  }

  stateStore.delete(state)

  // Prossegue com a troca por token...
}
```

---

## Segurança de arquivos {#file-security}

### Estrutura do arquivo Idiomark

O formato de arquivo `.idiomark` foi projetado para ser **autocontido** e **seguro**:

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

### Integridade do arquivo

Os arquivos Idiomark DEVEM incluir uma assinatura para verificação de integridade:

```typescript
// Geração da assinatura
import { createHash } from 'crypto'

function signIdiomarkFile(idiomarkData: IdiomarkFile): string {
  // Exclui o campo signature do hash
  const { signature, ...dataToSign } = idiomarkData

  // Ordena as chaves para um hash consistente
  const normalized = JSON.stringify(dataToSign, Object.keys(dataToSign).sort())

  // Cria o hash SHA-256
  return createHash('sha256').update(normalized).digest('hex')
}

// Verificação da assinatura
function verifyIdiomarkFile(idiomarkData: IdiomarkFile): boolean {
  const { signature } = idiomarkData

  if (!signature) {
    return false // Arquivos sem assinatura não são confiáveis
  }

  const computed = signIdiomarkFile(idiomarkData)
  return computed === signature
}
```

### Tratamento de dados sensíveis

Os arquivos Idiomark NÃO DEVEM conter:

- **Conteúdo bruto das plataformas** (tweets, posts, comentários na íntegra)
- **Credenciais privadas** (chaves de API, tokens)
- **Informações de identificação pessoal** (PII) além dos metadados necessários
- **Conteúdo de terceiros** (conteúdo de usuários que não sejam a entidade)

```typescript
// Sanitização de conteúdo antes da geração do Idiomark
function sanitizeContent(content: NormalizedContent[]): SanitizedContent[] {
  return content.map(item => ({
    id: item.id,
    text: item.text,
    // Remove os dados brutos da plataforma
    timestamp: item.timestamp,
    metrics: item.metrics,
    metadata: {
      language: item.metadata?.language,
      // Remove metadados sensíveis
      hashtags: item.metadata?.hashtags,
      mentions: item.metadata?.mentions
    }
  }))
}
```

### Criptografia de arquivos (opcional)

Para deployments sensíveis, os arquivos Idiomark podem ser criptografados:

```typescript
// Criptografia opcional AES-256-GCM
import { createCipheriv, createDecipheriv, randomBytes, scrypt } from 'crypto'

async function encryptIdiomarkFile(
  idiomarkData: IdiomarkFile,
  password: string
): Promise<{ data: Buffer; iv: Buffer; salt: Buffer }> {
  const salt = randomBytes(16)
  const iv = randomBytes(16)

  // Deriva a chave a partir da senha
  const key = await scrypt(password, salt, 32) as Buffer

  // Criptografa os dados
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

## Segurança da API {#api-security}

### Rate limiting

Todos os adaptadores de plataforma DEVEM respeitar os limites de taxa das plataformas:

```typescript
// Rate limiting do Twitter (300 requisições a cada 3 horas)
interface RateLimiter {
  requests: number
  maxRequests: number
  windowStart: number
  windowDuration: number
}

async function checkRateLimit(limiter: RateLimiter): Promise<void> {
  const now = Date.now()
  const windowElapsed = now - limiter.windowStart

  // Reinicia a janela se expirada
  if (windowElapsed > limiter.windowDuration) {
    limiter.requests = 0
    limiter.windowStart = now
  }

  // Aguarda se o limite foi atingido
  if (limiter.requests >= limiter.maxRequests) {
    const waitTime = limiter.windowDuration - windowElapsed
    await sleep(waitTime)
    limiter.requests = 0
    limiter.windowStart = Date.now()
  }

  limiter.requests++
}
```

#### Limites específicos por plataforma

| Plataforma | Limite de taxa | Implementação |
|----------|-----------|----------------|
| Twitter | 300 req / 3h | Janela deslizante |
| GitHub | 5000 req / h | Baseado em headers |
| Reddit | 60 req / min | Janela fixa |

### Validação de entrada

Todas as entradas da API DEVEM ser validadas:

```typescript
// Validação de plataformas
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

// Validação do tamanho da amostra
function validateSampleSize(size: number): ValidationResult {
  if (size < 10) return { valid: false, error: 'Minimum 10 items required' }
  if (size > 10000) return { valid: false, error: 'Maximum 10000 items allowed' }
  return { valid: true }
}

// Validação do nome de arquivo
function validateFilename(filename: string): ValidationResult {
  if (!filename || filename.length === 0 || filename.length > 255) {
    return { valid: false, error: 'Filename must be 1-255 characters' }
  }

  // Previne path traversal
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    return { valid: false, error: 'Invalid filename characters' }
  }

  // Previne extensões executáveis
  if (/\.(exe|sh|bat|cmd|ps1)$/i.test(filename)) {
    return { valid: false, error: 'Executable files not allowed' }
  }

  return { valid: true }
}
```

### Autenticação

Para deployments em produção, implemente autenticação da API:

```typescript
// Middleware de autenticação por chave de API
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

  // Consulta a chave no banco de dados
  const key = await db.apiKeys.findUnique({ where: { key: apiKey } })

  if (!key || key.revoked) {
    return null
  }

  // Verifica o limite de taxa
  const usage = await db.apiUsage.count({
    where: { apiKeyId: key.id, timestamp: { gte: Date.now() - 3600000 } }
  })

  if (usage >= key.rateLimit) {
    throw new Error('Rate limit exceeded')
  }

  return key
}
```

### Tratamento de erros

Nunca exponha informações sensíveis nas mensagens de erro:

```typescript
// RUIM: expor detalhes internos
return NextResponse.json({
  error: 'Database connection failed: Connection refused at localhost:5432'
}, { status: 500 })

// BOM: mensagem de erro genérica
return NextResponse.json({
  error: 'Internal server error',
  code: 'INTERNAL_ERROR'
}, { status: 500 })

// Para desenvolvimento, use logging verboso no servidor
console.error('Database error:', {
  message: error.message,
  stack: error.stack,
  timestamp: new Date().toISOString()
})
```

---

## Boas práticas de privacidade {#privacy-best-practices}

### Consentimento do usuário

O consentimento explícito DEVE ser obtido antes da extração de dados:

```typescript
interface ConsentRecord {
  userId: string
  platforms: string[]
  timestamp: number
  ipAddress: string
  userAgent: string
}

// Rastreamento de consentimento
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

// Verificação de consentimento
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

### Direito à exclusão

Os usuários DEVEM poder excluir seus dados:

```typescript
// Conformidade com GDPR/CCPA
async function deleteUserData(userId: string): Promise<void> {
  // Exclui os arquivos Idiomark
  await db.idiomarkFiles.deleteMany({ where: { userId } })

  // Exclui os registros de consentimento
  await db.consents.deleteMany({ where: { userId } })

  // Exclui os tokens OAuth
  await db.oauthTokens.deleteMany({ where: { userId } })

  // Exclui o histórico de jobs
  await db.extractionJobs.deleteMany({ where: { userId } })

  // Registra a exclusão para auditoria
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

### Portabilidade de dados

Os usuários DEVEM poder exportar seus dados:

```typescript
// Funcionalidade de exportação de dados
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

### Análise que preserva a privacidade

Use agregação e anonimização:

```typescript
// Métricas anonimizadas
interface AnonymizedMetrics {
  sampleSize: number
  timeframe: { from: string; to: string }
  platform: string
  // Sem identificadores do usuário
}

// Privacidade diferencial para métricas
function addNoise(value: number, epsilon: number = 0.1): number {
  // Adiciona ruído de Laplace para privacidade diferencial
  const scale = 1 / epsilon
  const u = Math.random() - 0.5
  return value + -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u))
}
```

---

## Checklist de auditoria de segurança {#security-audit-checklist}

### Revisão de implementação

- [ ] OAuth 2.0 com PKCE implementado
- [ ] Validação do parâmetro state
- [ ] Armazenamento de tokens é seguro (nunca exposto ao cliente)
- [ ] Rate limiting implementado por plataforma
- [ ] Validação de entrada em todos os endpoints da API
- [ ] Codificação de saída para prevenir XSS
- [ ] Prevenção de injeção de SQL (queries parametrizadas)
- [ ] Proteção contra CSRF para operações que alteram estado

### Proteção de dados

- [ ] Dados brutos das plataformas não armazenados permanentemente
- [ ] Arquivos Idiomark não contêm conteúdo bruto
- [ ] Consentimento do usuário obtido antes da extração
- [ ] Direito à exclusão implementado
- [ ] Funcionalidade de exportação de dados disponível
- [ ] Opções de criptografia disponíveis para deployments sensíveis
- [ ] Registro de auditoria para eventos de segurança

### Segurança da API

- [ ] Autenticação por chave de API para produção
- [ ] Rate limiting por chave de API
- [ ] Limites de tamanho de requisição
- [ ] Configurações de timeout
- [ ] Mensagens de erro não expõem detalhes internos
- [ ] Headers de segurança (CORS, CSP, etc.)
- [ ] Apenas HTTPS em produção

### Adaptadores de plataforma

- [ ] Scopes mínimos solicitados
- [ ] Limites de taxa das plataformas respeitados
- [ ] Renovação de tokens implementada
- [ ] Tratamento de erros para falhas de API
- [ ] Suporte a paginação para grandes conjuntos de dados
- [ ] Tratamento de timeout para requisições de rede

### Conformidade

- [ ] Conformidade com GDPR (usuários da UE)
- [ ] Conformidade com CCPA (usuários da Califórnia)
- [ ] Política de privacidade publicada
- [ ] Termos de serviço publicados
- [ ] Política de cookies (se aplicável)
- [ ] Acordo de processamento de dados disponível

---

## Reporte de vulnerabilidades {#vulnerability-reporting}

### Divulgação responsável

Se você descobrir uma vulnerabilidade de segurança, por favor reporte-a de forma responsável.

### Processo de reporte

1. **E-mail**: envie os detalhes para `security@idiomark.org`
2. **Inclua**: descrição, passos para reproduzir, avaliação de impacto
3. **Prazo**: nosso objetivo é responder em até 48 horas
4. **Divulgação**: divulgação coordenada após a correção ser publicada

### Política de segurança

- Investigamos todas as vulnerabilidades reportadas
- Creditamos os pesquisadores em nossos avisos de segurança
- Trabalhamos com os pesquisadores para entender e corrigir os problemas
- Mantemos confidencialidade durante o processo de correção

### Bug bounty

No momento, não temos um programa formal de bug bounty. No entanto, reconhecemos a divulgação responsável e podemos oferecer recompensas por vulnerabilidades críticas, a nosso critério.

### Avisos de segurança

Os avisos de segurança anteriores serão publicados em:
```
https://github.com/idiomark/security-advisories
```

---

## Recursos adicionais

### Documentação relacionada

- [Especificação Idiomark](./spec.md) - Especificação completa do protocolo
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [PKCE RFC 7636](https://datatracker.ietf.org/doc/html/rfc7636)

### Padrões de segurança

- **OWASP Top 10**: riscos de segurança de aplicações web
- **OWASP ASVS**: padrão de verificação de segurança de aplicações
- **GDPR**: Regulamento Geral de Proteção de Dados
- **CCPA**: California Consumer Privacy Act

### Contato

Para dúvidas ou preocupações de segurança:
- E-mail: `security@idiomark.org`
- Chave PGP: disponível no keyserver

---

**Copyright (C) 2026 Contribuidores do Idiomark. Licenciado sob BUSL 1.1.**
