---
title: Bluesky
sidebar_label: Bluesky
---

# @idiomark/adapter-bluesky

Adaptador Bluesky para o Idiomark (Personality Compression Protocol). Extrai dados de personalidade do usuário do Bluesky usando o AT Protocol, incluindo posts, curtidas e follows.

## Recursos

- **Perfil do Usuário**: Nome de exibição, bio, avatar, banner
- **Posts (Skeets)**: Conteúdo de texto, embeds, cadeias de respostas
- **Curtidas**: Conteúdo favoritado que revela interesses
- **Follows**: Conexões sociais e análise de rede

## Autenticação

Usa autenticação OAuth/JWT do AT Protocol.

```typescript
import { BlueskyAdapter } from '@idiomark/adapter-bluesky'

const adapter = new BlueskyAdapter({
  accessJwt: 'your_access_jwt',
  refreshJwt: 'optional_refresh_jwt',
  did: 'did:plc:...' // opcional, será buscado
})

await adapter.authenticate()
```

## Rate Limits

Rate limits do Bluesky:
- **Variam por endpoint** (tipicamente generosos)
- App passwords são recomendadas para acesso de terceiros

O adaptador implementa backoff para erros de rate limit.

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
| `profile` | Perfil do AT Protocol com DID e handle |
| `post` | Posts (skeets) com texto e embeds |
| `like` | Posts curtidos que mostram preferências |

## AT Protocol

Este adaptador usa o AT Protocol (XRPC):
- Identidade descentralizada
- Grafo social portátil
- Interoperável com outros apps do AT Protocol

## Documentação da API

- [Documentação da API do Bluesky](https://docs.bsky.app/)
- [Especificação do AT Protocol](https://atproto.com/)
- [Schemas Lexicon](https://lexicons.dev/)

## Licença

BUSL 1.1
