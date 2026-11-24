---
title: Bluesky
sidebar_label: Bluesky
---

# @idiomark/adapter-bluesky

Idiomark（Personality Compression Protocol）用の Bluesky アダプターです。AT Protocol を通じて、投稿、いいね、フォローなど Bluesky 上のユーザーパーソナリティデータを抽出します。

## 機能

- **ユーザープロフィール**：表示名、自己紹介、アバター、バナー
- **投稿（スケット）**：テキストコンテンツ、埋め込み、返信チェーン
- **いいね**：関心を示すお気に入りコンテンツ
- **フォロー**：ソーシャルコネクションとネットワーク分析

## 認証

AT Protocol の OAuth/JWT 認証を使用します。

```typescript
import { BlueskyAdapter } from '@idiomark/adapter-bluesky'

const adapter = new BlueskyAdapter({
  accessJwt: 'your_access_jwt',
  refreshJwt: 'optional_refresh_jwt',
  did: 'did:plc:...' // optional, will be fetched
})

await adapter.authenticate()
```

## レート制限

Bluesky のレート制限：
- **エンドポイントにより異なる**（一般的に寛容）
- サードパーティからのアクセスにはアプリパスワードを推奨

このアダプターはレート制限エラーに対してバックオフを実装しています。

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
| `profile` | DID とハンドルを含む AT Protocol プロフィール |
| `post` | テキストと埋め込みを含む投稿（スケット） |
| `like` | 好みを示すいいねした投稿 |

## AT Protocol

このアダプターは AT Protocol（XRPC）を使用します：
- 分散型アイデンティティ
- ポータブルなソーシャルグラフ
- 他の AT Protocol アプリとの相互運用性

## API ドキュメント

- [Bluesky API ドキュメント](https://docs.bsky.app/)
- [AT Protocol 仕様](https://atproto.com/)
- [Lexicon スキーマ](https://lexicons.dev/)

## ライセンス

BUSL 1.1
