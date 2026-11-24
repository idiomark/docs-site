---
title: Mastodon
sidebar_label: Mastodon
---

# @idiomark/adapter-mastodon

Adaptador Mastodon para o Idiomark (Personality Compression Protocol). Extrai dados de personalidade do usuário do Mastodon e do Fediverso, incluindo toots, respostas, boosts e favoritos.

## Recursos

- **Perfil do Usuário**: Bio, campos, contagem de seguidores, status de verificação
- **Toots**: Posts com conteúdo, mídia e metadados
- **Boosts**: Conteúdo compartilhado que revela interesses
- **Favoritos**: Conteúdo curtido que revela preferências
- **Respostas**: Conversações encadeadas com contexto

## Autenticação

Usa autenticação por Bearer token OAuth 2.0.

```typescript
import { MastodonAdapter } from '@idiomark/adapter-mastodon'

const adapter = new MastodonAdapter({
  accessToken: 'your_access_token',
  instance: 'mastodon.social', // or any Mastodon instance
  username: 'optional_username'
})

await adapter.authenticate()
```

## Rate Limits

Os rate limits do Mastodon variam por instância:
- **Tipicamente 300 requisições por 5 minutos**
- Headers: `x-ratelimit-remaining`, `x-ratelimit-reset`

O adaptador trata o rate limiting automaticamente com backoff.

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
| `profile` | Perfil do usuário com bio e campos |
| `toot` | Posts com conteúdo, mídia e engajamento |
| `favorite` | Posts curtidos que mostram preferências |
| `boost` | Posts reblogados que mostram amplificação |

## Suporte ao Fediverso

Este adaptador funciona com qualquer instância compatível com Mastodon:
- mastodon.social
- fosstodon.org
- mastodon.online
- E mais de 1000 outras instâncias

## Documentação da API

- [Mastodon REST API](https://docs.joinmastodon.org/)
- [Rate Limits do Mastodon](https://docs.joinmastodon.org/client/limitations)

## Licença

BUSL 1.1
