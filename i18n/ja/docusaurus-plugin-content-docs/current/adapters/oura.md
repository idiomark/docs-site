---
title: Oura
sidebar_label: Oura
---

# @idiomark/adapter-oura

Idiomark（Personality Compute Protocol）抽出用の Oura Ring アダプターです。

## 機能

- **個人情報**：基本的なユーザープロフィールと人口統計データ
- **睡眠データ**：日々の睡眠スコア、睡眠ステージ（REM、深睡眠、浅い睡眠）、睡眠効率
- **アクティビティデータ**：日々のアクティビティスコア、歩数、カロリー、立位時間
- **レディネス**：睡眠とリカバリーに基づく日々のコンディションスコア
- **心拍**：安静時心拍数、HRV、日々の心拍パターン
- **睡眠セッション**：HRV 指標を含む詳細な睡眠セッションデータ
- **ワークアウト**：自動および手動のワークアウト検出
- **タグ**：健康イベントに関連付けられたユーザーのメモとタグ

## データタイプ

| データタイプ | 説明 | パーソナリティの洞察 |
|-----------|-------------|---------------------|
| 日次睡眠 | 睡眠スコア、効率、ステージ | 自己規律、睡眠パターン |
| 日次アクティビティ | 歩数、カロリー、身体活動 | エネルギーレベル、活動パターン |
| レディネス | リカバリーとコンディションのスコア | 自己認識、ストレス管理 |
| 心拍 | 安静時心拍数、HRV、パターン | 身体的健康への意識 |
| ワークアウト | 運動セッション | 目標志向、フィットネスの規律 |
| タグ | ユーザーのメモ | 自己省察のパターン |

## 認証

このアダプターは Oura API v3 との OAuth2 パーソナルアクセストークン認証を使用します。

```typescript
import { OuraAdapter } from '@idiomark/adapter-oura'

const adapter = new OuraAdapter({
  accessToken: 'your-access-token'
})
```

### アクセストークンの取得方法

1. https://cloud.ouraring.com/oauth/applications で Oura アプリを作成
2. OAuth フローを完了してアクセストークンを取得
3. トークンは失効します。リフレッシュトークンの処理を実装してください

## 使い方

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch sleep data with options
const sleepData = await adapter.fetchDailySleep({
  limit: 90,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Extract personality-relevant content
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Get raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText()
```

## レート制限

Oura はサブスクリプションティアに応じたレート制限を適用しています：
- **無料ティア**：1 日あたりのリクエストに制限あり
- **メンバーシップティア**：契約レベルに応じた高い上限

このアダプターはレート制限を実装しており、上限に近づくと待機します。

## パーソナリティ分析

Oura アダプターは以下に関する洞察を提供します：

- **健康意識**：睡眠トラッキング、HRV モニタリング、活動目標
- **自己規律**：一貫した睡眠スケジュール、ワークアウトの習慣
- **ストレスパターン**：レディネススコア、時間経過に伴う HRV の傾向
- **概日リズム**：就寝時間の一貫性、起床パターン
- **リカバリーへの意識**：身体的ストレスへの対応方法
- **目標設定**：活動目標、睡眠目標
- **自己モニタリング**：タグの活用、健康トラッキングの行動

## API カバレッジ

| エンドポイント | アクセス | データタイプ |
|----------|--------|-----------|
| `/usercollection/personalinfo` | Profile | ユーザープロフィールデータ |
| `/usercollection/daily_sleep` | Sleep | 日次睡眠スコア |
| `/usercollection/daily_activity` | Activity | 日次アクティビティスコア |
| `/usercollection/daily_readiness` | Readiness | 日次レディネススコア |
| `/usercollection/heartrate` | Heart Rate | 日次 HRV と心拍データ |
| `/usercollection/workout` | Workouts | ワークアウトセッション |
| `/usercollection/tag` | Tags | ユーザーのメモ/タグ |

## 制限事項

- 認証されたユーザーのデータのみにアクセスします
- Oura Ring デバイスと有効なアカウントが必要です
- 一部のデータはサブスクリプションティアによって制限される場合があります
- 履歴データの利用可否はデバイスの所有期間に依存します
- Oura API v3 が必要です。このアダプターは最新バージョンを使用します

## ライセンス

BUSL 1.1

## リンク

- [Oura API ドキュメント](https://cloud.ouraring.com/docs/authentication)
- [Idiomark ドキュメント](https://docs.idiomark.org)
