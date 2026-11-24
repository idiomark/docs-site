---
title: Tumblr
sidebar_label: Tumblr
---

# @idiomark/adapter-tumblr

Adaptador de Tumblr para Idiomark: extrae señales de personalidad de publicaciones, reblogs y notas de Tumblr.

## Funciones

- **Post Extraction**: obtiene publicaciones de texto, foto, vídeo, audio y citas
- **Reblog Analysis**: sigue el contenido reblogueado y las cadenas de contenido
- **Note Extraction**: obtiene likes, respuestas y reblogs
- **Tag Analysis**: extrae hashtags y etiquetas para el análisis de intereses
- **Content Type Detection**: identifica los distintos tipos de publicación
- **Personality Signals**: extrae voice, patrones de comunicación, intereses y valores

## Instalación

```bash
pnpm add @idiomark/adapter-tumblr
```

## Autenticación

Tumblr usa API keys (OAuth 1.0a opcional):

1. Registra una aplicación en la [API de Tumblr](https://www.tumblr.com/oauth/apps)
2. Consigue tu OAuth Consumer Key (API Key)
3. Opcionalmente, consigue un Access Token para peticiones autenticadas

```typescript
import { createTumblrAdapter } from '@idiomark/adapter-tumblr'

const adapter = createTumblrAdapter('your-api-key', {
  blogIdentifier: 'your-blog-name',
  accessToken: 'optional-access-token'
})
```

## Uso

```typescript
// Fetch user posts
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReblogs: true,
  includeNotes: true,
  postType: undefined // or 'text', 'photo', 'video', etc.
})

console.log(result.personalitySignals)
```

## Tipos de datos

- `TumblrPost`: todos los tipos de publicación (texto, foto, vídeo, audio, cita, enlace, chat, respuesta)
- `TumblrNote`: likes, reblogs y respuestas
- `TumblrUser`: información de usuario y blog

## Límites de tasa

La API de Tumblr tiene límites de tasa:
- API pública: ~1000 peticiones por hora por IP
- Autenticada: ~5000 peticiones por hora por usuario

## Licencia

BUSL 1.1
