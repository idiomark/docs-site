---
title: Threads
sidebar_label: Threads
---

# @idiomark/adapter-threads

Idiomark 用の Threads.net アダプターです。Threads の投稿、返信、メディアからパーソナリティシグナルを抽出します。

## 機能

- **投稿の抽出**：テキストコンテンツを含むユーザーのスレッドを取得
- **返信の分析**：返信とスレッド内の会話を抽出
- **引用投稿**：引用/再投稿されたコンテンツを追跡
- **メディア検出**：画像、動画、カルーセル投稿を識別
- **レート制限**：API 規約に準拠した組み込みレートリミッター
- **パーソナリティシグナル**：文体、コミュニケーションパターン、関心、価値観を抽出

## インストール

```bash
pnpm add @idiomark/adapter-threads
```

## 認証

Threads は OAuth 2.0 を使用します。以下が必要です：

1. [Meta for Developers](https://developers.facebook.com/) でアプリを登録
2. Threads API を有効化
3. アクセストークンを取得

```typescript
import { createThreadsAdapter } from '@idiomark/adapter-threads'

const adapter = createThreadsAdapter('your-access-token')
```

## 使い方

```typescript
// Fetch user threads
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true,
  includeQuotes: true,
  includeMedia: true
})

console.log(result.personalitySignals)
```

## データタイプ

- `ThreadsPost` - メインのスレッド投稿
- `ThreadsReply` - 投稿への返信
- `ThreadsUser` - ユーザープロフィール情報
- `ThreadsMedia` - メディア添付（画像、動画、カルーセル）

## レート制限

Threads API にはレート制限があります：
- デフォルト：毎時 200 リクエスト
- 適切な認証が必要です

## ライセンス

BUSL 1.1
