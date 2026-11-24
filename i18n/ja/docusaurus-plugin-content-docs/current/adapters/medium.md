---
title: Medium
sidebar_label: Medium
---

# @idiomark/adapter-medium

Idiomark（パーソナリティ & コンテンツプロフィール）抽出用の Medium アダプターです。パーソナリティ分析のために、Medium から長文記事、パブリケーション、ユーザーインタラクションを取得します。

## 機能

- **投稿**：RSS フィード（公開）または API（認証済み）による完全な記事
- **パブリケーション**：ユーザーが寄稿しているキュレーションされたパブリケーション
- **コメント**：ユーザーの投稿へのレスポンスとディスカッション
- **ハイライト**：ユーザーが記事でハイライトした一節
- **シリーズ**：複数部構成のストーリーコレクション
- **文体分析**：語数、読了時間、トピックの抽出

## 認証

Medium アダプターは 2 つの動作モードをサポートしています：

### 1. RSS フィードモード（認証なし）

Medium の RSS フィード経由で公開投稿を取得します。ユーザー名のみが必要です。

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  username: 'username-here'
})
```

### 2. OAuth API モード（認証あり）

Medium の OAuth API により、コメントやハイライトを含むユーザーコンテンツへのフルアクセスが可能です。

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-medium-access-token',
  username: 'username-here'
})
```

アクセストークンを取得するには、Medium にアプリケーションを登録し、OAuth 2.0 フローを完了する必要があります。詳しくは [Medium の OAuth ドキュメント](https://docs.medium.com/docs/oauth-20) を参照してください。

## レート制限

このアダプターは、設定可能なレート制限によるポライトなスクレイピングを実装しています：

- **RSS フィードアクセス**：最大毎分 30 リクエスト
- **最小リクエスト間隔**：リクエスト間 1 秒
- **自動レート制限対応**：上限に達すると待機

## 使い方

### 基本的な使い方（RSS フィード）

```typescript
import { MediumAdapter, createMediumAdapter } from '@idiomark/adapter-medium'

// Create adapter with username only
const adapter = new MediumAdapter({
  username: 'johndoe'
})

// Fetch user's posts
await adapter.authenticate()
const content = await adapter.fetchData({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Get structured output for Idiomark analysis
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,
  includeReplies: false,
  includeHighlights: false,
  includeSeries: false
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

### 認証付きの使い方（フル API アクセス）

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-access-token',
  username: 'johndoe'
})

await adapter.authenticate()

// Fetch all content types
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,   // Publications user contributes to
  includeReplies: true,        // Comments on user's posts
  includeHighlights: true,     // User's highlights
  includeSeries: true          // Multi-part series
})
```

### 便利関数

```typescript
import { fetchUserPosts, fetchAuthenticatedPosts } from '@idiomark/adapter-medium'

// Quick fetch from RSS feed
const result = await fetchUserPosts('johndoe', {
  limit: 50
})

// Quick fetch with authentication
const result = await fetchAuthenticatedPosts('your-access-token', {
  limit: 50,
  includeReplies: true
})
```

## データタイプ

| タイプ | 説明 | 認証要否 |
|------|-------------|---------------|
| `post` | 記事とブログ投稿 | 不要（RSS） |
| `publication` | キュレーションされたパブリケーション | 一部必要 |
| `comment` | ディスカッションとレスポンス | 必要 |
| `highlight` | ハイライトされた一節 | 必要 |
| `series` | 複数部構成のコレクション | 必要 |

## 出力構造

```typescript
{
  rawContent: string[]           // Text content for analysis
  metadata: {
    sampleSize: number           // Number of items fetched
    timeframe: {
      from: string              // ISO date start
      to: string                // ISO date end
    }
    sources: string[]           // Data types included
  }
  personalitySignals?: {
    writingStyle: {
      avgWordCount: number      // Average words per article
      avgReadingTime: number    // Average reading time (minutes)
      topics: string[]          // Extracted topics/tags
    }
    interests: {
      tags: string[]            // All tags used
      publications: string[]    // Publications contributed to
    }
    engagement: {
      totalClaps: number       // Total claps received
      totalComments: number    // Total comments made
    }
  }
}
```

## 取得オプション

```typescript
interface MediumFetchOptions {
  limit?: number              // Maximum items to fetch (default: 50)
  startDate?: Date           // Filter posts after this date
  endDate?: Date             // Filter posts before this date
  includeReplies?: boolean    // Include comments (default: true)
  includePublications?: boolean // Include publications (default: true)
  includeHighlights?: boolean  // Include highlights (default: false)
  includeSeries?: boolean      // Include series (default: false)
}
```

## レート制限の管理

```typescript
// Check rate limit status
const stats = adapter.getRateLimitStats()
console.log('Requests remaining:', stats.remainingPerMinute)

// Reset rate limiter (use with caution)
adapter.resetRateLimiter()
```

## エラー処理

このアダプターは専用のエラータイプを提供します：

```typescript
import {
  MediumAdapterError,
  MediumAuthError,
  MediumFetchError,
  MediumRateLimitError
} from '@idiomark/adapter-medium'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof MediumAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof MediumRateLimitError) {
    console.error('Rate limit exceeded, please wait')
  } else if (error instanceof MediumFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## 制限事項

1. **公開 API アクセス**：Medium の公開 API 機能は限定的です。ほとんどの機能には OAuth 認証が必要です。

2. **パブリケーションのスクレイピング**：パブリケーションは JavaScript レンダリングのためにスクレイピングが困難です。API アクセスがない場合、この機能は限定的に動作します。

3. **エンゲージメント指標**： clap 数や詳細な指標には API アクセスが必要で、すべての投稿で利用できるとは限りません。

4. **履歴データ**：RSS フィードには通常、最近の投稿（直近 10〜20 記事）のみが含まれます。

5. **非公開コンテンツ**：RSS でアクセスできるのは公開投稿のみです。非公開/下書きの投稿には完全な OAuth 認証が必要です。

## API リファレンス

### クラス：MediumAdapter

`@idiomark/core` の `PlatformAdapter` インターフェースを実装しています。

#### メソッド

- `authenticate(): Promise<boolean>` - Medium で認証
- `fetchData(options): Promise<RawContent[]>` - すべてのコンテンツを取得
- `normalize(raw): NormalizedContent` - コンテンツを標準形式に正規化
- `fetchPosts(options): Promise<MediumPost[]>` - 記事を取得
- `fetchPublications(options): Promise<MediumPublication[]>` - パブリケーションを取得
- `fetchComments(options): Promise<MediumComment[]>` - コメントを取得
- `fetchHighlights(options): Promise<MediumHighlight[]>` - ハイライトを取得
- `fetchSeries(): Promise<MediumSeries[]>` - シリーズを取得
- `getStructuredOutput(options): Promise<MediumAdapterOutput>` - 整形済み出力を取得
- `getRateLimitStats()` - レート制限の統計を取得
- `resetRateLimiter()` - レートリミッターをリセット

### ファクトリー関数

- `createMediumAdapter(options): MediumAdapter` - アダプターインスタンスを作成
- `fetchUserPosts(username, options): Promise<MediumAdapterOutput>` - RSS クイック取得
- `fetchAuthenticatedPosts(token, options): Promise<MediumAdapterOutput>` - 認証付きクイック取得

## ライセンス

BUSL 1.1

## リンク

- [Medium API ドキュメント](https://docs.medium.com/docs/api)
- [Medium OAuth ドキュメント](https://docs.medium.com/docs/oauth-20)
- [RSS フィード形式](https://medium.com/feed/@username)
