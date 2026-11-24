---
title: Xbox
sidebar_label: Xbox
---

# Idiomark Xbox アダプター

パーソナリティ分析のために、Xbox Live API からゲームライブラリ、実績、クリップ、プロフィールデータを取得します。

## 機能

- ✅ ゲーマースコアと利用年数を含むプロフィール
- ✅ 実績データ付きゲームライブラリ
- ✅ 実績の進捗トラッキング
- ✅ ゲームクリップ（コンテンツ制作のシグナル）
- ✅ アクティビティフィード
- ✅ フレンドリストとソーシャルなつながり
- ✅ レート制限（毎分 200 リクエスト）
- ✅ Microsoft Identity Platform 経由の OAuth 2.0 認証

## 認証

**Microsoft OAuth 2.0** のアクセストークンが必要です：

1. [Azure Portal](https://portal.azure.com/) でアプリを登録
2. OAuth 2.0 のリダイレクトフローを設定
3. ユーザーが認証するとアクセストークンを受け取れます
4. このアダプターでトークンを使用

```typescript
import { createXboxAdapter } from '@idiomark/adapter-xbox'

const adapter = createXboxAdapter('YOUR_ACCESS_TOKEN', {
  userId: 'xuid(123456789)', // Optional
  gamertag: 'Gamertag' // Optional
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeProfile: true,
  includeGames: true,
  includeAchievements: true,
  includeClips: true,
  includeActivity: true
})
```

## 抽出されるパーソナリティシグナル

| シグナルタイプ | 説明 |
|-------------|-------------|
| **プレイスタイル** | 実績重視、ソーシャル、競技、カジュアル、クリエイター |
| **ジャンルの好み** | 最もプレイしているゲームのジャンル |
| **熱中度** | 1 日あたりのゲーマースコアに基づく |
| **創造性** | クリップの作成頻度 |
| **ソーシャルゲーム** | マルチプレイ重視、パーティーアクティビティ |
| **価値観** | 継続力、創造性、社会的関与、競争心 |

## 使用する API エンドポイント

| エンドポイント | 目的 |
|----------|---------|
| Achievements API | ユーザーの実績 |
| Profile API | ユーザープロフィールとゲーマースコア |
| Titles API | ゲームライブラリ |
| Activity API | アクティビティフィード |
| Clips API | ゲームクリップ |
| People/Social API | フレンドリスト |

## レート制限

- **毎分 200 リクエスト**（控えめな制限）
- 自動スロットリングを内蔵

## データタイプ

```typescript
interface XboxProfileStats {
  totalGames: number
  totalGamerscore: number
  totalAchievements: number
  achievementCompletionRate: number
  clipCount: number
  screenshotCount: number
  friendCount: number
  accountAge: number // Days
  favoriteGenres: string[]
  mostPlayedGames?: Array<{
    name: string
    gamerscore: number
  }>
  activityLevel: 'low' | 'medium' | 'high'
}
```

## 認証フロー

Xbox アダプターには OAuth 2.0 のアクセストークンが必要です。本番環境での利用には：

1. Azure Portal で**アプリを登録**
2. Microsoft ログインへ**ユーザーをリダイレクト**
3. 認可コード付きの**コールバックを受け取る**
4. 認可コードをアクセストークンに**交換**
5. Xbox プロフィールサービスから **XUID を取得**

## ライセンス

BUSL 1.1
