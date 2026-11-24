---
title: Stackexchange
sidebar_label: Stackexchange
---

# @idiomark/adapter-stackexchange

Adaptador de Stack Exchange para Idiomark (Personality Compression Protocol). Extrae datos de personalidad del usuario de la red Stack Exchange (Stack Overflow, Super User, etc.), incluidas preguntas, respuestas, comentarios y reputación.

## Funciones

- **User Profile**: reputación, insignias, estadísticas de la cuenta
- **Questions**: títulos, descripciones, etiquetas, votos, respuestas
- **Answers**: soluciones de código, explicaciones, estado de aceptación
- **Comments**: discusiones y aclaraciones técnicas

## Autenticación

Usa autenticación con API key o OAuth 2.0.

```typescript
import { StackExchangeAdapter } from '@idiomark/adapter-stackexchange'

const adapter = new StackExchangeAdapter({
  apiKey: 'your_api_key', // optional
  accessToken: 'your_access_token', // optional
  accountId: 'user_account_id',
  site: 'stackoverflow' // default, supports all 170+ sites
})

await adapter.authenticate()
```

## Límites de tasa

Stack Exchange aplica cuotas:
- **300 peticiones al día** (por IP)
- Límites más altos para aplicaciones autenticadas con access token

El adaptador sigue la cuota y avisa cuando se acercan los límites.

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
| `profile` | Reputación, insignias y estadísticas del usuario |
| `question` | Preguntas con etiquetas, votos y respuestas |
| `answer` | Respuestas con código y estado de aceptación |
| `comment` | Comentarios y discusiones técnicas |

## Sitios compatibles

Este adaptador funciona con los más de 170 sitios de Stack Exchange:
- Stack Overflow
- Super User
- Server Fault
- Mathematics
- Physics
- Y más de 160 adicionales

## Documentación de la API

- [Stack Exchange API](https://api.stackexchange.com/)
- [Documentación de la Stack Exchange API](https://api.stackexchange.com/docs)

## Licencia

BUSL 1.1
