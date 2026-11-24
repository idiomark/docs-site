---
title: Linkedin
sidebar_label: Linkedin
---

# @idiomark/adapter-linkedin

Idiomark 抽出用の LinkedIn アダプターです。

## 機能

- **ユーザープロフィール**：職歴ヘッドライン、概要、専門分野、役職、職務経歴
- **投稿**：メディア添付を含む長文コンテンツ
- **コメント**：スレッド形式のディスカッション
- **コネクション**：プロフェッショナルネットワークの連絡先

## 認証

OAuth 2.0 をアクセストークン付きで使用します。

## レート制限

- **リクエスト**：1 日 500 回（エンドポイントにより異なる）
- **ウィンドウ**：1 日
- **ドキュメント**：https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow

## 使い方

```typescript
import { LinkedInAdapter } from '@idiomark/adapter-linkedin'

const adapter = new LinkedInAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## データタイプ

| タイプ | 説明 |
|------|-------------|
| `profile` | 職業情報を含むユーザープロフィール |
| `post` | リッチコンテンツを含む LinkedIn 投稿 |
| `comment` | コメントとディスカッション |

## ライセンス

BUSL 1.1
