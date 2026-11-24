---
title: Codewars
sidebar_label: Codewars
---

# @idiomark/adapter-codewars

Adaptador Codewars para extração do Idiomark. Busca desafios concluídos e estatísticas do usuário.

## Uso

```typescript
import { CodewarsAdapter } from '@idiomark/adapter-codewars'

const adapter = new CodewarsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## Licença

BUSL 1.1
