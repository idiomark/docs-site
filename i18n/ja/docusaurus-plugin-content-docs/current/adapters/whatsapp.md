---
title: Whatsapp
sidebar_label: Whatsapp
---

# @idiomark/adapter-whatsapp

Idiomark（Personality Compression Protocol）システム用の WhatsApp アダプターです。このアダプターは、WhatsApp のチャットエクスポートからメッセージの内容、タイムスタンプ、コミュニケーションパターン、グループでのやり取りなど、パーソナリティに関連するデータを抽出します。

## WhatsApp アクセスについて

WhatsApp はチャット履歴にアクセスするための公開 API を提供していません（**非公開**）。このアダプターは複数の回避策をサポートしています：

1. **メールチャットエクスポート**（推奨）- WhatsApp から直接チャットをエクスポート
2. **データベースエクスポート** - サードパーティツールで WhatsApp のバックアップから抽出
3. **将来：セッションファイル** - whatsapp-web.js や類似ライブラリの使用（予定）

## インストール

```bash
npm install @idiomark/adapter-whatsapp
```

## チャットデータの取得方法

### 方法 1：メールチャットエクスポート（推奨）

WhatsApp のチャットをエクスポートする最も簡単な方法：

1. スマートフォンで WhatsApp を開く
2. エクスポートしたいチャットを開く
3. 3 点リーダーメニュー（Android）またはチャット名（iOS）をタップ
4. **その他** または **チャット情報** を選択
5. **チャットをエクスポート** を選択
6. **メディアなし** を選択（パーソナリティ分析に推奨）
7. ファイルを自分にメールで送るか、クラウドストレージに保存

エクスポートは以下の形式のメッセージを含む `.txt` ファイルになります：
```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Jane Smith: This is a reply
```

### 方法 2：複数のエクスポート

より良いパーソナリティ分析のために、複数の会話をエクスポートします：
- 親しい友人や家族との個人チャット
- 自分が活発に参加しているグループチャット
- 仕事/ビジネスの会話

エクスポートしたすべての `.txt` ファイルを 1 つのディレクトリに置いてください。

### 方法 3：データベースエクスポート（上級者向け）

[WhatsApp Viewer](https://github.com/andreas-mausch/WhatsAppViewer) などのツールを使用します：

1. スマートフォンから WhatsApp データをバックアップ
2. ツールを使ってメッセージを JSON 形式で抽出
3. このアダプターで使えるようエクスポートを保存

*注意：データベースエクスポートのサポートは将来のアップデートで予定されています。*

## 使い方

### 基本的な使い方 - 単一チャットのエクスポート

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/WhatsApp Chat with John Doe.txt'
})

// Authenticate (loads and parses the export)
await adapter.authenticate()

// Fetch all messages with default options
const content = await adapter.fetchData()

// Extract raw text for personality analysis
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} messages`)
console.log(`Communication patterns:`, metadata.communicationPatterns)
```

### 高度な使い方 - 複数チャットのディレクトリ

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/whatsapp-exports/', // Directory with .txt files
})

await adapter.authenticate()

