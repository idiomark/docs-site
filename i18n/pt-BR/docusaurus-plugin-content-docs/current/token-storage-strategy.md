# Estratégia de armazenamento de tokens

**Data:** 12/02/2026
**Status:** Especificação técnica
**Aplica-se a:** Idiomark Connect, Adaptadores, Aplicações Web

## Resumo executivo

Este documento define a estratégia de armazenamento de tokens para as aplicações Idiomark. A abordagem recomendada é um **modelo híbrido**: usar armazenamento seguro no backend com tokens de sessão de vida curta no frontend.

**Princípio-chave:** Nunca armazene access tokens ou refresh tokens de longa duração no localStorage do navegador. Use o backend como um cofre de tokens seguro.

---

## Modelo de ameaças

### Contra o que estamos nos protegendo

| Ameaça | Descrição | Nível de risco |
|--------|-------------|------------|
| **Ataques XSS** | Scripts maliciosos leem o localStorage | ALTO |
| **Ataques CSRF** | Falsificação de requisições entre sites | MÉDIO |
| **Roubo físico do dispositivo** | Acesso não autorizado ao dispositivo | MÉDIO |
| **Ataques MITM** | Interceptação de rede (mitigada por HTTPS) | BAIXO |
| **Ameaça interna** | Funcionário/administrador comprometido | BAIXO |

### O que estamos protegendo

- **Tokens OAuth das plataformas** (Twitter, GitHub, Discord, etc.)
- **Chaves de API do Idiomark Connect**
- **Refresh tokens** para acesso de longa duração
- **Sessões de autenticação de usuários**

---

## Comparação: localStorage vs. armazenamento no backend

### localStorage / sessionStorage

#### Vantagens
- Implementação simples
- Não exige infraestrutura de backend
- Reduz a carga do servidor
- Leitura/escrita rápidas

#### Desvantagens
- **Acessível a qualquer JavaScript** (vulnerabilidade XSS)
- Sem expiração automática (exige limpeza manual)
- Não é criptografado por padrão
- Compartilhado entre subdomínios (possível vazamento)
- Não pode ser revogado centralmente
- Limitado a ~5-10MB

### Armazenamento seguro no backend

#### Vantagens
- **Protegido contra XSS** (JavaScript não consegue acessar)
- Capacidade de revogação centralizada
- Permite implementar criptografia em repouso
- Capacidades de registro de auditoria
- Suporta rotação segura de tokens
- Funciona entre dispositivos

#### Desvantagens
- Exige infraestrutura adicional
- Adiciona latência às operações com tokens
- Implementação mais complexa
- Exige gerenciamento seguro de sessões

---

## Estratégia recomendada: abordagem híbrida

### Arquitetura

```
┌─────────────────────────────────────────────────────────────────────┐
│                        NAVEGADOR DO USUÁRIO                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────┐      ┌─────────────────┐                       │
│  │   Frontend      │      │  Cookie httpOnly │                       │
│  │   (Next.js)     │◄────►│  (Session Token) │                       │
│  │                 │      │  - TTL de 15 min    │                       │
│  │  Nenhum token   │      │  - HttpOnly      │                       │
│  │  sensível       │      │  - Secure        │                       │
│  │  armazenado,    │      │  - SameSite      │                       │
│  │  só na memória  │      │                  │                       │
│  └────────┬────────┘      └─────────────────┘                       │
│           │                                                        │
└───────────┼────────────────────────────────────────────────────────┘
            │ HTTPS
            │
┌───────────┼────────────────────────────────────────────────────────┐
│           │              BACKEND (Cofre de Tokens)                       │
├───────────┼────────────────────────────────────────────────────────┤
│           ▼                                                        │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Armazenamento seguro                             │   │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │   │
│  │  │ Tokens das   │ │ Refresh     │ │ Chaves de API do         │   │   │
│  │  │ plataformas │ │ Tokens      │ │ Idiomark Connect         │   │   │
│  │  │ (criptografados) │ │ (criptografados) │ │ (criptografadas)         │   │   │
│  │  └─────────────┘ └─────────────┘ └─────────────────────┘   │   │
│  │                                                             │   │
│  │  - Criptografia em repouso (AES-256)                             │   │
│  │  - Rotação de tokens a cada refresh                               │   │
│  │  - Revogação centralizada                                   │   │
│  │  - Registro de auditoria                                            │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Camada de proxy de tokens                           │   │
│  │  GET  /api/tokens/:platform   → Retorna requisição via proxy      │   │
│  │  POST /api/tokens/:platform  → Armazena novo token             │   │
│  │  DEL  /api/tokens/:platform  → Revoga token                │   │
│  └─────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────┘
```

