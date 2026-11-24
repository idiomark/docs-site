---
title: Youtube
sidebar_label: Youtube
---

# @idiomark/adapter-youtube

Adaptador de YouTube para Idiomark (Personality Compression Protocol). Extrae datos de personalidad del usuario de YouTube, incluidos vídeos, comentarios, descripciones e información del canal.

## Funciones

- **Channel Info**: número de suscriptores, visualizaciones, descripción del canal
- **Videos**: títulos, descripciones, visualizaciones, likes, comentarios
- **Comments**: discusiones en hilos con métricas de interacción
- **Playlists**: playlists del usuario y actividad

## Autenticación

Usa autenticación con API key.

```typescript
import { YouTubeAdapter } from '@idiomark/adapter-youtube'

const adapter = new YouTubeAdapter({
  apiKey: 'your_api_key',
  channelId: 'your_channel_id'
})

await adapter.authenticate()
```

## Límites de tasa

YouTube aplica cuotas:
- **10.000 unidades de cuota al día**
- La mayoría de las llamadas a la API cuestan ~100 unidades cada una

El adaptador sigue el consumo de cuota y avisa cuando se acercan los límites.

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
| `channel` | Metadatos y estadísticas del canal de YouTube |
| `video` | Vídeos con títulos, descripciones y métricas |
| `comment` | Comentarios con likes y respuestas |

## Documentación de la API

- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- [Calculadora de cuota de YouTube](https://developers.google.com/youtube/v3/determine_quota_cost)

## Licencia

BUSL 1.1
