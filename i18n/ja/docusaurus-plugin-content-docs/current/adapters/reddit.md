---
title: Reddit
sidebar_label: Reddit
---

# @idiomark/adapter-reddit

Idiomark（Personality Compression Protocol）用の Reddit アダプターです。投稿、コメント、アップボート、サブレディットアクティビティなど、Reddit 上のユーザーパーソナリティデータを抽出します。

## 機能

- **ユーザープロフィール**：自己紹介、カルマ統計、アカウントメタデータ
- **投稿**：ユーザーが投稿した記事のタイトル、本文、アップボート、コメント
- **コメント**：深さと文脈を含むスレッド形式のディスカッション
- **アップボートしたコンテンツ**：ユーザーの関心や好みを反映
- **サブレディットアクティビティ**：ユーザーが関わっているコミュニティ

## 認証

OAuth 2.0 を Bearer トークン付きで使用します。

```typescript
import { RedditAdapter } from '@idiomark/adapter-reddit'

const adapter = new RedditAdapter({
  accessToken: 'your_access_token',
  username: 'optional_username'
})

await adapter.authenticate()
```

## レート制限

Reddit はレート制限を適用しています：
- **毎分 60 リクエスト**（認証済み）
- ヘッダー：`x-ratelimit-remaining`、`x-ratelimit-reset`

このアダプターは指数バックオフによるレート制限を自動的に処理します。

## 使い方

```typescript
// Fetch all user data
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## データタイプ

| タイプ | 説明 |
|------|-------------|
| `profile` | ユーザープロフィールとカルマ統計 |
| `post` | タイトル・本文・指標を含む Reddit 投稿 |
| `comment` | スレッドの深さと返信を含むコメント |
| `subreddit` | サブレディットのメタデータと説明 |
| `upvoted` | ユーザーがアップボートしたコンテンツ（関心を反映） |

## API ドキュメント

- [Reddit OAuth 2.0](https://www.reddit.com/dev/api/oauth)
- [Reddit JSON API](https://www.reddit.com/dev/api/)

## ライセンス

BUSL 1.1
