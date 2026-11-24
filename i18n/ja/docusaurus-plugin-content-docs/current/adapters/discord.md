---
title: Discord
sidebar_label: Discord
---

# @idiomark/adapter-discord

Idiomark（Personality Compression Protocol）用の Discord アダプターです。メッセージ、リアクション、プレゼンス、ギルドアクティビティなど、Discord 上のユーザーパーソナリティデータを抽出します。

## 機能

- **ユーザープロフィール**：ユーザー名、識別子、ボット状態
- **メッセージ**：リアクションと文脈を含むチャンネルメッセージ
- **ギルドアクティビティ**：サーバーへの参加状況と活動
- **リアクション**：エンゲージメントパターンを示す絵文字リアクション

## 認証

Bot トークン認証を使用します。

```typescript
import { DiscordAdapter } from '@idiomark/adapter-discord'

const adapter = new DiscordAdapter({
  botToken: 'your_bot_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## レート制限

Discord はレート制限を適用しています：
- **毎秒 50 リクエスト**（グローバル）
- ヘッダー：`x-ratelimit-remaining`、`x-ratelimit-reset`

このアダプターはレート制限を自動的に処理します。

## 使い方

```typescript
// Fetch all user data
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Extract raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## データタイプ

| タイプ | 説明 |
|------|-------------|
| `profile` | 識別子を含むユーザープロフィール |
| `message` | リアクション付きの Discord メッセージ |
| `guild` | サーバー/ギルドのメタデータ |

## API ドキュメント

- [Discord API ドキュメント](https://discord.com/developers/docs/intro)
- [Discord レート制限](https://discord.com/developers/docs/topics/rate-limits)

## ライセンス

BUSL 1.1
