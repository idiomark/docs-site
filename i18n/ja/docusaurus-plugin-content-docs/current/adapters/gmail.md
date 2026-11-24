---
title: Gmail
sidebar_label: Gmail
---

# @idiomark/adapter-gmail

Idiomark 用の Gmail アダプターです。このアダプターは、パーソナリティ分析のために Gmail アカウントからメールのやり取り、スレッド、下書き、整理パターンを抽出します。

## 機能

- **メールの抽出**：送信メール、受信メール、下書きを取得
- **スレッド分析**：メールスレッドから会話パターンを分析
- **ラベルの整理**：整理の好みを分析するためにユーザー定義ラベルを抽出
- **パーソナリティシグナル**：コミュニケーションパターン、文体、インタラクションの好みを検出
- **OAuth2 認証**：Gmail API による安全な認証
- **レート制限**：Gmail の 1 日 250 クォータユニット制限を尊重

## インストール

```bash
pnpm install @idiomark/adapter-gmail
```

## 認証

このアダプターには Gmail の OAuth2 アクセストークンが必要です。以下が必要です：

1. [Google Cloud Console](https://console.cloud.google.com/) でプロジェクトを作成
2. Gmail API を有効化
3. OAuth 2.0 資格情報を作成
4. アクセストークンを取得

### OAuth2 のセットアップ

[Gmail API 認証ガイド](https://developers.google.com/gmail/api/quickstart/nodejs) に従って OAuth2 認証をセットアップしてください。

## 使い方

### 基本的な使い方

```typescript
import { GmailAdapter } from '@idiomark/adapter-gmail'

// Initialize with OAuth2 access token
const adapter = new GmailAdapter({
  accessToken: 'your-oauth2-access-token'
})

// Authenticate (optional - will happen automatically on first request)
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Authentication failed')
}

// Fetch data for personality analysis
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Normalize content
const normalized = content.map(item => adapter.normalize(item))
```

### 高度な使い方

```typescript
// Fetch specific types of content
const sentMessages = await adapter.fetchMessages({
  query: 'in:sent',
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

const threads = await adapter.fetchThreads({
  query: 'in:inbox',
  limit: 20
})

const drafts = await adapter.fetchDrafts({ limit: 10 })

const labels = await adapter.fetchLabels()

// Extract personality signals
const signals = adapter.extractPersonalitySignals(sentMessages, threads)
console.log('Writing style:', signals.writingStyle)
console.log('Communication patterns:', signals.communicationPatterns)
```

### メッセージ内容の解析

```typescript
// Parse individual message for detailed analysis
const message = await adapter.fetchMessageById('message-id')
const parsed = adapter.parseMessageContent(message)

console.log('From:', parsed.from)
console.log('To:', parsed.to)
console.log('Subject:', parsed.subject)
console.log('Body:', parsed.bodyPlain)
console.log('Signature:', parsed.signature)
console.log('Attachments:', parsed.attachments)
```

## API リファレンス

### GmailAdapter

#### コンストラクター

```typescript
constructor(auth: GmailAuth)
```

**パラメータ：**
- `auth.accessToken`：Gmail API 用の OAuth2 アクセストークン
- `auth.userId`：ユーザー ID（デフォルト：認証済みユーザーを示す `'me'`）

#### メソッド

##### `authenticate()`

Gmail で認証し、ユーザープロフィールを取得します。

```typescript
async authenticate(): Promise<boolean>
```

**戻り値：** 認証が成功した場合は `true`、それ以外は `false`

##### `fetchData(options)`

パーソナリティ分析に必要なすべてのデータを取得します。

```typescript
async fetchData(options: FetchOptions): Promise<RawContent[]>
```

**パラメータ：**
- `options.limit`：取得する項目の最大数（デフォルト：100）
- `options.startDate`：メッセージ絞り込みの開始日
- `options.endDate`：メッセージ絞り込みの終了日
- `options.includeReplies`：受信メッセージを含めるか（デフォルト：true）

**戻り値：** 生コンテンツ項目の配列

##### `fetchMessages(options)`

クエリを指定してメッセージを取得します。

```typescript
async fetchMessages(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailMessage[]>
```

**クエリ例：**
- `in:sent` - 送信フォルダ内のメッセージ
- `in:inbox` - 受信トレイ内のメッセージ
- `is:unread` - 未読メッセージ
- `has:attachment` - 添付ファイル付きメッセージ
- `from:example@gmail.com` - 特定の送信者からのメッセージ
- `subject:important` - 特定の件名を含むメッセージ

##### `fetchThreads(options)`

会話分析のためにメールスレッドを取得します。

```typescript
async fetchThreads(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailThread[]>
```

##### `fetchDrafts(options)`

下書きメールを取得します。

```typescript
async fetchDrafts(options: {
  limit?: number
}): Promise<GmailDraft[]>
```

##### `fetchLabels()`

すべてのユーザー定義ラベルを取得します。

```typescript
async fetchLabels(): Promise<GmailLabel[]>
```

##### `parseMessageContent(message)`

Gmail メッセージを解析して構造化コンテンツを抽出します。

```typescript
parseMessageContent(message: GmailMessage): GmailParsedContent | null
```

**戻り値：** 以下を含む解析結果：
- `from`：送信者のメールアドレス
- `to`：受信者のメールアドレス
- `cc`：CC 宛先
- `bcc`：BCC 宛先
- `subject`：メールの件名
- `bodyPlain`：プレーンテキストの本文
- `bodyHtml`：HTML の本文
- `date`：送信日
- `signature`：検出された署名
- `attachments`：添付ファイル情報

##### `extractPersonalitySignals(messages, threads)`

Gmail コンテンツからパーソナリティシグナルを抽出します。

```typescript
extractPersonalitySignals(
  messages: GmailMessage[],
  threads: GmailThread[]
): GmailPersonalitySignals
```

**戻り値：** 以下を含むパーソナリティシグナル：
- `communicationPatterns`：レスポンス時間、メールの頻度、時間帯の好み
- `writingStyle`：挨拶/結びのパターン、フォーマリティの度合い、典型的な長さ
- `interactionPatterns`：受信者、返信/転送の頻度
- `topicPreferences`：共通の件名、キーワード、ドメイン

##### `healthCheck()`

アダプターの健全性と API 接続を確認します。

```typescript
async healthCheck(): Promise<{
  healthy: boolean
  latency?: number
  error?: string
}>
```

##### `getMetrics()`

現在のメトリクスとクォータ使用量を取得します。

```typescript
getMetrics(): {
  quotaUsed: number
  quotaLimit: number
  quotaRemaining: number
  requests: number
  resetTime: string
}
```

##### `reset()`

キャッシュされたデータをリセットします。

```typescript
async reset(): Promise<void>
```

##### `dispose()`

リソースを解放します。

```typescript
async dispose(): Promise<void>
```

## 検出されるパーソナリティシグナル

### コミュニケーションパターン

- **メールの頻度**：ユーザーがどのくらいの頻度でメールを送るか
- **時間帯の好み**：通常どの時間帯にメールを送るか
- **曜日の好み**：どの曜日が最もアクティブか
- **平均レスポンス時間**：メールへの返信にかかる時間

### 文体

- **挨拶パターン**：よく使う挨拶フレーズ（Hi、Hello、Dear など）
- **結びパターン**：よく使う結びフレーズ（Regards、Thanks など）
- **署名の使用**：検出されたメール署名
- **フォーマリティ**：フォーマル、カジュアル、混合
- **典型的な長さ**：メール長の最小、最大、平均

### インタラクションパターン

- **To 宛先**：頻繁に直接メールを送る相手
- **CC 宛先**：頻繁に CC に入る相手
- **返信頻度**：返信 vs 新規送信のどちらが多いか
- **転送頻度**：メールを転送する頻度
- **スレッドの開始**：会話を始める側か参加する側か

### トピックの好み

- **件名**：共通のメール件名
- **よく使うキーワード**：頻繁に使用する単語
- **ドメイン**：頻繁に連絡を取る組織

## レート制限

Gmail API には **1 ユーザーあたり 1 日 250 クォータユニット** の制限があります。操作ごとに消費するクォータは異なります：

| 操作 | クォータコスト |
|-----------|------------|
| メッセージ取得 | 1 |
| メッセージ一覧 | 1-100 |
| スレッド取得 | 10 |
| スレッド一覧 | 1-100 |
| 下書き取得 | 5 |
| 下書き一覧 | 1-100 |
| 添付ファイル取得 | 5 |
| ラベル取得 | 1 |

このアダプターはクォータ使用量を自動的に追跡し、上限に近づくと警告します。クォータを使い切った場合は、リセットまで（太平洋時間の）真夜中を待つ必要があります。

## エラー処理

```typescript
try {
  const content = await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error.message.includes('quota exhausted')) {
    console.error('Gmail quota exhausted. Please try again tomorrow.')
  } else if (error.message.includes('Authentication failed')) {
    console.error('Invalid or expired access token')
  } else {
    console.error('Error fetching Gmail data:', error.message)
  }
}
```

## タイプ

### GmailAuth

```typescript
interface GmailAuth {
  accessToken: string
  userId?: string // Default: 'me'
}
```

### GmailProfile

```typescript
interface GmailProfile {
  emailAddress: string
  messagesTotal: number
  threadsTotal: number
  historyId: string
}
```

### GmailMessage

```typescript
interface GmailMessage {
  id: string
  threadId: string
  labelIds: string[]
  snippet: string
  historyId: string
  internalDate: string
  payload?: GmailMessagePayload
  sizeEstimate: number
}
```

### GmailThread

```typescript
interface GmailThread {
  id: string
  historyId: string
  messages: GmailMessage[]
}
```

### GmailPersonalitySignals

完全な構造については、上記の「検出されるパーソナリティシグナル」セクションを参照してください。

## Gmail クエリリファレンス

このアダプターはメッセージの絞り込みに Gmail の検索構文をサポートしています：

| クエリ | 説明 |
|-------|-------------|
| `in:sent` | 送信フォルダ内のメッセージ |
| `in:inbox` | 受信トレイ内のメッセージ |
| `is:unread` | 未読メッセージ |
| `is:read` | 既読メッセージ |
| `is:starred` | スター付きメッセージ |
| `has:attachment` | 添付ファイル付きメッセージ |
| `from:email@example.com` | 特定の送信者からのメッセージ |
| `to:email@example.com` | 特定の受信者へのメッセージ |
| `subject:keyword` | 件名にキーワードを含むメッセージ |
| `after:YYYY/MM/DD` | 特定の日付以降 |
| `before:YYYY/MM/DD` | 特定の日付以前 |
| `label:label-name` | 特定のラベルが付いたメッセージ |

その他の検索演算子については、[Gmail 検索演算子のドキュメント](https://support.google.com/mail/answer/7190)を参照してください。

## プライバシーとセキュリティ

- このアダプターには OAuth2 認証が必要です。アクセストークンを共有しないでください
- メールの内容には機密情報が含まれる場合があります
- 他人のメールを分析する前に、必ず適切な同意を得てください
- 保存前に機密情報の匿名化やマスキングを検討してください
- 適用されるプライバシー法（GDPR、CCPA など）に従ってください

## コントリビューション

コントリビューションを歓迎します。詳細については、メインの [Idiomark コントリビューションガイドライン](../contributing.md)をお読みください。

## ライセンス

BUSL 1.1

## リンク

- [Gmail API ドキュメント](https://developers.google.com/gmail/api/guides/)
- [Gmail API リファレンス](https://developers.google.com/gmail/api/reference/rest)
- [Idiomark ドキュメント](../)
- [アダプター開発ガイド](../adapter-framework.md)
