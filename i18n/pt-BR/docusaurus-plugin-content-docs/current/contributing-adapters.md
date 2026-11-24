# Guia de Contribuição de Adapters

Obrigado pelo seu interesse em contribuir com um adapter de plataforma para o Idiomark! Este guia vai conduzi-lo pelo processo de criar, testar e submeter um novo adapter.

## Sumário

1. [Visão geral](#overview)
2. [Escolhendo um adapter para construir](#choosing-an-adapter-to-build)
3. [Usando o CLI gerador](#using-the-generator-cli)
4. [Estrutura do adapter](#adapter-structure)
5. [Diretrizes de implementação](#implementation-guidelines)
6. [Testando o seu adapter](#testing-your-adapter)
7. [Submetendo o seu adapter](#submitting-your-adapter)
8. [Processo de code review](#code-review-process)
9. [O que faz um adapter ser "bom"](#what-makes-a-good-adapter)

## Visão geral {#overview}

Os adapters do Idiomark conectam o protocolo a várias plataformas, permitindo a extração de personalidade de fontes diversas. Ao contribuir com um adapter, você ajuda a tornar o Idiomark mais útil para todos!

### Por que contribuir?

- **Reconhecimento**: seu nome no Hall of Fame e no README do adapter
- **Recompensas (bounties)**: ganhe bounties por adapters de alta prioridade (veja [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml))
- **Impacto**: ajude milhares de usuários a extrair a personalidade deles da sua plataforma favorita
- **Aprendizado**: ganhe experiência com TypeScript, integração de APIs e contribuição open source

### Fluxograma de contribuição

```
                    Start
                      |
                      v
           Check [bounties.yaml] or open issues
                      |
                      v
              Claim adapter (comment on issue)
                      |
                      v
        Use generator CLI: pnpm cli generate adapter
                      |
                      v
            Implement adapter logic
                      |
                      v
              Write tests (>80% coverage)
                      |
                      v
           Test locally: pnpm test --adapter <name>
                      |
                      v
            Validate: pnpm adapter validate <name>
                      |
                      v
                Submit PR
                      |
                      v
             Code review (2+ approvals)
                      |
                      v
                   Merge!
                      |
                      v
            Update Hall of Fame + Bounty
```

## Escolhendo um adapter para construir {#choosing-an-adapter-to-build}

### Verifique se já existem adapters

Antes de começar, verifique se um adapter já existe:

```bash
# List all adapters
pnpm ls --filter @idiomark/adapter-*

# Or check the adapters directory
ls packages/adapters/
```

### Navegue pelas requisições abertas de adapters

Veja as [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues?q=label%3Aadapter-request) com a label `adapter-request`.

### Confira os bounties

Adapters de alta prioridade com bounties estão listados em [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml):

```bash
# View available bounties
cat bounties.yaml
```

### Reivindique um adapter

Para evitar trabalho duplicado:

1. **Encontre uma issue aberta** para o adapter que você quer construir
2. **Comente `/claim`** para atribuí-la a você
3. **Se não houver issue**, crie uma com o [template de requisição de adapter](https://github.com/idiomark/idiomarkengine/blob/main/.github/ISSUE_TEMPLATE/adapter_request.md)

## Usando o CLI gerador {#using-the-generator-cli}

A forma mais rápida de criar um novo adapter é usando o nosso CLI gerador:

```bash
# From project root
pnpm cli generate adapter

# Interactive prompts:
# ? Adapter name (e.g., reddit): _
# ? Platform display name (e.g., Reddit): _
# ? API documentation URL: _
# ? Authentication method: _
#   - OAuth 2.0
#   - API Key
#   - Bearer Token
#   - None (public scraping)
# ? Rate limit (requests per window): _
# ? Rate limit window (seconds): _
# ? Include example README in generated adapter? Yes
```

O gerador vai:

- Criar a estrutura do pacote do adapter
- Gerar os tipos TypeScript para a API
- Implementar a interface `PlatformAdapter`
- Adicionar rate limiting básico
- Criar a estrutura de testes
- Gerar um template de README

## Estrutura do adapter {#adapter-structure}

Um adapter típico tem esta estrutura:

```
packages/adapters/myplatform/
├── src/
│   ├── index.ts           # Main adapter implementation
│   ├── types.ts           # Platform-specific TypeScript types
│   ├── api.ts             # API client wrapper
│   ├── auth.ts            # Authentication logic
│   ├── normalizer.ts      # Data normalization
│   └── __tests__/
│       ├── adapter.test.ts
│       ├── auth.test.ts
│       └── normalizer.test.ts
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md
└── .env.example           # Example credentials (NEAR commit real keys!)
```

### Exemplo de package.json

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark extraction",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "test": "vitest",
    "test:coverage": "vitest --coverage",
    "lint": "eslint src",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@idiomark/core": "workspace:*"
  },
  "devDependencies": {
    "@idiomark/tsconfig": "workspace:*",
    "typescript": "^5.7.3",
    "tsup": "^8.4.0",
    "vitest": "^2.0.0",
    "@vitest/coverage-v8": "^2.0.0"
  }
}
```

## Diretrizes de implementação {#implementation-guidelines}

### 1. Implemente a interface PlatformAdapter

```typescript
// src/index.ts
import type {
  PlatformAdapter,
  NormalizedContent,
  RawContent,
  FetchOptions
} from '@idiomark/core'

export interface MyPlatformAuth {
  accessToken: string
  userId?: string
}

export class MyPlatformAdapter implements PlatformAdapter {
  readonly name = 'myplatform'
  private auth: MyPlatformAuth
  private baseUrl = 'https://api.myplatform.com'

  constructor(auth: MyPlatformAuth) {
    this.auth = auth
  }

  async authenticate(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/verify`, {
        headers: {
          'Authorization': `Bearer ${this.auth.accessToken}`
        }
      })
      return response.ok
    } catch {
      return false
    }
  }

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    const { limit = 100, startDate, endDate } = options

    // Fetch data from the platform
    const posts = await this.fetchPosts(limit, startDate, endDate)
    const comments = await this.fetchComments(limit, startDate, endDate)

    return [...posts, ...comments]
  }

  normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: this.name,
      type: raw.type,
      text: raw.text,
      timestamp: raw.created_at,
      author: {
        id: raw.author.id,
        username: raw.author.username,
        name: raw.author.name
      },
      metrics: {
        likes: raw.likes_count,
        shares: raw.shares_count,
        replies: raw.replies_count
      },
      raw: raw
    }
  }

  private async fetchPosts(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }

  private async fetchComments(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }
}
```

### 2. Adicione tipos TypeScript adequados

```typescript
// src/types.ts
export interface MyPlatformUser {
  id: string
  username: string
  display_name: string
  avatar_url: string
  created_at: string
}

export interface MyPlatformPost {
  id: string
  text: string
  created_at: string
  author: MyPlatformUser
  likes_count: number
  shares_count: number
  replies_count: number
  type: 'post' | 'comment' | 'reply'
}

export interface MyPlatformResponse<T> {
  data: T[]
  pagination?: {
    next_cursor?: string
    has_more: boolean
  }
}
```

### 3. Trate o rate limiting

```typescript
// src/rate-limiter.ts
export class RateLimiter {
  private requests: number[] = []
  private readonly maxRequests: number
  private readonly windowMs: number

  constructor(maxRequests: number, windowSeconds: number) {
    this.maxRequests = maxRequests
    this.windowMs = windowSeconds * 1000
  }

  async wait(): Promise<void> {
    const now = Date.now()
    this.requests = this.requests.filter(t => now - t < this.windowMs)

    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0]
      const waitTime = this.windowMs - (now - oldestRequest)
      await new Promise(resolve => setTimeout(resolve, waitTime))
    }

    this.requests.push(Date.now())
  }
}

// Usage in adapter
private rateLimiter = new RateLimiter(300, 900) // 300 requests per 15 minutes

async fetchData(options: FetchOptions): Promise<RawContent[]> {
  await this.rateLimiter.wait()
  // ... make request
}
```

### 4. Adicione tratamento de erros

```typescript
// src/errors.ts
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false
  ) {
    super(message)
    this.name = 'AdapterError'
  }
}

export class AuthError extends AdapterError {
  constructor(message: string) {
    super(message, 'AUTH_ERROR', false)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends AdapterError {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded', 'RATE_LIMIT', true)
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

// Usage
if (response.status === 401) {
  throw new AuthError('Invalid access token')
}

if (response.status === 429) {
  const retryAfter = response.headers.get('Retry-After')
  throw new RateLimitError(retryAfter ? parseInt(retryAfter) : undefined)
}
```

### 5. Adicione enriquecimento de metadados

```typescript
// src/normalizer.ts
export function enrichMetadata(
  normalized: NormalizedContent,
  raw: any
): NormalizedContent {
  return {
    ...normalized,
    metadata: {
      language: raw.lang || 'en',
      has_media: !!raw.media?.length,
      hashtags: raw.entities?.hashtags?.map((h: any) => h.text) || [],
      mentions: raw.entities?.mentions?.map((m: any) => m.username) || [],
      urls: raw.entities?.urls?.map((u: any) => u.expanded_url) || [],
      is_reply: !!raw.in_reply_to_id,
      is_quote: !!raw.quoted_post_id,
      platform_specific: {
        // Add any platform-specific fields here
      }
    }
  }
}
```

## Testando o seu adapter {#testing-your-adapter}

### Testes unitários

Crie testes unitários abrangentes:

```typescript
// src/__tests__/adapter.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MyPlatformAdapter } from '../index'

describe('MyPlatformAdapter', () => {
  let adapter: MyPlatformAdapter
  let mockAuth = {
    accessToken: 'test-token',
    userId: 'test-user'
  }

  beforeEach(() => {
    adapter = new MyPlatformAdapter(mockAuth)
    vi.clearAllMocks()
  })

  describe('authenticate()', () => {
    it('should return true for valid credentials', async () => {
      const result = await adapter.authenticate()
      expect(result).toBe(true)
    })

    it('should return false for invalid credentials', async () => {
      const badAdapter = new MyPlatformAdapter({ accessToken: 'bad' })
      const result = await badAdapter.authenticate()
      expect(result).toBe(false)
    })
  })

  describe('normalize()', () => {
    it('should normalize a post correctly', () => {
      const raw = {
        id: '123',
        type: 'post',
        text: 'Hello world',
        created_at: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        likes_count: 10,
        shares_count: 5,
        replies_count: 2
      }

      const normalized = adapter.normalize(raw)

      expect(normalized).toEqual({
        id: '123',
        platform: 'myplatform',
        type: 'post',
        text: 'Hello world',
        timestamp: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        metrics: {
          likes: 10,
          shares: 5,
          replies: 2
        },
        raw: raw
      })
    })
  })

  describe('fetchData()', () => {
    it('should fetch data within date range', async () => {
      const start = new Date('2026-01-01')
      const end = new Date('2026-01-31')

      const data = await adapter.fetchData({
        limit: 50,
        startDate: start,
        endDate: end
      })

      expect(data.length).toBeGreaterThan(0)
      data.forEach(item => {
        const date = new Date(item.created_at)
        expect(date.getTime()).toBeGreaterThanOrEqual(start.getTime())
        expect(date.getTime()).toBeLessThanOrEqual(end.getTime())
      })
    })

    it('should handle rate limiting', async () => {
      // Mock many requests to test rate limiting
      const promises = Array.from({ length: 350 }, (_, i) =>
        adapter.fetchData({ limit: 1 })
      )

      await expect(Promise.all(promises)).resolves.toBeDefined()
    })
  })
})
```

### Cobertura de testes

Exigimos **cobertura de testes >80%** para todos os adapters:

```bash
# Run tests with coverage
pnpm test:coverage

# View coverage report
open coverage/index.html
```

### Testes de integração

Teste com credenciais reais de API (apenas localmente):

```typescript
// src/__tests__/integration.test.ts
import { describe, it, expect } from 'vitest'

describe.runIf(process.env.TEST_ADAPTER === 'myplatform')(
  'MyPlatformAdapter Integration',
  () => {
    it('should fetch real data from the platform', async () => {
      const adapter = new MyPlatformAdapter({
        accessToken: process.env.MYPLATFORM_TOKEN!,
        userId: process.env.MYPLATFORM_USER_ID!
      })

      const isValid = await adapter.authenticate()
      expect(isValid).toBe(true)

      const data = await adapter.fetchData({ limit: 10 })
      expect(data.length).toBeGreaterThan(0)
    })
  }
)
```

## Submetendo o seu adapter {#submitting-your-adapter}

### Checklist pré-envio

Antes de submeter, verifique:

- [ ] O adapter implementa a interface `PlatformAdapter`
- [ ] Todos os tipos TypeScript estão definidos
- [ ] O rate limiting está implementado
- [ ] O tratamento de erros cobre todos os casos extremos
- [ ] A cobertura de testes é >80%
- [ ] README com documentação da API e exemplos
- [ ] Nenhuma credencial fixada no código
- [ ] Compila sem warnings
- [ ] O linting passa
- [ ] Todos os testes passam

### Comando de validação

Execute o script de validação do adapter:

```bash
# Validate your adapter
pnpm adapter validate myplatform

# Expected output:
# ✅ Adapter implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is implemented
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials found
# ✅ Build succeeds
#
# Adapter is ready for submission! 🎉
```

### Criando um pull request

1. **Crie um branch de feature**:
   ```bash
   git checkout -b adapter/myplatform
   ```

2. **Faça commit das suas alterações**:
   ```bash
   git add packages/adapters/myplatform
   git commit -m "feat: add MyPlatform adapter

   - Implements OAuth 2.0 authentication
   - Fetches posts and comments
   - Handles rate limiting (300 req/15min)
   - Test coverage: 87%

   Closes #123"
   ```

3. **Envie para o seu fork**:
   ```bash
   git push origin adapter/myplatform
   ```

4. **Crie um PR** usando o [template de PR de adapter](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md)

## Processo de code review {#code-review-process}

### Cronograma de revisão

- **Revisão inicial**: 2-3 dias úteis
- **Atender ao feedback**: 1 semana
- **Revisão final**: 2-3 dias úteis
- **Merge**: após 2+ aprovações de maintainers

### Critérios de revisão

Os maintainers vão verificar:

1. **Conformidade com a interface**: implementa o `PlatformAdapter` corretamente?
2. **Segurança de tipos**: todos os tipos estão devidamente definidos?
3. **Tratamento de erros**: os casos extremos estão cobertos?
4. **Rate limiting**: respeita os limites da API?
5. **Cobertura de testes**: a cobertura é >80%?
6. **Documentação**: o README está completo?
7. **Segurança**: as credenciais são tratadas com segurança?

### Feedback comum

| Problema | Solução |
|-------|----------|
| Tratamento de erros ausente | Adicione try/catch com tipos de erro específicos |
| Cobertura de testes baixa | Adicione testes para casos extremos e caminhos de erro |
| Credenciais fixadas no código | Use variáveis de ambiente ou arquivos de configuração |
| Tipos incompletos | Defina todos os campos das respostas da API |
| Problemas de rate limiting | Implemente uma classe de rate limiter adequada |

## O que faz um adapter ser "bom" {#what-makes-a-good-adapter}

### Qualidades essenciais

- **Confiável**: funciona de forma consistente com diferentes entradas
- **Performático**: minimiza chamadas à API e usa cache
- **Resiliente**: trata erros de forma graceful e se recupera
- **Bem documentado**: README claro com exemplos
- **Bem testado**: cobertura de testes abrangente
- **Type-safe**: definições TypeScript completas

### Anti-padrões a evitar

- Fixar credenciais no código
- Ignorar rate limits
- Engolir erros silenciosamente
- Fazer chamadas de API desnecessárias
- Duplicar código (use utilitários compartilhados)
- Convenções de nomenclatura inconsistentes

### Boas práticas

1. **Use o rate limiter compartilhado** do `@idiomark/core`
2. **Siga a estrutura do template de adapter**
3. **Adicione comentários JSDoc** para todos os métodos públicos
4. **Forneça exemplos de saída** no README
5. **Inclua uma seção de solução de problemas** para issues comuns
6. **Aponte para a documentação oficial da API** com o guia de autenticação
7. **Especifique a política de retenção de dados** (o que fica em cache)

### Exemplos de bons adapters

- [`@idiomark/adapter-github`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/github) — OAuth 2.0, paginação, tipos completos
- [`@idiomark/adapter-twitter`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/twitter) — rate limiting, tratamento de erros, cache

## Onde obter ajuda

### Recursos

- [adapters-guide.md](./adapters-guide.md) — guia detalhado de implementação de adapters
- [adapter-quality.md](adapter-quality.md) — checklist de padrões de qualidade
- [Tipos Core do Idiomark](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) — definições de tipos
- [Adapters de exemplo](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters) — implementações de referência

### Comunidade

- **GitHub Issues**: relatos de bugs e requisições de funcionalidades
- **GitHub Discussions**: perguntas gerais e ideias
- **Discord**: (link para o servidor do Discord)

### Contato

Para issues urgentes ou preocupações de segurança, e-mail: security@idiomark.org

---

**Pronto para contribuir? Confira o [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) e reivindique um adapter hoje!**
