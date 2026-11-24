---
title: Slack
sidebar_label: Slack
---

# @idiomark/adapter-slack

Adaptador Slack para extração do Idiomark — implementação completa com integração à Web API.

## Recursos

- **Mensagens**: Mensagens de canais, DMs e MPIMs
- **Reações**: Reações com emoji a mensagens (extraídas como conteúdo)
- **Threads**: Suporte completo a conversações em threads
- **Arquivos**: Análise de compartilhamento de documentos e mídia
- **Rate Limiting**: Tratamento de rate limit por tier
- **Sinais de Personalidade**: Voz, comunicação, interesses, colaboração

## Autenticação

Usa autenticação por Bot token (OAuth):

```typescript
const adapter = new SlackAdapter({
  botToken: 'xoxb-your-bot-token'
})
```

### Escopos de Bot Necessários

| Escopo | Propósito |
|-------|---------|
| `channels:history` | Mensagens de canais públicos |
| `groups:history` | Mensagens de canais privados |
| `im:history` | Mensagens diretas |
| `mpim:history` | DMs multipessoais |
| `channels:read` | Listar canais |
| `users:read` | Perfis de usuários |
| `files:read` | Informações de arquivos |

## Rate Limits

Implementa o rate limiting por tier do Slack:

| Tier | Limite | Endpoints |
|------|-------|-----------|
| 1 | 1/min | auth.test |
| 2 | 20/min | conversations.info, users.info |
| 3 | 50/min | conversations.history, replies |
| 4 | 200/min | conversations.list |

## Uso

```typescript
import { SlackAdapter } from '@idiomark/adapter-slack'

const adapter = new SlackAdapter({
  botToken: process.env.SLACK_BOT_TOKEN
})

await adapter.authenticate()
const result = await adapter.extractRawText({
  limit: 100,
  includeReplies: true,
  includeReactions: true
})

console.log(`Extracted ${result.metadata.sampleSize} items`)
console.log(`Personality signals:`, result.personalitySignals)
```

## Tipos de Dados

| Tipo | Descrição |
|------|-------------|
| `message` | Mensagens de canais/DMs |
| `reply` | Respostas em threads |
| `reaction` | Reações com emoji |
| `file` | Documentos compartilhados |
| `profile` | Dados do perfil do usuário |

## Sinais de Personalidade

- **Voz**: Uso de emojis, frases comuns
- **Comunicação**: Contagem de threads, padrões de resposta
- **Interesses**: Canais, menções, domínios
- **Colaboração**: Arquivos compartilhados, canais participados

## Referência da API

Consulte os exemplos de uso acima para os principais métodos da API.

## Licença

BUSL 1.1
