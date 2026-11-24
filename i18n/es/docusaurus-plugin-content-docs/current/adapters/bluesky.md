---
title: Bluesky
sidebar_label: Bluesky
---

# @idiomark/adapter-bluesky

Adaptador de Bluesky para Idiomark (Personality Compression Protocol). Extrae datos de personalidad del usuario de Bluesky mediante el AT Protocol, incluidas publicaciones, likes y follows.

## Funciones

- **User Profile**: nombre visible, bio, avatar, banner
- **Posts (Skeets)**: contenido de texto, embeds, cadenas de respuestas
- **Likes**: contenido favorito que muestra intereses
- **Follows**: conexiones sociales y análisis de red

## Autenticación

Usa autenticación OAuth/JWT del AT Protocol.

```typescript
import { BlueskyAdapter } from '@idiomark/adapter-bluesky'

const adapter = new BlueskyAdapter({
  accessJwt: 'your_access_jwt',
  refreshJwt: 'optional_refresh_jwt',
  did: 'did:plc:...' // optional, will be fetched
})

await adapter.authenticate()
```

## Límites de tasa

Límites de tasa de Bluesky:
- **Varían según el endpoint** (normalmente generosos)
- Se recomiendan app passwords para el acceso de terceros

El adaptador implementa backoff ante errores de límite de tasa.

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

## Tipos de datos

| Tipo | Descripción |
|------|-------------|
| `profile` | Perfil del AT Protocol con DID y handle |
| `post` | Publicaciones (skeets) con texto y embeds |
| `like` | Publicaciones favoritas que muestran preferencias |

## AT Protocol

Este adaptador usa el AT Protocol (XRPC):
- Identidad descentralizada
- Grafo social portátil
- Interoperable con otras aplicaciones del AT Protocol

## Documentación de la API

- [Documentación de la API de Bluesky](https://docs.bsky.app/)
- [Especificación del AT Protocol](https://atproto.com/)
- [Esquemas del Lexicon](https://lexicons.dev/)

## Licencia

BUSL 1.1
