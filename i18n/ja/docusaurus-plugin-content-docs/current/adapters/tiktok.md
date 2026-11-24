---
title: Tiktok
sidebar_label: Tiktok
---

# @idiomark/adapter-tiktok

Webスクレイピングを使用した、Idiomark（Personality from Content Protocol）抽出用の TikTok アダプターです。

## 概要

TikTok はサードパーティアプリケーション向けの公開 API を提供していません。このアダプターは Webスクレイピングの手法を使って TikTok の Web インターフェースからデータを抽出します。適切なヘッダー、レート制限、エラー処理により、安定した動作を保証します。

**注意**：TikTok の厳しいレート制限とアンチスクレイピング対策のため、このアダプターは控えめに使用すべきです。また、TikTok が Web インターフェースを変更した場合は更新が必要になることがあります。

## 機能

- **ユーザープロフィール**：自己紹介、フォロワー数、認証状態を含むユーザー情報を取得
- **動画**：動画コンテンツ、キャプション、統計（視聴回数、いいね、シェア、コメント）を抽出
- **コメント**：パーソナリティシグナルの抽出のため動画からコメントを取得
- **音楽**：動画内の楽曲の選択とサウンドの使用を追跡
- **ハッシュタグ**：ハッシュタグのパターンとトレンドコンテンツを分析
- **エフェクト**：フィルターとエフェクトの使用パターンを抽出
- **パーソナリティシグナル**：以下を含む包括的な分析：
  - 文体（絵文字の使用、キャプションスタイル、スラング）
  - コミュニケーション（投稿頻度、インタラクションレベル）
  - 関心（音楽ジャンル、ハッシュタグ、トピック）
  - 価値観（創造性、誠実さ、コミュニティへの関与）
  - ユーモア（絵文字パターン、トレンド/チャレンジへの参加）
  - 行動（投稿スケジュール、デュエット/スティッチの頻度）

## インストール

```bash
npm install @idiomark/adapter-tiktok
```

## 認証

TikTok の認証には、ブラウザから取得したセッションクッキーが必要です：

### セッションクッキーの取得方法

1. Web ブラウザで TikTok にログイン
2. 開発者ツール（F12）を開く
3. Network タブに移動
4. ページを再読み込み
5. tiktok.com への任意のリクエストを見つける
6. `Cookie` ヘッダーの値をコピー

### アダプターの使用

```typescript
import { TikTokAdapter, createTikTokAdapter } from '@idiomark/adapter-tiktok'

// Method 1: Using the class
const adapter = new TikTokAdapter({
  sessionCookie: 'your_session_cookie_here',
  username: 'target_username', // Optional - can use '@username' format
  csrfToken: 'optional_csrf_token'
})

// Method 2: Using the factory function
const adapter = createTikTokAdapter('your_session_cookie', {
  username: 'target_username',
  csrfToken: 'optional_csrf_token'
})

// Authenticate
await adapter.authenticate()

// Fetch data
const result = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true
})
```

## API リファレンス

### TikTokAdapter

#### コンストラクター

```typescript
new TikTokAdapter(auth: TikTokAuth)
```

**パラメータ：**
- `sessionCookie`：必須。ブラウザ認証によるセッションクッキー
- `username`：対象のユーザー名（@ を除く）
- `apiKey`：任意。一部のエンドポイント用の API キー
- `csrfToken`：任意。POST リクエスト用の CSRF トークン

#### メソッド

##### `authenticate(): Promise<boolean>`

認証を検証し、ユーザープロフィールを取得します。

```typescript
const authenticated = await adapter.authenticate()
console.log(authenticated) // true if successful
```

##### `fetchData(options?: FetchOptions): Promise<RawContent[]>`

対象ユーザーの利用可能なすべてのコンテンツを取得します。

```typescript
const content = await adapter.fetchData({
  limit: 50,
  includeVideos: true,
  includeComments: true
})
```

##### `fetchVideos(options?: TikTokFetchOptions): Promise<TikTokVideo[]>`

ユーザーのプロフィールから動画を取得します。

```typescript
const videos = await adapter.fetchVideos({
  limit: 30
})
```

##### `fetchComments(options?: TikTokFetchOptions): Promise<TikTokComment[]>`

