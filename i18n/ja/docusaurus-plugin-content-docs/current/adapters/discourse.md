---
title: Discourse
sidebar_label: Discourse
---

# @idiomark/adapter-discourse

Idiomark 抽出用の Discourse アダプターです。API 経由でフォーラムの投稿を取得します。

## 使い方

```typescript
import { DiscourseAdapter } from '@idiomark/adapter-discourse'

const adapter = new DiscourseAdapter({
  apiUrl: 'https://forum.example.com',
  username: 'username',
  apiKey: 'your-api-key' // optional
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## ライセンス

BUSL 1.1
