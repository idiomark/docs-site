---
title: Goodreads
sidebar_label: Goodreads
---

# @idiomark/adapter-goodreads

Idiomark 抽出用の Goodreads アダプターです。書評と読書アクティビティを取得します。

**注意**：Goodreads API は非推奨です。このアダプターは Webスクレイピングを使用しているため、予告なしに動作しなくなる可能性があります。

## 使い方

```typescript
import { GoodreadsAdapter } from '@idiomark/adapter-goodreads'

const adapter = new GoodreadsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## ライセンス

BUSL 1.1
