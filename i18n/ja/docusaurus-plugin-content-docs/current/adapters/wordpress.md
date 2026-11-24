---
title: Wordpress
sidebar_label: Wordpress
---

# @idiomark/adapter-wordpress

Idiomark 抽出用の WordPress アダプターです。REST API 経由で WordPress サイトから投稿とページを取得します。

## 機能

- **投稿**：ブログ記事や記事コンテンツ
- **固定ページ**：静的ページ
- **コメント**：ディスカッションと返信
- **メディア**：画像と添付ファイル

## 認証

```typescript
import { WordPressAdapter } from '@idiomark/adapter-wordpress'

const adapter = new WordPressAdapter({
  siteUrl: 'https://example.com',
  username: 'api-user',
  appPassword: 'your-app-password'
})
```

## 使い方

```typescript
await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## ライセンス

BUSL 1.1
