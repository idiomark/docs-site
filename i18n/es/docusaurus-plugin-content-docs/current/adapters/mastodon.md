---
title: Mastodon
sidebar_label: Mastodon
---

# @idiomark/adapter-mastodon

Adaptador de Mastodon para Idiomark (Personality Compression Protocol). Extrae datos de personalidad del usuario de Mastodon y el Fediverso, incluidos toots, respuestas, boosts y favoritos.

## Funciones

- **User Profile**: bio, campos, número de seguidores, estado de verificación
- **Toots**: publicaciones con contenido, medios y metadatos
- **Boosts**: contenido compartido que muestra intereses
- **Favorites**: contenido marcado como favorito que muestra preferencias
- **Replies**: conversaciones en hilos con contexto

## Autenticación

Usa autenticación con token Bearer OAuth 2.0.

```typescript
import { MastodonAdapter } from '@idiomark/adapter-mastodon'

const adapter = new MastodonAdapter({
  accessToken: 'your_access_token',
  instance: 'mastodon.social', // or any Mastodon instance
  username: 'optional_username'
})

await adapter.authenticate()
```

## Límites de tasa

Los límites de tasa de Mastodon varían según la instancia:
- **Normalmente 300 peticiones cada 5 minutos**
- Cabeceras: `x-ratelimit-remaining`, `x-ratelimit-reset`

El adaptador gestiona la limitación de tasa automáticamente con backoff.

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
| `profile` | Perfil de usuario con bio y campos |
| `toot` | Publicaciones con contenido, medios e interacción |
| `favorite` | Publicaciones favoritas que muestran preferencias |
| `boost` | Publicaciones reblogueadas que muestran amplificación |

## Soporte del Fediverso

Este adaptador funciona con cualquier instancia compatible con Mastodon:
- mastodon.social
- fosstodon.org
- mastodon.online
- Y más de 1000 instancias adicionales

## Documentación de la API

- [Mastodon REST API](https://docs.joinmastodon.org/)
- [Límites de tasa de Mastodon](https://docs.joinmastodon.org/client/limitations)

## Licencia

BUSL 1.1
