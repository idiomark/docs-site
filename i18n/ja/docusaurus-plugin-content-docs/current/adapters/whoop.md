---
title: Whoop
sidebar_label: Whoop
---

# @idiomark/adapter-whoop

Idiomark（Personality Compute Protocol）抽出用の Whoop アダプターです。

## 機能

- **ユーザープロフィール**：基本的なユーザー情報と人口統計データ
- **デイリーサイクル**：各日のストレイン、リカバリー、睡眠スコア
- **睡眠データ**：詳細な睡眠ステージ（REM、深睡眠、浅い睡眠）、呼吸数、睡眠サイクル
- **ワークアウト**：ストレインスコア、心拍ゾーン、消費エネルギーを含む運動セッション
- **ジャーナルエントリ**：疲労、ストレス、痛み、行動に関するユーザーの記録
- **身体指標**：体重、体脂肪率、除脂肪体重、BMI のトラッキング

## データタイプ

| データタイプ | 説明 | パーソナリティの洞察 |
|-----------|-------------|---------------------|
| サイクル | 日々のストレイン/リカバリースコア | ストレス管理、リカバリーパターン |
| 睡眠 | 睡眠ステージ、効率、HRV | 睡眠の規律、自己認識 |
| ワークアウト | 運動のストレイン、心拍、エネルギー | 目標志向、フィットネスの規律 |
| ジャーナル | 自己申告の疲労、ストレス、痛み | 自己省察、感情の自己認識 |
| 身体 | 体重、身体組成の傾向 | 健康意識、身体イメージ |

## 認証

このアダプターは Whoop API との OAuth2 認証を使用します。

```typescript
import { WhoopAdapter } from '@idiomark/adapter-whoop'

const adapter = new WhoopAdapter({
  accessToken: 'your-access-token'
})
```

### アクセストークンの取得方法

1. Whoop Developer Portal でアプリケーションを登録
2. OAuth2 フローを完了してアクセストークンを取得
3. トークンには API リクエスト用の user_id が含まれます

## 使い方

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch cycles (daily strain/recovery)
const cycles = await adapter.fetchCycles({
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

Whoop はレート制限を適用しています：
- **リクエスト上限**：15 分あたり約 1,000 リクエスト

このアダプターはレート制限を実装しており、上限に近づくと待機します。

## パーソナリティ分析

Whoop アダプターは以下に関する洞察を提供します：

- **リカバリーの規律**：一貫したリカバリースコア、身体の声に耳を傾ける姿勢
- **ストレス管理**：高ストレイン期間への対応方法
- **目標志向**：ワークアウトの一貫性、ストレイン目標
- **自己認識**：ジャーナルの活用、正確な疲労/ストレスの記録
- **健康意識**：睡眠の最適化、身体データのトラッキング
- **パフォーマンス重視**：ストレイン管理、トレーニング負荷のバランス
- **感情の調整**：ストレスと痛みの記録パターン

## API カバレッジ

| エンドポイント | アクセス | データタイプ |
|----------|--------|-----------|
| `/users/profile/basic` | Profile | ユーザープロフィールデータ |
| `/cycles/users/{id}/cycles` | Cycles | 日々のストレイン/リカバリー/睡眠 |
| `/activities/sleep/users/{id}/sleeps` | Sleep | 詳細な睡眠データ |
| `/activities/workouts/users/{id}/workouts` | Workouts | 運動セッション |
| `/metrics/body/users/{id}/body` | Body | 身体組成 |
| `/journal-service/journal/users/{id}/journalEntries` | Journal | ユーザーのジャーナルエントリ |

## 制限事項

- 認証されたユーザーのデータのみにアクセスします
- 有効な Whoop メンバーシップが必要です
- 履歴データの利用可否はアカウントの年数に依存します
- 一部の指標はユーザーによって利用できない場合があります（例：身体組成）

## ライセンス

BUSL 1.1

## リンク

- [Whoop API ドキュメント](https://developer.whoop.com/)
- [Idiomark ドキュメント](https://docs.idiomark.org)