// Fetch with custom options
const content = await adapter.fetchData({
  limit: 500,              // Maximum number of messages
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Get statistics
const stats = await adapter.getStatistics()
console.log(`Total messages: ${stats.totalMessages}`)
console.log(`My messages: ${stats.myMessages}`)
console.log(`Total chats: ${stats.totalChats}`)
```

### コミュニケーションパターンの分析

```typescript
const { rawContent, metadata } = await adapter.extractRawText({
  limit: 1000
})

// Access personality-relevant patterns
const patterns = metadata.communicationPatterns

if (patterns) {
  console.log('Message frequency:', patterns.messageFrequency)
  console.log('Average message length:', patterns.avgMessageLength)
  console.log('Emoji usage:', patterns.emojiUsage)
  console.log('Most active hours:', patterns.activeHours)
}
```

### 特定のデータの操作

```typescript
// Get all chats
const chats = await adapter.getChats()
console.log(`Found ${chats.length} conversations`)

// Get all contacts
const contacts = await adapter.getContacts()
console.log(`Interacted with ${contacts.length} contacts`)

// Get messages from a specific chat
const chatMessages = await adapter.getChatMessages('chat_abc123')
console.log(`Chat has ${chatMessages.length} messages`)

// Get only messages sent by you
const myMessages = await adapter.getMyMessages()
console.log(`You sent ${myMessages.length} messages`)
```

## データソース

このアダプターは以下からパーソナリティシグナルを抽出します：

### 1. メッセージの内容
- 自分が送信したすべてのメッセージのテキスト
- 言語パターンと語彙
- 感情表現（絵文字、感嘆符）
- 疑問文 vs 平叙文のパターン
- 略語とスラングの使用

### 2. 時間パターン
- 最も活発な時間帯
- 曜日の好み
- 時間経過に伴うメッセージ頻度
- レスポンス時間（グループの文脈での）

### 3. コミュニケーションスタイル
- 平均メッセージ長
- 絵文字の使用頻度と種類
- 句読点のパターン
- 質問をする行動
- 返信/転送の行動

### 4. 社会的パターン
- アクティブな会話の数
- グループ vs 個人チャットの比率
- 連絡先ごとのコミュニケーション量
- チャット開始のパターン

### 5. プロフィール情報
- ステータスメッセージ
- About/自己紹介テキスト
- プロフィール写真の選択（メタデータのみ）

## 検出されるパーソナリティシグナル

このアダプターは以下のパーソナリティに関連するシグナルをキャプチャします：

### コミュニケーションスタイル
- **率直さ**：直接的な発言 vs 質問の比率
- **表現力**：絵文字の使用頻度
- **フォーマリティ**：略語の使用、文構造
- **感情的トーン**：感嘆符、感情的な言葉

### 時間パターン
- **クロノタイプ**：朝型/夜型（メッセージの時間帯に基づく）
- **一貫性**：定期的なメッセージパターン vs 不定期
- **レスポンス性**：メッセージの返信パターン

### 社会的行動
- **外向性**：会話の数、メッセージ量
- **グループ志向**：個人チャット vs グループチャットの好み
- **主導性**：会話を始める vs 返事をする

### コンテンツパターン
- **トピック**：使用する言葉やフレーズから
- **自己開示**：個人情報の共有
- **支援性**：励ましのレスポンス、役に立つメッセージ

## エクスポート形式の対応

### 対応フォーマット

| フォーマット | 拡張子 | 状態 | 備考 |
|--------|-----------|--------|-------|
| メールチャットエクスポート | `.txt` | ✅ 対応 | 主要な方法 |
| JSON データベースエクスポート | `.json` | 🚧 予定 | v1.1 で対応 |
| Crypt12 バックアップ | `.db` | 🚧 予定 | v1.2 で対応 |
| whatsapp-web.js セッション | `.json` | 🚧 予定 | v2.0 で対応 |

### WhatsApp エクスポートファイルの形式

このアダプターは標準の WhatsApp メールエクスポート形式を想定しています：

```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Messages to this chat are now secured with end-to-end encryption.
[12/31/23, 9:43:00 AM] Jane Smith: This is a reply with an emoji 😀
[12/31/23, 9:44:30 AM] John Doe: Check this link! https://example.com
```

**主な特徴：**
- 日付形式：M/D/YY または M/D/YYYY
- 時刻形式：H:MM:SS AM/PM
- 著者名の後にコロン
- システムメッセージは自動的に除外

## 設定オプション

### 認証タイプ

```typescript
interface WhatsAppAuth {
  type: 'local-export' | 'session-file' | 'qr-code' | 'paired-device'
  exportPath?: string      // For local-export: path to file or directory
  sessionPath?: string     // For session-file: path to saved session
  phoneNumber?: string     // For qr-code/paired: phone to link
  clientId?: string        // Optional: session identifier
}
```

### 取得オプション

```typescript
interface FetchOptions {
  limit?: number           // Max messages to fetch
  startDate?: Date         // Start of date range
  endDate?: Date           // End of date range
  includeReplies?: boolean // Include quoted/replied messages
}
```

## 出力形式

### 生コンテンツの構造

各メッセージは以下に変換されます：

```typescript
{
  id: string              // Unique message ID
  type: 'message' | 'reply'
  text: string            // Message text content
  created_at: string      // ISO timestamp
  author: {
    id: string
    username: string
    name: string
  }
  metadata: {
    chatId: string
    isFromMe: boolean
    isQuoted: boolean
    isQuestion: boolean
    exclamationCount: number
    emojiCount: number
    emojis: string[]
    hourOfDay: number
    dayOfWeek: number
    messageLength: number
    wordCount: number
  }
}
```

### アダプター出力

```typescript
interface WhatsAppAdapterOutput {
  rawContent: string[]
  metadata: {
    sampleSize: number
    timeframe: { from: string; to: string }
    sources: string[]
    communicationPatterns?: {
      messageFrequency: {
        daily: number
        hourly: Record<number, number>
      }
      avgResponseTime: number
      avgMessageLength: number
      emojiUsage: number
      activeHours: Record<number, number>
    }
  }
}
```

## エラー処理

```typescript
import { WhatsAppAdapterError } from '@idiomark/adapter-whatsapp'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof WhatsAppAdapterError) {
    switch (error.code) {
      case 'FILE_NOT_FOUND':
        console.error('Export file not found:', error.message)
        break
      case 'INVALID_EXPORT_FORMAT':
        console.error('Invalid WhatsApp export format')
        break
      case 'PARSE_ERROR':
        console.error('Failed to parse export:', error.details)
        break
      case 'AUTH_FAILED':
        console.error('Authentication failed')
        break
      case 'UNSUPPORTED_FORMAT':
        console.error('This format is not yet supported')
        break
    }
  }
}
```

## 例

### 完全なパーソナリティ抽出

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractWhatsAppPersonality(exportPath: string) {
  const adapter = new WhatsAppAdapter({
    type: 'local-export',
    exportPath
  })

  await adapter.authenticate()

  // Get last 6 months of messages
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 2000
  })

  // Use Idiomark extractor to analyze
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: 'WhatsApp User',
      type: 'human',
      sources: ['whatsapp']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return {
    idiomark,
    communicationPatterns: metadata.communicationPatterns
  }
}
```

