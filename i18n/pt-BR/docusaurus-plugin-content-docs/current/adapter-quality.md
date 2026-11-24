# Padrões de Qualidade de Adapters

Este documento define os critérios de qualidade que todos os adapters do Idiomark devem atender para serem aceitos no repositório oficial.

## Visão geral

Os adapters do Idiomark devem atender a padrões rigorosos de qualidade para garantir confiabilidade, segurança e manutenibilidade. Esses padrões são aplicados por meio de verificações automatizadas de CI/CD e revisão manual de código.

## Checklist de qualidade

### 1. Implementação da interface

- [ ] **Implementa a interface BaseAdapter**
  - A propriedade `name` é um identificador string único
  - O método `authenticate()` retorna `Promise<boolean>`
  - O método `fetchData()` retorna `Promise<RawContent[]>`
  - O método `normalize()` retorna `NormalizedContent`

```typescript
// Required interface implementation
export class MyAdapter implements PlatformAdapter {
  readonly name: string = 'myplatform'
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

### 2. Tipos TypeScript

- [ ] **Definições de tipos abrangentes**
  - Todos os tipos de resposta da API estão definidos em `types.ts`
  - Nenhum tipo `any` usado (exceto no campo de dados `raw`)
  - Modo strict habilitado no `tsconfig.json`
  - Todas as funções exportadas têm anotações de tipo
  - Tipos genéricos estão devidamente restringidos

```typescript
// Good: Properly typed
interface APIResponse<T> {
  data: T[]
  pagination: PaginationInfo
}

