---
title: Mastodon
sidebar_label: Mastodon
---

# @idiomark/adapter-mastodon

Idiomark（Personality Compression Protocol）用の Mastodon アダプターです。トゥート、返信、ブースト、お気に入りなど、Mastodon と Fediverse 上のユーザーパーソナリティデータを抽出します。

## 機能

- **ユーザープロフィール**：自己紹介、フィールド、フォロワー数、認証状態
- **トゥート**：コンテンツ、メディア、メタデータを含む投稿
- **ブースト**：関心を示す共有コンテンツ
- **お気に入り**：好みを示すいいねしたコンテンツ
- **返信**：文脈を含むスレッド形式の会話

## 認証

OAuth 2.0 の Bearer トークン認証を使用します。

```typescript
import { MastodonAdapter } from '@idiomark/adapter-mastodon'

const adapter = new MastodonAdapter({
  accessToken: 'your_access_token',
  instance: 'mastodon.social', // or any Mastodon instance
  username: 'optional_username'
})

await adapter.authenticate()
```

## レート制限

Mastodon のレート制限はインスタンスごとに異なります：
- **一般的に 5 分あたり 300 リクエスト**
- ヘッダー：`x-ratelimit-remaining`、`x-ratelimit-reset`

このアダプターはバックオフによるレート制限を自動的に処理します。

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
| `profile` | 自己紹介とフィールドを含むユーザープロフィール |
| `toot` | コンテンツ・メディア・エンゲージメントを含む投稿 |
| `favorite` | 好みを示すいいねした投稿 |
| `boost` | 拡散を示すリブログされた投稿 |

## Fediverse 対応

このアダプターは Mastodon 互換のすべてのインスタンスで動作します：
- mastodon.social
- fosstodon.org
- mastodon.online
- その他 1,000 以上のインスタンス

## API ドキュメント

- [Mastodon REST API](https://docs.joinmastodon.org/)
- [Mastodon レート制限](https://docs.joinmastodon.org/client/limitations)

## ライセンス

BUSL 1.1
