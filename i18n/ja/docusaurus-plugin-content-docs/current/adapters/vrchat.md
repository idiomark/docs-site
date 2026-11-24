---
title: Vrchat
sidebar_label: Vrchat
---

# VRChat アダプター

VRChat のユーザープロフィール、ワールド、ソーシャルインタラクションからパーソナリティデータを抽出する Idiomark アダプターです。

## 機能

- 🥽 **ユーザープロフィール** - 自己紹介とプロフィール情報を抽出
- 🌍 **ワールド履歴** - 訪問したワールドと好みを分析
- 💬 **チャット分析** - チャットメッセージとコミュニケーションパターンを処理
- 👥 **フレンドアクティビティ** - ソーシャルなつながりを追跡
- 🎭 **アバターへの関心** - アバターを通じた創造的表現を理解
- 📊 **パーソナリティの洞察** - ゲームスタイル、ソーシャル vs 単独、創造性

## インストール

```bash
npm install @idiomark/adapter-vrchat
```

## 使い方

```typescript
import { createVRChatAdapter, fetchVRChatUser } from '@idiomark/adapter-vrchat'

// Basic usage
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### CLI での使用

```bash
# Extract from VRChat profile
idiomark extract --vrchat --auth-token xxx -o personality.json

# With options
idiomark extract --vrchat \
  --auth-token xxx \
  --include-worlds \
  --include-friends \
  -o personality.json
```

## 認証

### Auth Token

1. ブラウザで VRChat にログイン
2. 開発者ツール → Application → Local Storage を開く
3. `authToken` の値を見つける
4. トークンの値をコピー

```typescript
const adapter = createVRChatAdapter('your_auth_token')
```

### セキュリティに関する注意

**警告**：VRChat の auth token はパスワードと同じように扱ってください。バージョン管理にコミットしないでください。

## 抽出されるパーソナリティシグナル

### ゲームスタイルの分析

| スタイル | 指標 |
|--------|-------------|
| **ソーシャル** | ソーシャルワールド、雑談インスタンス |
| **ゲーマー** | ゲームワールド、競技インスタンス |
| **探索者** | 高いワールド多様性、探索行動 |
| **アバター愛好家** | 頻繁なアバター変更、アバターワールド |

### 価値観の分析

- **社交性** - フレンド数とソーシャルワールドの訪問に基づく
- **創造性** - アバターのカスタマイズとワールド制作
- **リーダーシップ** - コミュニティの運営、イベント
- **探索心** - ワールドの多様性と発見
- **技術的ゲーム体験** - VR ハードウェアと技術的な議論

### 関心

- お気に入りのワールドジャンル
- 最も訪問したワールド
- アバターの好み
- ソーシャルなつながり

## 設定オプション

| オプション | タイプ | デフォルト | 説明 |
|--------|------|----------|-------------|
| `authToken` | string | required | VRChat API の auth token |
| `apiKey` | string | undefined | 任意の API キー |
| `limit` | number | 100 | 取得するアクティビティの最大数 |
| `includeWorlds` | boolean | true | ワールド訪問履歴を含める |
| `includeFriends` | boolean | false | フレンドのアクティビティを含める |
| `includeChat` | boolean | false | チャット履歴を含める |
| `startDate` | Date | undefined | この日付以降のアクティビティに絞り込み |
| `endDate` | Date | undefined | この日付までのアクティビティに絞り込み |

## 例

### ワールドの好みを分析

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  limit: 50
})

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['social', 'avatar', 'game']
```

### ソーシャル vs 単独のゲームスタイルを理解

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeChat: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## レート制限

- **毎分 100 リクエスト**
- レート制限時は指数バックオフによる自動リトライ

## ライセンス

BUSL 1.1
