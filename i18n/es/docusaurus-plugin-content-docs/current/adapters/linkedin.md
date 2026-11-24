---
title: Linkedin
sidebar_label: Linkedin
---

# @idiomark/adapter-linkedin

Adaptador de LinkedIn para la extracción de Idiomark.

## Funciones

- **User Profile**: titular profesional, resumen, especialidad, puestos, experiencia
- **Posts**: contenido de formato largo con adjuntos multimedia
- **Comments**: discusiones en hilos
- **Connections**: contactos de la red profesional

## Autenticación

Usa OAuth 2.0 con access token.

## Límites de tasa

- **Peticiones**: 500 al día (varía según el endpoint)
- **Ventana**: día
- **Documentación**: https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow

## Uso

```typescript
import { LinkedInAdapter } from '@idiomark/adapter-linkedin'

const adapter = new LinkedInAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Tipos de datos

| Tipo | Descripción |
|------|-------------|
| `profile` | Perfil de usuario con información profesional |
| `post` | Publicaciones de LinkedIn con contenido enriquecido |
| `comment` | Comentarios y discusiones |

## Licencia

BUSL 1.1
