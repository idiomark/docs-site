---
title: Fortnite
sidebar_label: Fortnite
---

# Fortnite アダプター

Fortnite のプレイヤー統計とマッチ履歴からパーソナリティデータを抽出する Idiomark アダプターです。

## 機能

- 🎯 **プレイヤー統計** - K/D レシオ、勝率、プレイしたマッチ数
- 🏆 **マッチ履歴** - 順位とパフォーマンスを含む最近のマッチ
- 📊 **プレイスタイル分析** - アグレッシブ、戦略型、ビルダーなど
- 🎮 **モードの好み** - ソロ、デュオ、スクワッドの好み
- ⏱️ **時間パターン** - プレイヤーがいつ、どのくらいプレイしているか
- 💡 **パーソナリティの洞察** - チームワーク、忍耐力、創造性、競争心

## インストール

```bash
npm install @idiomark/adapter-fortnite
```

## 使い方

```typescript
import {
  createFortniteAdapter,
  fetchFortniteStats,
} from "@idiomark/adapter-fortnite";

// Basic usage
const adapter = createFortniteAdapter(
  process.env.FORTNITE_API_KEY,
  "player_username",
  { platform: "epic" },
);

// Fetch stats
const output = await adapter.getStructuredOutput({
  includeMatches: true,
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
  limit: 100,
});

console.log(output.personalitySignals);
```

### CLI での使用

```bash
# Extract from Fortnite profile
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  -o personality.json

# With options
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  --platform epic \
  --include-matches \
  -o personality.json
```

## 認証

### API キー

Epic Games は公開の統計 API を提供していないため、Fortnite アダプターはサードパーティのトラッカー API を使用します。

代表的な選択肢：

- **FortniteTracker API** - [https://fortnitetracker.com/](https://fortnitetracker.com/)
- **FortniteAPI** - [https://fortnite-api.com/](https://fortnite-api.com/)
- **FNTracker** - [https://fntracker.net/](https://fntracker.net/)

1. 選択したトラッカーで API キーを登録
2. アダプター作成時に API キーを使用

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");
```

### セキュリティに関する注意

**警告**：Fortnite の API キーはパスワードと同じように扱ってください。バージョン管理にコミットしないでください。

## 抽出されるパーソナリティシグナル

### ゲームスタイルの分析

| スタイル       | K/D 帯    | 指標                         |
| -------------- | --------- | ----------------------------- |
| **アグレッシブ** | 3.0+      | 高キル数、短い生存時間        |
| **戦略型**     | &lt;1.5   | 高い順位、少ない死亡数        |
| **ビルダー**   | 1.5-3.0   | 創造的な建築パターン          |
| **バランス型** | 1.5-3.0   | 戦闘と建築の併用              |

### 価値観の分析

- **競争心** - K/D レシオと勝率に基づく
- **チームワーク** - デュオ/スクワッドの勝率 vs ソロ
- **戦略的思考** - トップ 10 入りの安定性
- **忍耐力** - 総マッチ数とプレイ時間
- **創造性** - 検出された建築/編集アクティビティ

### 関心

- お気に入りのゲームモード（ソロ、デュオ、スクワッド）
- 武器の好み（AR、ショットガン、スナイパーなど）
- マップの好み
- プレイリストへの関心

## 設定オプション

| オプション        | タイプ   | デフォルト | 説明                              |
| ----------------- | ------- | --------- | --------------------------------- |
| `apiKey`          | string  | required  | トラッカーサービスの API キー     |
| `accountName`     | string  | required  | プレイヤーのユーザー名または Epic ID |
| `platform`        | string  | 'epic'    | 'epic'、'psn'、'xbl'、'switch' のいずれか |
| `trackerUrl`      | string  | undefined | カスタムトラッカー API URL        |
| `limit`           | number  | 100       | 取得するマッチの最大数            |
| `includeMatches`  | boolean | false     | マッチ履歴を含める                |
| `includeSolo`     | boolean | true      | ソロモードの統計を含める          |
| `includeDuo`      | boolean | true      | デュオモードの統計を含める        |
| `includeSquad`    | boolean | true      | スクワッドモードの統計を含める    |
| `includeCreative` | boolean | false     | クリエイティブモードの統計を含める |
| `startDate`       | Date    | undefined | この日付以降のマッチに絞り込み    |
| `endDate`         | Date    | undefined | この日付までのマッチに絞り込み    |

## 例

### プレイヤーのパフォーマンスを分析

```typescript
const adapter = createFortniteAdapter(apiKey, "Ninja");

const output = await adapter.getStructuredOutput({
  includeMatches: true,
  limit: 50,
});

// Get performance metrics
console.log("K/D:", output.metadata.kd);
console.log("Win Rate:", `${(output.metadata.winRate * 100).toFixed(1)}%`);
console.log("Playstyle:", output.personalitySignals.gaming.playstyle);
```

### ソロ vs チームプレイを比較

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");

const output = await adapter.getStructuredOutput({
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
});

const teamwork = output.personalitySignals.values.teamwork;
console.log(`Teamwork Score: ${(teamwork * 100).toFixed(0)}%`);
```

## レート制限

- **毎分 60 リクエスト**（トラッカー API により異なる）
- レート制限時は指数バックオフによる自動リトライ

## 注意事項

- Epic Games はプレイヤー統計の公開 API を提供していません
- このアダプターはサードパーティのトラッカー API を使用しており、独自のレート制限がある場合があります
- マッチ履歴の利用可否はトラッカーサービスに依存します
- 一部のプラットフォーム（PSN、XBL）ではデータアクセスが制限される場合があります

## ライセンス

BUSL 1.1
