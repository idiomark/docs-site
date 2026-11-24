---
title: Slack
sidebar_label: Slack
---

# @idiomark/adapter-slack

Idiomark 抽出用の Slack アダプターです。Web API 統合を備えた完全な実装です。

## 機能

- **メッセージ**：チャンネルメッセージ、DM、グループ DM
- **リアクション**：メッセージへの絵文字リアクション（コンテンツとして抽出）
- **スレッド**：スレッド全体の会話をサポート
- **ファイル**：ドキュメントとメディア共有の分析
- **レート制限**：ティアベースのレート制限処理
- **パーソナリティシグナル**：文体、コミュニケーション、関心、コラボレーション

## 認証

Bot トークン認証（OAuth）を使用します：

```typescript
const adapter = new SlackAdapter({
  botToken: 'xoxb-your-bot-token'
})
```

### 必要な Bot スコープ

| スコープ | 目的 |
|-------|---------|
| `channels:history` | 公開チャンネルのメッセージ |
| `groups:history` | プライベートチャンネルのメッセージ |
| `im:history` | ダイレクトメッセージ |
| `mpim:history` | グループ DM |
| `channels:read` | チャンネルの一覧表示 |
| `users:read` | ユーザープロフィール |
| `files:read` | ファイル情報 |

## レート制限

Slack のティアベースのレート制限を実装しています：

| ティア | 制限 | エンドポイント |
|------|-------|-----------|
| 1 | 1/分 | auth.test |
| 2 | 20/分 | conversations.info、users.info |
| 3 | 50/分 | conversations.history、replies |
| 4 | 200/分 | conversations.list |

## 使い方

```typescript
import { SlackAdapter } from '@idiomark/adapter-slack'

const adapter = new SlackAdapter({
  botToken: process.env.SLACK_BOT_TOKEN
})

await adapter.authenticate()
const result = await adapter.extractRawText({
  limit: 100,
  includeReplies: true,
  includeReactions: true
})

console.log(`Extracted ${result.metadata.sampleSize} items`)
console.log(`Personality signals:`, result.personalitySignals)
```

## データタイプ

| タイプ | 説明 |
|------|-------------|
| `message` | チャンネル/DM メッセージ |
| `reply` | スレッドの返信 |
| `reaction` | 絵文字リアクション |
| `file` | 共有されたドキュメント |
| `profile` | ユーザープロフィールデータ |

## パーソナリティシグナル

- **文体**：絵文字の使用、よく使うフレーズ
- **コミュニケーション**：スレッド数、返信パターン
- **関心**：チャンネル、メンション、ドメイン
- **コラボレーション**：共有ファイル、参加チャンネル

## API リファレンス

主要な API メソッドについては、上記の使用例を参照してください。

## ライセンス

BUSL 1.1
