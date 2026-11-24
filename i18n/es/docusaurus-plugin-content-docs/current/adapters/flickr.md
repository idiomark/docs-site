---
title: Flickr
sidebar_label: Flickr
---

# @idiomark/adapter-flickr

Adaptador de Flickr para la extracción de Idiomark.

## Funciones

- **Photos**: subidas del usuario y metadatos
- **Comments**: discusión e interacción
- **Favorites**: fotos guardadas
- **Albums**: colecciones de fotos organizadas
- **Groups**: participación en comunidades
- **Tags**: metadatos y categorización de fotos

## Autenticación

Usa OAuth 1.0a con clave.

## Límites de tasa

- **Peticiones**: 3600 por hora (autenticado)
- **Documentación**: https://www.flickr.com/services/api/

## Uso

```typescript
import { FlickrAdapter } from '@idiomark/adapter-flickr'

const adapter = new FlickrAdapter({
  apiKey: 'your_api_key'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Tipos de datos

| Tipo | Descripción |
|------|-------------|
| `photo` | Subidas del usuario |
| `comment` | Discusión e interacción |
| `favorite` | Fotos guardadas |
| `album` | Colecciones de fotos |

## Licencia

BUSL 1.1