### Tipos de token e locais de armazenamento

| Tipo de token | Local de armazenamento | TTL | Estratégia de rotação |
|------------|------------------|-----|-------------------|
| **Access Token** (plataforma) | Backend criptografado | 1-2 horas | Renovação automática com refresh token |
| **Refresh Token** (plataforma) | Backend criptografado | 30-90 dias | Rotaciona a cada uso |
| **Chave de API** (Idiomark) | Backend criptografado | Sem expiração | Rotação manual |
| **Session Token** (auth de usuário) | Cookie httpOnly | 15 minutos | Renovado com atividade |
| **CSRF Token** | Validador respaldado no servidor | Por sessão | Regenerado em operações sensíveis |

---

## Diretrizes de implementação

### 1. Frontend (navegador)

```typescript
// ✅ BOM: nenhum token sensível armazenado
// Sessão tratada por cookie httpOnly
const response = await fetch('/api/extract', {
  method: 'POST',
  credentials: 'include', // Envia o cookie de sessão
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ platform: 'twitter', username })
})

// ❌ RUIM: nunca faça isso
localStorage.setItem('twitter_token', token)
localStorage.setItem('api_key', apiKey)
```

### 2. Backend (cofre de tokens)

```typescript
// Interface de armazenamento seguro de tokens
interface TokenVault {
  // Armazena token criptografado
  store(userId: string, platform: string, token: OAuthToken): Promise<void>

  // Recupera token para proxy da API
  retrieve(userId: string, platform: string): Promise<OAuthToken | null>

  // Revoga todos os tokens do usuário
  revokeAll(userId: string): Promise<void>

  // Rotaciona o refresh token
  rotateRefreshToken(userId: string, platform: string): Promise<string>
}

// Criptografia em repouso
class EncryptedTokenVault implements TokenVault {
  private encryptionKey: Buffer

  async store(userId: string, platform: string, token: OAuthToken) {
    const encrypted = await this.encrypt(token)
    await db.tokens.create({
      userId,
      platform,
      accessToken: encrypted.accessToken,
      refreshToken: encrypted.refreshToken,
      expiresAt: token.expiresAt
    })
  }
}
```

### 3. Padrão de proxy de tokens

```typescript
// O frontend solicita dados através do nosso backend
// O backend adiciona o token armazenado à requisição de saída
app.get('/api/proxy/twitter/user', async (req, res) => {
  const userId = req.session.userId

  // Recupera o token armazenado
  const token = await tokenVault.retrieve(userId, 'twitter')
  if (!token) {
    return res.status(401).json({ error: 'Not connected' })
  }

  // Faz a requisição ao Twitter com o token
  const twitterResponse = await fetch('https://api.twitter.com/2/users/me', {
    headers: { Authorization: `Bearer ${token.accessToken}` }
  })

  return res.json(await twitterResponse.json())
})
```

### 4. Gerenciamento de sessões

```typescript
// Configuração do cookie httpOnly
app.use(session({
  store: RedisStore({ client: redisClient }),
  secret: process.env.SESSION_SECRET,
  cookie: {
    httpOnly: true,      // Inacessível ao JavaScript
    secure: true,        // Apenas HTTPS
    sameSite: 'strict',  // Proteção contra CSRF
    maxAge: 15 * 60 * 1000, // 15 minutos
    path: '/'
  },
  rolling: true,         // Reinicia a expiração com atividade
  resave: false,
  saveUninitialized: false
}))
```

