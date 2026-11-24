---
title: Stackexchange
sidebar_label: Stackexchange
---

# @idiomark/adapter-stackexchange

Idiomark（Personality Compression Protocol）用の Stack Exchange アダプターです。Stack Exchange ネットワーク（Stack Overflow、Super User など）から、質問、回答、コメント、評判などのユーザーパーソナリティデータを抽出します。

## 機能

- **ユーザープロフィール**：評判、バッジ、アカウント統計
- **質問**：タイトル、説明、タグ、投票、回答
- **回答**：コードによる解決策、説明、採用状態
- **コメント**：技術的なディスカッションと補足説明

## 認証

API キーまたは OAuth 2.0 認証を使用します。

```typescript
import { StackExchangeAdapter } from '@idiomark/adapter-stackexchange'

const adapter = new StackExchangeAdapter({
  apiKey: 'your_api_key', // optional
  accessToken: 'your_access_token', // optional
  accountId: 'user_account_id',
  site: 'stackoverflow' // default, supports all 170+ sites
})

await adapter.authenticate()
```

## レート制限

Stack Exchange はクォータ制限を適用しています：
- **1 日 300 リクエスト**（IP ベース）
- アクセストークンを持つ認証済みアプリでは上限が引き上げられます

このアダプターはクォータを追跡し、上限に近づくと警告します。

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
| `profile` | ユーザーの評判、バッジ、統計 |
| `question` | タグ・投票・回答を含む質問 |
| `answer` | コードと採用状態を含む回答 |
| `comment` | 技術的なコメントとディスカッション |

## 対応サイト

このアダプターは 170 以上のすべての Stack Exchange サイトで動作します：
- Stack Overflow
- Super User
- Server Fault
- Mathematics
- Physics
- その他 160 以上

## API ドキュメント

- [Stack Exchange API](https://api.stackexchange.com/)
- [Stack Exchange API ドキュメント](https://api.stackexchange.com/docs)

## ライセンス

BUSL 1.1
