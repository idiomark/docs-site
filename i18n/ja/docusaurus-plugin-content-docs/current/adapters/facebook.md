---
title: Facebook
sidebar_label: Facebook
---

# @idiomark/adapter-facebook

Idiomark 抽出用の Facebook アダプターです。Graph API 経由で投稿とコメントを取得します。

## 認証

適切な権限を持つ OAuth アクセストークンが必要です。

```typescript
import { FacebookAdapter } from '@idiomark/adapter-facebook'

const adapter = new FacebookAdapter({
  accessToken: 'your-access-token',
  userId: 'your-user-id'
})
```

## ライセンス

BUSL 1.1
