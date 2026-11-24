---
title: Steam
sidebar_label: Steam
---

# Idiomark Steam アダプター

パーソナリティ分析のために、Steam Web API からゲームライブラリ、実績、レビュー、プロフィールデータを取得します。

## 機能

- ✅ プレイ時間の統計付きゲームライブラリ
- ✅ 実績データ（全実績志向のパターン）
- ✅ ユーザーレビュー（パーソナリティ分析に使えるリッチテキストコンテンツ）
- ✅ ワークショップへの貢献（創造性のシグナル）
- ✅ フレンドリスト（ソーシャルなつながり）
- ✅ プロフィール情報
- ✅ レート制限（毎分 300 リクエスト）
- ✅ バニティ URL からの Steam ID 自動解決

## 認証

**Steam Web API キー**が必要です：

1. [steamcommunity.com/dev](https://steamcommunity.com/dev) で API キーを取得
2. Steam アカウントで登録
3. このアダプターでキーを使用

```typescript
import { createSteamAdapter } from '@idiomark/adapter-steam'

const adapter = createSteamAdapter('YOUR_API_KEY', {
  steamId: '76561198000000000', // Optional
  username: 'gaben' // Optional vanity URL
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeLibrary: true,
  includeAchievements: true,
  includeReviews: true,
  includeWorkshop: true
})
```

## 抽出されるパーソナリティシグナル

| シグナルタイプ | 説明 |
|-------------|-------------|
| **プレイスタイル** | 全実績志向、探索型、競技型、ソーシャル型、カジュアル |
| **ジャンルの好み** | 最もプレイしているゲームのジャンル |
| **熱中度** | low、medium、high、extreme（プレイ時間に基づく） |
| **実績達成率** | 解放した実績の割合 |
| **ソーシャルゲーム** | Co-op と競技プレイの時間分析 |
| **コミュニケーション** | レビューテキストの分析（センチメント、語彙） |
| **創造性** | ワークショップへの貢献と Mod |

## 使用する API エンドポイント

| エンドポイント | 目的 |
|----------|---------|
| `ISteamUser/GetPlayerSummaries` | プロフィールデータ |
| `IPlayerService/GetOwnedGames` | ゲームライブラリ |
| `ISteamUserStats/GetPlayerAchievements` | 実績 |
| `ISteamUser/GetReviews` | ユーザーレビュー |
| `ISteamRemoteStorage/GetPublishedFileDetails` | ワークショップアイテム |
| `ISteamUser/GetFriendList` | フレンドリスト |
| `ISteamUser/ResolveVanityURL` | ユーザー名から Steam ID への変換 |

## レート制限

- **毎分 300 リクエスト**（控えめな制限）
- 1 日あたり約 100,000 コール（Steam の実際の上限）
- 自動スロットリングを内蔵

## データタイプ

```typescript
interface SteamProfileStats {
  totalGames: number
  totalPlaytime: number // Hours
  favoriteGenres: string[]
  achievementCount: number
  achievementCompletionRate: number
  reviewCount: number
  workshopContributions: number
  friendCount: number
  accountAge: number // Days
  mostPlayedGames: Array<{
    name: string
    playtime: number
  }>
  genrePreferences: Array<{
    genre: string
    totalPlaytime: number
    gameCount: number
  }>
}
```

## ライセンス

BUSL 1.1