### コミュニケーションスタイルの比較

```typescript
async function compareCommunicationStyles(
  user1Path: string,
  user2Path: string
) {
  const [user1, user2] = await Promise.all([
    analyzeUser(user1Path),
    analyzeUser(user2)
  ])

  return {
    user1: {
      avgMessageLength: user1.metadata.communicationPatterns?.avgMessageLength,
      emojiUsage: user1.metadata.communicationPatterns?.emojiUsage,
      activeHours: user1.metadata.communicationPatterns?.activeHours
    },
    user2: {
      avgMessageLength: user2.metadata.communicationPatterns?.avgMessageLength,
      emojiUsage: user2.metadata.communicationPatterns?.emojiUsage,
      activeHours: user2.metadata.communicationPatterns?.activeHours
    }
  }
}

async function analyzeUser(path: string) {
  const adapter = new WhatsAppAdapter({ type: 'local-export', exportPath: path })
  await adapter.authenticate()
  return adapter.extractRawText({ limit: 1000 })
}
```

### 時間経過に伴うチャットアクティビティの分析

```typescript
async function analyzeActivityTrends(exportPath: string) {
  const adapter = new WhatsAppAdapter({ type: 'local-export', exportPath })
  await adapter.authenticate()

  const stats = await adapter.getStatistics()
  const messages = await adapter.getMyMessages()

  // Group by hour of day
  const hourlyActivity = new Map<number, number>()
  for (const msg of messages) {
    const hour = new Date(msg.timestamp).getHours()
    hourlyActivity.set(hour, (hourlyActivity.get(hour) || 0) + 1)
  }

  // Find peak hours
  const sortedHours = Array.from(hourlyActivity.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)

  return {
    totalMessages: stats.totalMessages,
    myMessages: stats.myMessages,
    dateRange: stats.dateRange,
    peakHours: sortedHours,
    hourlyDistribution: Object.fromEntries(hourlyActivity)
  }
}
```

## API リファレンス

### メソッド

| メソッド | 説明 |
|--------|-------------|
| `authenticate()` | エクスポートデータを読み込んで検証 |
| `fetchData(options)` | メッセージを RawContent として取得 |
| `normalize(raw)` | NormalizedContent に変換 |
| `extractRawText(options)` | テキストとコミュニケーションパターンを取得 |
| `getChats()` | すべての会話メタデータを取得 |
| `getContacts()` | すべての連絡先を取得 |
| `getChatMessages(chatId)` | 特定のチャットのメッセージを取得 |
| `getMyMessages()` | ユーザーが送信したメッセージのみ取得 |
| `getStatistics()` | 全体の統計を取得 |
| `healthCheck()` | アダプターの状態を確認 |
| `reset()` | キャッシュされたデータを消去 |
| `dispose()` | リソースを解放 |

## 制限事項

1. **リアルタイムアクセスなし**：エクスポートされたデータのみで動作し、ライブの WhatsApp には対応していません
2. **手動エクスポートが必要**：ユーザーが手動でチャットをエクスポートする必要があります
3. **メディア非対応**：メディアファイルは分析されません（テキストのみ）
4. **一方向のみ**：現在は自分が送信したメッセージのみを分析し、受信したメッセージは対象外です
5. **レスポンス時間**：正確なレスポンス時間の計算には連続するメッセージが必要です
6. **暗号化**：エンドツーエンド暗号化のため、サーバー側からのアクセスはありません

## プライバシー & セキュリティ

- すべての処理はローカルマシン上で行われます
- データは外部サーバーに送信されません
- エクスポートファイルには自分のメッセージのみが含まれます（すでに連絡先と共有済みのもの）
- 分析前に機密性の高い情報を削除することを検討してください
- チャットに含まれる他の人のプライバシーを尊重してください

## ロードマップ

### v1.1（予定）
- JSON データベースエクスポート形式のサポート
- 連絡先のグループ化と関係性の分析
- センチメント分析の統合

### v1.2（予定）
- Crypt12 バックアップファイルのサポート
- 多言語検出
- トピックのクラスタリング

### v2.0（将来）
- ライブアクセスのための whatsapp-web.js 統合
- リアルタイムモニタリング
- グループ固有の分析
- ボット検出

## コントリビューション

コントリビューションを歓迎します。特に募集している分野：
- 追加のエクスポート形式パーサー
- 強化されたパターン検出アルゴリズム
- 言語固有の分析の改善
- 大規模エクスポートに対するパフォーマンス最適化

コントリビューションガイドラインについては、メインの Idiomark リポジトリを参照してください。

## ライセンス

BUSL 1.1

## リンク

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [WhatsApp エクスポートガイド](https://faq.whatsapp.com/general/how-to-save-and-export-your-chat-history/)
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js)（将来の統合予定）

## 謝辞

このアダプターは標準の WhatsApp メールエクスポート形式で動作します。WhatsApp は WhatsApp Inc. の商標です。
