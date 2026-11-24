---
title: Xenforo
sidebar_label: Xenforo
---

# @idiomark/adapter-xenforo

Idiomark 抽出用の XenForo アダプターです。Webスクレイピングによってフォーラムの投稿を取得します。

**注意**：XenForo にはユーザー投稿用の公開 API がないため、このアダプターは Webスクレイピングを使用します。

## 使い方

```typescript
import { XenforoAdapter } from '@idiomark/adapter-xenforo'

const adapter = new XenforoAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## ライセンス

BUSL 1.1
