---
title: Stackexchange
sidebar_label: Stackexchange
---

# @idiomark/adapter-stackexchange

Adaptador Stack Exchange para o Idiomark (Personality Compression Protocol). Extrai dados de personalidade do usuário da rede Stack Exchange (Stack Overflow, Super User, etc.), incluindo perguntas, respostas, comentários e reputação.

## Recursos

- **Perfil do Usuário**: Reputação, emblemas, estatísticas da conta
- **Perguntas**: Títulos, descrições, tags, votos, respostas
- **Respostas**: Soluções de código, explicações, status de aceitação
- **Comentários**: Discussões e esclarecimentos técnicos

## Autenticação

Usa autenticação por API Key ou OAuth 2.0.

```typescript
import { StackExchangeAdapter } from '@idiomark/adapter-stackexchange'

const adapter = new StackExchangeAdapter({
  apiKey: 'your_api_key', // optional
  accessToken: 'your_access_token', // optional
  accountId: 'user_account_id',
  site: 'stackoverflow' // default, supports all 170+ sites
})

await adapter.authenticate()
```

## Rate Limits

O Stack Exchange impõe limites de cota:
- **300 requisições por dia** (baseado em IP)
- Limites maiores para apps autenticados com access token

O adaptador acompanha a cota e avisa quando os limites estão próximos.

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
| `profile` | Reputação, emblemas e estatísticas do usuário |
| `question` | Perguntas com tags, votos e respostas |
| `answer` | Respostas com código, status de aceitação |
| `comment` | Comentários e discussões técnicas |

## Sites Suportados

Este adaptador funciona com todos os mais de 170 sites do Stack Exchange:
- Stack Overflow
- Super User
- Server Fault
- Mathematics
- Physics
- E mais de 160 outros

## Documentação da API

- [Stack Exchange API](https://api.stackexchange.com/)
- [Documentação da Stack Exchange API](https://api.stackexchange.com/docs)

## Licença

BUSL 1.1
