---
title: Twitter
sidebar_label: Twitter
---

# @idiomark/adapter-twitter

Idiomark（Personality Profile Protocol）抽出システム用の Twitter/X アダプターです。

## 概要

このアダプターは Twitter の API v2 からデータを取得し、分析用のパーソナリティシグナルを抽出します。以下の取得に対応しています：

- ユーザープロフィール情報
- ユーザーのツイート（日付フィルタリング対応）
- ツイートへの返信
- リツイート（関心のシグナルとして）
- いいねしたツイート（価値観のシグナルとして）

## インストール

```bash
npm install @idiomark/adapter-twitter
```

## 認証

### Twitter Bearer Token の取得方法

このアダプターを使用するには、Twitter Developer Portal の Twitter API Bearer Token が必要です：

1. [developer.twitter.com](https://developer.twitter.com/) にアクセス
2. 開発者アカウントを作成またはサインイン
3. 新しい Project/App を作成
4. **Keys and tokens** を開く
5. **Bearer Token** を生成（"Authentication tokens" の下）
6. トークンをコピー。アダプターの初期化に必要です

### API アクセスティア

Twitter API v2 には、レート制限の異なる複数のアクセスティアがあります：

| ティア | リクエスト | ウィンドウ | 料金 | 機能 |
|------|----------|--------|------|----------|
| **Free** | 15 | 15 分 | 無料 | ツイート検索、ユーザー検索 |
| **Basic** | 100 | 24 時間 | $100/月 | 検索、リツイート、いいね |
| **Pro** | 300 | 3 時間 | $5,000/月 | 完全な検索、フィルタリング |
| **Enterprise** | 1000+ | 1 時間 | カスタム | すべて + ストリーミング |

**注意**：正確なレート制限のために、アダプター作成時にティアを指定してください：

```typescript
const adapter = createTwitterAdapter(bearerToken, { tier: 'free' })
```

## クイックスタート

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

// Initialize with your bearer token
const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!, {
  tier: 'free' // or 'basic', 'pro', 'enterprise'
})

// Fetch structured output for personality analysis
const result = await adapter.getStructuredOutput({
  limit: 100,              // Maximum tweets to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})

console.log(result)
```

## API リファレンス

### TwitterAdapter

Twitter からデータを取得するメインクラスです。

#### コンストラクター

```typescript
new TwitterAdapter(auth: TwitterAuth, tier?: TwitterAPITier)
```

**パラメータ：**
- `auth.bearerToken` - Twitter API の Bearer Token
- `auth.userId` - （任意）Twitter ユーザー ID
- `auth.username` - （任意）Twitter ユーザー名
- `tier` - API アクセスティア：`'free' | 'basic' | 'pro' | 'enterprise'`（デフォルト：`'free'`）

#### メソッド

##### `authenticate()`

Twitter API で認証し、ユーザー情報を取得します。

```typescript
await adapter.authenticate()
```

`Promise<boolean>` を返します。認証が成功した場合に true です。

##### `fetchData(options)`

Twitter から生のコンテンツを取得します。

```typescript
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})
```

`Promise<RawContent[]>` を返します。

##### `fetchUser()`

詳細なユーザープロフィール情報を取得します。

```typescript
const user = await adapter.fetchUser()
console.log(user) // TwitterUser
```

##### `normalize(raw)`

生のツイートを標準の Idiomark 形式に正規化します。

```typescript
const normalized = adapter.normalize(rawTweet)
```

##### `getStructuredOutput(options)`

パーソナリティシグナルを含む構造化出力を取得して返します。

```typescript
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true
})

console.log(output)
// {
//   rawContent: string[],
//   metadata: { sampleSize, timeframe, sources, ... },
//   personalitySignals: { voice, communication, interests, values, humor }
// }
```

##### `getRateLimitStats()`

現在のレート制限の状態を取得します。

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   tier: 'free',
//   requestsMade: 5,
//   maxRequests: 15,
//   remaining: 10,
//   resetsAt: Date
// }
```

### 便利関数

#### `createTwitterAdapter(bearerToken, options)`

新しいアダプターインスタンスを作成するファクトリー関数です。

```typescript
const adapter = createTwitterAdapter(bearerToken, {
  userId: '123456789',
  username: 'username',
  tier: 'free'
})
```

#### `fetchUserTweets(bearerToken, options)`

アダプターインスタンスを作成せずにクイック取得します。

```typescript
const result = await fetchUserTweets(bearerToken, {
  limit: 50,
  includeLikes: true
})
```

## データタイプ

### TwitterAdapterOutput

```typescript
interface TwitterAdapterOutput {
  rawContent: string[]              // All tweet text content
  metadata: {
    sampleSize: number              // Total number of items
    timeframe: {
      from: string                  // ISO date
      to: string                    // ISO date
    }
    sources: string[]               // ['twitter']
    tweetCount: number              // Original tweets
    replyCount: number              // Replies
    retweetCount: number            // Retweets
    likeCount: number               // Liked tweets
  }
  personalitySignals?: {
    voice: {
      hashtags: string[]            // Top 20 hashtags
      emojiUsage: Array<{           // Top 10 emojis with counts
        emoji: string
        count: number
      }>
      commonPhrases: string[]       // Common 2-3 word phrases
    }
    communication: {
      threadCount: number           // Self-replies (threads)
      replyCount: number            // Total replies
      selfReplyCount: number        // Replies to own tweets
    }
    interests: {
      hashtags: string[]            // Top hashtags
      mentions: string[]            // Top 20 mentioned accounts
      domains: string[]             // Domains from shared URLs
    }
    values: {
      likedTopics: string[]         // Topics from liked tweets
      retweetedTopics: string[]     // Topics from retweets
    }
    humor: {
      sarcasmIndicators: string[]   // Detected sarcasm patterns
      jokePatterns: string[]        // Joke tweet samples
    }
  }
}
```