---

## Checklist de segurança

### Para o desenvolvimento
- [ ] Nenhum access token no localStorage ou sessionStorage
- [ ] Nenhum token em URLs ou parâmetros de query
- [ ] Cookies de sessão são httpOnly e secure
- [ ] Tokens CSRF em operações que alteram estado
- [ ] HTTPS obrigatório em produção

### Para o backend
- [ ] Tokens criptografados em repouso (AES-256 ou superior)
- [ ] Credenciais do banco de dados separadas das credenciais da aplicação
- [ ] Rotação de tokens implementada
- [ ] Endpoint centralizado de revogação
- [ ] Registro de auditoria para operações com tokens

### Para o fluxo OAuth
- [ ] Usar PKCE (Proof Key for Code Exchange)
- [ ] Parâmetro state para prevenir CSRF
- [ ] Validar o redirect_uri
- [ ] Usar URLs de redirecionamento seguras e aleatórias
- [ ] Códigos de autorização de vida curta

---

## Considerações específicas por plataforma

### Twitter/X
- Access tokens: 2 horas
- Exige rotação de refresh token
- Tem requisitos de segurança adicionais para a API v2

### GitHub
- Access tokens: válidos até serem revogados (sem expiração automática)
- Armazenar no backend com expiração manual (30 dias recomendado)
- Suporta scopes de token

### Discord
- Access tokens: ~7 dias
- Refresh tokens: 30 dias
- Exige armazenamento de token de webhook para aplicações de bot

---

## Caminho de migração

### Estado atual (se estiver usando localStorage)
1. **Imediato**: adicionar endpoints de armazenamento de tokens no backend
2. **Migrar**: migrar em massa os tokens existentes para o backend
3. **Descontinuar**: adicionar avisos para acesso via localStorage
4. **Remover**: eliminar o tratamento de tokens via localStorage

### Cronograma
| Fase | Duração | Ação |
|-------|----------|--------|
| 1 | Imediato | Construir o cofre de tokens no backend |
| 2 | 1 semana | Implementar o fluxo OAuth com armazenamento no backend |
| 3 | 2 semanas | Migrar os usuários existentes |
| 4 | 1 mês | Descontinuar o padrão localStorage |
| 5 | 2 meses | Remover os caminhos de código que usam localStorage |

---

## Recomendações para o Idiomark Connect

### Princípio central
> **"O navegador é um ambiente não confiável. Todas as credenciais sensíveis devem ser armazenadas no servidor com identificadores de sessão de vida curta."**

### Prioridade de implementação
1. **Fase 1** (MVP): cofre de tokens no backend com sessões httpOnly
2. **Fase 2**: rotação de tokens e revogação centralizada
3. **Fase 3**: sincronização multi-dispositivo com backup criptografado
4. **Fase 4**: módulo de segurança de hardware (HSM) para empresas

### Casos de uso aceitáveis para localStorage
| Tipo de dado | localStorage OK? | Observações |
|-----------|------------------|-------|
| ID de sessão (referência de token) | ✅ Sim | Apenas referência não sensível |
| Preferências do usuário | ✅ Sim | Configurações não sensíveis |
| Estado da UI | ✅ Sim | Estado temporário da interface |
| Access tokens | ❌ NÃO | Use o backend |
| Refresh tokens | ❌ NÃO | Use o backend |
| Chaves de API | ❌ NÃO | Use o backend |
| Senhas | ❌ NÃO | Nunca armazenar |

---

## Referências

- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [MDN: Web Storage API security considerations](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Stop using JWT for sessions](https://joeprevite.com/stop-using-jwt-for-sessions)

---

*Versão do documento: 1.0*
*Última atualização: 12/02/2026*
