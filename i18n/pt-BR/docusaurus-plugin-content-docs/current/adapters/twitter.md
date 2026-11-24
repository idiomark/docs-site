---
title: Twitter
sidebar_label: Twitter
---

# @idiomark/adapter-twitter

Adaptador Twitter/X para o sistema de extração do Idiomark (Personality Profile Protocol).

## Visão Geral

Este adaptador busca dados da API v2 do Twitter e extrai sinais de personalidade para análise. Ele suporta buscar:

- Informações do perfil do usuário
- Tweets do usuário (com filtragem por data)
- Respostas a tweets
- Retweets (como sinais de interesses)
- Tweets curtidos (como sinais de valores)

## Instalação

```bash
npm install @idiomark/adapter-twitter
```

## Autenticação

### Obtendo um Bearer Token do Twitter

Para usar este adaptador, você precisa de um Bearer Token da API do Twitter, obtido no Twitter Developer Portal:

1. Acesse [developer.twitter.com](https://developer.twitter.com/)
2. Crie uma conta de desenvolvedor ou faça login
3. Crie um novo Project/App
4. Navegue até **Keys and tokens**
5. Gere um **Bearer Token** (em "Authentication tokens")
6. Copie o token — você precisará dele para inicializar o adaptador

### Tiers de Acesso à API

A Twitter API v2 tem diferentes tiers de acesso com diferentes rate limits:

| Tier | Requisições | Janela | Custo | Recursos |
|------|----------|--------|------|----------|
| **Free** | 15 | 15 minutos | Grátis | Tweet lookup, user lookup |
| **Basic** | 100 | 24 horas | $100/mês | Busca, retweets, curtidas |
| **Pro** | 300 | 3 horas | $5.000/mês | Busca completa, filtragem |
| **Enterprise** | 1000+ | 1 hora | Personalizado | Tudo + streaming |

**Observação:** Especifique seu tier ao criar o adaptador para um rate limiting preciso:

```typescript
const adapter = createTwitterAdapter(bearerToken, { tier: 'free' })
```

## Início Rápido

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

// Initialize with your bearer token
const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!, {
  tier: 'free' // or 'basic', 'pro', 'enterprise'
})

// Fetch structured output for personality analysis
const result = await adapter.getStructuredOutput({
  limit: 100,              // Maximum tweets to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})

console.log(result)
```

## Referência da API

### TwitterAdapter

Classe principal para buscar dados do Twitter.

#### Construtor

```typescript
new TwitterAdapter(auth: TwitterAuth, tier?: TwitterAPITier)
```

**Parâmetros:**
- `auth.bearerToken` - Seu Bearer Token da API do Twitter
- `auth.userId` - (opcional) ID do usuário Twitter
- `auth.username` - (opcional) Nome de usuário Twitter
- `tier` - Tier de acesso à API: `'free' | 'basic' | 'pro' | 'enterprise'` (padrão: `'free'`)

#### Métodos

##### `authenticate()`

Autentica com a API do Twitter e busca as informações do usuário.

```typescript
await adapter.authenticate()
```

Retorna `Promise<boolean>` - true se a autenticação for bem-sucedida.

##### `fetchData(options)`

Busca conteúdo bruto do Twitter.

```typescript
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})
```

Retorna `Promise<RawContent[]>`

##### `fetchUser()`

Busca informações detalhadas do perfil do usuário.

```typescript
const user = await adapter.fetchUser()
console.log(user) // TwitterUser
```

##### `normalize(raw)`

Normaliza um tweet bruto para o formato padrão do Idiomark.

```typescript
const normalized = adapter.normalize(rawTweet)
```

##### `getStructuredOutput(options)`

Busca e retorna uma saída estruturada com sinais de personalidade.

```typescript
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true
})

console.log(output)
// {
//   rawContent: string[],
//   metadata: { sampleSize, timeframe, sources, ... },
//   personalitySignals: { voice, communication, interests, values, humor }
// }
```

##### `getRateLimitStats()`

Obtém o status atual do rate limit.

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   tier: 'free',
//   requestsMade: 5,
//   maxRequests: 15,
//   remaining: 10,
//   resetsAt: Date
// }
```

### Funções de Conveniência

#### `createTwitterAdapter(bearerToken, options)`

Função de fábrica para criar uma nova instância do adaptador.

```typescript
const adapter = createTwitterAdapter(bearerToken, {
  userId: '123456789',
  username: 'username',
  tier: 'free'
})
```

#### `fetchUserTweets(bearerToken, options)`

Busca rápida sem criar uma instância do adaptador.

```typescript
const result = await fetchUserTweets(bearerToken, {
  limit: 50,
  includeLikes: true
})
```

## Tipos de Dados

### TwitterAdapterOutput

```typescript
interface TwitterAdapterOutput {
  rawContent: string[]              // All tweet text content
  metadata: {
    sampleSize: number              // Total number of items
    timeframe: {
      from: string                  // ISO date
      to: string                    // ISO date
    }
    sources: string[]               // ['twitter']
    tweetCount: number              // Original tweets
    replyCount: number              // Replies
    retweetCount: number            // Retweets
    likeCount: number               // Liked tweets
  }
  personalitySignals?: {
    voice: {
      hashtags: string[]            // Top 20 hashtags
      emojiUsage: Array<{           // Top 10 emojis with counts
        emoji: string
        count: number
      }>
      commonPhrases: string[]       // Common 2-3 word phrases
    }
    communication: {
      threadCount: number           // Self-replies (threads)
      replyCount: number            // Total replies
      selfReplyCount: number        // Replies to own tweets
    }
    interests: {
      hashtags: string[]            // Top hashtags
      mentions: string[]            // Top 20 mentioned accounts
      domains: string[]             // Domains from shared URLs
    }
    values: {
      likedTopics: string[]         // Topics from liked tweets
      retweetedTopics: string[]     // Topics from retweets
    }
    humor: {
      sarcasmIndicators: string[]   // Detected sarcasm patterns
      jokePatterns: string[]        // Joke tweet samples
    }
  }
}
```

