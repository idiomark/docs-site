---
title: Roblox
sidebar_label: Roblox
---

# Roblox アダプター

Roblox のユーザープロフィール、ゲーム、アクティビティからパーソナリティデータを抽出する Idiomark アダプターです。

## 機能

- 🎮 **ユーザープロフィール** - ユーザーの説明文と自己紹介情報を抽出
- 🕹️ **ゲーム履歴** - プレイしたゲームとプレイ時間を分析
- 👥 **フレンドアクティビティ** - フレンドとのやり取りを追跡
- 📊 **プレイスタイル分析** - ビルダー、ファイター、探索者、ソーシャルプレイヤーの判定
- 🏆 **実績トラッキング** - ゲームの好みと目標を理解

## インストール

```bash
npm install @idiomark/adapter-roblox
```

## 使い方

```typescript
import { createRobloxAdapter, fetchRobloxUser } from '@idiomark/adapter-roblox'

// Basic usage
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeGames: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### CLI での使用

```bash
# Extract from Roblox profile
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o personality.json

# With options
idiomark extract --roblox \
  --cookie .ROBLOSECURITY=xxx \
  --include-games \
  --include-friends \
  -o personality.json
```

## 認証

### Cookie（.ROBLOSECURITY）

1. ブラウザで Roblox にログイン
2. 開発者ツール → Application → Cookies を開く
3. `.ROBLOSECURITY` クッキーを見つける
4. クッキーの値をコピー

```typescript
const adapter = createRobloxAdapter('your_cookie_value')
```

### セキュリティに関する注意

**警告**：`.ROBLOSECURITY` クッキーはパスワードと同じように扱ってください。バージョン管理にコミットしないでください。

## 抽出されるパーソナリティシグナル

### ゲームスタイルの分析

| スタイル | 指標 |
|--------|-------------|
| **ビルダー** | タイクーン、建築、都市系ゲーム |
| **ファイター** | バトル、戦争、シューター系ゲーム |
| **探索者** | アドベンチャー、サバイバル系ゲーム |
| **ソーシャル** | ロールプレイ、雑談、チャット系ゲーム |
| **クリエイター** | Studio、デザイン、メイク系ゲーム |

### 価値観の分析

- **社交性** - フレンド数とアクティビティに基づく
- **創造性** - 建築、デザイン、創作系ゲーム
- **リーダーシップ** - クラン、軍事、チーム系ゲーム
- **競争心** - PvP やランキング形式のゲーム
- **探索心** - アドベンチャーとサバイバルへの志向

### 関心

- お気に入りのゲームジャンル（例：Adventure、Obby、Tycoon）
- 最もプレイしたゲーム
- お気に入りのクリエイター/開発者
- グループへの参加

## 設定オプション

| オプション | タイプ | デフォルト | 説明 |
|--------|------|----------|-------------|
| `cookie` | string | required | `.ROBLOSECURITY` クッキートークン |
| `apiKey` | string | undefined | 任意の API キー |
| `limit` | number | 100 | 取得するアクティビティの最大数 |
| `includeGames` | boolean | true | ゲーム履歴を含める |
| `includeFriends` | boolean | false | フレンドのアクティビティを含める |
| `includeChat` | boolean | false | チャット履歴を含める |
| `startDate` | Date | undefined | この日付以降のアクティビティに絞り込み |
| `endDate` | Date | undefined | この日付までのアクティビティに絞り込み |

## 例

### ゲームの好みを分析

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true,
  limit: 50
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'social']

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['Tycoon', 'Building', 'Adventure']
```

### ソーシャル vs 単独のゲームスタイルを比較

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## レート制限

- **毎分 60 リクエスト**
- レート制限時は指数バックオフによる自動リトライ

## ライセンス

BUSL 1.1
