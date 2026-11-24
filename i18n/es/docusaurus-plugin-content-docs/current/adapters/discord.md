---
title: Discord
sidebar_label: Discord
---

# @idiomark/adapter-discord

Adaptador de Discord para Idiomark (Personality Compression Protocol). Extrae datos de personalidad del usuario de Discord, incluidos mensajes, reacciones, presencia y actividad en guilds.

## Funciones

- **User Profile**: nombre de usuario, discriminador, estado de bot
- **Messages**: mensajes de canales con reacciones y contexto
- **Guild Activity**: pertenencia y participación en servidores
- **Reactions**: reacciones con emoji que muestran patrones de interacción

## Autenticación

Usa autenticación con bot token.

```typescript
import { DiscordAdapter } from '@idiomark/adapter-discord'

const adapter = new DiscordAdapter({
  botToken: 'your_bot_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## Límites de tasa

Discord aplica límites de tasa:
- **50 peticiones por segundo** (global)
- Cabeceras: `x-ratelimit-remaining`, `x-ratelimit-reset`

El adaptador gestiona la limitación de tasa automáticamente.

## Uso

```typescript
// Fetch all user data
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Extract raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## Tipos de datos

| Tipo | Descripción |
|------|-------------|
| `profile` | Perfil de usuario con discriminador |
| `message` | Mensajes de Discord con reacciones |
| `guild` | Metadatos de servidor/guild |

## Documentación de la API

- [Documentación de la API de Discord](https://discord.com/developers/docs/intro)
- [Límites de tasa de Discord](https://discord.com/developers/docs/topics/rate-limits)

## Licencia

BUSL 1.1
