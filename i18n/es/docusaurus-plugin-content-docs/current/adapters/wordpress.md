---
title: Wordpress
sidebar_label: Wordpress
---

# @idiomark/adapter-wordpress

Adaptador de WordPress para la extracción de Idiomark. Obtiene publicaciones y páginas de sitios WordPress vía REST API.

## Funciones

- **Posts**: entradas de blog y artículos
- **Pages**: páginas estáticas
- **Comments**: discusión y respuestas
- **Media**: imágenes y adjuntos

## Autenticación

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

## Licencia

BUSL 1.1