### TwitterFetchOptions

```typescript
interface TwitterFetchOptions {
  limit?: number                   // Max tweets (default: 100)
  startDate?: Date                 // Filter by start date
  endDate?: Date                   // Filter by end date
  includeReplies?: boolean         // Fetch replies (default: false)
  includeRetweets?: boolean        // Fetch retweets (default: false)
  includeLikes?: boolean           // Fetch liked tweets (default: false)
  maxRepliesPerTweet?: number      // Max replies per tweet (default: 10)
  maxLikes?: number                // Max likes to fetch (default: 100)
}
```

## Tratamento de Erros

O adaptador fornece tipos de erro específicos:

```typescript
import {
  TwitterAdapterError,
  TwitterRateLimitError,
  TwitterAuthError,
  TwitterFetchError
} from '@idiomark/adapter-twitter'

try {
  const result = await adapter.getStructuredOutput()
} catch (error) {
  if (error instanceof TwitterRateLimitError) {
    console.log(`Rate limited. Retry after: ${error.retryAfter}ms`)
  } else if (error instanceof TwitterAuthError) {
    console.log('Authentication failed. Check your bearer token.')
  } else if (error instanceof TwitterFetchError) {
    console.log(`Fetch error: ${error.message}`)
  }
}
```

## Rate Limiting

O adaptador inclui rate limiting automático:

- Aguarda automaticamente quando os limites são atingidos
- Acompanha as requisições restantes
- Configurável por tier de API
- Registra avisos quando os limites estão próximos

Para verificar seu status atual:

```typescript
const stats = adapter.getRateLimitStats()
console.log(`${stats.remaining} requests remaining`)
console.log(`Resets at: ${stats.resetsAt}`)
```

## Extração de Sinais de Personalidade

O adaptador extrai automaticamente sinais de personalidade do conteúdo buscado:

### Análise de Voz
- Frequência e padrões de hashtags
- Uso de emojis por frequência
- Frases comuns (extração de n-gramas)

### Padrões de Comunicação
- Detecção de threads (auto-respostas)
- Frequência de respostas
- Padrões de engajamento

### Interesses & Domínios
- Tópicos de hashtags
- Menções influentes
- Domínios vinculados

### Valores
- Tópicos de tweets curtidos
- Tópicos de conteúdo retweetado

### Humor & Sarcasmo
- Detecção de indicadores de sarcasmo (`/s`, `jk`, etc.)
- Detecção de padrões de piadas (trocadilhos, setup/punchline)

## Exemplos de Uso

### Uso Básico

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!)

// Fetch last 90 days of tweets
const result = await adapter.getStructuredOutput({
  limit: 200,
  includeReplies: true,
  includeRetweets: true
})

console.log(`Fetched ${result.metadata.sampleSize} items`)
console.log(`Top hashtags: ${result.personalitySignals?.voice.hashtags}`)
```

### Busca com Filtro de Data

```typescript
// Fetch tweets from a specific date range
const result = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  limit: 500
})
```

### Obtendo o Perfil do Usuário

```typescript
const user = await adapter.fetchUser()
console.log(`@${user.username}: ${user.description}`)
console.log(`Followers: ${user.public_metrics?.followers_count}`)
```

### Normalizando Tweets Individuais

```typescript
const content = await adapter.fetchData({ limit: 10 })
for (const item of content) {
  const normalized = adapter.normalize(item)
  console.log({
    id: normalized.id,
    type: normalized.type,
    text: normalized.text,
    hashtags: normalized.metadata?.hashtags
  })
}
```

### Exemplo de Tratamento de Erros

```typescript
import { TwitterRateLimitError, TwitterAuthError } from '@idiomark/adapter-twitter'

async function fetchWithRetry() {
  try {
    return await adapter.getStructuredOutput({ limit: 100 })
  } catch (error) {
    if (error instanceof TwitterRateLimitError) {
      console.log('Rate limited, waiting...')
      await new Promise(r => setTimeout(r, error.retryAfter || 60000))
      return fetchWithRetry() // Retry
    } else if (error instanceof TwitterAuthError) {
      console.error('Invalid credentials')
      throw error
    }
    throw error
  }
}
```

## Limitações

- **Tier gratuito**: Apenas 15 requisições por 15 minutos
- **API de Busca**: Requer tier Basic ou superior
- **Arquivo completo**: Requer tier Enterprise
- **Streaming**: Não suportado neste adaptador

## Licença

BUSL 1.1

## Contribuindo

Contribuições são bem-vindas! Leia as diretrizes de contribuição primeiro.

## Suporte

Para issues relacionadas a:
- **Este adaptador**: Abra uma issue no GitHub
- **Twitter API**: Consulte a [documentação da Twitter API](https://developer.twitter.com/en/docs/twitter-api)
- **Idiomark**: Veja a documentação do pacote principal
