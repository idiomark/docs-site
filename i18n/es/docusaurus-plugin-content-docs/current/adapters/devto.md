---
title: Devto
sidebar_label: Devto
---

# @idiomark/adapter-devto

Adaptador de DEV.to para la extracción de Idiomark (Personality & Content Profile). Este adaptador obtiene entradas de blog, comentarios e interacciones de usuario de DEV.to para el análisis de personalidad.

## Funciones

- **Posts**: artículos de blog y contenido técnico
- **Comments**: discusiones y respuestas en publicaciones
- **User Profile**: bio, ubicación y enlaces sociales
- **Tags**: temas técnicos e intereses
- **Engagement**: reacciones, comentarios y visualizaciones

## Autenticación

El adaptador de DEV.to usa autenticación con API key:

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-devto-api-key',
  username: 'username-here'
})
```

Consigue tu API key en: https://dev.to/settings/account

## Uso

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-api-key',
  username: 'johndoe'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 50,
  includeComments: true,
  includeArticles: true
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

## Límites de tasa

- **Límite de la API**: 1000 peticiones por hora por IP
- **Intervalo mínimo entre peticiones**: 1 segundo
- **Gestión automática del límite de tasa**: integrada

## Licencia

BUSL 1.1
