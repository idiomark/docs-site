---
title: Phpbb
sidebar_label: Phpbb
---

# @idiomark/adapter-phpbb

Idiomark 抽出用の phpBB アダプターです。Webスクレイピングによってフォーラムの投稿を取得します。

**注意**：phpBB にはネイティブの API がないため、このアダプターは Webスクレイピングを使用します。テーマによっては動作しなくなる可能性があります。

## 使い方

```typescript
import { PhpbbAdapter } from '@idiomark/adapter-phpbb'

const adapter = new PhpbbAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## ライセンス

BUSL 1.1
