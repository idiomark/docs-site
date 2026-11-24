---
title: Outlook
sidebar_label: Outlook
---

# @idiomark/adapter-outlook

[Idiomark](https://github.com/your-repo/idiomark) 用の Outlook/Microsoft 365 アダプターです。このアダプターは Microsoft Graph API を使って Microsoft 365 からデータを取得し、パーソナリティ分析を行います。

## 機能

- **メール分析**：完全なコンテンツとメタデータを含む送信・受信・下書きメールを取得
- **カレンダーの洞察**：カレンダーイベント、会議、予定を取得
- **連絡先ネットワーク**：職業上および個人の情報を含む連絡先をインポート
- **タスク管理**：Outlook のタスクと Microsoft Todo の項目を分析
- **リッチなメタデータ**：カテゴリ、フラグ、重要度などを抽出

## パーソナリティシグナル

このアダプターは以下からパーソナリティに関連するデータを抽出します：

### メールの文体
- **フォーマリティ**：語数、文構造、句読点のパターン
- **レスポンスパターン**：メールの頻度、返信時間、スレッド化の行動
- **トーン分析**：件名、挨拶、結びのフレーズ
- **整理力**：フォルダ、カテゴリ、ルールの活用

### カレンダーの整理
- **計画の視野**：イベントをどれだけ前もって予定するか
- **時間の好み**：好まれる会議時間帯と曜日
- **会議パターン**：1 対 1 vs グループ会議の頻度
- **時間厳守**：会議への出席とレスポンスパターン

### タスク管理
- **完了率**：完了タスクとアクティブタスクの比率
- **優先度の処理**：高/中/低優先度タスクの分布
- **遂行力**：タスクの経過と遅延パターン
- **整理スタイル**：カテゴリとリマインダーの活用

### コミュニケーションの好み
- **率直さ**：メールの長さと複雑さ
- **ネットワーク規模**：連絡先の数と分布
- **仕事 vs プライベート**：仕事上のつながりと個人的なつながりのバランス
- **レスポンスの速さ**：平均レスポンス時間

## インストール

```bash
npm install @idiomark/adapter-outlook
# or
pnpm add @idiomark/adapter-outlook
# or
yarn add @idiomark/adapter-outlook
```

## 認証

このアダプターは Microsoft Graph API との認証に OAuth 2.0 アクセストークンを使用します。

### アクセストークンの取得方法

1. [Azure Portal](https://portal.azure.com/) で**アプリケーションを登録**
   - Azure Active Directory > アプリの登録 に移動
   - 新しい登録を作成
   - アプリケーション（クライアント）ID を控える

2. **API アクセス許可を設定**：
   - Microsoft Graph のアクセス許可を追加
   - デリゲートされたアクセス許可（ユーザーデータの場合）：
     - `Mail.Read`
     - `Mail.ReadWrite`
     - `Calendar.Read`
     - `Contacts.Read`
     - `Tasks.Read`
     - `Tasks.ReadWrite`
   - または、サービス間連携にはアプリケーションのアクセス許可

3. 好みの OAuth フローで**アクセストークンを取得**：
   - 認可コードフロー（Web アプリに推奨）
   - クライアント資格情報フロー（バックグラウンドサービス向け）
   - デバイスコードフロー（CLI ツール向け）

### アダプターの使用

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: 'your-oauth2-access-token',
  userId: 'optional-user-id',  // Will be fetched automatically
  tenantId: 'optional-tenant-id'  // For multi-tenant scenarios
})

// Authenticate
const isAuthenticated = await adapter.authenticate()

if (!isAuthenticated) {
  console.error('Authentication failed')
}
```

## 使い方

### 基本的な使い方

```typescript
import { OutlookAdapter, type OutlookFetchOptions } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: process.env.MICROSOFT_ACCESS_TOKEN!
})

// Fetch data with default options
const data = await adapter.fetchData({
  limit: 200,
  includeReplies: true
})

// Extract raw text with personality insights
const result = await adapter.extractRawText({
  limit: 200,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeSentEmails: true,
  includeReceivedEmails: true,
  includeCalendar: true,
  includeContacts: true,
  includeTasks: true,
  includeTodo: true
})

console.log(result.metadata.personalityInsights)
```

### 高度なオプション

```typescript
const options: OutlookFetchOptions = {
  // General options
  limit: 500,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,

  // Outlook-specific options
  includeSentEmails: true,      // Fetch sent emails
  includeReceivedEmails: true,   // Fetch received emails
  includeCalendar: true,         // Fetch calendar events
  includeContacts: true,         // Fetch contacts
  includeTasks: true,            // Fetch Outlook tasks
  includeTodo: true,             // Fetch Microsoft Todo items
  includeDrafts: false,          // Include draft emails
  folderNames: [],               // Specific mail folders
  categories: []                 // Filter by categories
}

