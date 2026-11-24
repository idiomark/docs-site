---
title: Pinterest
sidebar_label: Pinterest
---

# @idiomark/adapter-pinterest

Idiomark（Personality & Communication Protocol）抽出用の Pinterest アダプターです。

## 機能

- **ピン**：説明、リンク、メタデータを含むビジュアルブックマーク
- **ボード**：関心と整理パターンを示す整理されたコレクション
- **ボードセクション**：ボード内のサブコレクション
- **コメント**：ピンへのディスカッション
- **ユーザープロフィール**：アカウント情報と統計
- **パーソナリティシグナル**：美的好み、関心、コミュニケーションパターンの分析

## 認証

Pinterest API v5 のアクセストークンによる OAuth 2.0 を使用します。

### アクセストークンの取得方法

1. https://developers.pinterest.com/ で Pinterest 開発者アカウントを作成
2. Pinterest Developers ポータルで新しいアプリを作成
3. OAuth 2.0 フローでアクセストークンを取得
4. アダプターにアクセストークンを渡す

## レート制限

Pinterest v5 API では以下が許可されています：
- 認証済みリクエストで**毎時 1,000 リクエスト**
- レートリミッターが上限に近づいた際の待機を自動的に処理
- `getRateLimitStats()` で現在のレート制限の状態を確認可能

ドキュメント：https://developers.pinterest.com/docs/api/v5/

## 使い方

### 基本的な使い方

```typescript
import { PinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = new PinterestAdapter({
  accessToken: 'your_access_token'
})

// Authenticate
await adapter.authenticate()

// Fetch data
const result = await adapter.fetchData({ limit: 100 })

// Get structured output with personality signals
const structured = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeLikes: true
})

console.log(structured.metadata)
console.log(structured.personalitySignals)
```

### ファクトリー関数の使用

```typescript
import { createPinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = createPinterestAdapter('your_access_token', {
  userId: 'optional_user_id',
  username: 'optional_username'
})

const data = await adapter.fetchData({ limit: 50 })
```

### クイックデータ取得

```typescript
import { fetchUserPinterestData } from '@idiomark/adapter-pinterest'

const result = await fetchUserPinterestData('your_access_token', {
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeComments: true,
  includeBoards: true
})
```

## メソッド

### `authenticate(): Promise<boolean>`

Pinterest API で認証し、ユーザープロフィールを取得します。

### `fetchData(options): Promise<RawContent[]>`

パーソナリティ分析に必要なすべてのデータを取得します。

**オプション：**
- `limit`：取得する項目の最大数（デフォルト：100）
- `startDate`：この日付以降に作成されたコンテンツに絞り込み
- `endDate`：この日付以前に作成されたコンテンツに絞り込み
- `includeComments`：ピンへのコメントを含める（デフォルト：false）
- `includeLikes`：いいねしたピンを含める（デフォルト：false）
- `includeBoards`：ユーザーのボードを含める（デフォルト：true）
- `maxPins`：取得するピンの最大数
- `maxBoards`：取得するボードの最大数
- `maxComments`：取得するコメントの最大数
- `maxLikes`：取得するいいねの最大数

### `fetchPins(options): Promise<PinterestPin[]>`

ページネーション対応で、ユーザーのプロフィールからピンを取得します。

### `fetchBoards(options): Promise<PinterestBoard[]>`

ページネーション対応で、ユーザーのプロフィールからボードを取得します。

### `fetchBoardSections(boardId, options): Promise<PinterestBoardSection[]>`

特定のボード内のセクションを取得します。

### `fetchBoardPins(boardId, options): Promise<PinterestPin[]>`

特定のボードからピンを取得します。

### `fetchComments(options): Promise<PinterestComment[]>`

ユーザーのピンへのコメントを取得します。

### `fetchLikes(options): Promise<PinterestLike[]>`

ユーザーがいいね/保存したピンを取得します。

### `fetchUser(): Promise<PinterestUser>`

ユーザープロフィール情報を取得します。

### `getStructuredOutput(options): Promise<PinterestAdapterOutput>`

データを取得し、パーソナリティシグナルを含む構造化出力を返します。

### `getRateLimitStats()`

現在のレート制限の統計を返します：
- `requestsMade`：現在のウィンドウで実行されたリクエスト数
- `maxRequests`：ウィンドウあたりの最大リクエスト数
- `remaining`：現在のウィンドウでの残りリクエスト数
- `resetsAt`：レート制限ウィンドウのリセット時刻

### `normalize(raw): NormalizedContent`

生の Pinterest コンテンツを標準の Idiomark 形式に正規化します。

## データタイプ

### Pin

以下を含むビジュアルブックマークです：
- `id`：一意の識別子
- `title`：ピンのタイトル
- `description`：ピンの説明
- `link`：ソース URL
- `media`：メディア情報（画像、動画）
- `created_at`：作成タイムスタンプ
- `metrics`：エンゲージメント指標（保存数、コメント数）

### Board

以下を含むキュレーションコレクションです：
- `id`：一意の識別子
- `name`：ボード名
- `description`：ボードの説明
- `category`：ボードのカテゴリ
- `pin_count`：ボード内のピン数
- `follower_count`：フォロワー数
- `privacy`：プライバシー設定（PUBLIC、SECRET など）

### Comment

以下を含むピンへのディスカッションです：
- `id`：一意の識別子
- `text`：コメントテキスト
- `created_at`：作成タイムスタンプ
- `likes`：いいね数
- `reply_count`：返信数

### パーソナリティシグナル

このアダプターは以下のパーソナリティシグナルを抽出します：

- **文体**：よく使うフレーズ、説明文の長さ、カテゴリ
- **関心**：ボード名、ピンのドメイン、カテゴリ
- **美学**：ピン/ボード数、リッチメディアの使用、好きな色
- **コミュニケーション**：コメントパターン、センチメント分析

## エラー処理

このアダプターは専用のエラータイプを提供します：

```typescript
import {
  PinterestAdapterError,
  PinterestRateLimitError,
  PinterestAuthError,
  PinterestFetchError
} from '@idiomark/adapter-pinterest'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof PinterestRateLimitError) {
    console.log('Rate limit exceeded, please wait')
  } else if (error instanceof PinterestAuthError) {
    console.log('Authentication failed, check your token')
  } else if (error instanceof PinterestFetchError) {
    console.log('Fetch error:', error.message)
  }
}
```

## ライセンス

BUSL 1.1
