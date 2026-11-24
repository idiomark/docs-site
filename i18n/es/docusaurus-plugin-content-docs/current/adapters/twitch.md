---
title: Twitch
sidebar_label: Twitch
---

# @idiomark/adapter-twitch

Adaptador de Twitch para la extracción de Idiomark.

## Funciones

- **Streams**: emisiones de vídeo en directo
- **VODs**: contenido de vídeo bajo demanda
- **Clips**: momentos destacados de los streams
- **Chat**: chat en tiempo real durante los streams
- **Channels**: canales de comunidad

## Autenticación

Usa OAuth 2.0 con token de acceso de usuario.

## Límites de tasa

- **Peticiones**: 800 por minuto
- **Documentación**: https://dev.twitch.tv/docs/api

## Uso

```typescript
import { TwitchAdapter } from '@idiomark/adapter-twitch'

const adapter = new TwitchAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Tipos de datos

| Tipo | Descripción |
|------|-------------|
| `stream` | Emisiones de vídeo en directo |
| `vod` | Vídeo bajo demanda |
| `clip` | Momentos destacados |
| `chat` | Mensajes en tiempo real |
| `channel` | Publicaciones del canal |

## Licencia

BUSL 1.1
