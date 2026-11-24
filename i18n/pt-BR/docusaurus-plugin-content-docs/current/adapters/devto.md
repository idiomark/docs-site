---
title: Devto
sidebar_label: Devto
---

# @idiomark/adapter-devto

Adaptador DEV.to para o Idiomark (extração de Personality & Content Profile). Este adaptador busca posts de blog, comentários e interações do usuário do DEV.to para análise de personalidade.

## Recursos

- **Posts**: Artigos de blog e conteúdo técnico
- **Comentários**: Discussões e respostas em posts
- **Perfil do Usuário**: Bio, localização e links sociais
- **Tags**: Tópicos técnicos e interesses
- **Engajamento**: Reações, comentários e visualizações

## Autenticação

O adaptador DEV.to usa autenticação por chave de API:

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-devto-api-key',
  username: 'username-here'
})
```

Obtenha sua chave de API em: https://dev.to/settings/account

## Uso

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-api-key',
  username: 'johndoe'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 50,
  includeComments: true,
  includeArticles: true
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

## Rate Limiting

- **Rate Limit da API**: 1000 requisições por hora por IP
- **Intervalo Mínimo entre Requisições**: 1 segundo entre requisições
- **Tratamento Automático de Rate Limit**: Embutido

## Licença

BUSL 1.1