const data = await adapter.fetchData(options)
```

### 個別のデータ取得

特定のタイプのデータのみを取得することもできます：

```typescript
// Fetch only sent emails
const sentEmails = await adapter.fetchSentEmails({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch calendar events
const events = await adapter.fetchEvents({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch contacts
const contacts = await adapter.fetchContacts({
  limit: 200
})

// Fetch tasks
const tasks = await adapter.fetchTasks({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch inbox rules (organizational patterns)
const rules = await adapter.fetchInboxRules()

// Fetch categories (how user organizes information)
const categories = await adapter.fetchCategories()
```

### ヘルスチェック

```typescript
const health = await adapter.healthCheck()
console.log(health)
// { healthy: true, latency: 245 }
```

### メトリクスの取得

```typescript
const metrics = adapter.getMetrics()
console.log(metrics)
// {
//   requests: 45,
//   cacheHits: 1,
//   cacheMisses: 0,
//   retries: 0,
//   errors: 0,
//   avgLatency: 0
// }
```

## 返されるデータ

各データ項目には以下が含まれます：

- **id**：一意の識別子
- **type**：コンテンツタイプ（email、event、contact、task、todo）
- **text**：分析用のテキストコンテンツ
- **created_at**：作成タイムスタンプ
- **author**：作成者情報
- **metrics**：エンゲージメント指標（利用可能な場合）
- **metadata**：プラットフォーム固有のメタデータ

### メールのメタデータ

```typescript
{
  subject: string
  importance: 'low' | 'normal' | 'high'
  isRead: boolean
  isDraft: boolean
  hasAttachments: boolean
  from: string
  sender: string
  toRecipients: string
  ccRecipients: string
  bccRecipients: string
  sentDateTime: string
  receivedDateTime: string
  conversationId: string
  webLink: string
  wordCount: number
  sentenceCount: number
}
```

### イベントのメタデータ

```typescript
{
  subject: string
  location: string
  isAllDay: boolean
  showAs: string
  importance: string
  start: string
  end: string
  duration: number  // minutes
  attendeeCount: number
  attendees: string
  isOrganizer: boolean
  responseRequested: boolean
  recurrence: string
  webLink: string
  onlineMeetingUrl: string
}
```

### タスクのメタデータ

```typescript
{
  title: string
  status: 'notStarted' | 'inProgress' | 'completed' | 'waitingOnOthers' | 'deferred'
  importance: string
  dueDateTime: string
  startDateTime: string
  completedDateTime: string
  hasAttachments: boolean
  isReminderOn: boolean
  recurrence: string
}
```

## パーソナリティの洞察

このアダプターはパーソナリティの洞察を自動的に計算します：

```typescript
{
  emailStyle: {
    avgWordCount: 45,
    avgSentenceCount: 3,
    formalityScore: 0.7,
    responsePattern: 'frequent'  // 'frequent' | 'moderate' | 'selective'
  },
  calendarOrganization: {
    avgMeetingsPerDay: 3.2,
    preferredMeetingTimes: ['9:00', '10:00', '14:00'],
    planningHorizon: 'long-term'  // 'long-term' | 'medium-term' | 'short-term'
  },
  taskManagement: {
    completionRate: 85,
    priorityPattern: 'balanced',
    organizationalStyle: 'highly-organized'
  },
  communicationPreferences: {
    directness: 0.6,
    emailFrequency: 'moderate',
    contactNetworkSize: 234
  }
}
```

## レート制限

Microsoft Graph API は寛容なレート制限を持っています：
- **デリゲートされたアクセス許可**：10 分あたり 20,000 リクエスト
- **アプリケーションのアクセス許可**：10 分あたり 10,000 リクエスト

このアダプターは以下によるレート制限を自動的に処理します：
- 上限に近づいた際のリクエストスロットリング
- 指数バックオフによる自動リトライ
- 429（Too Many Requests）レスポンスの適切な処理

## エラー処理

```typescript
try {
  const data = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    // Handle auth errors
  } else if (error.message.includes('rate limit')) {
    // The adapter handles this automatically
  } else {
    console.error('Error:', error)
  }
}
```

## API リファレンス

### `OutlookAdapter`

#### コンストラクター

```typescript
constructor(auth: OutlookAuth)
```

#### メソッド

- **`authenticate(): Promise<boolean>`** - Microsoft Graph API で認証
- **`fetchData(options): Promise<RawContent[]>`** - すべてのデータを取得
- **`normalize(raw): NormalizedContent`** - コンテンツを標準形式に正規化
- **`extractRawText(options): Promise<OutlookAdapterOutput>`** - パーソナリティの洞察付きでテキストを抽出
- **`fetchUserProfile(): Promise<OutlookUser | null>`** - ユーザープロフィールを取得
- **`fetchSentEmails(options): Promise<OutlookMessage[]>`** - 送信メールを取得
- **`fetchReceivedEmails(options): Promise<OutlookMessage[]>`** - 受信メールを取得
- **`fetchDrafts(options): Promise<OutlookMessage[]>`** - 下書きメールを取得
- **`fetchEvents(options): Promise<OutlookEvent[]>`** - カレンダーイベントを取得
- **`fetchContacts(options): Promise<OutlookContact[]>`** - 連絡先を取得
- **`fetchTasks(options): Promise<OutlookTask[]>`** - タスクを取得
- **`fetchTodoTasks(options): Promise<OutlookTodoTask[]>`** - Todo 項目を取得
- **`fetchInboxRules(): Promise<OutlookRule[]>`** - 受信トレイのルールを取得
- **`fetchCategories(): Promise<OutlookCategory[]>`** - カテゴリを取得
- **`healthCheck(): Promise<object>`** - アダプターの健全性を確認
- **`getMetrics(): object`** - 使用状況のメトリクスを取得
- **`reset(): Promise<void>`** - キャッシュされたデータをリセット
- **`dispose(): Promise<void>`** - リソースを解放

## 型定義

```typescript
interface OutlookAuth {
  accessToken: string
  userId?: string
  tenantId?: string
}

interface OutlookFetchOptions extends FetchOptions {
  includeSentEmails?: boolean
  includeReceivedEmails?: boolean
  includeCalendar?: boolean
  includeContacts?: boolean
  includeTasks?: boolean
  includeTodo?: boolean
  includeDrafts?: boolean
  folderNames?: string[]
  categories?: string[]
}

interface OutlookAdapterOutput {
  rawContent: string[]
  metadata: {
    sampleSize: number
    timeframe: { from: string; to: string }
    sources: string[]
    personalityInsights?: PersonalityInsights
  }
}
```

## 例

### 例 1：メールの文体を分析

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({ accessToken: token })
await adapter.authenticate()

// Fetch only sent emails for writing style analysis
const emails = await adapter.fetchSentEmails({ limit: 200 })

// Calculate writing metrics
const totalWords = emails.reduce((sum, email) => {
  const text = email.body?.content || ''
  return sum + text.split(/\s+/).length
}, 0)

const avgWordsPerEmail = totalWords / emails.length
console.log(`Average: ${avgWordsPerEmail} words per email`)
```

### 例 2：カレンダーの整理を分析

```typescript
// Fetch calendar events for the past year
const events = await adapter.fetchEvents({
  limit: 100,
  startDate: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000),
  endDate: new Date()
})

// Analyze meeting patterns
const hourCounts: Record<number, number> = {}
events.forEach(event => {
  if (event.start?.dateTime) {
    const hour = new Date(event.start.dateTime).getHours()
    hourCounts[hour] = (hourCounts[hour] || 0) + 1
  }
})

console.log('Meeting frequency by hour:', hourCounts)
```

### 例 3：タスクの完了率

```typescript
// Fetch tasks
const tasks = await adapter.fetchTasks({ limit: 100 })

// Calculate completion rate
const completed = tasks.filter(t => t.status === 'completed').length
const rate = (completed / tasks.length) * 100

console.log(`Task completion rate: ${rate.toFixed(1)}%`)
```

## Microsoft Graph API ドキュメント

- [Microsoft Graph API の概要](https://docs.microsoft.com/graph/overview)
- [Mail API](https://docs.microsoft.com/graph/api/resources/mail-api-overview)
- [Calendar API](https://docs.microsoft.com/graph/api/resources/calendar-api-overview)
- [Contacts API](https://docs.microsoft.com/graph/api/resources/contacts-api)
- [Tasks API](https://docs.microsoft.com/graph/api/resources/task-api-overview)
- [認証](https://docs.microsoft.com/graph/auth/auth-concepts)

## ライセンス

BUSL 1.1

## コントリビューション

コントリビューションを歓迎します。PR を送る前にコントリビューションガイドラインをお読みください。

## サポート

問題や質問については：
- GitHub Issues：[issue を作成](https://github.com/your-repo/idiomark/issues)
- ドキュメント：[Idiomark ドキュメント](https://docs.idiomark.org)
