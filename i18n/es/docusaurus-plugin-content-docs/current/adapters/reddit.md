---
title: Reddit
sidebar_label: Reddit
---

# @idiomark/adapter-reddit

Adaptador de Reddit para Idiomark (Personality Compression Protocol). Extrae datos de personalidad del usuario de Reddit, incluidas publicaciones, comentarios, upvotes y actividad en subreddits.

## Funciones

- **User Profile**: bio, estadísticas de karma, metadatos de la cuenta
- **Posts**: títulos, contenido, upvotes y comentarios de las publicaciones enviadas
- **Comments**: discusiones en hilos con profundidad y contexto
- **Upvoted Content**: muestra los intereses y preferencias del usuario
- **Subreddit Activity**: comunidades con las que interactúa el usuario

## Autenticación

Usa OAuth 2.0 con token Bearer.

```typescript
import { RedditAdapter } from '@idiomark/adapter-reddit'

const adapter = new RedditAdapter({
  accessToken: 'your_access_token',
  username: 'optional_username'
})

await adapter.authenticate()
```

## Límites de tasa

Reddit aplica límites de tasa:
- **60 peticiones por minuto** (autenticado)
- Cabeceras: `x-ratelimit-remaining`, `x-ratelimit-reset`

El adaptador gestiona la limitación de tasa automáticamente con backoff exponencial.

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
| `profile` | Perfil de usuario y estadísticas de karma |
| `post` | Publicaciones de Reddit con títulos, contenido y métricas |
| `comment` | Comentarios con profundidad de hilo y respuestas |
| `subreddit` | Metadatos y descripciones de subreddits |
| `upvoted` | Contenido votado a favor por el usuario (muestra intereses) |

## Documentación de la API

- [Reddit OAuth 2.0](https://www.reddit.com/dev/api/oauth)
- [Reddit JSON API](https://www.reddit.com/dev/api/)

## Licencia

BUSL 1.1
