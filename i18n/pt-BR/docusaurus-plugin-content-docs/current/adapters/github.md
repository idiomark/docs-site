---
title: Github
sidebar_label: Github
---

# @idiomark/adapter-github

Adaptador GitHub para o sistema Idiomark (Personality Compression Protocol). Este adaptador extrai dados relevantes de personalidade de perfis do GitHub, incluindo commits, issues, pull requests, comentários e discussions.

## Instalação

```bash
npm install @idiomark/adapter-github
```

## Autenticação

Você precisará de um Personal Access Token do GitHub para usar este adaptador. Crie um em: https://github.com/settings/tokens

**Escopos necessários:**
- `public_repo` - Para acesso a repositórios públicos
- `read:org` - Se acessar repositórios de organizações

## Uso

### Uso Básico

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here'
})

// Authenticate
await adapter.authenticate()

// Fetch all data with default options (last 90 days, limit 100)
const content = await adapter.fetchData()

// Extract raw text for personality analysis
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} items from: ${metadata.sources.join(', ')}`)
```

### Uso Avançado

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here',
  username: 'specific-username' // Optional: will be fetched from token
})

// Fetch with custom options
const content = await adapter.fetchData({
  limit: 500,              // Maximum number of items to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,    // Include comments and replies
  includeReactions: true   // Include reaction data
})

// Normalize content to standard Idiomark format
const normalized = content.map(item => adapter.normalize(item))
```

### Buscar Tipos Específicos de Dados

```typescript
// Fetch only commits
const commits = await adapter.fetchCommits({
  limit: 200,
  startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // Last 90 days
  endDate: new Date()
})

// Fetch only issues
const issues = await adapter.fetchIssues({ limit: 50 })

// Fetch only pull requests
const pullRequests = await adapter.fetchPullRequests({ limit: 50 })

// Fetch comments
const comments = await adapter.fetchComments({ limit: 100 })

// Fetch discussions (if enabled on repos)
const discussions = await adapter.fetchDiscussions({ limit: 50 })

// Fetch user profile
const profile = await adapter.fetchUserProfile()
```

## Fontes de Dados

O adaptador extrai sinais de personalidade de múltiplas fontes:

### 1. Perfil do Usuário
- Bio e localização
- Empresa e blog
- Data de criação da conta
- Estatísticas públicas de atividade (seguidores, repositórios, etc.)

### 2. Commits
- Mensagens de commit (revelam o estilo de comunicação)
- Frequência de commits
- Contexto do repositório (linguagem, domínio)
- Padrões de code review (via comentários de commit)

### 3. Issues
- Títulos e descrições de issues
- Como o usuário formula problemas
- Linguagem técnica utilizada
- Padrões de colaboração (labels, reações)

### 4. Pull Requests
- Descrições de PRs
- Abordagem de code review
- Tomada de decisão técnica
- Estilo de colaboração

### 5. Comentários
- Comunicação em code reviews
- Explicações técnicas
- Tom e estilo em discussões
- Padrões de interação

### 6. Discussions (quando disponíveis)
- Engajamento com a comunidade
- Padrões de liderança
- Compartilhamento de conhecimento

## Sinais de Personalidade Detectados

O adaptador captura estes sinais relevantes de personalidade:

### Estilo de Comunicação
- Linguagem técnica vs. informal
- Diretividade nos comentários de code review
- Uso de emojis em mensagens
- Padrões de pergunta vs. afirmação

### Domínios Técnicos
- Linguagens de programação (dos repositórios)
- Frameworks e ferramentas (do código/commits)
- Áreas de especialização (de issues/PRs)

### Padrões de Colaboração
- Como dá feedback
- Reação a críticas
- Liderança em discussões
- Comportamento de mentoria

### Padrões de Trabalho
- Frequência e horários de commits
- Nível de detalhe das descrições de PRs
- Estilo de reportar issues
- Preferências de organização de código

## Rate Limiting

O adaptador trata os rate limits da API do GitHub automaticamente:

**Não autenticado:**
- API Core: 60 requisições/hora
- API de Busca: 10 requisições/minuto

**Autenticado:**
- API Core: 5.000 requisições/hora
- API de Busca: 30 requisições/minuto

O adaptador aguarda automaticamente os resets de rate limit quando necessário. Considere usar um token para limites melhores.

## Tratamento de Erros

```typescript
try {
  const content = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    console.error('Invalid token')
  } else if (error.message.includes('404')) {
    console.error('User or repository not found')
  } else if (error.message.includes('rate limit')) {
    console.error('Rate limit exceeded')
  }
}
```

### Perfis Privados

Se um usuário tiver um perfil privado ou o token não tiver permissões, o adaptador:
- Retorna `null` para dados do perfil
- Ignora repositórios privados
- Continua buscando dados públicos

## Formato de Saída

```typescript
interface GitHubAdapterOutput {
  rawContent: string[]        // Array of all text content
  metadata: {
    sampleSize: number        // Number of items extracted
    timeframe: {
      from: string           // ISO date string
      to: string            // ISO date string
    }
    sources: string[]         // Types of data collected
  }
}
```

## Limitações da API

1. **Histórico de Commits**: Limitado aos repositórios acessíveis pelo usuário. Repositórios privados exigem os escopos de token adequados.

2. **Discussions**: Disponíveis apenas se os repositórios tiverem GitHub Discussions habilitado.

3. **API de Busca**: Algumas consultas de busca avançadas podem não retornar todos os resultados devido ao ranking de busca do GitHub.

4. **Perfis Privados**: Dados limitados para usuários com configurações de privacidade rígidas.

5. **Dados Históricos**: Commits ou atividades muito antigos podem não estar acessíveis pela API.

## Exemplos

### Extrair Perfil Completo de Personalidade

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractGitHubPersonality(username: string, token: string) {
  const adapter = new GitHubAdapter({ token, username })
  await adapter.authenticate()

  // Fetch last 6 months of activity
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 1000,
    includeReplies: true
  })

  // Use Idiomark extractor to analyze
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: username,
      type: 'human',
      sources: ['github']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return idiomark
}
```

### Comparar Estilos de Desenvolvedores

```typescript
async function compareDevelopers(usernames: string[], token: string) {
  const results = await Promise.all(
    usernames.map(async (username) => {
      const adapter = new GitHubAdapter({ token, username })
      const { rawContent } = await adapter.extractRawText({ limit: 200 })

      // Analyze commit message style
      const commits = rawContent.filter(c => c.type === 'commit')
      const avgCommitLength = commits.reduce((sum, c) =>
        sum + c.text.split(' ').length, 0
      ) / commits.length

      return { username, avgCommitLength, totalCommits: commits.length }
    })
  )

  return results
}
```

## Contribuindo

Contribuições são bem-vindas! Consulte o repositório principal do Idiomark para as diretrizes.

## Licença

BUSL 1.1

## Links

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [Documentação da GitHub REST API](https://docs.github.com/en/rest)
