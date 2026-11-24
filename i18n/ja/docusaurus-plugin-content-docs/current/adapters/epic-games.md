---
title: Epic-games
sidebar_label: Epic-games
---

# @idiomark/adapter-epic-games

Idiomark 抽出用の Epic Games アダプターです。ゲームライブラリのデータを取得します。

**注意**：Epic Games の認証は、Epic Games Launcher を経由する複雑な OAuth 認証が必要です。

## 使い方

```typescript
import { EpicGamesAdapter } from '@idiomark/adapter-epic-games'

const adapter = new EpicGamesAdapter({
  accessToken: 'your-access-token'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## ライセンス

BUSL 1.1
