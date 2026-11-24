# Arquitetura do fluxo OAuth do Idiomark

## Propósito

O Idiomark foi projetado para a **soberania digital do próprio usuário** — os usuários extraem os PRÓPRIOS dados de personalidade via autenticação OAuth oficial. Esta NÃO é uma ferramenta de scraping.

## Padrões de autenticação

### 1. OAuth 2.0 (recomendado para soberania do usuário)

**Fluxo:**
```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│    Idiomark      │         │   Plataforma  │         │     Usuário    │
│   (Web UI)  │         │   (GitHub,   │         │  (Navegador)   │
│             │         │   Twitter,    │         │             │
└──────┬──────┘         │   Reddit...)  │         └──────┬──────┘
       │               └──────┬──────┘               │
       │                      │                       │
   1. Clique                     │                  2. Redirecionamento
      "Connect"                      │                  para o login
              │                            │                 na plataforma
              ▼                            │
    Gera                        ◄────────────────────────┘
   state+nonce
      & redireciona
       para a
    plataforma
       │
       │
    3. Armazena
     state
   (sessão)
       │
       │
    4. Redireciona
    o usuário com:
    - client_id
    - redirect_uri
    - scope
    - state
       │
       ▼
┌─────────────────────────────────┐
│     Usuário faz login           │
│     & concede permissão     │
│     à PRÓPRIA conta     │
└────────────┬────────────────┘
             │
   5. A plataforma
    redireciona
   de volta com:
   - code
   - state
             │
             ▼
┌─────────────────────────────────┐
│   O Idiomark recebe o callback      │
│   - Verifica o state           │
│   - Troca o code por token │
│   - Armazena o token com segurança    │
└────────────┬────────────────┘
             │
   6. Usa o token
   para buscar os
   DADOS do
   PRÓPRIO usuário
   AUTENTICADO
```

**Pontos-chave:**
- O usuário concede acesso à **PRÓPRIA CONTA**
- O token concede acesso apenas aos **dados do usuário autenticado**
- O Idiomark não consegue buscar dados de outros usuários
- O escopo é explícito (ex.: `read:org`, `read:user`)

---

### 2. Bot Token (Discord, Slack, Telegram)

**Padrão:**
```
O usuário cria um bot na plataforma → Recebe o bot token → Convida o bot para os PRÓPRIOS servidores
```

**Acesso:**
- O bot só pode acessar **servidores/canais onde foi convidado**
- O bot não pode acessar servidores sem convite
- O bot vê apenas as mensagens desses servidores

**Segurança:**
- O bot token deve ser um **segredo do lado do servidor** (nunca exposto no código do cliente)
- O usuário deve convidar o bot por conta própria (o Idiomark não pode convidar automaticamente)

---

### 3. Importação de arquivo local (Signal, WhatsApp)

**Padrão:**
```
O usuário exporta os dados da plataforma → Envia o arquivo .idiomark/.db → O parser lê o arquivo local
```

**Acesso:**
- Lê **apenas o arquivo exportado localmente**
- Não requer acesso à API
- O usuário fornece o arquivo explicitamente

**Segurança:**
- O processamento acontece **apenas no lado do cliente**
- Nenhum dado é enviado a servidor externo
- O arquivo é descartado após o parsing

---

### 4. Cookie de sessão/Scraping (TikTok, Behance)

**Padrão:**
```
O usuário fornece cookies de sessão → Faz scraping do perfil público → Frágil, pode violar os Termos de Serviço
```

**Acesso:**
- **Apenas dados públicos** (o que qualquer pessoa pode ver)
- Frágil (cookies expiram, plataformas bloqueiam scrapers)
- Pode violar os Termos de Serviço da plataforma

**Aviso:**
- Não recomendado para uso sério
- Use apenas quando não existir API oficial
- Marque claramente como "scraping" na interface

---

## Checklist de implementação

### Para cada adaptador OAuth

- [ ] Registrar o app OAuth no portal de desenvolvedores da plataforma
- [ ] Definir o redirect URI: `https://your-domain.com/api/oauth/callback/{platform}`
- [ ] Armazenar `client_id` e `client_secret` em variáveis de ambiente
- [ ] Implementar o parâmetro state para prevenir CSRF
- [ ] Armazenar os access tokens com segurança (cookies httpOnly ou banco de dados criptografado)
- [ ] Suporte a refresh token (se a plataforma oferecer)
- [ ] Tratar a expiração de tokens de forma elegante
- [ ] Oferecer botão "disconnect" para revogar o acesso

