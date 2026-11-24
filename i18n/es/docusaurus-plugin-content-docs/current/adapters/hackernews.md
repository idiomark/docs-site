---
title: Hackernews
sidebar_label: Hackernews
---

# @idiomark/adapter-hackernews

Adaptador de Hacker News para la extracción de Idiomark (Personality & Content Profile). Este adaptador obtiene envíos, comentarios y actividad de usuario de Hacker News para el análisis de personalidad.

## Funciones

- **Submissions**: publicaciones y enlaces enviados por el usuario
- **Comments**: discusiones y respuestas
- **Upvoted Items**: historias votadas a favor por el usuario
- **User Profile**: karma, antigüedad de la cuenta, bio

## Autenticación

No se requiere autenticación; Hacker News tiene una API pública.

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'username-here'
})
```

## Uso

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'pg'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeSubmissions: true
})

console.log('Items fetched:', result.rawContent.length)
console.log('Interests:', result.personalitySignals?.interests)
```

## Límites de tasa

- **Límite de la API**: 10.000 peticiones al día
- **Intervalo mínimo entre peticiones**: 100 ms

## Licencia

BUSL 1.1
