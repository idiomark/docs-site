---
title: Signal
sidebar_label: Signal
---

# Idiomark Signal アダプター

Signal Desktop のローカル SQLite データベースからパーソナリティシグナルを抽出するための Idiomark（Personality Capture Protocol）アダプターです。

## 概要

Signal は公開 API を提供していないため、このアダプターは Signal Desktop が使用するローカルの SQLite データベースを直接読み取ります。これにより、以下に基づく包括的なパーソナリティ分析が可能になります：

- メッセージの内容と時間パターン
- コミュニケーションスタイルとメッセージ長
- リアクションとレスポンスパターン
- 引用/返信の行動
- グループ vs ダイレクトメッセージのダイナミクス
- 編集行動とメッセージの推敲
- 絵文字の使用パターン

## 前提条件

### Signal Desktop のインストール

[Signal Desktop](https://signal.org/download/) がインストールされ、Signal アカウントと同期されている必要があります。このアダプターは Signal Desktop が作成したローカルのデータベースファイルを読み取ります。

### データベースの場所

Signal Desktop は SQLite データベースを以下の場所に保存します：

| プラットフォーム | パス |
|----------|------|
| **Windows** | `%AppData%\Signal\sql\db.sqlite` |
| **macOS** | `~/Library/Application Support/Signal/sql/db.sqlite` |
| **Linux** | `~/.config/Signal/sql/db/db.sqlite` |

## インストール

```bash
npm install @idiomark/adapter-signal
# or
pnpm add @idiomark/adapter-signal
# or
yarn add @idiomark/adapter-signal
```

### 依存関係

このアダプターはデータベースアクセスに `better-sqlite3` を使用しており、ネイティブコンパイルが必要です。ビルドツールのインストールが必要な場合があります：

```bash
# Windows
npm install -g windows-build-tools

# macOS
xcode-select --install

# Linux
sudo apt-get install build-essential
```

## 使い方

### 基本的な使い方

```typescript
import { SignalAdapter, findSignalDatabasePath } from '@idiomark/adapter-signal'

// Find the default Signal database path
const dbPath = findSignalDatabasePath()

if (!dbPath) {
  console.error('Signal database not found. Please ensure Signal Desktop is installed.')
  process.exit(1)
}

// Create adapter instance
const adapter = new SignalAdapter({
  databasePath: dbPath,
  phoneNumber: '+1234567890' // Optional: your phone number
})

// Authenticate (validates database file)
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Failed to authenticate with Signal database')
  process.exit(1)
}

// Fetch messages and conversations
const content = await adapter.fetchData({
  includeDirectMessages: true,
  includeGroupMessages: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  maxMessagesPerConversation: 100
})

// Normalize content for Idiomark analysis
const normalized = content.map(c => adapter.normalize(c))

// Extract personality signals
const signals = adapter.extractPersonalitySignals(content)
console.log('Personality signals:', signals)

// Get structured output
const output = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log('Sample size:', output.metadata.sampleSize)
console.log('Messages:', output.metadata.statistics.messages)

// Clean up
await adapter.dispose()
```

### 便利関数の使用

```typescript
import { fetchSignalMessages, findSignalDatabasePath } from '@idiomark/adapter-signal'

const dbPath = findSignalDatabasePath()

if (dbPath) {
  const output = await fetchSignalMessages(dbPath, {
    includeDirectMessages: true,
    includeGroupMessages: false,
    startDate: new Date('2024-01-01'),
    endDate: new Date(),
    minMessageLength: 10
  })

  console.log('Raw content:', output.rawContent)
  console.log('Statistics:', output.metadata.statistics)
}
```

### データベース情報の取得

```typescript
import { getSignalDatabaseInfo, findSignalDatabasePath } from '@idiomark/adapter-signal'

// Auto-detect database
const dbPath = findSignalDatabasePath()

// Get database info
const info = getSignalDatabaseInfo(dbPath)

console.log('Database path:', info.path)
console.log('Database exists:', info.exists)
console.log('Database size:', info.size, 'bytes')
console.log('Message count:', info.messageCount)
console.log('Conversation count:', info.conversationCount)
```

## 取得オプション

```typescript
interface SignalFetchOptions {
  // Include direct messages (1-on-1 conversations)
  includeDirectMessages?: boolean  // default: true

  // Include group conversations
  includeGroupMessages?: boolean   // default: true

  // Include story replies
  includeStories?: boolean         // default: false

  // Include reactions in the data
  includeReactions?: boolean        // default: true

  // Include attachment metadata
  includeAttachments?: boolean      // default: true

  // Include quote/reply information
  includeQuotes?: boolean           // default: true

  // Include message edits
  includeEdits?: boolean            // default: true

  // Maximum messages per conversation
  maxMessagesPerConversation?: number  // default: 1000

  // Filter by conversation IDs
  conversationIds?: string[]

  // Filter by date range
  startDate?: Date
  endDate?: Date

  // Minimum message length (to filter out noise)
  minMessageLength?: number         // default: 1

  // Include expired/disappeared messages
  includeExpiredMessages?: boolean  // default: false
}
```

## 出力構造

```typescript
interface SignalAdapterOutput {
  rawContent: string[]              // Array of message texts
  metadata: {
    sampleSize: number              // Total content items
    timeframe: {
      from: string                  // ISO date string
      to: string                    // ISO date string
    }
    sources: string[]               // ['signal']
    statistics: {
      messages: {
        totalMessages: number
        incomingMessages: number
        outgoingMessages: number
        editedMessages: number
        messagesWithReactions: number
        messagesWithAttachments: number
        messagesWithQuotes: number
        directMessages: number
        groupMessages: number
        averageMessageLength: number
        mostActiveConversations: Array<{
          conversationId: string
          name?: string
          messageCount: number
        }>
        hourlyDistribution: Array<{
          hour: number
          count: number
        }>
        dailyDistribution: Array<{
          day: number
          count: number
        }>
      }
      conversations: {
        totalConversations: number
        directConversations: number
        groupConversations: number
        activeConversations: number
        archivedConversations: number
        pinnedConversations: number
        totalUnreadMessages: number
      }
    }
  }
}
```

## 抽出されるパーソナリティシグナル

このアダプターは以下のパーソナリティシグナルを抽出します：

### 文体
- **絵文字の使用**：使用する絵文字の頻度と種類
- **よく使うフレーズ**：繰り返される 2〜3 語のフレーズ
- **メッセージパターン**：長さ、タイミング、構造

### コミュニケーションスタイル
- **メッセージ数**：送受信したメッセージの総数
- **返信行動**：引用/返信の頻度
- **編集頻度**：メッセージを推敲する頻度
- **リアクションパターン**：リアクションの送受信

### 関心 & 社会的ダイナミクス
- **トピック**：よく議論されるテーマ
- **連絡先**：最も頻繁に連絡を取る相手
- **アクティビティパターン**：最も活発な時間帯

## エラー処理

```typescript
import {
  SignalAdapterError,
  SignalDatabaseError,
  SignalAuthError,
  SignalConfigError
} from '@idiomark/adapter-signal'

try {
  const adapter = new SignalAdapter({ databasePath: '/path/to/db.sqlite' })
  await adapter.authenticate()
} catch (error) {
  if (error instanceof SignalAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof SignalDatabaseError) {
    console.error('Database error:', error.message, error.details)
  } else if (error instanceof SignalConfigError) {
    console.error('Configuration error:', error.message)
  } else {
    console.error('Unknown error:', error)
  }
}
```

## PlatformAdapter 実装

このアダプターは `PlatformAdapter` インターフェースを完全に実装しています：

- **authenticate()**：データベースファイルの存在とアクセス可能性を検証
- **fetchData(options)**：メッセージ、会話、プロフィールデータを取得
- **normalize(raw)**：生の Signal コンテンツを Idiomark 形式に変換
- **healthCheck()**：データベース接続を確認
- **reset()**：キャッシュを消去して接続を再オープン
- **dispose()**：データベース接続を閉じる
- **getMetrics()**：アダプターの統計を返す

## プライバシーに関する考慮事項

**重要**：このアダプターはローカルの Signal データベースから個人のコミュニケーションデータを読み取ります。以下に注意してください：

1. **機密性の高いコンテンツ**：メッセージには個人的・私的・機密性の情報が含まれる場合があります
2. **連絡先情報**：連絡先の電話番号と名前にアクセス可能です
3. **メディアのメタデータ**：共有メディアに関する情報が含まれます
4. **データベースロック**：読み取り中は Signal Desktop を閉じる必要がある場合があります

### 推奨事項

- アクセス権限のあるデータのみを分析する
- パーソナリティ分析の倫理的影響を考慮する
- 生成された Idiomark ファイルを安全に保管する
- 同意なしに生のメッセージコンテンツを共有しない

## トラブルシューティング

### データベースが見つからない

```
Error: Signal database not found at /path/to/db.sqlite
```

**解決策**：Signal Desktop がインストールされ、少なくとも 1 回は使用されていることを確認してください。プラットフォームに対応したデータベースパスが正しいか確認してください。

### データベースがロックされている

```
Error: Database is locked
```

**解決策**：アダプターを実行する前に Signal Desktop を閉じるか、データベースファイルのコピーを作成してそこから読み取ってください。

### ネイティブモジュールのビルドエラー

```
Error: Cannot find module 'better-sqlite3'
```

**解決策**：ネイティブ依存関係を再ビルドしてください：

```bash
npm rebuild better-sqlite3
```

### メッセージが見つからない

メッセージが返されない場合は、以下を確認してください：
1. データベースファイルが正しい Signal Desktop インストールのものか
2. Signal アカウントにメッセージが存在するか（新規インストールでは空の場合があります）
3. 日付範囲フィルターが実際のメッセージの日付を含んでいるか

## ライセンス

BUSL 1.1 - 詳細は LICENSE ファイルを参照してください

## コントリビューション

コントリビューションを歓迎します。PR を送る前にコントリビューションガイドラインをお読みください。

## 関連パッケージ

- [@idiomark/core](https://github.com/idiomark/idiomarkengine/tree/main/packages/core) - Idiomark プロトコルのコアタイプとユーティリティ
- [@idiomark/cli](https://github.com/idiomark/idiomarkengine/tree/main/packages/cli) - Idiomark 抽出用 CLI ツール

## サポート

問題、質問、コントリビューションについては、[Idiomark リポジトリ](https://github.com/idiomark/idiomarkengine)をご覧ください。
