---
title: Slack
sidebar_label: Slack
---

# @idiomark/adapter-slack

Adaptador de Slack para la extracción de Idiomark: implementación completa con integración de la Web API.

## Funciones

- **Messages**: mensajes de canales, DMs y MPIMs
- **Reactions**: reacciones con emoji a mensajes (extraídas como contenido)
- **Threads**: soporte completo de conversaciones en hilos
- **Files**: análisis de documentos y archivos compartidos
- **Rate Limiting**: gestión de límites de tasa por niveles
- **Personality Signals**: voice, comunicación, intereses, colaboración

## Autenticación

Usa autenticación con token de bot (OAuth):

```typescript
const adapter = new SlackAdapter({
  botToken: 'xoxb-your-bot-token'
})
```

### Bot scopes requeridos

| Scope | Propósito |
|-------|---------|
| `channels:history` | Mensajes de canales públicos |
| `groups:history` | Mensajes de canales privados |
| `im:history` | Mensajes directos |
| `mpim:history` | Mensajes directos multipersona |
| `channels:read` | Listar canales |
| `users:read` | Perfiles de usuario |
| `files:read` | Información de archivos |

## Límites de tasa

Implementa la limitación por niveles de Slack:

| Nivel | Límite | Endpoints |
|------|-------|-----------|
| 1 | 1/min | auth.test |
| 2 | 20/min | conversations.info, users.info |
| 3 | 50/min | conversations.history, replies |
| 4 | 200/min | conversations.list |

## Uso

```typescript
import { SlackAdapter } from '@idiomark/adapter-slack'

const adapter = new SlackAdapter({
  botToken: process.env.SLACK_BOT_TOKEN
})

await adapter.authenticate()
const result = await adapter.extractRawText({
  limit: 100,
  includeReplies: true,
  includeReactions: true
})

console.log(`Extracted ${result.metadata.sampleSize} items`)
console.log(`Personality signals:`, result.personalitySignals)
```

## Tipos de datos

| Tipo | Descripción |
|------|-------------|
| `message` | Mensajes de canales/DMs |
| `reply` | Respuestas en hilos |
| `reaction` | Reacciones con emoji |
| `file` | Documentos compartidos |
| `profile` | Datos del perfil de usuario |

## Señales de personalidad

- **Voice**: uso de emojis, frases habituales
- **Communication**: número de hilos, patrones de respuesta
- **Interests**: canales, menciones, dominios
- **Collaboration**: archivos compartidos, canales en los que participas

## Referencia de la API

Consulta los ejemplos de uso anteriores para conocer los métodos principales de la API.

## Licencia

BUSL 1.1
