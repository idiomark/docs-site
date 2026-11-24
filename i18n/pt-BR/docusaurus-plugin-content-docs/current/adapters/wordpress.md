---
title: Wordpress
sidebar_label: Wordpress
---

# @idiomark/adapter-wordpress

Adaptador WordPress para extração do Idiomark. Busca posts e páginas de sites WordPress via REST API.

## Recursos

- **Posts**: Posts de blog e artigos
- **Páginas**: Páginas estáticas
- **Comentários**: Discussões e respostas
- **Mídia**: Imagens e anexos

## Autenticação

```typescript
import { WordPressAdapter } from '@idiomark/adapter-wordpress'

const adapter = new WordPressAdapter({
  siteUrl: 'https://example.com',
  username: 'api-user',
  appPassword: 'your-app-password'
})
```

## Uso

```typescript
await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licença

BUSL 1.1
