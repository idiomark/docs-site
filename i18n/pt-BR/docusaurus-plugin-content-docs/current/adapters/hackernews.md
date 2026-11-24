---
title: Hackernews
sidebar_label: Hackernews
---

# @idiomark/adapter-hackernews

Adaptador Hacker News para o Idiomark (extração de Personality & Content Profile). Este adaptador busca submissions, comentários e atividade do usuário do Hacker News para análise de personalidade.

## Recursos

- **Submissions**: Posts e links enviados pelo usuário
- **Comentários**: Discussões e respostas
- **Itens Upvotados**: Histórias upvotadas pelo usuário
- **Perfil do Usuário**: Karma, idade da conta, bio

## Autenticação

Nenhuma autenticação necessária — o Hacker News tem uma API pública.

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'username-here'
})
```

## Uso

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'pg'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeSubmissions: true
})

console.log('Items fetched:', result.rawContent.length)
console.log('Interests:', result.personalitySignals?.interests)
```

## Rate Limiting

- **Rate Limit da API**: 10.000 requisições por dia
- **Intervalo Mínimo entre Requisições**: 100ms entre requisições

## Licença

BUSL 1.1
