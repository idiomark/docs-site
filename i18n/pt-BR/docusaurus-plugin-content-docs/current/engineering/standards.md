# Idiomark - Padrões de Engenharia

> **Última atualização**: 2026-02-11
> **Mantenedor**: Equipe Central de Engenharia
> **Status**: Ativo

## Sumário

1. [Filosofia de engenharia](#engineering-philosophy)
2. [Padrões de qualidade de código](#code-quality-standards)
3. [Requisitos de teste](#testing-requirements)
4. [Processo de code review](#code-review-process)
5. [Requisitos de documentação](#documentation-requirements)
6. [Padrões de desempenho](#performance-standards)
7. [Padrões de segurança](#security-standards)
8. [Processo de release](#release-process)

---

## Filosofia de engenharia {#engineering-philosophy}

### Princípios fundamentais

Nossa cultura de engenharia se apoia nestas crenças fundamentais:

1. **Aberto por padrão** - toda ferramenta interna deve ser construída pensando no uso público
2. **Velocidade com infraestrutura estável** - iteração rápida sobre fundamentos confiáveis
3. **Opiniões fortes, mantidas com flexibilidade** - temos padrões fortes, mas acolhemos ideias melhores
4. **Entregar é uma feature** - código sem polimento em produção não ajuda ninguém
5. **Progresso medido** - se você não consegue medir, não consegue melhorar

### O "porquê" por trás dos nossos padrões

Esses padrões existem para minimizar a carga cognitiva dos engenheiros que trabalham em todo o codebase. Ao abrir qualquer arquivo neste monorepo, você deve conseguir:

- Entender os padrões arquiteturais em 5 minutos
- Saber onde os testes vivem e como executá-los
- Encontrar a documentação das APIs públicas
- Entender a estratégia de tratamento de erros

---

## Padrões de qualidade de código {#code-quality-standards}

### Bases de linguagem e runtime

| Componente | Justificativa de versão |
|-----------|-------------------|
| **Node.js** | 18+ LTS - cache assíncrono, fetch nativo, ESM estável |
| **TypeScript** | 5.7+ - narrowing de tipos mais recente, suporte a decorators |
| **pnpm** | 9+ - monorepo eficiente, peer deps estritas |
| **Vitest** | 2+ - ESM nativo, compatível com Jest, execuções mais rápidas |

### Padrões TypeScript

#### Configuração do modo estrito

Todos os pacotes DEVEM usar configuração estrita do TypeScript:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true
  }
}
```

**Justificativa**: `noUncheckedIndexedAccess` previne bugs de acesso a undefined que representam ~15% dos erros de runtime em codebases TypeScript.

#### Imports de tipos

**USE** imports somente de tipos para tipos:

```typescript
// ✅ GOOD
import type { IdiomarkFile, Personality } from '@idiomark/core';
import { IdiomarkExtractor } from '@idiomark/core';

// ❌ BAD
import { IdiomarkFile, Personality, IdiomarkExtractor } from '@idiomark/core';
```

**Por quê**: permite melhor tree-shaking e previne uso acidental em runtime de imports somente de tipos.

#### Interface vs Type

| Use Interface | Use Type |
|---------------|----------|
| APIs públicas que podem ser estendidas | Union types, mapped types |
| Contratos de classes | Assinaturas de funções, tuplas |
| Formas de objetos extensíveis | Transformações de tipos complexas |

```typescript
// ✅ GOOD: Interface for public API
export interface PlatformAdapter {
  fetchContent(options: FetchOptions): Promise<NormalizedContent[]>;
  normalize(raw: RawContent): NormalizedContent;
}

// ✅ GOOD: Type for unions
export type AuthType = 'bearer_token' | 'oauth2' | 'api_key' | 'basic';

// ✅ GOOD: Type for mapped types
export type FetchOptionsByPlatform<T extends string> = {
  [K in T]: FetchOptions;
};
```

#### Convenções de nomenclatura

| Categoria | Convenção | Exemplo |
|----------|------------|---------|
| **Interfaces** | PascalCase, sem prefixo | `PlatformAdapter`, `IdiomarkFile` |
| **Types** | PascalCase, sem prefixo | `FetchOptions`, `AuthConfig` |
| **Classes** | PascalCase | `IdiomarkExtractor`, `RateLimiter` |
| **Funções/Métodos** | camelCase | `fetchContent()`, `normalize()` |
| **Constantes** | UPPER_SNAKE_CASE | `MAX_RETRY_ATTEMPTS`, `DEFAULT_TIMEOUT` |
| **Membros privados** | camelCase com # | `#cache`, `#authManager` |
| **Nomes de arquivos** | kebab-case | `platform-adapter.ts`, `rate-limiter.ts` |

**Exceção**: parâmetros de tipos genéricos usam letra única maiúscula `T`, `K`, `V` ou descritivos `TConfig`, `TOptions`.

### Organização de código

#### Estrutura de arquivos por pacote

```
packages/{package-name}/
├── src/
│   ├── index.ts           # Public API barrel export
│   ├── types.ts           # Public type definitions
│   ├── {feature}.ts       # Feature implementations
│   ├── {feature}.test.ts  # Co-located tests
│   ├── utils/             # Internal utilities
│   │   └── {util}.ts
│   └── errors.ts          # Package-specific errors
├── package.json
├── tsconfig.json
└── README.md
```

#### Barrel exports

As APIs públicas DEVEM ser exportadas por meio de um arquivo barrel (`src/index.ts`):

```typescript
// src/index.ts
export { PlatformAdapter } from './platform-adapter.js';
export { RateLimiter } from './rate-limiter.js';
export type { FetchOptions, NormalizedContent } from './types.js';
export * from './errors.js';
```

**Por quê**: fornece um único ponto de importação para consumidores e permite uma superfície de API pública explícita.

### Tratamento de erros

#### Hierarquia de erros

Todos os pacotes DEVEM definir e lançar erros tipados:

```typescript
// ✅ GOOD: Typed error with code
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false,
    public cause?: Error
  ) {
    super(message);
    this.name = 'AdapterError';
  }
}

// Usage
throw new AdapterError(
  'Rate limit exceeded',
  'RATE_LIMIT_EXCEEDED',
  true,
  originalError
);
```

#### Padrão de tratamento de erros

```typescript
// ✅ GOOD: Explicit error handling
async function fetchWithRetry(url: string): Promise<Response> {
  try {
    return await fetch(url);
  } catch (error) {
    if (error instanceof NetworkError) {
      // Handle network-specific errors
      return handleNetworkError(error);
    }
    // Re-throw with context
    throw new AdapterError(
      `Failed to fetch ${url}`,
      'FETCH_FAILED',
      true,
      error as Error
    );
  }
}
```

### Padrões assíncronos

#### Sempre use async/await

```typescript
// ✅ GOOD
async function fetchContent(): Promise<Content[]> {
  const response = await fetch(url);
  const data = await response.json();
  return data.items;
}

// ❌ AVOID: Promises chains
function fetchContent(): Promise<Content[]> {
  return fetch(url)
    .then(r => r.json())
    .then(data => data.items);
}
```

#### Promise.all para operações paralelas

```typescript
// ✅ GOOD: Parallel fetching
async function fetchAllPlatforms(): Promise<Content[]> {
  const [github, twitter, reddit] = await Promise.all([
    fetchGitHub(),
    fetchTwitter(),
    fetchReddit()
  ]);
  return [...github, ...twitter, ...reddit];
}
```

#### Promise.allSettled para melhor esforço

```typescript
// ✅ GOOD: Best-effort fetching
async function fetchWithFallback(): Promise<Content[]> {
  const results = await Promise.allSettled([
    fetchPrimary(),
    fetchFallback()
  ]);

  return results
    .filter((r): r is PromiseFulfilledResult<Content[]> => r.status === 'fulfilled')
    .map(r => r.value);
}
```

### Comentários e documentação

#### Quando comentar

| Tipo de comentário | Quando usar |
|--------------|-------------|
| **JSDoc** | Todas as APIs públicas |
| **Inline** | Algoritmos complexos, lógica não óbvia |
| **TODO** | Soluções temporárias com issues abertas |
| **FIXME** | Bugs conhecidos com issues abertas |
| **NOTE** | Decisões arquiteturais que exigem contexto |

#### Formato JSDoc

```typescript
/**
 * Fetches content from a platform with rate limiting and retry.
 *
 * @example
 * ```ts
 * const adapter = new GitHubAdapter({ token: 'ghp_xxx' });
 * const content = await adapter.fetchContent({
 *   username: 'torvalds',
 *   limit: 100
 * });
 * ```
 *
 * @throws {AdapterError} When authentication fails
 * @throws {RateLimitError} When rate limit is exceeded (retryable)
 *
 * @param options - Fetch options including username/ID and limits
 * @returns Normalized content items ready for personality extraction
 */
async fetchContent(options: FetchOptions): Promise<NormalizedContent[]>
```

---

## Requisitos de teste {#testing-requirements}

### Metas de cobertura

| Tipo de pacote | Meta de cobertura | Caminhos críticos |
|--------------|-----------------|----------------|
| **Core** | 90%+ | 100% em extração e validação |
| **Adapters** | 80%+ | 100% em normalize() e mocking de fetch() |
| **CLI** | 70%+ | 100% no parsing de comandos |
| **Web** | 60%+ | 100% nas rotas de API |

**Nota**: cobertura é um piso, não um teto. Cobertura alta com testes ruins é pior que cobertura menor com testes excelentes.

### Organização dos testes

#### Estrutura de arquivos

```
packages/{package}/
├── src/
│   ├── {feature}.ts
│   └── {feature}.test.ts     # Unit tests (co-located)
└── test/
    ├── fixtures/              # Test data
    │   ├── github-responses.json
    │   └── sample-idiomark.idiomark
    ├── mocks/                 # Mock servers
    │   └── github-mock.ts
    └── integration/           # Integration tests
        └── adapter-flow.test.ts
```

### Categorias de teste

#### Testes unitários

**Propósito**: testar funções/classes individuais isoladamente

```typescript
import { describe, it, expect, vi } from 'vitest';
import { RateLimiter } from './rate-limiter.js';

describe('RateLimiter', () => {
  it('should throttle requests when tokens are depleted', async () => {
    const limiter = new RateLimiter({ tokens: 1, refillRate: 1 });

    // First request succeeds immediately
    await limiter.throttle();

    // Second request waits
    const start = Date.now();
    await limiter.throttle();
    const elapsed = Date.now() - start;

    expect(elapsed).toBeGreaterThanOrEqual(1000);
  });
});
```

#### Testes de integração

**Propósito**: testar interações entre componentes

```typescript
import { describe, it, expect, beforeAll } from 'vitest';
import { GitHubAdapter } from './github-adapter.js';
import { createMockServer } from '../test/mocks/github-mock.js';

describe('GitHubAdapter Integration', () => {
  const mockServer = createMockServer();

  beforeAll(async () => {
    await mockServer.start();
  });

  afterAll(async () => {
    await mockServer.stop();
  });

  it('should fetch and normalize user content', async () => {
    const adapter = new GitHubAdapter({
      token: 'test-token',
      baseUrl: mockServer.url
    });

    const content = await adapter.fetchContent({ username: 'test-user' });

    expect(content).toHaveLength(5);
    expect(content[0]).toMatchObject({
      platform: 'github',
      type: 'commit'
    });
  });
});
```

### Fixtures de teste

#### Gerenciamento de fixtures

```typescript
// test/fixtures/github.ts
export const githubUserResponse = {
  login: 'octocat',
  id: 583231,
  // ... full response shape
};

export const githubCommitsResponse = [
  {
    sha: 'abc123',
    commit: { message: 'Initial commit' },
    author: { login: 'octocat' }
  }
];

// Test usage
import { githubUserResponse } from '../../test/fixtures/github.js';

vi.mocked(global.fetch).mockResolvedValueOnce({
  ok: true,
  json: async () => githubUserResponse
} as Response);
```

### Estratégia de mocking

#### Mocking de HTTP

```typescript
import { vi } from 'vitest';
import { createMockFetch } from './test/mock-fetch.js';

const mockFetch = createMockFetch({
  'https://api.github.com/users/octocat': {
    status: 200,
    body: { login: 'octocat', id: 583231 }
  },
  'https://api.github.com/users/octocat/repos': {
    status: 200,
    body: [{ name: 'Hello-World', full_name: 'octocat/Hello-World' }]
  }
});

global.fetch = mockFetch;
```

#### Mocking de adapters

```typescript
import { MockAdapter } from './test/mocks/mock-adapter.js';

const mockAdapter = new MockAdapter({
  platform: 'test-platform',
  normalize: (raw) => ({
    platform: 'test-platform',
    type: 'post',
    content: raw.body,
    timestamp: new Date(raw.created_at).toISOString(),
    metadata: {}
  })
});
```

### Nomenclatura de testes

Use nomes descritivos que descrevam comportamento:

```typescript
// ✅ GOOD: Descriptive
it('should retry on 5xx errors up to max attempts', () => {});

// ❌ BAD: Vague
it('retries', () => {});

// ✅ GOOD: Context + behavior
describe('when rate limit is exceeded', () => {
  it('should wait for reset before retrying', () => {});
  it('should emit rate limit event', () => {});
});
```

---

## Processo de code review {#code-review-process}

### Fluxo de revisão

```
[Open PR] → [Auto-checks] → [Reviewer Assigned] → [Review] → [Address] → [Approve] → [Merge]
```

### Verificações automáticas (obrigatórias antes da revisão)

Todos os PRs DEVEM passar por:

1. **Pipeline de CI** - todos os testes passam em todos os alvos de SO
2. **Verificação de tipos** - `pnpm -r type-check` com zero erros
3. **Lint** - `pnpm -r lint` com zero avisos (ou exceções documentadas)
4. **Build** - `pnpm -r build` produz artefatos válidos
5. **Cobertura** - a cobertura não pode diminuir (exceções exigem justificativa)

### Critérios de revisão

#### Obrigatórios (bloqueantes)

- **Correção**: o código faz o que diz fazer
- **Segurança de tipos**: nenhum tipo `any` sem justificativa documentada
- **Tratamento de erros**: tratamento adequado para todos os caminhos de falha
- **Testes**: os testes cobrem a funcionalidade nova
- **Documentação**: APIs públicas têm comentários JSDoc

#### Desejáveis (não bloqueantes)

- **Desempenho**: sem regressões óbvias de desempenho
- **Consistência**: segue os padrões existentes no codebase
- **Legibilidade**: o código é fácil de entender
- **Manutenibilidade**: fácil de modificar no futuro

### SLA de resposta à revisão

| Solicitante | SLA do revisor | SLA de follow-up |
|-----------|--------------|---------------|
| Equipe central | 24 horas | 8 horas após o endereçamento |
| Comunidade | 48 horas | 24 horas após o endereçamento |
| Urgente (hotfix) | 2 horas | 1 hora após o endereçamento |

### Formato da revisão

```markdown
## Review Summary

**Overall**: ✅ Approve | 🔄 Changes Requested | ❌ Not Ready

### Must Fix
- [ ] Item 1 blocking approval

### Suggestions
- [ ] Optional improvement 1

### Nitpicks
- [ ] Minor style point (feel free to ignore)

### Questions
- Question about implementation approach
```

---

## Requisitos de documentação {#documentation-requirements}

### Tipos de documentação

| Tipo | Local | Frequência de atualização | Responsável |
|------|----------|------------------|-------|
| **Docs de API públicas** | `packages/*/README.md` | A cada mudança de API | Responsável do pacote |
| **Docs de arquitetura** | `docs/engineering/` | Por decisão | Equipe central |
| **Runbooks** | `docs/operations/` | Por incidente | Equipe de ops |
| **Guia de contribuição** | `contributing.md` | Trimestral | Equipe central |
| **Changelog** | `CHANGELOG.md` | Por release | Gerente de release |

### Padrões de documentação

#### Estrutura do README

Todo pacote DEVE ter um README com:

```markdown
# @idiomark/package-name

[One sentence description]

## Installation

\`\`\`bash
pnpm add @idiomark/package-name
\`\`\`

## Quick Start

\`\`\`typescript
import { Feature } from '@idiomark/package-name';

const instance = new Feature();
await instance.doSomething();
\`\`\`

## API Reference

### `Feature.doSomething()`

Description...

**Parameters**:
- `options: FeatureOptions` - Configuration options

**Returns**: `Promise<Result>`

**Throws**:
- `FeatureError` - When...

## Examples

See [examples/](./examples/) for more usage examples.

## Contributing

See [contributing.md](../../contributing.md) for contribution guidelines.
```

#### Padrões de documentação de API

Todas as APIs públicas DEVEM documentar:

1. **Propósito** - o que a API faz
2. **Parâmetros** - com tipos e descrições
3. **Retorno** - com tipo e descrição
4. **Exceções** - tipos de erro e condições
5. **Exemplo** - trecho de código de uso
6. **Desempenho** - complexidade de tempo/espaço quando relevante

#### Registros de Decisões de Arquitetura

Os ADRs DEVEM seguir o modelo:

```markdown
# ADR-{number}: {Title}

**Status**: Accepted | Proposed | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2

## Context

What is the problem we're trying to solve? What are the constraints?

## Decision

What are we doing? Include technical details.

## Consequences

What are the pros/cons? What does this enable? What constraints does this introduce?

## Alternatives Considered

What other options did we consider and why did we not choose them?
```

---

## Padrões de desempenho {#performance-standards}

### Metas de desempenho

| Componente | Meta | Medição | Limite de alerta |
|-----------|--------|-------------|----------------|
| **CLI Extract** | menor que 30s para 1.000 itens | Tempo ponta a ponta | maior que 60s |
| **Adapter Fetch** | menor que 5s por 100 itens | Duração da requisição | maior que 10s |
| **Normalização** | menor que 100ms por item | Tempo de CPU | maior que 200ms |
| **Análise** | menor que 60s por 10k caracteres | LLM + processamento | maior que 120s |
| **Resposta web** | menor que 200ms p95 | Tempo de resposta da API | maior que 500ms |
| **Cold start** | menor que 3s | Inicialização do servidor | maior que 5s |

### Profiling de desempenho

#### Antes de otimizar

1. **Meça primeiro**: use o profiling embutido para confirmar o gargalo
2. **Verifique o impacto**: a otimização afetará mais de 5% dos usuários?
3. **Considere a complexidade**: a otimização vale o custo de manutenção?

#### Ferramentas de profiling

```bash
# Node.js built-in profiler
node --prof script.js
node --prof-process isolate-0xnnnnnnnnnnnn.log > processed.txt

# CPU profiling
clinic doctor -- node-on-'your-command'

# Heap profiling
clinic heapprofiler -- on-the-fly -- node-on-'your-command'

# Flame graphs
0x -p $(pgrep node) --output flamegraph.svg
```

### Boas práticas de desempenho

#### Streaming para dados grandes

```typescript
// ✅ GOOD: Stream large responses
async function fetchLargeFile(url: string): Promise<NodeJS.ReadableStream> {
  const response = await fetch(url);
  return response.body;
}

// ❌ BAD: Load entire file into memory
async function fetchLargeFile(url: string): Promise<Buffer> {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}
```

#### Batching para requisições pequenas

```typescript
// ✅ GOOD: Batch small requests
async function fetchManyUsers(ids: string[]): Promise<User[]> {
  const batchSize = 100;
  const results = [];

  for (let i = 0; i < ids.length; i += batchSize) {
    const batch = ids.slice(i, i + batchSize);
    const response = await fetch(`/users?ids=${batch.join(',')}`);
    results.push(...await response.json());
  }

  return results;
}
```

#### Estratégia de cache

```typescript
// ✅ GOOD: Multi-level cache
class CacheManager {
  #l1Cache = new Map<string, any>();
  #l2Cache?: Redis;

  async get(key: string): Promise<any | null> {
    // L1: In-memory cache (fastest)
    if (this.#l1Cache.has(key)) {
      return this.#l1Cache.get(key);
    }

    // L2: Redis (fast)
    if (this.#l2Cache) {
      const value = await this.#l2Cache.get(key);
      if (value) {
        this.#l1Cache.set(key, value);
        return value;
      }
    }

    return null;
  }
}
```

---

## Padrões de segurança {#security-standards}

### Princípios de segurança

1. **Zero Trust** - verifique todas as entradas, mesmo de serviços internos
2. **Defesa em profundidade** - múltiplas camadas de controles de segurança
3. **Seguro por padrão** - configurações seguras prontas para uso
4. **Menor privilégio** - acesso mínimo necessário para a funcionalidade

### Tratamento de tokens

#### Nunca registre tokens em logs

```typescript
// ✅ GOOD: Redact tokens from logs
function sanitizeForLogging(config: Config): string {
  return JSON.stringify(config, (key, value) => {
    if (key.toLowerCase().includes('token') ||
        key.toLowerCase().includes('secret') ||
        key.toLowerCase().includes('password')) {
      return '[REDACTED]';
    }
    return value;
  });
}
```

#### Armazenamento de tokens

```typescript
// ✅ GOOD: Use environment variables for secrets
const token = process.env.GITHUB_TOKEN;

// ❌ BAD: Never hardcode tokens
const token = 'ghp_1234567890abcdef';

// ❌ BAD: Never commit tokens to git
// Even in comments or examples
```

### Validação de entrada

#### Valide toda entrada externa

```typescript
import { z } from 'zod';

const FetchOptionsSchema = z.object({
  username: z.string().min(1).max(39).regex(/^[a-zA-Z0-9-]+$/),
  limit: z.number().int().min(1).max(1000).default(100),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional()
});

// Always validate
const options = FetchOptionsSchema.parse(input);
```

### Gerenciamento de dependências

#### Auditoria de dependências

```bash
# Run before every release
pnpm audit

# Fix vulnerabilities
pnpm audit --fix

# Check for outdated dependencies
pnpm outdated

# Review licenses
pnpm licenses list
```

#### Critérios de aceitação de dependências

| Tipo de dependência | Critérios |
|-----------------|----------|
| **Produção** | Manutenção ativa, licença compatível, política de segurança |
| **Desenvolvimento** | Bem estabelecida, dependências mínimas |
| **Peer** | Faixa de versão exigida documentada |

### Checklist de segurança

Antes de entregar, verifique:

- [ ] Nenhum segredo hardcoded no código
- [ ] Toda entrada de usuário é validada
- [ ] Dependências auditadas e atualizadas
- [ ] Autenticação implementada corretamente
- [ ] Rate limiting configurado
- [ ] Mensagens de erro não vazam informações sensíveis
- [ ] CORS configurado corretamente para apps web
- [ ] Dependências aceitam PRs de Snyk/Dependabot

---

## Processo de release {#release-process}

### Versionamento

Seguimos o **Versionamento Semântico 2.0.0**:

- **MAJOR** - breaking changes
- **MINOR** - novas funcionalidades, compatível com versões anteriores
- **PATCH** - correções de bugs, compatível com versões anteriores

### Checklist de release

#### Pré-release

- [ ] Todos os testes passando
- [ ] Metas de cobertura atingidas
- [ ] Documentação atualizada
- [ ] CHANGELOG.md atualizado
- [ ] Versão atualizada em todos os pacotes
- [ ] Auditoria de segurança aprovada

#### Release

- [ ] Git tag criada: `v{version}`
- [ ] GitHub release publicada
- [ ] Pacotes publicados no npm
- [ ] Registro atualizado
- [ ] Anúncios publicados

#### Pós-release

- [ ] Monitorar regressões (24 horas)
- [ ] Acompanhar taxas de erro
- [ ] Coletar feedback dos usuários
- [ ] Documentar quaisquer problemas

### Processo de hotfix

```mermaid
graph LR
    A[Issue Found] --> B[Create Hotfix Branch]
    B --> C[Fix + Tests]
    C --> D[PR to Main]
    D --> E[Quick Review]
    E --> F[Merge]
    F --> G[Tag + Publish]
    G --> H[Backport to Release Branch]
```

Hotfixes contornam os SLAs normais de revisão, mas ainda exigem:

- [ ] Testes adicionados/atualizados
- [ ] Pelo menos uma aprovação
- [ ] CHANGELOG atualizado

### Plano de rollback

Todo release deve ter um procedimento de rollback documentado:

1. **npm deprecate** - marque a versão quebrada
2. **Reverter commit** - se possível, reverta a breaking change
3. **Hotfix** - corrija para frente se o revert não for possível
4. **Comunicar** - notifique os usuários sobre a solução alternativa

---

## Apêndice: referência rápida

### Comandos comuns

```bash
# Development
pnpm dev                    # Start all packages in watch mode
pnpm -r dev                 # Start all packages in watch mode
pnpm --filter @idiomark/core dev # Start specific package

# Building
pnpm -r build               # Build all packages
pnpm -r --filter ./packages/* build  # Build specific packages

# Testing
pnpm test                   # Run all tests
pnpm -r test                # Run tests in all packages
pnpm test --coverage        # Run tests with coverage

# Type Checking
pnpm -r type-check          # Type check all packages

# Linting
pnpm -r lint                # Lint all packages
pnpm -r lint --fix          # Auto-fix lint issues

# Release
pnpm release                # Interactive release workflow
pnpm release patch          # Bump patch version
```

### Configuração do editor

#### Configurações do VS Code (.vscode/settings.json)

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },
  "files.associations": {
    "*.idiomark": "json"
  }
}
```

#### Extensões recomendadas

- **TypeScript** - Microsoft
- **ESLint** - Microsoft
- **Prettier** - Prettier
- **Vitest** - Vitest
- **Error Lens** - Alexander
- **GitLens** - GitKraken

---

**Para dúvidas sobre esses padrões, abra uma discussão ou entre em contato com a equipe central.**
