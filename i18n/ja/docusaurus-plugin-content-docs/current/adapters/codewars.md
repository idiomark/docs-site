---
title: Codewars
sidebar_label: Codewars
---

# @idiomark/adapter-codewars

Idiomark 抽出用の Codewars アダプターです。解答済みチャレンジとユーザー統計を取得します。

## 使い方

```typescript
import { CodewarsAdapter } from '@idiomark/adapter-codewars'

const adapter = new CodewarsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## ライセンス

BUSL 1.1
