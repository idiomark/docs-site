---
title: Instagram
sidebar_label: Instagram
---

# @idiomark/adapter-instagram

Instagram Graph API を使用した Idiomark 抽出用の Instagram アダプターです。

## 機能

- **ユーザープロフィール**：自己紹介、ウェブサイト、フォロワー/フォロー数、メディア数
- **投稿**：キャプションとハッシュタグを含む写真、動画、カルーセルアルバム
- **ストーリーズ**：メンションやスタンプを含む 24 時間限定の一時的コンテンツ
- **コメント**：返信対応のディスカッションとエンゲージメント
- **リール**：ショート動画コンテンツのフィルタリング
- **ハッシュタグ**：ハッシュタグの使用状況の抽出と分析

## 認証

Instagram Graph API のアクセストークンによる OAuth 2.0 を使用します。

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

const adapter = new InstagramAdapter({
  accessToken: 'your_access_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## レート制限

- **リクエスト**：ユーザーアクセストークンあたり毎時 200 回
- **レート制限ヘッダー**：`x-ratelimit-remaining` と `x-ratelimit-reset`
- **リトライ**：レート制限超過時は指数バックオフによる自動リトライ
- **ドキュメント**：https://developers.facebook.com/docs/instagram-api/

## 使い方

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

// Initialize adapter
const adapter = new InstagramAdapter({
  accessToken: process.env.INSTAGRAM_ACCESS_TOKEN
})

// Authenticate
await adapter.authenticate()

// Fetch data for personality analysis
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true,
  includeStories: true,
  includeReels: true,
  includeComments: true
})

// Or use specific methods
const posts = await adapter.fetchPosts({ limit: 50 })
const stories = await adapter.fetchStories({ limit: 25 })
const comments = await adapter.fetchComments({ limit: 100 })
const reels = await adapter.fetchReels({ limit: 25 })

// Extract raw text for personality analysis
const result = await adapter.extractRawText({ limit: 100 })
console.log(result.rawContent)
console.log(result.metadata)

// Health check
const health = await adapter.healthCheck()

// Get metrics
const metrics = adapter.getMetrics()
console.log(`Requests: ${metrics.requests}`)
console.log(`Calls remaining: ${metrics.callsRemaining}`)
console.log(`Reset time: ${new Date(metrics.resetTime)}`)
```

## データタイプ

| タイプ | 説明 |
|------|-------------|
| `profile` | ユーザープロフィール情報 |
| `post` | 投稿（写真、動画、カルーセルアルバム） |
| `story` | 一時的なストーリーズ |
| `comment` | コメントと返信 |
| `reel` | ショート動画コンテンツ |

## API リファレンス

### `authenticate(): Promise<boolean>`

アクセストークンを検証し、ユーザープロフィールを取得します。

### `fetchData(options: FetchOptions): Promise<RawContent[]>`

パーソナリティ分析用にすべてのコンテンツタイプを取得します。

オプション：
- `limit`：取得する項目の最大数（デフォルト：50）
- `startDate`：この日付以降のコンテンツに絞り込み
- `endDate`：この日付以前のコンテンツに絞り込み
- `includeReplies`：コメントの返信を含める（デフォルト：true）
- `includeStories`：ストーリーズを含める（デフォルト：true）
- `includeReels`：リールを含める（デフォルト：true）
- `includeComments`：コメントを含める（デフォルト：true）

### `fetchPosts(options): Promise<InstagramMedia[]>`

写真、動画、カルーセルアルバムを含むユーザーのメディア投稿を取得します。

### `fetchStories(options): Promise<InstagramStory[]>`

ユーザーの一時的なストーリーズ（24 時間で失効）を取得します。

### `fetchComments(options): Promise<InstagramComment[]>`

ネストされた返信を含む、ユーザーのメディアへのコメントを取得します。

### `fetchReels(options): Promise<InstagramMedia[]>`

リール（ショート動画コンテンツ）を取得します。

### `normalize(raw: RawContent): NormalizedContent`

生の Instagram コンテンツを Idiomark の正規化形式に変換します。

### `healthCheck(): Promise<{ healthy: boolean; latency?: number; error?: string }>`

アダプターの健全性と API 接続を確認します。

### `getMetrics(): Metrics`

現在のレート制限の指標とリクエスト統計を取得します。

### `reset(): Promise<void>`

アダプターの状態とレート制限の追跡をリセットします。

### `dispose(): Promise<void>`

機密データを消去し、状態をリセットします。

## コンテンツ構造

各コンテンツ項目には以下が含まれます：
- `id`：一意の識別子
- `type`：コンテンツタイプ（profile、post、comment）
- `text`：キャプション、コメントテキスト、またはプロフィール情報
- `created_at`：ISO タイムスタンプ
- `author`：ユーザー情報
- `metrics`：いいね、コメント、シェア
- `metadata`：プラットフォーム固有のデータ（メディアタイプ、ハッシュタグなど）

## エラー処理

このアダプターは以下を処理します：
- レート制限エラー（429）の自動リトライ
- 認証エラー（401）の明確なメッセージ表示
- ネットワークエラーのログ記録
- 無効なデータの優雅な縮退動作

## ライセンス

BUSL 1.1
