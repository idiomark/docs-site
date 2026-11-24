---
title: Github
sidebar_label: Github
---

# @idiomark/adapter-github

Idiomark（Personality Compression Protocol）システム用の GitHub アダプターです。このアダプターは、コミット、イシュー、プルリクエスト、コメント、ディスカッションなど、GitHub プロフィールからパーソナリティに関連するデータを抽出します。

## インストール

```bash
npm install @idiomark/adapter-github
```

## 認証

このアダプターを使用するには GitHub のパーソナルアクセストークンが必要です。https://github.com/settings/tokens で作成してください。

**必要なスコープ：**
- `public_repo` - 公開リポジトリへのアクセス用
- `read:org` - 組織のリポジトリにアクセスする場合

## 使い方

### 基本的な使い方

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here'
})

// Authenticate
await adapter.authenticate()

// Fetch all data with default options (last 90 days, limit 100)
const content = await adapter.fetchData()

// Extract raw text for personality analysis
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} items from: ${metadata.sources.join(', ')}`)
```

### 高度な使い方

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here',
  username: 'specific-username' // Optional: will be fetched from token
})

// Fetch with custom options
const content = await adapter.fetchData({
  limit: 500,              // Maximum number of items to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,    // Include comments and replies
  includeReactions: true   // Include reaction data
})

// Normalize content to standard Idiomark format
const normalized = content.map(item => adapter.normalize(item))
```

### 特定のデータタイプの取得

```typescript
// Fetch only commits
const commits = await adapter.fetchCommits({
  limit: 200,
  startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // Last 90 days
  endDate: new Date()
})

// Fetch only issues
const issues = await adapter.fetchIssues({ limit: 50 })

// Fetch only pull requests
const pullRequests = await adapter.fetchPullRequests({ limit: 50 })

// Fetch comments
const comments = await adapter.fetchComments({ limit: 100 })

// Fetch discussions (if enabled on repos)
const discussions = await adapter.fetchDiscussions({ limit: 50 })

// Fetch user profile
const profile = await adapter.fetchUserProfile()
```

## データソース

このアダプターは複数のソースからパーソナリティシグナルを抽出します：

### 1. ユーザープロフィール
- 自己紹介と場所
- 所属組織とブログ
- アカウント作成日
- 公開アクティビティ統計（フォロワー、リポジトリなど）

### 2. コミット
- コミットメッセージ（コミュニケーションスタイルが現れる）
- コミットの頻度
- リポジトリの文脈（言語、ドメイン）
- コードレビューのパターン（コミットコメントから）

### 3. イシュー
- イシューのタイトルと説明
- 問題をどう切り出すか
- 使用される技術的な言語
- コラボレーションパターン（ラベル、リアクション）

### 4. プルリクエスト
- PR の説明
- コードレビューへのアプローチ
- 技術的な意思決定
- コラボレーションスタイル

### 5. コメント
- コードレビューでのコミュニケーション
- 技術的な説明
- ディスカッションでのトーンとスタイル
- インタラクションパターン

### 6. ディスカッション（利用可能な場合）
- コミュニティへの関与
- リーダーシップのパターン
- 知識の共有

## 検出されるパーソナリティシグナル

このアダプターは以下のパーソナリティに関連するシグナルをキャプチャします：

### コミュニケーションスタイル
- 技術的 vs カジュアルな言語
- コードレビューコメントでの率直さ
- メッセージでの絵文字の使用
- 疑問文 vs 平叙文のパターン

### 技術領域
- プログラミング言語（リポジトリから）
- フレームワークとツール（コード/コミットから）
- 専門分野（イシュー/PR から）

### コラボレーションパターン
- フィードバックの伝え方
- 批判への反応
- ディスカッションでのリーダーシップ
- メンタリングの行動

### ワークパターン
- コミットの頻度と時間帯
- PR 説明の詳細度
- イシューの報告スタイル
- コード整理の好み

## レート制限

このアダプターは GitHub API のレート制限を自動的に処理します：

**未認証：**
- Core API：毎時 60 リクエスト
- Search API：毎分 10 リクエスト

**認証済み：**
- Core API：毎時 5,000 リクエスト
- Search API：毎分 30 リクエスト

このアダプターは必要に応じてレート制限のリセットを自動的に待機します。より良い制限のためにトークンの使用を検討してください。

## エラー処理

```typescript
try {
  const content = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    console.error('Invalid token')
  } else if (error.message.includes('404')) {
    console.error('User or repository not found')
  } else if (error.message.includes('rate limit')) {
    console.error('Rate limit exceeded')
  }
}
```

### 非公開プロフィール

ユーザーのプロフィールが非公開の場合やトークンに権限がない場合、このアダプターは：
- プロフィールデータとして `null` を返す
- 非公開リポジトリをスキップする
- 公開データの取得を継続する

## 出力形式

```typescript
interface GitHubAdapterOutput {
  rawContent: string[]        // Array of all text content
  metadata: {
    sampleSize: number        // Number of items extracted
    timeframe: {
      from: string           // ISO date string
      to: string            // ISO date string
    }
    sources: string[]         // Types of data collected
  }
}
```

## API の制限事項

1. **コミット履歴**：ユーザーがアクセス可能なリポジトリに限定されます。非公開リポジトリには適切なトークンスコープが必要です。

2. **ディスカッション**：リポジトリで GitHub Discussions が有効になっている場合のみ利用可能です。

3. **Search API**：一部の高度な検索クエリは、GitHub の検索ランキングの影響ですべての結果を返さない場合があります。

4. **非公開プロフィール**：厳格なプライバシー設定を持つユーザーについては、取得できるデータが限られます。

5. **履歴データ**：非常に古いコミットやアクティビティは API からアクセスできない場合があります。

## 例

### 完全なパーソナリティプロフィールの抽出

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractGitHubPersonality(username: string, token: string) {
  const adapter = new GitHubAdapter({ token, username })
  await adapter.authenticate()

  // Fetch last 6 months of activity
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 1000,
    includeReplies: true
  })

  // Use Idiomark extractor to analyze
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: username,
      type: 'human',
      sources: ['github']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return idiomark
}
```

### 開発者スタイルの比較

```typescript
async function compareDevelopers(usernames: string[], token: string) {
  const results = await Promise.all(
    usernames.map(async (username) => {
      const adapter = new GitHubAdapter({ token, username })
      const { rawContent } = await adapter.extractRawText({ limit: 200 })

      // Analyze commit message style
      const commits = rawContent.filter(c => c.type === 'commit')
      const avgCommitLength = commits.reduce((sum, c) =>
        sum + c.text.split(' ').length, 0
      ) / commits.length

      return { username, avgCommitLength, totalCommits: commits.length }
    })
  )

  return results
}
```

## コントリビューション

コントリビューションを歓迎します。ガイドラインについてはメインの Idiomark リポジトリを参照してください。

## ライセンス

BUSL 1.1

## リンク

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [GitHub REST API ドキュメント](https://docs.github.com/en/rest)
