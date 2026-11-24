---
title: Tumblr
sidebar_label: Tumblr
---

# @idiomark/adapter-tumblr

Idiomark 用の Tumblr アダプターです。Tumblr の投稿、リブログ、ノートからパーソナリティシグナルを抽出します。

## 機能

- **投稿の抽出**：テキスト、写真、動画、音声、引用の各投稿を取得
- **リブログの分析**：リブログされたコンテンツとコンテンツチェーンを追跡
- **ノートの抽出**：いいね、返信、リブログを取得
- **タグの分析**：関心分析のためにハッシュタグとタグを抽出
- **コンテンツタイプの検出**：さまざまな投稿タイプを識別
- **パーソナリティシグナル**：文体、コミュニケーションパターン、関心、価値観を抽出

## インストール

```bash
pnpm add @idiomark/adapter-tumblr
```

## 認証

Tumblr は API キーを使用します（OAuth 1.0a は任意）：

1. [Tumblr API](https://www.tumblr.com/oauth/apps) でアプリを登録
2. OAuth Consumer Key（API キー）を取得
3. 必要に応じて、認証付きリクエスト用のアクセストークンを取得

```typescript
import { createTumblrAdapter } from '@idiomark/adapter-tumblr'

const adapter = createTumblrAdapter('your-api-key', {
  blogIdentifier: 'your-blog-name',
  accessToken: 'optional-access-token'
})
```

## 使い方

```typescript
// Fetch user posts
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReblogs: true,
  includeNotes: true,
  postType: undefined // or 'text', 'photo', 'video', etc.
})

console.log(result.personalitySignals)
```

## データタイプ

- `TumblrPost` - すべての投稿タイプ（テキスト、写真、動画、音声、引用、リンク、チャット、回答）
- `TumblrNote` - いいね、リブログ、返信
- `TumblrUser` - ユーザーとブログの情報

## レート制限

Tumblr API にはレート制限があります：
- 公開 API：1 IP あたり毎時約 1,000 リクエスト
- 認証済み：1 ユーザーあたり毎時約 5,000 リクエスト

## ライセンス

BUSL 1.1
