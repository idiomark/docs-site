# IdiomarkG - Idiomark for Gaming

Idiomark 向けのポータブルなゲームアイデンティティインフラです。

## 概要

IdiomarkG（PEP-4）は、ポータブルでクロスプラットフォームなゲームアイデンティティを作成するためのゲーム固有の型で Idiomark を拡張したものです。次のことを可能にします。

- **クロスプラットフォーム ID** - Steam、Xbox、PlayStation、Epic などにまたがる統一プロファイル
- **NPC パーソナライズ** - プレイヤーの性格に適応するゲーム
- **より良いマッチメイキング** - 性格 + スキルに基づくマッチング
- **ソーシャルディスカバリー** - 価値観の近いゲーマー同士の出会い

## ドキュメント

| ドキュメント | 説明 |
|----------|-------------|
| [スタートガイド](./GETTING_STARTED.md) | クイックスタートガイドと例 |
| [API リファレンス](./API_REFERENCE.md) | 完全な API ドキュメント |
| [テストガイド](./TESTING.md) | IdiomarkG 統合のテスト方法 |
| [PEP-4 仕様](/whitepaper/peps/pep-0004) | プロトコル仕様 |

## クイック例

```typescript
import { IdiomarkGNormalizer, validateIdiomarkGFile } from '@idiomark/core'

const normalizer = new IdiomarkGNormalizer()

// Normalize raw gaming data
const profile = normalizer.normalize({
  platforms: [
    {
      platform: 'steam',
      account_id: '76561198000000000',
      display_name: 'ProGamer123',
      verified: true,
      games: [
        { app_id: '730', name: 'Counter-Strike 2', playtime_minutes: 5000, genres: ['fps'] }
      ]
    }
  ]
})

// Result includes inferred play style
console.log(profile.play_style.archetype) // ['fighter']
console.log(profile.play_style.competition) // 0.85+
```

## コアタイプ

| 型 | 説明 |
|------|-------------|
| `PlayStyle` | ゲームへの取り組み方（アーキタイプ、競争、協力） |
| `PlatformPresence` | どこでプレイしているか（Steam、Xbox、PS、Epic など） |
| `AchievementRecord` | 何を達成したか（注目の実績、統計） |
| `SocialGraph` | 誰と遊んでいるか（フレンド、ギルド、クラン） |
| `SkillProfile` | どの程度上手いか（ランク、MMR、パフォーマンス） |

## アーキテクチャ

```
Raw Platform Data (Steam, Xbox, Riot, etc.)
         ↓
    IdiomarkG Normalizer
         ↓
   IdiomarkG Gaming Profile
         ↓
    Consumer Apps
  (NPCs, Matchmaking, Social)
```

## 対応プラットフォーム

| プラットフォーム | API 状態 | 優先度 |
|----------|------------|----------|
| Steam | Excellent | P0 |
| Xbox | Good | P0 |
| PlayStation | Unofficial | P0 |
| Epic Games | Good | P0 |
| Riot Games | Official | P0 |
| Discord | Good | P1 |
| Nintendo | Poor | P1 |
| Roblox | Limited | P2 |

## 関連情報

- Idiomark Core - コアプロトコルの実装
- [PEP システム](/whitepaper/peps) - Protocol Extension Proposals
- [ゲームアイデンティティブログ](/blog/2025/01/22/why-gaming-identity-is-the-killer-feature) - なぜゲームアイデンティティが重要なのか

## ライセンス

BUSL 1.1
