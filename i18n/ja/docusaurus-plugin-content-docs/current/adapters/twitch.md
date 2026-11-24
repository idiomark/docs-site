---
title: Twitch
sidebar_label: Twitch
---

# @idiomark/adapter-twitch

Idiomark 抽出用の Twitch アダプターです。

## 機能

- **ストリーム**：ライブ動画配信
- **VOD**：動画オンデマンドコンテンツ
- **クリップ**：ストリームのハイライトシーン
- **チャット**：ストリーム中のリアルタイムチャット
- **チャンネル**：コミュニティチャンネル

## 認証

OAuth 2.0 をユーザーアクセストークン付きで使用します。

## レート制限

- **リクエスト**：毎分 800 回
- **ドキュメント**：https://dev.twitch.tv/docs/api

## 使い方

```typescript
import { TwitchAdapter } from '@idiomark/adapter-twitch'

const adapter = new TwitchAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## データタイプ

| タイプ | 説明 |
|------|-------------|
| `stream` | ライブ動画配信 |
| `vod` | 動画オンデマンド |
| `clip` | ハイライトシーン |
| `chat` | リアルタイムメッセージ |
| `channel` | チャンネル投稿 |

## ライセンス

BUSL 1.1
