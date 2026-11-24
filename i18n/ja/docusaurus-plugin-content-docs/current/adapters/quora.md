---
title: Quora
sidebar_label: Quora
---

# @idiomark/adapter-quora

Idiomark 抽出用の Quora アダプターです。Webスクレイピングによって回答を取得します。

## 使い方

```typescript
import { QuoraAdapter } from '@idiomark/adapter-quora'

const adapter = new QuoraAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## ライセンス

BUSL 1.1