ユーザーの動画からコメントを取得します。

```typescript
const comments = await adapter.fetchComments({
  videoLimit: 5,
  commentLimit: 100
})
```

##### `getStructuredOutput(options?: TikTokFetchOptions): Promise<TikTokAdapterOutput>`

Idiomark のパーソナリティ分析に最適化された構造化データを返します。

```typescript
const output = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log(output.personalitySignals)
```

##### `getRateLimitStats()`

現在のレート制限の状態を返します。

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   requestsMade: 15,
//   maxRequests: 30,
//   remaining: 15,
//   resetsAt: Date
// }
```

### TikTokFetchOptions

```typescript
interface TikTokFetchOptions {
  limit?: number              // Max items to fetch (default: 30)
  startDate?: Date            // Start date for content filtering
  endDate?: Date              // End date for content filtering
  includeVideos?: boolean     // Include videos (default: true)
  includeComments?: boolean   // Include comments (default: false)
  includeReplies?: boolean    // Include comment replies
  includeMusic?: boolean      // Include music metadata
  includeHashtags?: boolean   // Include hashtag data
  includeEffects?: boolean     // Include effect data
  includeDuets?: boolean       // Include duet videos
  includeStitches?: boolean   // Include stitch videos
  videoLimit?: number         // Limit videos to process
  commentLimit?: number       // Limit comments per video
  scrapeLikes?: boolean       // Attempt to scrape liked videos
  scrapeShares?: boolean      // Attempt to scrape shared videos
}
```

## パーソナリティシグナル

このアダプターは以下のパーソナリティシグナルを抽出します：

### 文体
- **絵文字の使用**：使用する絵文字の頻度と種類
- **よく使うフレーズ**：キャプションで繰り返されるフレーズ
- **スラングの検出**：TikTok 固有のスラングパターン
- **キャプションスタイル**：分類（ユーモラス、感動的、情報提供など）

### コミュニケーション
- **投稿頻度**：1 日あたりの平均投稿数
- **コメントスタイル**：コメントでのエンゲージメントパターン
- **インタラクションレベル**：オーディエンスとの全体的な関わり

### 関心
- **音楽ジャンル**：使用している楽曲とアーティスト
- **ハッシュタグパターン**：最も頻繁に使用するハッシュタグ
- **エフェクトの使用**：フィルターとエフェクトの好み
- **コンテンツのトピック**：コンテンツの主要なテーマ

### 価値観
- **創造性スコア**：エフェクトの使用と独創性に基づく
- **誠実さスコア**：スラングと自然な言語パターンに基づく
- **コミュニティへの関与**：コメントのインタラクション指標
- **コラボレーションレベル**：デュエットとスティッチへの参加

### ユーモア
- **絵文字パターン**：ユーモアに関連する絵文字の使用
- **トレンドへの参加**：バズトレンドの追従
- **チャレンジへの参加**：ハッシュタグチャレンジへの参加
- **ジョークパターン**：ユーモラスなコンテンツパターンの検出

### 行動
- **投稿スケジュール**：投稿のピーク時間帯と曜日
- **デュエット頻度**：デュエットによるコラボレーション
- **スティッチ頻度**：レスポンスやリアクションコンテンツ
- **レスポンス時間**：コメントへの返信にかかる時間
- **エフェクトの使用**：フィルターとエフェクトの使用統計
- **一貫性スコア**：投稿スケジュールの規則性

## レート制限

TikTok はレート制限に厳しいです。このアダプターには組み込みのレート制限があります：

- **最大リクエスト数**：毎分 30 回（控えめな設定）
- **自動待機**：レート制限に達すると自動的に待機
- **指数バックオフ**：レート制限エラーに対して

### ベストプラクティス

1. **リクエストのバッチ化**：各セッションでできるだけ多くのデータを取得する
2. **結果のキャッシュ**：取得したデータをローカルに保存し、繰り返しのリクエストを避ける
3. **制限の監視**：`getRateLimitStats()` で使用状況を追跡する
4. **エラー処理**：必ず `TikTokRateLimitError` をキャッチして処理する

```typescript
try {
  const data = await adapter.fetchData({ limit: 50 })
} catch (error) {
  if (error instanceof TikTokRateLimitError) {
    console.log('Rate limited. Wait before retrying.')
    // Wait for retryAfter duration
    await new Promise(resolve => setTimeout(resolve, error.retryAfter || 60000))
  }
}
```

## エラー処理

このアダプターは専用のエラータイプを提供します：

```typescript
import {
  TikTokAdapterError,
  TikTokRateLimitError,
  TikTokAuthError,
  TikTokFetchError
} from '@idiomark/adapter-tiktok'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof TikTokAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof TikTokRateLimitError) {
    console.error('Rate limited. Wait:', error.retryAfter)
  } else if (error instanceof TikTokFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## データタイプ

### TikTokUser

```typescript
interface TikTokUser {
  id: string
  username: string
  displayName: string
  avatarUrl: string
  bio: string
  verified: boolean
  followerCount: number
  followingCount: number
  likesCount: number
  videoCount: number
  isPrivate: boolean
  isBusiness: boolean
}
```

### TikTokVideo

```typescript
interface TikTokVideo {
  id: string
  desc: string
  createTime: string
  author: TikTokUser
  music: TikTokMusic
  stats: TikTokVideoStats
  duration: number
  hashtags: TikTokHashtag[]
  effects: TikTokEffect[]
  duetEnabled: boolean
  stitchEnabled: boolean
}
```

### TikTokComment

```typescript
interface TikTokComment {
  id: string
  text: string
  user: TikTokUser
  createTime: string
  likes: number
  isPinned: boolean
  isReply: boolean
  replies?: TikTokComment[]
}
```

## 使用例

### 基本的なプロフィール分析

```typescript
import { TikTokAdapter } from '@idiomark/adapter-tiktok'

const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'example_user'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({
  limit: 50,
  includeVideos: true,
  includeComments: true
})

console.log('Personality Signals:', result.personalitySignals)
console.log('Metadata:', result.metadata)
```

### トレンド分析

```typescript
const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'trending_creator'
})

const { personalitySignals } = await adapter.getStructuredOutput({
  limit: 100
})

// Analyze trend participation
console.log('Trend Participation:', personalitySignals.humor.trendParticipation)
console.log('Challenge Participation:', personalitySignals.humor.challengeParticipation)
console.log('Top Hashtags:', personalitySignals.interests.hashtags)
```

### 音楽の好みの分析

```typescript
const { personalitySignals } = await adapter.getStructuredOutput()

// Analyze music choices
console.log('Music Genres:', personalitySignals.interests.musicGenres)

// Correlate with posting style
console.log('Caption Style:', personalitySignals.voice.captionStyle)
console.log('Posting Schedule:', personalitySignals.behavior.postingSchedule)
```

## 制限事項

1. **公式 API なし**：Webスクレイピングに依存しているため、TikTok がインターフェースを変更すると動作しなくなる可能性があります
2. **レート制限**：厳しいレート制限のため控えめな使用が必要です
3. **認証**：セッションクッキーは失効するため、更新が必要です
4. **非公開アカウント**：フォローしていない非公開アカウントのコンテンツにはアクセスできません
5. **履歴データ**：古いコンテンツへのアクセスは限定的です

## コントリビューション

このアダプターへのコントリビューション時には：

1. **控えめにテストする**：現実的なレート制限を使用する
2. **変更をドキュメント化する**：新機能ごとに README を更新する
3. **エラーを処理する**：必ず適切なエラー処理を実装する
4. **プライバシーを尊重する**：ユーザーの認証情報を露出しない

## 法的事項

このアダプターは教育および研究目的のみに使用してください。ユーザーは以下について責任を負います：
- TikTok の利用規約の遵守
- ユーザーのプライバシーと著作権の尊重
- データの倫的かつ合法的な使用
- データ収集に必要な許可の取得

## ライセンス

BUSL 1.1

## サポート

問題や質問については：
- GitHub Issues：[idiomark](https://github.com/idiomark/idiomarkengine)
- ドキュメント：`/packages/adapters/tiktok/docs` を参照

## 変更履歴

### v1.0.0
- 初回リリース
- Webスクレイピングの実装
- プロフィール、動画、コメントの取得
- パーソナリティシグナルの抽出
- レート制限とエラー処理
