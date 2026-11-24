---
title: Youtube
sidebar_label: Youtube
---

# @idiomark/adapter-youtube

Idiomark（Personality Compression Protocol）用の YouTube アダプターです。動画、コメント、説明文、チャンネル情報など、YouTube 上のユーザーパーソナリティデータを抽出します。

## 機能

- **チャンネル情報**：登録者数、視聴回数、チャンネルの説明
- **動画**：タイトル、説明、視聴回数、高評価、コメント
- **コメント**：エンゲージメント指標を含むスレッド形式のディスカッション
- **プレイリスト**：ユーザーのプレイリストとアクティビティ

## 認証

API キー認証を使用します。

```typescript
import { YouTubeAdapter } from '@idiomark/adapter-youtube'

const adapter = new YouTubeAdapter({
  apiKey: 'your_api_key',
  channelId: 'your_channel_id'
})

await adapter.authenticate()
```

## レート制限

YouTube はクォータ制限を適用しています：
- **1 日 10,000 クォータユニット**
- ほとんどの API 呼び出しはそれぞれ約 100 ユニットを消費

このアダプターはクォータ使用量を追跡し、上限に近づくと警告します。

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
| `channel` | YouTube チャンネルのメタデータと統計 |
| `video` | タイトル・説明・指標を含む動画 |
| `comment` | 高評価と返信を含むコメント |

## API ドキュメント

- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- [YouTube クォータ計算ツール](https://developers.google.com/youtube/v3/determine_quota_cost)

## ライセンス

BUSL 1.1
