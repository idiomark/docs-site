---
title: Medium
sidebar_label: Medium
---

# @idiomark/adapter-medium

Adaptador Medium para o Idiomark (extração de Personality & Content Profile). Este adaptador busca artigos longos, publicações e interações do usuário do Medium para análise de personalidade.

## Recursos

- **Posts**: Artigos completos via feed RSS (público) ou API (autenticado)
- **Publicações**: Publicações curadas para as quais o usuário contribui
- **Comentários**: Respostas e discussões nos posts do usuário
- **Highlights**: Trechos destacados pelo usuário em artigos
- **Séries**: Coleções de histórias em múltiplas partes
- **Análise de Estilo de Escrita**: Contagem de palavras, tempo de leitura, extração de tópicos

## Autenticação

O adaptador Medium suporta dois modos de operação:

### 1. Modo Feed RSS (Sem Autenticação)

Busca posts públicos via feeds RSS do Medium. Requer apenas o nome de usuário.

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  username: 'username-here'
})
```

### 2. Modo API OAuth (Autenticado)

Acesso completo ao conteúdo do usuário, incluindo comentários e highlights, via API OAuth do Medium.

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-medium-access-token',
  username: 'username-here'
})
```

Para obter um access token, você precisa registrar uma aplicação no Medium e concluir o fluxo OAuth 2.0. Veja a [documentação OAuth do Medium](https://docs.medium.com/docs/oauth-20) para detalhes.

## Rate Limiting

O adaptador implementa scraping educado com rate limits configuráveis:

- **Acesso ao Feed RSS**: máximo de 30 requisições/minuto
- **Intervalo Mínimo entre Requisições**: 1 segundo entre requisições
- **Tratamento Automático de Rate Limit**: Aguarda quando os limites são atingidos

## Uso

### Uso Básico (Feed RSS)

```typescript
import { MediumAdapter, createMediumAdapter } from '@idiomark/adapter-medium'

// Create adapter with username only
const adapter = new MediumAdapter({
  username: 'johndoe'
})

// Fetch user's posts
await adapter.authenticate()
const content = await adapter.fetchData({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Get structured output for Idiomark analysis
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,
  includeReplies: false,
  includeHighlights: false,
  includeSeries: false
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

### Uso Autenticado (Acesso Completo à API)

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-access-token',
  username: 'johndoe'
})

await adapter.authenticate()

// Fetch all content types
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,   // Publications user contributes to
  includeReplies: true,        // Comments on user's posts
  includeHighlights: true,     // User's highlights
  includeSeries: true          // Multi-part series
})
```

### Funções de Conveniência

```typescript
import { fetchUserPosts, fetchAuthenticatedPosts } from '@idiomark/adapter-medium'

// Quick fetch from RSS feed
const result = await fetchUserPosts('johndoe', {
  limit: 50
})

// Quick fetch with authentication
const result = await fetchAuthenticatedPosts('your-access-token', {
  limit: 50,
  includeReplies: true
})
```

## Tipos de Dados

| Tipo | Descrição | Autenticação Necessária |
|------|-------------|---------------|
| `post` | Artigos e posts de blog | Não (RSS) |
| `publication` | Publicações curadas | Parcial |
| `comment` | Discussões e respostas | Sim |
| `highlight` | Trechos destacados | Sim |
| `series` | Coleções em múltiplas partes | Sim |

## Estrutura de Saída

```typescript
{
  rawContent: string[]           // Text content for analysis
  metadata: {
    sampleSize: number           // Number of items fetched
    timeframe: {
      from: string              // ISO date start
      to: string                // ISO date end
    }
    sources: string[]           // Data types included
  }
  personalitySignals?: {
    writingStyle: {
      avgWordCount: number      // Average words per article
      avgReadingTime: number    // Average reading time (minutes)
      topics: string[]          // Extracted topics/tags
    }
    interests: {
      tags: string[]            // All tags used
      publications: string[]    // Publications contributed to
    }
    engagement: {
      totalClaps: number       // Total claps received
      totalComments: number    // Total comments made
    }
  }
}
```

## Opções de Busca

```typescript
interface MediumFetchOptions {
  limit?: number              // Maximum items to fetch (default: 50)
  startDate?: Date           // Filter posts after this date
  endDate?: Date             // Filter posts before this date
  includeReplies?: boolean    // Include comments (default: true)
  includePublications?: boolean // Include publications (default: true)
  includeHighlights?: boolean  // Include highlights (default: false)
  includeSeries?: boolean      // Include series (default: false)
}
```

## Gerenciamento de Rate Limit

```typescript
// Check rate limit status
const stats = adapter.getRateLimitStats()
console.log('Requests remaining:', stats.remainingPerMinute)

// Reset rate limiter (use with caution)
adapter.resetRateLimiter()
```

## Tratamento de Erros

O adaptador fornece tipos de erro específicos:

```typescript
import {
  MediumAdapterError,
  MediumAuthError,
  MediumFetchError,
  MediumRateLimitError
} from '@idiomark/adapter-medium'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof MediumAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof MediumRateLimitError) {
    console.error('Rate limit exceeded, please wait')
  } else if (error instanceof MediumFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## Limitações

1. **Acesso à API Pública**: O Medium tem funcionalidade limitada de API pública. A maioria dos recursos exige autenticação OAuth.

2. **Scraping de Publicações**: Publicações são difíceis de extrair devido à renderização via JavaScript. Este recurso tem funcionalidade limitada sem acesso à API.

3. **Métricas de Engajamento**: Contagens de claps e métricas detalhadas exigem acesso à API e podem não estar disponíveis para todos os posts.

4. **Dados Históricos**: Feeds RSS tipicamente incluem apenas posts recentes (últimos 10-20 artigos).

5. **Conteúdo Privado**: Apenas posts públicos são acessíveis via RSS. Posts privados/rascunhos exigem autenticação OAuth completa.

## Referência da API

### Classe: MediumAdapter

Implementa a interface `PlatformAdapter` de `@idiomark/core`.

#### Métodos

- `authenticate(): Promise<boolean>` - Autentica com o Medium
- `fetchData(options): Promise<RawContent[]>` - Busca todo o conteúdo
- `normalize(raw): NormalizedContent` - Normaliza o conteúdo para o formato padrão
- `fetchPosts(options): Promise<MediumPost[]>` - Busca artigos
- `fetchPublications(options): Promise<MediumPublication[]>` - Busca publicações
- `fetchComments(options): Promise<MediumComment[]>` - Busca comentários
- `fetchHighlights(options): Promise<MediumHighlight[]>` - Busca highlights
- `fetchSeries(): Promise<MediumSeries[]>` - Busca séries
- `getStructuredOutput(options): Promise<MediumAdapterOutput>` - Obtém a saída formatada
- `getRateLimitStats()` - Obtém estatísticas de rate limiting
- `resetRateLimiter()` - Reinicia o rate limiter

### Funções de Fábrica

- `createMediumAdapter(options): MediumAdapter` - Cria uma instância do adaptador
- `fetchUserPosts(username, options): Promise<MediumAdapterOutput>` - Busca rápida via RSS
- `fetchAuthenticatedPosts(token, options): Promise<MediumAdapterOutput>` - Busca rápida autenticada

## Licença

BUSL 1.1

## Links

- [Documentação da API do Medium](https://docs.medium.com/docs/api)
- [Documentação OAuth do Medium](https://docs.medium.com/docs/oauth-20)
- [Formato do Feed RSS](https://medium.com/feed/@username)
