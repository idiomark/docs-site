---
title: Facebook
sidebar_label: Facebook
---

# @idiomark/adapter-facebook

Adaptador Facebook para extração do Idiomark. Busca posts e comentários via Graph API.

## Autenticação

Requer um token de acesso OAuth com as permissões adequadas.

```typescript
import { FacebookAdapter } from '@idiomark/adapter-facebook'

const adapter = new FacebookAdapter({
  accessToken: 'your-access-token',
  userId: 'your-user-id'
})
```

## Licença

BUSL 1.1
