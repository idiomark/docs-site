---
title: Devto
sidebar_label: Devto
---

# @idiomark/adapter-devto

Idiomark（パーソナリティ & コンテンツプロフィール）抽出用の DEV.to アダプターです。パーソナリティ分析のために、DEV.to からブログ記事、コメント、ユーザーインタラクションを取得します。

## 機能

- **記事**：ブログ記事や技術コンテンツ
- **コメント**：記事へのディスカッションと返信
- **ユーザープロフィール**：自己紹介、場所、ソーシャルリンク
- **タグ**：技術トピックと関心分野
- **エンゲージメント**：リアクション、コメント、閲覧数

## 認証

DEV.to アダプターは API キー認証を使用します：

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-devto-api-key',
  username: 'username-here'
})
```

API キーの取得先：https://dev.to/settings/account

## 使い方

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-api-key',
  username: 'johndoe'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 50,
  includeComments: true,
  includeArticles: true
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

## レート制限

- **API レート制限**：1 IP あたり毎時 1,000 リクエスト
- **最小リクエスト間隔**：リクエスト間 1 秒
- **自動レート制限対応**：組み込み

## ライセンス

BUSL 1.1
