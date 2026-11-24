---
title: Tumblr
sidebar_label: Tumblr
---

# @idiomark/adapter-tumblr

Adaptador Tumblr para o Idiomark — extrai sinais de personalidade de posts, reblogs e notas do Tumblr.

## Recursos

- **Extração de Posts**: Busca posts de texto, foto, vídeo, áudio e citação
- **Análise de Reblogs**: Rastreia conteúdo reblogado e cadeias de conteúdo
- **Extração de Notas**: Busca curtidas, respostas e reblogs
- **Análise de Tags**: Extrai hashtags e tags para análise de interesses
- **Detecção de Tipo de Conteúdo**: Identifica diferentes tipos de posts
- **Sinais de Personalidade**: Extrai voz, padrões de comunicação, interesses e valores

## Instalação

```bash
pnpm add @idiomark/adapter-tumblr
```

## Autenticação

O Tumblr usa chaves de API (OAuth 1.0a opcional):

1. Registre um app na [API do Tumblr](https://www.tumblr.com/oauth/apps)
2. Obtenha seu OAuth Consumer Key (API Key)
3. Opcionalmente, obtenha um Access Token para requisições autenticadas

```typescript
import { createTumblrAdapter } from '@idiomark/adapter-tumblr'

const adapter = createTumblrAdapter('your-api-key', {
  blogIdentifier: 'your-blog-name',
  accessToken: 'optional-access-token'
})
```

## Uso

```typescript
// Fetch user posts
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReblogs: true,
  includeNotes: true,
  postType: undefined // or 'text', 'photo', 'video', etc.
})

console.log(result.personalitySignals)
```

## Tipos de Dados

- `TumblrPost` - Todos os tipos de posts (text, photo, video, audio, quote, link, chat, answer)
- `TumblrNote` - Curtidas, reblogs e respostas
- `TumblrUser` - Informações do usuário e do blog

## Rate Limits

A API do Tumblr tem rate limits:
- API pública: ~1000 requisições por hora por IP
- Autenticada: ~5000 requisições por hora por usuário

## Licença

BUSL 1.1
