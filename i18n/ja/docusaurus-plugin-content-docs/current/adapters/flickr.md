---
title: Flickr
sidebar_label: Flickr
---

# @idiomark/adapter-flickr

Idiomark 抽出用の Flickr アダプターです。

## 機能

- **写真**：ユーザーのアップロードとメタデータ
- **コメント**：ディスカッションとエンゲージメント
- **お気に入り**：保存した写真
- **アルバム**：整理された写真コレクション
- **グループ**：コミュニティへの参加
- **タグ**：写真のメタデータと分類

## 認証

OAuth 1.0a をキー付きで使用します。

## レート制限

- **リクエスト**：毎時 3,600 回（認証済み）
- **ドキュメント**：https://www.flickr.com/services/api/

## 使い方

```typescript
import { FlickrAdapter } from '@idiomark/adapter-flickr'

const adapter = new FlickrAdapter({
  apiKey: 'your_api_key'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## データタイプ

| タイプ | 説明 |
|------|-------------|
| `photo` | ユーザーのアップロード |
| `comment` | ディスカッションとエンゲージメント |
| `favorite` | 保存した写真 |
| `album` | 写真コレクション |

## ライセンス

BUSL 1.1
