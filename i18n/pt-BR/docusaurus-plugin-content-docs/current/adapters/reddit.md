---
title: Reddit
sidebar_label: Reddit
---

# @idiomark/adapter-reddit

Adaptador Reddit para o Idiomark (Personality Compression Protocol). Extrai dados de personalidade do usuário do Reddit, incluindo posts, comentários, upvotes e atividade em subreddits.

## Recursos

- **Perfil do Usuário**: Bio, estatísticas de karma, metadados da conta
- **Posts**: Títulos, conteúdo, upvotes e comentários de posts enviados
- **Comentários**: Discussões encadeadas com profundidade e contexto
- **Conteúdo Upvotado**: Mostra interesses e preferências do usuário
- **Atividade em Subreddits**: Comunidades com as quais o usuário interage

## Autenticação

Usa OAuth 2.0 com Bearer token.

```typescript
import { RedditAdapter } from '@idiomark/adapter-reddit'

const adapter = new RedditAdapter({
  accessToken: 'your_access_token',
  username: 'optional_username'
})

await adapter.authenticate()
```

## Rate Limits

O Reddit impõe rate limits:
- **60 requisições por minuto** (autenticado)
- Headers: `x-ratelimit-remaining`, `x-ratelimit-reset`

O adaptador trata o rate limiting automaticamente com backoff exponencial.

## Uso

```typescript
// Fetch all user data
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## Tipos de Dados

| Tipo | Descrição |
|------|-------------|
| `profile` | Perfil do usuário e estatísticas de karma |
| `post` | Posts do Reddit com títulos, conteúdo e métricas |
| `comment` | Comentários com profundidade de thread e respostas |
| `subreddit` | Metadados e descrições de subreddits |
| `upvoted` | Conteúdo upvotado pelo usuário (mostra interesses) |

## Documentação da API

- [Reddit OAuth 2.0](https://www.reddit.com/dev/api/oauth)
- [Reddit JSON API](https://www.reddit.com/dev/api/)

## Licença

BUSL 1.1
