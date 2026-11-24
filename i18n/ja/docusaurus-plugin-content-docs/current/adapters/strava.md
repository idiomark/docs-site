---
title: Strava
sidebar_label: Strava
---

# @idiomark/adapter-strava

Idiomark（Personality Compute Protocol）抽出用の Strava アダプターです。

## 機能

- **ユーザープロフィール**：名前、場所、クラブ、ギアを含むアスリートプロフィールデータを取得
- **アクティビティ**：詳細な指標付きでランニング、サイクリング、水泳などのフィットネスアクティビティを取得
- **ルート**：ユーザーが作成した GPS ルートとコースデータにアクセス
- **コメント**：アクティビティに付けられたコメントを取得
- **統計**：生涯および最近のアクティビティに関する包括的な統計を取得

## データタイプ

| データタイプ | 説明 | パーソナリティの洞察 |
|-----------|-------------|---------------------|
| アクティビティ | 距離・時間・標高を含むラン、ライド、スイム | 目標志向、忍耐力、規律 |
| ルート | GPS ルートと計画されたコース | 計画行動、探索パターン |
| コメント | アクティビティのコメントと kudos | 社会的関与、激励のスタイル |
| 統計 | 生涯および当年の統計 | 長期的な継続力、達成志向 |

## 認証

このアダプターは Strava との OAuth2 認証を使用します。

```typescript
import { StravaAdapter } from '@idiomark/adapter-strava'

const adapter = new StravaAdapter({
  accessToken: 'your-access-token',
  refreshToken: 'your-refresh-token' // optional
})
```

### アクセストークンの取得方法

1. https://www.strava.com/settings/api で Strava アプリを作成
2. OAuth フローを完了してアクセストークンを取得
3. トークンは 6 時間で失効します。リフレッシュトークンを使って新しいトークンを取得してください

## 使い方

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch activities with options
const activities = await adapter.fetchActivities({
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

Strava は以下のレート制限を適用しています：
- **短期**：15 分あたり 100 リクエスト
- **長期**：1 日 1,000 リクエスト

このアダプターはレート制限を自動的に処理し、上限に近づくと待機します。

## パーソナリティ分析

Strava アダプターは以下に関する洞察を提供します：

- **目標志向**：アクティビティの頻度、目標設定の行動
- **忍耐力**：時間の経過による一貫性、連続記録、達成したチャレンジ
- **社会的関与**：付与/受領した kudos、クラブへの参加
- **達成志向**：PR の記録、セグメント競争、チャレンジ
- **規律**：早朝のトレーニング、トレーニングの一貫性
- **リスク許容度**：マウンテンバイク、テクニカルなルート、エクストリームスポーツ

## API カバレッジ

| エンドポイント | アクセス | データタイプ |
|----------|--------|-----------|
| `/athlete` | Profile | ユーザープロフィールデータ |
| `/athlete/activities` | Activities | アクティビティの一覧 |
| `/athlete/routes` | Routes | 作成したルート |
| `/activities/{id}/comments` | Comments | アクティビティのコメント |
| `/athletes/{id}/stats` | Stats | 生涯統計 |

## 制限事項

- 認証されたユーザーのデータのみにアクセスします
- 非公開のアクティビティは含まれますが、他のユーザーのものはアクセスできません
- 一部のプレミアム機能には Strava サブスクリプションが必要な場合があります
- 履歴データへのアクセスは、ユーザーの Strava アカウントの年数に依存します

## ライセンス

BUSL 1.1

## リンク

- [Strava API ドキュメント](https://developers.strava.com/docs/reference/)
- [Idiomark ドキュメント](https://docs.idiomark.org)