// Bad: Using any
interface APIResponse {
  data: any[]
}
```

- [ ] **Cobertura de tipos**: 100% (todo o código é tipado)

### 3. Rate limiting

- [ ] **Rate limiting implementado**
  - Respeita os rate limits documentados da plataforma
  - Usa um rate limiter configurável
  - Trata headers `Retry-After` quando presentes
  - Implementa backoff exponencial para novas tentativas

```typescript
// Required rate limiting
class MyAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({
    requests: 300,
    window: 15 * 60 * 1000 // 15 minutes
  })

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    await this.rateLimiter.wait() // Always rate limit
    // ... fetch data
  }
}
```

### 4. Tratamento de erros

- [ ] **Tratamento de erros abrangente**
  - Todas as chamadas de API envolvidas em try/catch
  - Tipos de erro específicos para diferentes modos de falha
  - Erros de autenticação são diferenciados de erros de rate limit
  - Erros de rede são registrados e repetidos quando apropriado
  - O usuário recebe mensagens de erro claras

```typescript
// Required error types
export class AuthError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends Error {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded')
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

export class NetworkError extends Error {
  constructor(message: string, public retryable: boolean = true) {
    super(message)
    this.name = 'NetworkError'
  }
}
```

- [ ] **Checklist de tratamento de erros**:
  - [ ] 401 Unauthorized -> `AuthError` com mensagem clara
  - [ ] 403 Forbidden -> `AuthError` com detalhes de permissão
  - [ ] 429 Too Many Requests -> `RateLimitError` com tempo de espera
  - [ ] 5xx Server Errors -> `NetworkError` (recuperável)
  - [ ] Falhas de rede -> `NetworkError` (recuperável)
  - [ ] Respostas malformadas -> erro de validação com detalhes

### 5. Cobertura de testes

- [ ] **Cobertura de testes > 80%**
  - Testes unitários para todos os métodos públicos
  - Testes de integração para chamadas de API (quando possível)
  - Testes de caminhos de erro
  - Cobertura de casos extremos

```bash
# Required test commands
pnpm test                      # Run all tests
pnpm test:coverage            # Generate coverage report
pnpm test:adapter myplatform  # Test specific adapter
```

- [ ] **Requisitos de teste**:
  - [ ] Todos os métodos têm testes unitários
  - [ ] O fluxo de autenticação é testado
  - [ ] A normalização de dados é testada com várias entradas
  - [ ] Os casos de erro são testados (401, 429, 500, erros de rede)
  - [ ] O rate limiting é testado
  - [ ] Casos extremos são testados (respostas vazias, dados malformados, etc.)

### 6. Documentação

- [ ] **README.md completo**
  - Nome do adapter e breve descrição
  - Tipos de dados suportados (posts, comentários, etc.)
  - Instruções de configuração de autenticação
  - Link da documentação da API
  - Informações de rate limit
  - Código de exemplo de uso
  - Referência de variáveis de ambiente
  - Seção de solução de problemas

```markdown
# README.md Template

## @idiomark/adapter-myplatform

MyPlatform adapter for Idiomark personality extraction.

### Supported Data

- Posts
- Comments
- Reactions

### Authentication

This adapter uses OAuth 2.0. See [MyPlatform OAuth Guide](https://docs.myplatform.com/oauth) for setup.

### Rate Limits

- 300 requests per 15 minutes
- 10,000 requests per day

### Example Usage

\`\`\`typescript
import { MyPlatformAdapter } from '@idiomark/adapter-myplatform'

const adapter = new MyPlatformAdapter({
  accessToken: process.env.MYPLATFORM_TOKEN,
  userId: 'user123'
})

const data = await adapter.fetchData({ limit: 100 })
\`\`\`

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MYPLATFORM_TOKEN` | Yes | OAuth access token |
| `MYPLATFORM_USER_ID` | Yes | Your user ID |

### Troubleshooting

**Issue**: "Invalid access token"
**Solution**: Ensure your token is not expired and has the correct scopes.
```

- [ ] **Comentários no código**
  - Todos os métodos públicos têm comentários JSDoc
  - Lógica complexa é explicada em comentários
  - Chamadas a APIs externas são documentadas com URLs de origem

### 7. Segurança

- [ ] **Nenhuma credencial fixada no código**
  - Sem chaves de API, tokens ou senhas no código-fonte
  - Use variáveis de ambiente para todas as credenciais
  - O arquivo `.env.example` mostra as variáveis necessárias

```typescript
// Good: Use environment variables
const token = process.env.MYPLATFORM_TOKEN

// Bad: Hardcoded credentials
const token = 'sk_live_abc123...'
```

- [ ] **Varredura de segredos**
  - Todos os PRs são varridos em busca de segredos vazados
  - Use `gitleaks` ou ferramenta similar
  - Nunca faça commit de arquivos `.env`

- [ ] **Tratamento de credenciais**
  - [ ] Credenciais são passadas via construtor/config
  - [ ] Credenciais nunca são registradas em logs
  - [ ] Tokens são validados antes do uso
  - [ ] Dados sensíveis são mascarados em mensagens de erro

### 8. Qualidade de build

- [ ] **Compila sem warnings**
  - A compilação TypeScript funciona com `strict: true`
  - Sem warnings de ESLint
  - Sem dependências não utilizadas
  - O package.json tem os campos corretos

```bash
# Required build commands - all must succeed
pnpm build          # TypeScript compilation
pnpm lint           # ESLint checks
pnpm typecheck      # Type checking
```

### 9. Estilo de código

- [ ] **Segue as convenções do projeto**
  - Nomenclatura consistente (camelCase para variáveis, PascalCase para tipos)
  - Indentação de 2 espaços
  - Ponto e vírgula obrigatório
  - Aspas duplas para strings
  - Comprimento máximo de linha: 100 caracteres

```typescript
// Good style
async function fetchData(options: FetchOptions): Promise<RawContent[]> {
  const { limit = 100 } = options
  return await this.api.get('/posts', { limit })
}

// Bad style
async function fetch_data(options:any){
  return await this.get('/posts')
}
```

### 10. Desempenho

- [ ] **Busca de dados eficiente**
  - Minimiza chamadas à API
  - Usa paginação para grandes conjuntos de dados
  - Implementa cache onde apropriado
  - Evita buscas de dados redundantes

```typescript
// Good: Batch requests when possible
const posts = await this.fetchPosts(limit)
const comments = await Promise.all(
  posts.map(post => this.fetchComments(post.id))
)

// Bad: Sequential requests
for (const post of posts) {
  await this.fetchComments(post.id) // Slow!
}
```

- [ ] **Eficiente em memória**
  - Usa streaming para respostas grandes quando possível
  - Libera recursos após o uso
  - Evita vazamentos de memória (event listeners, timers)

### 11. Qualidade dos dados

- [ ] **Normalização de dados adequada**
  - Todos os campos obrigatórios são preenchidos
  - Datas são strings ISO 8601
  - O conteúdo de texto é limpo (HTML removido, etc.)
  - Métricas são números, não strings
  - As informações do autor estão completas

```typescript
// Required normalization format
{
  id: string
  platform: 'myplatform'
  type: 'post' | 'comment' | 'reply'
  text: string                    // Cleaned text content
  timestamp: string               // ISO 8601 format
  author: {
    id: string
    username: string
    name: string
  }
  metrics?: {
    likes?: number
    shares?: number
    replies?: number
  }
  raw: any                        // Preserve original data
}
```

### 12. Metadados

- [ ] **Metadados do pacote**
  - O `package.json` tem todos os campos obrigatórios
  - A versão segue semver
  - A descrição é clara e precisa
  - As keywords incluem 'idiomark', 'adapter' e o nome da plataforma
  - O campo repository aponta para o repositório do Idiomark

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark personality extraction",
  "keywords": ["idiomark", "adapter", "myplatform", "personality"],
  "repository": {
    "type": "git",
    "url": "https://github.com/idiomark/idiomarkengine.git",
    "directory": "packages/adapters/myplatform"
  }
}
```

## Verificações automatizadas

### Pipeline de CI/CD

Todos os adapters são verificados automaticamente no CI:

```yaml
# .github/workflows/adapter-test.yml
steps:
  - name: Build adapter
    run: pnpm build --filter @idiomark/adapter-${{ adapter }}

  - name: Type check
    run: pnpm typecheck --filter @idiomark/adapter-${{ adapter }}

  - name: Lint
    run: pnpm lint --filter @idiomark/adapter-${{ adapter }}

  - name: Run tests
    run: pnpm test --filter @idiomark/adapter-${{ adapter }}

  - name: Check coverage
    run: pnpm test:coverage --filter @idiomark/adapter-${{ adapter }}
```

### Script de validação

Execute antes de submeter:

```bash
# Validate adapter against all quality standards
pnpm adapter validate myplatform

# Output:
# ✅ Implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is comprehensive
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials
# ✅ Build succeeds
# ✅ All checks passed!
```

## Critérios de revisão manual

### Checklist de revisão de código

Os maintainers verificarão manualmente:

1. **Arquitetura**
   - Separação limpa de responsabilidades
   - Uso adequado de injeção de dependência
   - Sem duplicação de código
   - Segue o template de adapter

2. **Segurança**
   - Validação de entrada
   - Codificação de saída
   - Tratamento seguro de credenciais
   - Sem dados sensíveis em logs

3. **Documentação**
   - README claro com exemplos
   - Comentários inline para lógica complexa
   - Documentação da API precisa
   - Guia de solução de problemas útil

4. **Testes**
   - Os testes cobrem os caminhos felizes
   - Os testes cobrem os caminhos de erro
   - Os testes são manuteníveis
   - Os dados mock são realistas

## Motivos comuns de rejeição

| Problema | Por que importa | Como corrigir |
|-------|----------------|------------|
| Credenciais fixadas no código | Risco de segurança | Use variáveis de ambiente |
| Tratamento de erros ausente | O adapter vai quebrar | Adicione try/catch com erros específicos |
| Sem rate limiting | Vai exceder os limites da API | Implemente um rate limiter |
| Cobertura de testes baixa | Bugs chegarão aos usuários | Adicione mais testes |
| Tipos ausentes | Erros em tempo de execução | Adicione tipos TypeScript |
| Sem documentação | Outros não conseguem usá-lo | Escreva um README completo |
| Compila com warnings | Preocupações de qualidade | Corrija todos os warnings |

## Template para novos adapters

Use o template oficial de adapter:

```bash
# Generate a new adapter with all required scaffolding
pnpm cli generate adapter

# Or manually copy the template
cp -r templates/adapter-template packages/adapters/myplatform
```

O template inclui:

- Configurações TypeScript pré-configuradas
- Implementações de exemplo
- Estrutura de testes pronta
- Template de README
- Configuração de CI/CD

## Recursos

- [Guia de Implementação de Adapters](./contributing-adapters.md)
- [Interface PlatformAdapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts)
- [Adapters de Exemplo](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters)
- [Script de Validação](https://github.com/idiomark/idiomarkengine/blob/main/scripts/validate-adapter.ts)

---

**Lembre-se**: os padrões de qualidade existem para garantir que os adapters do Idiomark sejam confiáveis, seguros e manuteníveis. Em caso de dúvida, pergunte em uma GitHub Discussion ou PR!