### TwitterFetchOptions

```typescript
interface TwitterFetchOptions {
  limit?: number                   // Max tweets (default: 100)
  startDate?: Date                 // Filter by start date
  endDate?: Date                   // Filter by end date
  includeReplies?: boolean         // Fetch replies (default: false)
  includeRetweets?: boolean        // Fetch retweets (default: false)
  includeLikes?: boolean           // Fetch liked tweets (default: false)
  maxRepliesPerTweet?: number      // Max replies per tweet (default: 10)
  maxLikes?: number                // Max likes to fetch (default: 100)
}
```

## エラー処理

このアダプターは専用のエラータイプを提供します：

```typescript
import {
  TwitterAdapterError,
  TwitterRateLimitError,
  TwitterAuthError,
  TwitterFetchError
} from '@idiomark/adapter-twitter'

try {
  const result = await adapter.getStructuredOutput()
} catch (error) {
  if (error instanceof TwitterRateLimitError) {
    console.log(`Rate limited. Retry after: ${error.retryAfter}ms`)
  } else if (error instanceof TwitterAuthError) {
    console.log('Authentication failed. Check your bearer token.')
  } else if (error instanceof TwitterFetchError) {
    console.log(`Fetch error: ${error.message}`)
  }
}
```

## レート制限

このアダプターには自動レート制限が含まれています：

- 上限に達すると自動的に待機
- 残りリクエスト数を追跡
- API ティアごとに設定可能
- 上限に近づくと警告をログに出力

現在の状態を確認するには：

```typescript
const stats = adapter.getRateLimitStats()
console.log(`${stats.remaining} requests remaining`)
console.log(`Resets at: ${stats.resetsAt}`)
```

## パーソナリティシグナルの抽出

このアダプターは取得したコンテンツから自動的にパーソナリティシグナルを抽出します：

### 文体分析
- ハッシュタグの頻度とパターン
- 頻度による絵文字の使用状況
- よく使うフレーズ（n-gram 抽出）

### コミュニケーションパターン
- スレッドの検出（自己返信）
- 返信の頻度
- エンゲージメントパターン

### 関心 & ドメイン
- ハッシュタグからのトピック
- 影響力のあるメンション
- リンクされたドメイン

### 価値観
- いいねしたツイートからのトピック
- リツイートしたコンテンツからのトピック

### ユーモア & 皮肉
- 皮肉の指標検出（`/s`、`jk` など）
- ジョークパターンの検出（ダジャレ、伏線/オチ）

## 使用例

### 基本的な使い方

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!)

// Fetch last 90 days of tweets
const result = await adapter.getStructuredOutput({
  limit: 200,
  includeReplies: true,
  includeRetweets: true
})

console.log(`Fetched ${result.metadata.sampleSize} items`)
console.log(`Top hashtags: ${result.personalitySignals?.voice.hashtags}`)
```

### 日付フィルター付き取得

```typescript
// Fetch tweets from a specific date range
const result = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  limit: 500
})
```

### ユーザープロフィールの取得

```typescript
const user = await adapter.fetchUser()
console.log(`@${user.username}: ${user.description}`)
console.log(`Followers: ${user.public_metrics?.followers_count}`)
```

### 個々のツイートの正規化

```typescript
const content = await adapter.fetchData({ limit: 10 })
for (const item of content) {
  const normalized = adapter.normalize(item)
  console.log({
    id: normalized.id,
    type: normalized.type,
    text: normalized.text,
    hashtags: normalized.metadata?.hashtags
  })
}
```

### エラー処理の例

```typescript
import { TwitterRateLimitError, TwitterAuthError } from '@idiomark/adapter-twitter'

async function fetchWithRetry() {
  try {
    return await adapter.getStructuredOutput({ limit: 100 })
  } catch (error) {
    if (error instanceof TwitterRateLimitError) {
      console.log('Rate limited, waiting...')
      await new Promise(r => setTimeout(r, error.retryAfter || 60000))
      return fetchWithRetry() // Retry
    } else if (error instanceof TwitterAuthError) {
      console.error('Invalid credentials')
      throw error
    }
    throw error
  }
}
```

## 制限事項

- **Free ティア**：15 分あたり 15 リクエストのみ
- **Search API**：Basic ティア以上が必要
- **Full archive**：Enterprise ティアが必要
- **ストリーミング**：このアダプターでは非対応

## ライセンス

BUSL 1.1

## コントリビューション

コントリビューションを歓迎します。まずコントリビューションガイドラインをお読みください。

## サポート

以下に関する問題は：
- **このアダプター**：GitHub で issue を開いてください
- **Twitter API**：[Twitter API ドキュメント](https://developer.twitter.com/en/docs/twitter-api)を確認してください
- **Idiomark**：メインパッケージのドキュメントを参照してください
