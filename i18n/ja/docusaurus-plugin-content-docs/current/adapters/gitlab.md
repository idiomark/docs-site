---
title: Gitlab
sidebar_label: Gitlab
---

# @idiomark/adapter-gitlab

Idiomark 抽出用の GitLab アダプターです。

## 機能

- **ユーザープロフィール**：自己紹介、場所、所属組織、役職を含むユーザープロフィール情報を取得
- **コミット**：ユーザーのプロジェクトにおけるコミット履歴
- **イシュー**：ユーザーが作成したイシュー
- **マージリクエスト**：ユーザーが作成したマージリクエスト（PR）
- **コメント**：イシューとマージリクエスト上のノートとコメント
- **スニペット**：ユーザーが作成したコードスニペット

## 認証

パーソナルアクセストークンによる Bearer トークン認証を使用します。

### GitLab パーソナルアクセストークンの取得方法

1. GitLab の設定 -> アクセストークンを開く
2. `read_user`、`read_api`、`read_repository` スコープを持つトークンを作成
3. アダプターのコンストラクターでトークンを使用

## レート制限

- **リクエスト**：認証済みユーザーは毎分 2,000 回
- **ドキュメント**：https://docs.gitlab.com/ee/api/rest/

このアダプターは以下の方法でレート制限を自動的に処理します：
- スライディングウィンドウでのリクエスト数の追跡
- 上限に近づいた場合（90% のしきい値）のリセット待機
- 各 1 分ウィンドウ後のカウンターのリセット

## 使い方

```typescript
import { GitLabAdapter } from '@idiomark/adapter-gitlab'

const adapter = new GitLabAdapter({
  token: 'your_gitlab_token',
  instanceUrl: 'https://gitlab.com/api/v4' // Optional, defaults to gitlab.com
})

// Authenticate
const authenticated = await adapter.authenticate()

// Fetch data
const data = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const result = await adapter.extractRawText({ limit: 100 })
```

## データタイプ

| タイプ | 説明 |
|------|-------------|
| `profile` | ユーザープロフィール情報 |
| `commit` | コミットメッセージ付きの Git コミット |
| `issue` | 説明とラベルを含むイシュー |
| `merge_request` | ディスカッション付きのマージリクエスト |
| `comment` | イシュー/MR 上のノートとコメント |
| `snippet` | コードスニペット |

## セルフホスト GitLab インスタンス

セルフホストの GitLab インスタンスでは、インスタンス URL を指定します：

```typescript
const adapter = new GitLabAdapter({
  token: 'your_token',
  instanceUrl: 'https://gitlab.example.com/api/v4'
})
```

## API メソッド

- `authenticate()` - 認証してユーザープロフィールを取得
- `fetchData(options)` - パーソナリティ分析に必要なすべてのデータを取得
- `fetchUserProfile()` - ユーザープロフィール情報を取得
- `fetchCommits(options)` - ユーザーのプロジェクトからコミットを取得
- `fetchIssues(options)` - ユーザーが作成したイシューを取得
- `fetchMergeRequests(options)` - ユーザーが作成したマージリクエストを取得
- `fetchComments(options)` - イシューと MR 上のコメントを取得
- `fetchSnippets(options)` - コードスニペットを取得
- `extractRawText(options)` - 分析用の生テキストコンテンツを抽出
- `healthCheck()` - アダプターの健全性とレイテンシを確認
- `reset()` - キャッシュされたデータをリセット
- `dispose()` - リソースを解放

## ライセンス

BUSL 1.1
