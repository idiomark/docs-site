---
title: Telegram
sidebar_label: Telegram
---

# @idiomark/adapter-telegram

Adaptador de Telegram para la extracción de Idiomark.

## Características

- **Mensajes**: mensajes de texto de chats privados y grupales
- **Ediciones**: seguimiento de mensajes editados y su historial de ediciones
- **Contenido reenviado**: identificación y seguimiento de mensajes reenviados
- **Canales**: obtención de publicaciones de canales y sus metadatos
- **Límites de tasa**: gestión integrada del límite de 30 mensajes/segundo de Telegram

## Autenticación

Usa autenticación con token de bot mediante la Telegram Bot API.

Obtén tu token de bot de [@BotFather](https://t.me/botfather) en Telegram.

## Límites de tasa

- **Peticiones**: 30 por segundo para bots
- **Niveles soportados**: bot y userbot
- **Documentación**: https://core.telegram.org/bots/api

## Uso

```typescript
import { TelegramAdapter, createTelegramAdapter } from '@idiomark/adapter-telegram'

// Using the class directly
const adapter = new TelegramAdapter({
  botToken: 'your_bot_token'
})

// Or using the convenience function
const adapter = createTelegramAdapter('your_bot_token', {
  tier: 'bot' // or 'userbot'
})

// Authenticate
await adapter.authenticate()

// Fetch messages
const messages = await adapter.fetchMessages({
  limit: 100,
  includeForwarded: true
})

// Fetch channel posts
const channelPosts = await adapter.fetchChannelPosts({
  limit: 50,
  channelIds: ['@mychannel']
})

// Fetch edited messages
const editedMessages = await adapter.fetchEditedMessages({
  limit: 50
})

// Get structured output for Idiomark analysis
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeChannelPosts: true,
  includeEditedMessages: true,
  includeForwarded: true
})
```

## Tipos de datos

| Tipo | Descripción |
|------|-------------|
| `message` | Mensajes directos con entidades (hashtags, menciones, URLs) |
| `channel_post` | Publicaciones de canales |
| `edited_message` | Mensajes que han sido editados |
| `forwarded` | Mensajes reenviados desde otros chats/usuarios |

## Opciones

| Opción | Tipo | Por defecto | Descripción |
|---------|-------|----------|-------------|
| `limit` | `number` | `100` | Número máximo de mensajes a obtener |
| `startDate` | `Date` | - | Solo obtener mensajes posteriores a esta fecha |
| `endDate` | `Date` | - | Solo obtener mensajes anteriores a esta fecha |
| `channelIds` | `string[]` | - | IDs/nombres de usuario de canales concretos de los que obtener datos |
| `includeChannelPosts` | `boolean` | `false` | Incluir publicaciones de canales en los resultados |
| `includeEditedMessages` | `boolean` | `false` | Incluir mensajes editados en los resultados |
| `includeForwarded` | `boolean` | `true` | Incluir mensajes reenviados en los resultados |

## Gestión de errores

El adaptador incluye tipos de error específicos:

- `TelegramAdapterError` - Clase base de errores
- `TelegramAuthError` - Fallos de autenticación
- `TelegramRateLimitError` - Límite de tasa excedido
- `TelegramFetchError` - Errores de obtención de datos

## Señales de personalidad

El adaptador extrae las siguientes señales de personalidad:

- **Voz**: hashtags, uso de emojis, frases habituales
- **Comunicación**: recuento de mensajes, patrones de respuesta, frecuencia de ediciones
- **Intereses**: temas a partir de hashtags y menciones
- **Compartir**: análisis de los mensajes reenviados

## Licencia

BUSL 1.1
