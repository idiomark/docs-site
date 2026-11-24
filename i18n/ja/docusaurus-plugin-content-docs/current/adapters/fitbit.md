---
title: Fitbit
sidebar_label: Fitbit
---

# @idiomark/adapter-fitbit

Idiomark（Personality Compute Protocol）抽出用の Fitbit アダプターです。

## 機能

- **ユーザープロフィール**：基本的なユーザー情報と人口統計データ
- **アクティビティサマリー**：日々の歩数、消費カロリー、登坂階数、アクティブ時間
- **アクティビティログ**：GPS と心拍ゾーンを含む詳細なワークアウトログ
- **睡眠データ**：睡眠効率、睡眠ステージ（REM、深睡眠、浅い睡眠）、睡眠の一貫性
- **心拍**：安静時心拍数、心拍ゾーン、日々の傾向
- **体重**：体重、BMI、体脂肪率のトラッキング
- **バッジ**：達成バッジと完了した目標
- **フレンド**：ソーシャルなつながりとアクティビティ比較

## データタイプ

| データタイプ | 説明 | パーソナリティの洞察 |
|-----------|-------------|---------------------|
| アクティビティサマリー | 日々の歩数、カロリー、距離 | 目標志向、一貫性 |
| アクティビティログ | 個々のワークアウト | 運動の規律、スポーツの好み |
| 睡眠 | 睡眠ステージ、効率 | 睡眠パターン、セルフケア |
| 心拍 | 安静時心拍数、ゾーン | 身体的健康への意識 |
| 体重 | 体重、BMI の傾向 | 健康意識 |
| バッジ | 獲得した実績 | 目標達成、競争心 |

## 認証

このアダプターは Fitbit Web API との OAuth2 認証を使用します。

```typescript
import { FitbitAdapter } from '@idiomark/adapter-fitbit'

const adapter = new FitbitAdapter({
  accessToken: 'your-access-token'
})
```

### アクセストークンの取得方法

1. https://dev.fitbit.com/apps で Fitbit アプリを作成
2. OAuth2 フローを完了してアクセストークンを取得
3. トークンは通常 8 時間で失効します（リフレッシュ処理を実装してください）

## 使い方

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch activity logs
const activities = await adapter.fetchActivityLogs({
  limit: 100,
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

Fitbit はレート制限を適用しています：
- **リクエスト上限**：毎時 150 リクエスト

このアダプターはレート制限を実装しており、上限に近づくと待機します。

## パーソナリティ分析

Fitbit アダプターは以下に関する洞察を提供します：

- **健康意識**：歩数目標、体重のトラッキング、睡眠の最適化
- **目標志向**：日次目標の達成における一貫性、バッジの獲得
- **規律**：ワークアウトの定期性、時間経過に伴うアクティビティパターン
- **自己モニタリング**：詳細な記録、包括的なトラッキング
- **社会的モチベーション**：フレンドのアクティビティ、チャレンジ、リーダーボードへの関与
- **睡眠への意識**：睡眠トラッキング、就寝時間、起床時間
- **達成志向**：バッジの収集、目標のマイルストーン

## API カバレッジ

| エンドポイント | アクセス | データタイプ |
|----------|--------|-----------|
| `/user/-/profile.json` | Profile | ユーザープロフィールデータ |
| `/user/-/activities/date/{date}/1d.json` | Activity | 日次サマリー |
| `/user/-/activities/list.json` | Workouts | アクティビティログ |
| `/user/-/sleep/list.json` | Sleep | 睡眠ログ |
| `/user/-/activities/heart/date/{date}/1d.json` | Heart Rate | 日次心拍データ |
| `/user/-/body/log/weight/list.json` | Weight | 体重ログ |
| `/user/-/badges.json` | Badges | ユーザーの実績 |
| `/user/-/friends.json` | Social | フレンドリスト |

## 制限事項

- 認証されたユーザーのデータのみにアクセスします
- 有効な Fitbit デバイスとアカウントが必要です
- 履歴データはデバイスの所有期間に依存します
- 一部の機能には Fitbit Premium サブスクリプションが必要な場合があります
- 経日内データ（分単位）には追加のレート制限がかかる場合があります

## ライセンス

BUSL 1.1

## リンク

- [Fitbit API ドキュメント](https://dev.fitbit.com/build/reference/web-api/)
- [Idiomark ドキュメント](https://docs.idiomark.org)
