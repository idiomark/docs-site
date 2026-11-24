---
title: Telegram
sidebar_label: Telegram
---

# @idiomark/adapter-telegram

Idiomark 抽出用の Telegram アダプターです。

## 機能

- **メッセージ**：個人チャットとグループチャットのテキストメッセージ
- **編集**：編集されたメッセージとその編集履歴を追跡
- **転送コンテンツ**：転送されたメッセージを識別して追跡
- **チャンネル**：チャンネルの投稿とメタデータを取得
- **レート制限**：Telegram の毎秒 30 メッセージ制限への組み込み対応

## 認証

Telegram Bot API 経由の Bot トークン認証を使用します。

Bot トークンは、Telegram 上の [@BotFather](https://t.me/botfather) から取得できます。

## レート制限

- **リクエスト**：Bot は毎秒 30 回
- **ティア対応**：Bot と userbot のティア
- **ドキュメント**：https://core.telegram.org/bots/api

## 使い方

```typescript
import { TelegramAdapter, createTelegramAdapter } from '@idiomark/adapter-telegram'

// Using the class directly
const adapter = new TelegramAdapter({
  botToken: 'your_bot_token'
})

// Or using the convenience function
const adapter = createTelegramAdapter('your_bot_token', {
  tier: 'bot' // or 'userbot'
})

// Authenticate
await adapter.authenticate()

// Fetch messages
const messages = await adapter.fetchMessages({
  limit: 100,
  includeForwarded: true
})

// Fetch channel posts
const channelPosts = await adapter.fetchChannelPosts({
  limit: 50,
  channelIds: ['@mychannel']
})

// Fetch edited messages
const editedMessages = await adapter.fetchEditedMessages({
  limit: 50
})

// Get structured output for Idiomark analysis
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeChannelPosts: true,
  includeEditedMessages: true,
  includeForwarded: true
})
```

## データタイプ

| タイプ | 説明 |
|------|-------------|
| `message` | エンティティ（ハッシュタグ、メンション、URL）を含むダイレクトメッセージ |
| `channel_post` | チャンネルからの投稿 |
| `edited_message` | 編集されたメッセージ |
| `forwarded` | 他のチャット/ユーザーから転送されたメッセージ |

## オプション

| オプション | タイプ | デフォルト | 説明 |
|---------|-------|----------|-------------|
| `limit` | `number` | `100` | 取得するメッセージの最大数 |
| `startDate` | `Date` | - | この日付以降のメッセージのみ取得 |
| `endDate` | `Date` | - | この日付以前のメッセージのみ取得 |
| `channelIds` | `string[]` | - | 取得対象のチャンネル ID/ユーザー名 |
| `includeChannelPosts` | `boolean` | `false` | 結果にチャンネルの投稿を含める |
| `includeEditedMessages` | `boolean` | `false` | 結果に編集されたメッセージを含める |
| `includeForwarded` | `boolean` | `true` | 結果に転送されたメッセージを含める |

## エラー処理

このアダプターには専用のエラータイプが含まれています：

- `TelegramAdapterError` - 基底エラークラス
- `TelegramAuthError` - 認証の失敗
- `TelegramRateLimitError` - レート制限の超過
- `TelegramFetchError` - データ取得のエラー

## パーソナリティシグナル

このアダプターは以下のパーソナリティシグナルを抽出します：

- **文体**：ハッシュタグ、絵文字の使用、よく使うフレーズ
- **コミュニケーション**：メッセージ数、返信パターン、編集頻度
- **関心**：ハッシュタグとメンションからのトピック
- **共有**：転送メッセージの分析

## ライセンス

BUSL 1.1
