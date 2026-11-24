---
title: Threads
sidebar_label: Threads
---

# @idiomark/adapter-threads

Adaptador Threads.net para o Idiomark — extrai sinais de personalidade de posts, respostas e mídia do Threads.

## Recursos

- **Extração de Posts**: Busca as threads do usuário com conteúdo de texto
- **Análise de Respostas**: Extrai respostas e conversações em threads
- **Posts de Citação**: Rastreia conteúdo citado/repostado
- **Detecção de Mídia**: Identifica posts de imagem, vídeo e carrossel
- **Rate Limiting**: Rate limiter embutido para conformidade com a API
- **Sinais de Personalidade**: Extrai voz, padrões de comunicação, interesses e valores

## Instalação

```bash
pnpm add @idiomark/adapter-threads
```

## Autenticação

O Threads usa OAuth 2.0. Você precisará:

1. Registrar um app no [Meta for Developers](https://developers.facebook.com/)
2. Habilitar a Threads API
3. Obter seu access token

```typescript
import { createThreadsAdapter } from '@idiomark/adapter-threads'

const adapter = createThreadsAdapter('your-access-token')
```

## Uso

```typescript
// Fetch user threads
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true,
  includeQuotes: true,
  includeMedia: true
})

console.log(result.personalitySignals)
```

## Tipos de Dados

- `ThreadsPost` - Posts principais de threads
- `ThreadsReply` - Respostas a posts
- `ThreadsUser` - Informações do perfil do usuário
- `ThreadsMedia` - Anexos de mídia (imagens, vídeos, carrosséis)

## Rate Limits

A Threads API tem rate limits:
- Padrão: 200 requisições por hora
- Requer autenticação adequada

## Licença

BUSL 1.1
