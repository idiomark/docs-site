---
title: Telegram
sidebar_label: Telegram
---

# @idiomark/adapter-telegram

Adaptador Telegram para extração do Idiomark.

## Recursos

- **Mensagens**: Mensagens de texto de chats privados e em grupo
- **Edições**: Acompanha mensagens editadas e seu histórico de edições
- **Conteúdo Encaminhado**: Identifica e rastreia mensagens encaminhadas
- **Canais**: Busca posts de canais e metadados
- **Rate Limiting**: Tratamento embutido para o limite de 30 mensagens/segundo do Telegram

## Autenticação

Usa autenticação por Bot token via a Telegram Bot API.

Obtenha seu token de bot com o [@BotFather](https://t.me/botfather) no Telegram.

## Rate Limits

- **Requisições**: 30 por segundo para bots
- **Suporte a Tiers**: Tiers bot e userbot
- **Documentação**: https://core.telegram.org/bots/api

## Uso

```typescript
import { TelegramAdapter, createTelegramAdapter } from '@idiomark/adapter-telegram'

// Using the class directly
const adapter = new TelegramAdapter({
  botToken: 'your_bot_token'
})

// Or using the convenience function
const adapter = createTelegramAdapter('your_bot_token', {
  tier: 'bot' // or 'userbot'
})

// Authenticate
await adapter.authenticate()

// Fetch messages
const messages = await adapter.fetchMessages({
  limit: 100,
  includeForwarded: true
})

// Fetch channel posts
const channelPosts = await adapter.fetchChannelPosts({
  limit: 50,
  channelIds: ['@mychannel']
})

// Fetch edited messages
const editedMessages = await adapter.fetchEditedMessages({
  limit: 50
})

// Get structured output for Idiomark analysis
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeChannelPosts: true,
  includeEditedMessages: true,
  includeForwarded: true
})
```

## Tipos de Dados

| Tipo | Descrição |
|------|-------------|
| `message` | Mensagens diretas com entidades (hashtags, menções, URLs) |
| `channel_post` | Posts de canais |
| `edited_message` | Mensagens que foram editadas |
| `forwarded` | Mensagens encaminhadas de outros chats/usuários |

## Opções

| Opção | Tipo | Padrão | Descrição |
|---------|-------|----------|-------------|
| `limit` | `number` | `100` | Número máximo de mensagens a buscar |
| `startDate` | `Date` | - | Busca apenas mensagens após esta data |
| `endDate` | `Date` | - | Busca apenas mensagens antes desta data |
| `channelIds` | `string[]` | - | IDs/usernames específicos de canais de onde buscar |
| `includeChannelPosts` | `boolean` | `false` | Inclui posts de canais nos resultados |
| `includeEditedMessages` | `boolean` | `false` | Inclui mensagens editadas nos resultados |
| `includeForwarded` | `boolean` | `true` | Inclui mensagens encaminhadas nos resultados |

## Tratamento de Erros

O adaptador inclui tipos de erro específicos:

- `TelegramAdapterError` - Classe base de erros
- `TelegramAuthError` - Falhas de autenticação
- `TelegramRateLimitError` - Rate limit excedido
- `TelegramFetchError` - Erros de busca de dados

## Sinais de Personalidade

O adaptador extrai os seguintes sinais de personalidade:

- **Voz**: Hashtags, uso de emojis, frases comuns
- **Comunicação**: Contagem de mensagens, padrões de resposta, frequência de edições
- **Interesses**: Tópicos de hashtags e menções
- **Compartilhamento**: Análise de mensagens encaminhadas

## Licença

BUSL 1.1
