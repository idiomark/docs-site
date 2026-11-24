---
title: Instagram
sidebar_label: Instagram
---

# @idiomark/adapter-instagram

Adaptador Instagram para extração do Idiomark usando a Instagram Graph API.

## Recursos

- **Perfil do Usuário**: Biografia, site, contadores de seguidores/seguindo, contagem de mídias
- **Posts**: Fotos, vídeos e álbuns carrossel com legendas e hashtags
- **Stories**: Conteúdo efêmero de 24 horas com menções e stickers
- **Comentários**: Discussão e engajamento com suporte a respostas
- **Reels**: Filtragem de conteúdo de vídeo curto
- **Hashtags**: Extração e análise do uso de hashtags

## Autenticação

Usa OAuth 2.0 com access token da Instagram Graph API.

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

const adapter = new InstagramAdapter({
  accessToken: 'your_access_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## Rate Limits

- **Requisições**: 200 por hora por access token de usuário
- **Header de Rate Limit**: `x-ratelimit-remaining` e `x-ratelimit-reset`
- **Retry**: Repetição automática com backoff exponencial quando o rate limit é excedido
- **Documentação**: https://developers.facebook.com/docs/instagram-api/

## Uso

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

// Initialize adapter
const adapter = new InstagramAdapter({
  accessToken: process.env.INSTAGRAM_ACCESS_TOKEN
})

// Authenticate
await adapter.authenticate()

// Fetch data for personality analysis
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true,
  includeStories: true,
  includeReels: true,
  includeComments: true
})

// Or use specific methods
const posts = await adapter.fetchPosts({ limit: 50 })
const stories = await adapter.fetchStories({ limit: 25 })
const comments = await adapter.fetchComments({ limit: 100 })
const reels = await adapter.fetchReels({ limit: 25 })

// Extract raw text for personality analysis
const result = await adapter.extractRawText({ limit: 100 })
console.log(result.rawContent)
console.log(result.metadata)

// Health check
const health = await adapter.healthCheck()

// Get metrics
const metrics = adapter.getMetrics()
console.log(`Requests: ${metrics.requests}`)
console.log(`Calls remaining: ${metrics.callsRemaining}`)
console.log(`Reset time: ${new Date(metrics.resetTime)}`)
```

## Tipos de Dados

| Tipo | Descrição |
|------|-------------|
| `profile` | Informações do perfil do usuário |
| `post` | Posts (fotos, vídeos, álbuns carrossel) |
| `story` | Stories efêmeros |
| `comment` | Comentários e respostas |
| `reel` | Conteúdo de vídeo curto |

## Referência da API

### `authenticate(): Promise<boolean>`

Valida o access token e busca o perfil do usuário.

### `fetchData(options: FetchOptions): Promise<RawContent[]>`

Busca todos os tipos de conteúdo para análise de personalidade.

Opções:
- `limit`: Número máximo de itens a buscar (padrão: 50)
- `startDate`: Filtra conteúdo após esta data
- `endDate`: Filtra conteúdo antes desta data
- `includeReplies`: Inclui respostas a comentários (padrão: true)
- `includeStories`: Inclui stories (padrão: true)
- `includeReels`: Inclui reels (padrão: true)
- `includeComments`: Inclui comentários (padrão: true)

### `fetchPosts(options): Promise<InstagramMedia[]>`

Busca as mídias do usuário, incluindo fotos, vídeos e álbuns carrossel.

### `fetchStories(options): Promise<InstagramStory[]>`

Busca os stories efêmeros do usuário (expiram após 24 horas).

### `fetchComments(options): Promise<InstagramComment[]>`

Busca comentários nas mídias do usuário com respostas aninhadas.

### `fetchReels(options): Promise<InstagramMedia[]>`

Busca reels (conteúdo de vídeo curto).

### `normalize(raw: RawContent): NormalizedContent`

Converte conteúdo bruto do Instagram para o formato normalizado do Idiomark.

### `healthCheck(): Promise<{ healthy: boolean; latency?: number; error?: string }>`

Verifica a saúde do adaptador e a conectividade com a API.

### `getMetrics(): Metrics`

Obtém as métricas atuais de rate limit e estatísticas de requisições.

### `reset(): Promise<void>`

Reinicia o estado do adaptador e o rastreamento de rate limit.

### `dispose(): Promise<void>`

Limpa dados sensíveis e reinicia o estado.

## Estrutura do Conteúdo

Cada item de conteúdo inclui:
- `id`: Identificador único
- `type`: Tipo de conteúdo (profile, post, comment)
- `text`: Legenda, texto do comentário ou informações do perfil
- `created_at`: Timestamp ISO
- `author`: Informações do usuário
- `metrics`: Curtidas, comentários, compartilhamentos
- `metadata`: Dados específicos da plataforma (tipo de mídia, hashtags, etc.)

## Tratamento de Erros

O adaptador trata:
- Erros de rate limit (429) com repetição automática
- Erros de autenticação (401) com mensagens claras
- Erros de rede com logging
- Dados inválidos com degradação graciosa

## Licença

BUSL 1.1
