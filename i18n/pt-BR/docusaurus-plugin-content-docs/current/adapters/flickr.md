---
title: Flickr
sidebar_label: Flickr
---

# @idiomark/adapter-flickr

Adaptador Flickr para extração do Idiomark.

## Recursos

- **Fotos**: Uploads do usuário e metadados
- **Comentários**: Discussão e engajamento
- **Favoritos**: Fotos salvas
- **Álbuns**: Coleções de fotos organizadas
- **Grupos**: Participação em comunidades
- **Tags**: Metadados e categorização de fotos

## Autenticação

Usa OAuth 1.0a com chave de API.

## Rate Limits

- **Requisições**: 3600 por hora (autenticado)
- **Documentação**: https://www.flickr.com/services/api/

## Uso

```typescript
import { FlickrAdapter } from '@idiomark/adapter-flickr'

const adapter = new FlickrAdapter({
  apiKey: 'your_api_key'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Tipos de Dados

| Tipo | Descrição |
|------|-------------|
| `photo` | Uploads do usuário |
| `comment` | Discussão e engajamento |
| `favorite` | Fotos salvas |
| `album` | Coleções de fotos |

## Licença

BUSL 1.1
