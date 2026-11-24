---
title: Askfm
sidebar_label: Askfm
---

# @idiomark/adapter-askfm

Idiomark 抽出用の Ask.fm アダプターです。Webスクレイピングによって Q&A を取得します。

## 使い方

```typescript
import { AskfmAdapter } from '@idiomark/adapter-askfm'

const adapter = new AskfmAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## ライセンス

BUSL 1.1
