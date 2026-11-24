# IdiomarkG スタートガイド

IdiomarkG（Idiomark for Gaming）を使ってポータブルなゲームアイデンティティプロファイルを作成するためのクイックスタートガイドです。

## IdiomarkG とは？

IdiomarkG は Idiomark をゲーム向けに特化して拡張したものです。以下を取得します。

- **プレイスタイル（Play Style）**: ゲームへの取り組み方（アーキタイプ、競争、協力、探索）
- **プラットフォームプレゼンス（Platform Presence）**: どこでプレイしているか（Steam、Xbox、PlayStation、Epic など）
- **実績記録（Achievement Record）**: 何を達成したか（注目のレア実績、統計）
- **ソーシャルグラフ（Social Graph）**: 誰と遊んでいるか（フレンド情報、ギルド、クラン）
- **スキルプロファイル（Skill Profile）**: どの程度上手いか（ランク、MMR、パフォーマンス統計）

## なぜ IdiomarkG なのか？

ゲーマーはアイデンティティの分断に直面しています。

1. **プラットフォームのロックイン**: Steam の実績は Xbox には表示されない
2. **パーソナリティの移植性の欠如**: NPC があなたのプレイスタイルに適応できない
3. **限られたマッチメイキング**: スキルベースのみで、性格ベースではない
4. **ソーシャルのサイロ**: フレンドリストが各プラットフォームに閉じ込められている

IdiomarkG は、プラットフォーム、ゲーム、サービスが利用できる **ポータブルなゲームアイデンティティインフラ** を提供することで、これらを解決します。

## クイックスタート

### 方法 1: プログラムから利用

```typescript
import {
  IdiomarkGNormalizer,
  createEmptyPlayStyle,
  validateIdiomarkGFile
} from '@idiomark/core'

// Create normalizer instance
const normalizer = new IdiomarkGNormalizer()

// Normalize raw platform data
const gamingProfile = normalizer.normalize({
  platforms: [
    {
      platform: 'steam',
      account_id: '76561198000000000',
      display_name: 'ProGamer123',
      verified: true,
      games: [
        { app_id: '730', name: 'Counter-Strike 2', playtime_minutes: 5000, genres: ['fps'] },
        { app_id: '1172470', name: 'Apex Legends', playtime_minutes: 3000, genres: ['battle_royale'] }
      ],
      stats: {
        total_achievements: 150,
        total_games: 25,
        total_playtime_minutes: 15000
      }
    }
  ]
})

console.log(gamingProfile.play_style.archetype) // ['fighter']
console.log(gamingProfile.play_style.competition) // 0.85+ (high competition)
```

### 方法 2: IdiomarkG プロファイルを手動で作成

```typescript
import {
  createEmptyPlayStyle,
  createEmptyPlatformPresence,
  createEmptyAchievementRecord,
  createEmptySocialGraph,
  createEmptySkillProfile,
  validateIdiomarkGFile
} from '@idiomark/core'

// Build profile piece by piece
const playStyle = {
  ...createEmptyPlayStyle(),
  archetype: ['explorer', 'social'],
  competition: 0.3,
  cooperation: 0.8,
  exploration: 0.9
}

const profile = {
  idiomark: '1.0.0',
  personality: {},
  extensions: {
    idiomarkg: {
      version: '1.0.0',
      gaming: {
        play_style: playStyle,
        platforms: createEmptyPlatformPresence(),
        achievements: createEmptyAchievementRecord(),
        social: createEmptySocialGraph(),
        skill_profile: createEmptySkillProfile()
      }
    }
  }
}

// Validate
const result = validateIdiomarkGFile(profile)
if (result.valid) {
  console.log('Valid IdiomarkG profile!')
}
```

### 方法 3: ヘルパー関数を利用

```typescript
import {
  mmrToSkillLevel,
  calculateWinRate
} from '@idiomark/core'

// Convert MMR to skill level
const skill = mmrToSkillLevel(2500) // 'advanced'

// Calculate win rate
const winRate = calculateWinRate(60, 40) // 0.6 (60%)
```

## コア概念

### プレイスタイルのアーキタイプ

| アーキタイプ | 説明 | 典型的なゲーム |
|-----------|-------------|---------------|
| **Builder** | 作る、建てる、設計する | Minecraft、Cities: Skylines |
| **Fighter** | 競争的、戦闘重視 | CS2、Valorant、Street Fighter |
| **Explorer** | 探検する、調査する | Zelda、Skyrim、No Man's Sky |
| **Social** | マルチプレイ、コミュニティ主導 | MMO、Among Us |
| **Creator** | コンテンツや Mod を作る | Roblox、Dreams |

### ゲームプラットフォーム

| プラットフォーム | API 状態 | 取得できるデータ |
|----------|------------|----------------|
| **Steam** | Excellent | ゲーム、実績、プレイ時間 |
| **Xbox** | Good | 実績、フレンド |
| **PlayStation** | Unofficial | トロフィー、ゲーム |
| **Epic Games** | Good | Fortnite の統計、アカウント |
| **Riot Games** | Official | LoL/Valorant のランク、MMR |
| **Discord** | Good | 接続、アクティビティ |

### ゲームジャンル

- `fps` - 一人称シューター
- `moba` - マルチプレイヤーオンラインバトルアリーナ
- `rpg` - ロールプレイングゲーム
- `strategy` - RTS、ターン制ストラテジー
- `sports` - スポーツシミュレーション
- `racing` - レーシングゲーム
- `puzzle` - パズルゲーム
- `sandbox` - クリエイティブ/オープンワールド
- `mmo` - 大規模マルチプレイヤーオンライン
- `battle_royale` - バトルロイヤルゲーム

## ユースケース

### 1. NPC パーソナライズ

```typescript
const profile = await getIdiomarkGProfile(playerId)
const dialogueStyle = profile.play_style.archetype.includes('explorer')
  ? 'curious_and_helpful'
  : 'direct_and_efficient'
```

### 2. マッチメイキングの強化

```typescript
function calculateCompatibility(p1: PlayStyle, p2: PlayStyle): number {
  const archetypeMatch = p1.archetype.filter(a => p2.archetype.includes(a)).length
  const competitionDiff = Math.abs(p1.competition - p2.competition)
  return (archetypeMatch * 0.5) + ((1 - competitionDiff) * 0.5)
}
```

### 3. ソーシャルディスカバリー

```typescript
// Find similar gamers
const similar = gamers.filter(g => {
  const sharedArchetypes = g.play_style.archetype.filter(
    a => myProfile.play_style.archetype.includes(a)
  )
  return sharedArchetypes.length > 0
})
```

## 検証

すべての IdiomarkG 型には、ランタイム検証のための Zod スキーマが含まれています。

```typescript
import { validatePlayStyle, validateSkillProfile } from '@idiomark/core'

const result = validatePlayStyle({
  archetype: ['invalid'], // Will fail
  competition: 0.5,
  cooperation: 0.5,
  exploration: 0.5,
  preferred_modes: [],
  session: {
    avg_duration_minutes: 60,
    preferred_time: 'evening',
    frequency: 'daily'
  }
})

if (!result.valid) {
  console.log('Errors:', result.errors)
  // { "archetype.0": "Invalid enum value..." }
}
```

## 次のステップ

- [API リファレンス](./API_REFERENCE.md) - 完全な API ドキュメント
- [テストガイド](./TESTING.md) - IdiomarkG 統合のテスト方法
- [PEP-4 仕様](/whitepaper/peps/pep-0004) - プロトコル仕様
