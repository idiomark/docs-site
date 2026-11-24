---
title: Yelp
sidebar_label: Yelp
---

# @idiomark/adapter-yelp

Idiomark 抽出用の Yelp アダプターです。Yelp Fusion API 経由でレビューを取得します。

## 使い方

```typescript
import { YelpAdapter } from '@idiomark/adapter-yelp'

const adapter = new YelpAdapter({
  apiKey: 'your-api-key',
  userId: 'your-user-id'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## ライセンス

BUSL 1.1
