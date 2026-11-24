---
title: Substack
sidebar_label: Substack
---

# @idiomark/adapter-substack

Idiomark 抽出用の Substack アダプターです。RSS 経由でニュースレターの投稿を取得します。

## 使い方

```typescript
import { SubstackAdapter } from '@idiomark/adapter-substack'

const adapter = new SubstackAdapter({
  username: 'publication-name'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## ライセンス

BUSL 1.1
