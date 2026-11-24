---
title: Phpbb
sidebar_label: Phpbb
---

# @idiomark/adapter-phpbb

Adaptador phpBB para extração do Idiomark. Busca posts de fóruns via web scraping.

**Observação**: O phpBB não tem uma API nativa, então este adaptador usa web scraping, que pode deixar de funcionar com temas diferentes.

## Uso

```typescript
import { PhpbbAdapter } from '@idiomark/adapter-phpbb'

const adapter = new PhpbbAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licença

BUSL 1.1
