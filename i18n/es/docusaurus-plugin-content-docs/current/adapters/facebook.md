---
title: Facebook
sidebar_label: Facebook
---

# @idiomark/adapter-facebook

Adaptador de Facebook para la extracción con Idiomark. Obtiene publicaciones y comentarios vía la Graph API.

## Autenticación

Requiere un token de acceso OAuth con los permisos adecuados.

```typescript
import { FacebookAdapter } from '@idiomark/adapter-facebook'

const adapter = new FacebookAdapter({
  accessToken: 'your-access-token',
  userId: 'your-user-id'
})
```

## Licencia

BUSL 1.1