### Requisitos de segurança

- **Nunca** armazene tokens no localStorage (vulnerável a XSS)
- **Nunca** exponha o `client_secret` no código do lado do cliente
- **Sempre** use HTTPS para os callbacks OAuth
- **Sempre** valide o parâmetro state no callback
- **Sempre** use PKCE (Proof Key for Code Exchange) para clientes públicos

---

## URLs OAuth específicas por plataforma

### GitHub
- **Auth URL:** `https://github.com/login/oauth/authorize`
- **Token URL:** `https://github.com/login/oauth/access_token`
- **Scopes:** `read:user`, `read:org`, `repo` (para repositórios privados)
- **Docs:** https://docs.github.com/en/apps/oauth-apps

### Twitter/X
- **Auth URL:** `https://twitter.com/i/oauth2/authorize`
- **Token URL:** `https://api.twitter.com/2/oauth2/token`
- **Scopes:** `tweet.read`, `users.read`, `like.read`
- **Docs:** https://developer.twitter.com/en/docs/authentication/oauth-2-0

### Reddit
- **Auth URL:** `https://www.reddit.com/api/v1/authorize`
- **Token URL:** `https://www.reddit.com/api/v1/access_token`
- **Scopes:** `read`, `identity`, `history`, `subscribe`
- **Docs:** https://github.com/reddit-archive/reddit/wiki/OAuth2

### Discord
- **Auth URL:** `https://discord.com/oauth2/authorize`
- **Token URL:** `https://discord.com/api/oauth2/token`
- **Scopes:** Específicos de bot (`identify`, `guilds`, `messages.read`)
- **Docs:** https://discord.com/developers/docs/topics/oauth2

---

## Exemplo: handler de callback (Next.js App Router)

```typescript
// app/api/oauth/callback/[platform]/route.ts

import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { platform: string } }
) {
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const error = searchParams.get('error')

  // Trata erros
  if (error) {
    return NextResponse.redirect(
      `/extract?error=${encodeURIComponent(error)}`
    )
  }

  // Verifica o state (proteção contra CSRF)
  const savedState = await getStoredState(state)
  if (!savedState) {
    return NextResponse.redirect('/extract?error=invalid_state')
  }

  // Troca o code por token
  const token = await exchangeCodeForToken(params.platform, code)

  // Armazena o token com segurança (cookie httpOnly)
  const response = NextResponse.redirect('/extract')
  response.cookies.set(`idiomark_${params.platform}_token`, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 dias
    path: '/'
  })

  return response
}
```

---

## Estratégia de armazenamento de tokens

### Recomendado: sessão no lado do servidor

```
┌─────────────────────────────────────┐
│  Callback OAuth                 │
│  - Troca o code por token       │
│  - Cria sessão criptografada       │
│  - Retorna cookie httpOnly        │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Requisições subsequentes à API         │
│  - Cookie enviado automaticamente    │
│  - Servidor descriptografa a sessão      │
│  - Servidor faz a chamada à API       │
│  - Retorna os dados ao cliente      │
└─────────────────────────────────────┘
```

### Não recomendado: armazenamento no lado do cliente

```
❌ localStorage - Vulnerável a XSS
❌ sessionStorage - Vulnerável a XSS
❌ Parâmetros de URL - Registados em logs de acesso
```

---

## Declaração de privacidade e ética

**O Idiomark foi projetado para:**
- ✅ Usuários extraindo a PRÓPRIA pegada digital
- ✅ Criar perfis de personalidade portáteis
- ✅ Soberania sobre os dados pessoais

**O Idiomark NÃO foi projetado para:**
- ❌ Fazer scraping de dados públicos de terceiros
- ❌ Vigilância ou checagem de antecedentes
- ❌ Acessar dados privados sem consentimento
- ❌ Inteligência competitiva

**Os usuários devem:**
- Extrair dados apenas de contas que lhes pertencem
- Ter permissão explícita para os dados que acessam
- Respeitar os Termos de Serviço das plataformas
- Cumprir as leis de proteção de dados (GDPR, CCPA)

---

*Última atualização: 12/02/2025*
