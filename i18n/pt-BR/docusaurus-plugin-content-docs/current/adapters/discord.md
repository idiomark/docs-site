---
title: Discord
sidebar_label: Discord
---

# @idiomark/adapter-discord

Adaptador Discord para o Idiomark (Personality Compression Protocol). Extrai dados de personalidade do usuário do Discord, incluindo mensagens, reações, presença e atividade em guilds.

## Recursos

- **Perfil do Usuário**: Nome de usuário, discriminator, status de bot
- **Mensagens**: Mensagens de canais com reações e contexto
- **Atividade em Guilds**: Participação e associação em servidores
- **Reações**: Reações com emoji que mostram padrões de engajamento

## Autenticação

Usa autenticação por Bot Token.

```typescript
import { DiscordAdapter } from '@idiomark/adapter-discord'

const adapter = new DiscordAdapter({
  botToken: 'your_bot_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## Rate Limits

O Discord impõe rate limits:
- **50 requisições por segundo** (global)
- Headers: `x-ratelimit-remaining`, `x-ratelimit-reset`

O adaptador trata o rate limiting automaticamente.

## Uso

```typescript
// Fetch all user data
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Extract raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## Tipos de Dados

| Tipo | Descrição |
|------|-------------|
| `profile` | Perfil do usuário com discriminator |
| `message` | Mensagens do Discord com reações |
| `guild` | Metadados de servidor/guild |

## Documentação da API

- [Documentação da API do Discord](https://discord.com/developers/docs/intro)
- [Rate Limits do Discord](https://discord.com/developers/docs/topics/rate-limits)

## Licença

BUSL 1.1
