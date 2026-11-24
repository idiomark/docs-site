---
title: Hackernews
sidebar_label: Hackernews
---

# @idiomark/adapter-hackernews

Idiomark（パーソナリティ & コンテンツプロフィール）抽出用の Hacker News アダプターです。パーソナリティ分析のために、Hacker News から投稿、コメント、ユーザーアクティビティを取得します。

## 機能

- **投稿**：ユーザーが投稿した記事やリンク
- **コメント**：ディスカッションと返信
- **アップボートした項目**：ユーザーがアップボートしたストーリー
- **ユーザープロフィール**：カルマ、アカウントの年数、自己紹介

## 認証

認証は不要です。Hacker News には公開 API があります。

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'username-here'
})
```

## 使い方

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'pg'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeSubmissions: true
})

console.log('Items fetched:', result.rawContent.length)
console.log('Interests:', result.personalitySignals?.interests)
```

## レート制限

- **API レート制限**：1 日 10,000 リクエスト
- **最小リクエスト間隔**：リクエスト間 100 ミリ秒

## ライセンス

BUSL 1.1
