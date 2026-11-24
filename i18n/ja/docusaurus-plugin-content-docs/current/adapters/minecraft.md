---
title: Minecraft
sidebar_label: Minecraft
---

# Minecraft アダプター

Minecraft のサーバーログとプレイヤーインタラクションからパーソナリティデータを抽出する Idiomark アダプターです。

## 機能

- 🎮 **複数のログ形式に対応** - Vanilla、Bukkit、Spigot、Paper、Forge
- 💬 **チャット分析** - プレイヤーのメッセージとコミュニケーションパターンを抽出
- 🏆 **実績トラッキング** - 実績（Achievements）と進捗（Advancements）を解析
- 📊 **プレイヤー統計** - プレイスタイル、アクティビティ、好みを分析
- 🌍 **ワールドトラッキング** - プレイヤーが好むワールドやディメンションを検出
- 🎯 **戦闘分析** - PvP vs PvE の志向を理解

## インストール

```bash
npm install @idiomark/adapter-minecraft
```

## 使い方

```typescript
import { createMinecraftAdapter, fetchMinecraftLogs } from '@idiomark/adapter-minecraft'

// Basic usage
const adapter = createMinecraftAdapter('./logs/latest.log', {
  username: 'PlayerName',
  serverType: 'vanilla'
})

// Fetch logs
const output = await adapter.getStructuredOutput({
  limit: 1000,
  includeSystemMessages: true,
  playerFilter: 'PlayerName'
})

console.log(output.personalitySignals)
```

### CLI での使用

```bash
# Extract from server logs
idiomark extract --minecraft --log-path ./logs/latest.log -o personality.json

# With options
idiomark extract --minecraft \
  --log-path ./logs/latest.log \
  --player-filter PlayerName \
  --limit 1000 \
  -o personality.json
```

## 対応ログ形式

### Vanilla Minecraft

```
[12:34:56] [Server] Steve joined the game
[12:35:01] [Server] <Steve> Hello everyone!
```

### Bukkit/Spigot/Paper

```
[12:34:56] [INFO] Steve logged in
[12:35:01] [INFO] Steve: Hello everyone!
```

### 新しい Log4j 形式（1.14 以降）

```
[12:34:56] [Server thread/INFO]: Steve joined the game
[12:35:01] [Server thread/INFO]: <Steve> Hello everyone!
```

## 抽出されるパーソナリティシグナル

### 文体 & コミュニケーション
- よく使うフレーズとスラングの使用
- 絵文字の使用パターン
- 平均メッセージ長
- コマンドの使用頻度

### 関心 & アクティビティ
- お気に入りのアイテム（チャットでの言及から）
- お気に入りのモブ/生物
- 建築 vs 採掘 vs PvP の重視度
- ワールドとディメンションの好み

### ゲームスタイル
- プレイスタイルの判定（ビルダー、ファイター、探索者、レッドストニアー、ソーシャル）
- プレイ時間帯の好み
- 最もプレイしたワールド
- 実績の重点分野

### 価値観
- **協調性** - 他プレイヤーの支援、チームワーク
- **リーダーシップ** - プレイヤーの案内、サーバーコマンド
- **創造性** - 建築、デザイン
- **探索心** - 新しいエリアの発見
- **PvP 志向** - 戦闘 vs 平和なプレイの重視度

## 設定

### ログパス

このアダプターには Minecraft のログファイルへのアクセスが必要です：

- **サーバーログ**：`logs/latest.log`
- **プレイヤーログ**：`logs/username.log`（利用可能な場合）

### オプション

| オプション | タイプ | デフォルト | 説明 |
|--------|------|----------|-------------|
| `logPath` | string | required | ログファイルのパス |
| `username` | string | undefined | 特定のプレイヤーで絞り込み |
| `serverType` | string | 'vanilla' | サーバー形式の判定 |
| `limit` | number | 1000 | 解析するメッセージの最大数 |
| `includeSystemMessages` | boolean | true | 参加、退出、死亡メッセージを含める |
| `playerFilter` | string | undefined | このプレイヤーのメッセージのみを対象にする |

## レート制限

API レート制限はありません。ローカルのログファイルのみを処理します。

## 例

### プレイヤーの行動を分析

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  playerFilter: 'Steve',
  limit: 500
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'explorer']

// Get interests
console.log('Interests:', output.personalitySignals.interests)
// Output: { mentionedItems: ['diamond', 'redstone'], ... }
```

### 複数のプレイヤーを比較

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  includeSystemMessages: false
})

// Get all mentioned players
const players = output.metadata.playersSeen
console.log('Players seen:', players)
```

## ライセンス

BUSL 1.1
