---
title: Threads
sidebar_label: Threads
---

# @idiomark/adapter-threads

Adaptador de Threads.net para Idiomark: extrae señales de personalidad de publicaciones, respuestas y medios de Threads.

## Funciones

- **Post Extraction**: obtiene los threads del usuario con contenido de texto
- **Reply Analysis**: extrae respuestas y conversaciones en hilos
- **Quote Posts**: sigue el contenido citado/republicado
- **Media Detection**: identifica publicaciones con imagen, vídeo y carrusel
- **Rate Limiting**: limitador de tasa integrado para cumplir con la API
- **Personality Signals**: extrae voice, patrones de comunicación, intereses y valores

## Instalación

```bash
pnpm add @idiomark/adapter-threads
```

## Autenticación

Threads usa OAuth 2.0. Necesitarás:

1. Registrar una aplicación en [Meta for Developers](https://developers.facebook.com/)
2. Activar la Threads API
3. Conseguir tu access token

```typescript
import { createThreadsAdapter } from '@idiomark/adapter-threads'

const adapter = createThreadsAdapter('your-access-token')
```

## Uso

```typescript
// Fetch user threads
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true,
  includeQuotes: true,
  includeMedia: true
})

console.log(result.personalitySignals)
```

## Tipos de datos

- `ThreadsPost`: publicaciones principales de thread
- `ThreadsReply`: respuestas a publicaciones
- `ThreadsUser`: información del perfil de usuario
- `ThreadsMedia`: adjuntos multimedia (imágenes, vídeos, carruseles)

## Límites de tasa

La API de Threads tiene límites de tasa:
- Por defecto: 200 peticiones por hora
- Requiere autenticación adecuada

## Licencia

BUSL 1.1
