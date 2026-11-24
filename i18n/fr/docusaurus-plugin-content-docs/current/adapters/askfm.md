---
title: Askfm
sidebar_label: Askfm
---

# @idiomark/adapter-askfm

Adaptateur Ask.fm pour l'extraction Idiomark. Récupère les questions/réponses via web scraping.

## Utilisation

```typescript
import { AskfmAdapter } from '@idiomark/adapter-askfm'

const adapter = new AskfmAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## Licence

BUSL 1.1
