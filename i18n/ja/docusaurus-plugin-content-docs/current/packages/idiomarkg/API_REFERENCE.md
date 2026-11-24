# IdiomarkG API リファレンス

IdiomarkG（Idiomark for Gaming）の型とユーティリティに関する完全な API ドキュメントです。

## 目次

- [型](#types)
- [スキーマ](#schemas)
- [検証関数](#validation-functions)
- [ヘルパー関数](#helper-functions)
- [ノーマライザー](#normalizer)

---

## 型 {#types}

### GamingPlatform

```typescript
type GamingPlatform =
  | 'steam'
  | 'xbox'
  | 'playstation'
  | 'epic'
  | 'nintendo'
  | 'discord'
  | 'roblox'
  | 'mobile'
  | 'riot'
  | 'battlenet'
```

### GameGenre

```typescript
type GameGenre =
  | 'fps'
  | 'moba'
  | 'rpg'
  | 'strategy'
  | 'sports'
  | 'racing'
  | 'puzzle'
  | 'sandbox'
  | 'mmo'
  | 'battle_royale'
```

### PlayStyleArchetype

```typescript
type PlayStyleArchetype =
  | 'builder'
  | 'fighter'
  | 'explorer'
  | 'social'
  | 'creator'
```

### GameMode

```typescript
type GameMode =
  | 'competitive'
  | 'cooperative'
  | 'solo'
  | 'casual'
```

### SkillLevel

```typescript
type SkillLevel =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'expert'
  | 'professional'
```

### PlayStyle

ゲーマーがゲームにどう取り組むかを表します。

```typescript
interface PlayStyle {
  archetype: PlayStyleArchetype[]
  competition: number        // 0-1
  cooperation: number        // 0-1
  exploration: number        // 0-1
  preferred_modes: GameMode[]
  session: {
    avg_duration_minutes: number
    preferred_time: 'morning' | 'afternoon' | 'evening' | 'night' | 'variable'
    frequency: 'daily' | 'weekly' | 'casual'
  }
}
```

### PlatformPresence

ゲーマーがどこでプレイしているかを表します。

```typescript
interface PlatformPresence {
  linked: LinkedPlatform[]
  primary: string
  aggregate: {
    total_playtime_hours: number
    total_games_owned: number
    total_achievements: number
  }
}

interface LinkedPlatform {
  platform: GamingPlatform
  account_id: string
  display_name: string
  verified: boolean
  last_sync: string  // ISO 8601 datetime
}
```

### AchievementRecord

ゲーマーが何を達成したかを表します。

```typescript
interface AchievementRecord {
  notable: NotableAchievement[]
  stats: AchievementStats[]
  trophy_summary?: TrophySummary
}

interface NotableAchievement {
  platform: string
  game: string
  achievement_id: string
  name: string
  description: string
  rarity: number        // 0-1 (0.01 = 1% of players)
  unlocked_at: string   // ISO 8601 datetime
}

interface AchievementStats {
  platform: string
  total: number
  unlocked: number
  completion_rate: number  // 0-1
}

interface TrophySummary {
  bronze: number
  silver: number
  gold: number
  platinum: number
}
```

### SocialGraph

ゲーマーが誰と遊んでいるかを表します。

```typescript
interface SocialGraph {
  friends: FriendsMetadata[]
  affiliations: Affiliation[]
  preferences: SocialPreferences
}

interface FriendsMetadata {
  platform: string
  friend_count: number
}

interface Affiliation {
  name: string
  platform: string
  game?: string
  role: 'member' | 'officer' | 'leader'
  joined_at: string  // ISO 8601 datetime
}

interface SocialPreferences {
  play_with_friends: number     // 0-1
  open_to_group_invites: boolean
  voice_chat: 'always' | 'sometimes' | 'never'
}
```

### SkillProfile

ゲーマーがどの程度上手いかを表します。

```typescript
interface SkillProfile {
  by_genre: GenreSkill[]
  rankings: GameRanking[]
  performance: PerformanceStats
}

interface GenreSkill {
  genre: GameGenre[]
  estimated_mmr?: number
  skill_level: SkillLevel
  hours_played: number
}

interface GameRanking {
  platform: string
  game: string
  rank?: string
  tier?: string
  percentile?: number  // 0-100
}

interface PerformanceStats {
  total_matches: number
  win_rate: number     // 0-1
  kda_ratio?: number
}
```

### IdiomarkGGaming

結合されたゲームデータです。

```typescript
interface IdiomarkGGaming {
  play_style: PlayStyle
  platforms: PlatformPresence
  achievements: AchievementRecord
  social: SocialGraph
  skill_profile: SkillProfile
}
```

### IdiomarkGExtension

バージョン付きの拡張ラッパーです。

```typescript
interface IdiomarkGExtension {
  version: '1.0.0'
  gaming: IdiomarkGGaming
}
```

### IdiomarkGFile

IdiomarkG ファイルの完全な構造です。

```typescript
interface IdiomarkGFile {
  idiomark: '1.0.0'
  personality: Record<string, unknown>
  extensions: {
    idiomarkg: IdiomarkGExtension
  }
}
```

---

## スキーマ {#schemas}

すべての型に対応する Zod スキーマが用意されており、検証に使用できます。

| 型 | スキーマ |
|------|--------|
| `GamingPlatform` | `GamingPlatformSchema` |
| `GameGenre` | `GameGenreSchema` |
| `PlayStyle` | `PlayStyleSchema` |
| `PlatformPresence` | `PlatformPresenceSchema` |
| `AchievementRecord` | `AchievementRecordSchema` |
| `SocialGraph` | `SocialGraphSchema` |
| `SkillProfile` | `SkillProfileSchema` |
| `IdiomarkGGaming` | `IdiomarkGGamingSchema` |
| `IdiomarkGExtension` | `IdiomarkGExtensionSchema` |
| `IdiomarkGFile` | `IdiomarkGFileSchema` |

### ValidationResult

```typescript
interface ValidationResult {
  valid: boolean
  errors?: Record<string, string>
}
```

---

## 検証関数 {#validation-functions}

### validatePlayStyle

PlayStyle オブジェクトを検証します。

```typescript
function validatePlayStyle(data: unknown): ValidationResult
```

**例:**
```typescript
const result = validatePlayStyle({
  archetype: ['fighter'],
  competition: 0.8,
  cooperation: 0.3,
  exploration: 0.2,
  preferred_modes: ['competitive'],
  session: {
    avg_duration_minutes: 120,
    preferred_time: 'evening',
    frequency: 'daily'
  }
})
// { valid: true }
```

### validatePlatformPresence

PlatformPresence オブジェクトを検証します。

```typescript
function validatePlatformPresence(data: unknown): ValidationResult
```

### validateAchievementRecord

AchievementRecord オブジェクトを検証します。

```typescript
function validateAchievementRecord(data: unknown): ValidationResult
```

### validateSocialGraph

SocialGraph オブジェクトを検証します。

```typescript
function validateSocialGraph(data: unknown): ValidationResult
```

### validateSkillProfile

SkillProfile オブジェクトを検証します。

```typescript
function validateSkillProfile(data: unknown): ValidationResult
```

### validateIdiomarkGFile

完全な IdiomarkGFile を検証します。

```typescript
function validateIdiomarkGFile(data: unknown): ValidationResult
```

---

## ヘルパー関数 {#helper-functions}

### createEmptyPlayStyle

妥当なデフォルト値を持つ PlayStyle を作成します。

```typescript
function createEmptyPlayStyle(): PlayStyle
```

**戻り値:**
```typescript
{
  archetype: [],
  competition: 0.5,
  cooperation: 0.5,
  exploration: 0.5,
  preferred_modes: [],
  session: {
    avg_duration_minutes: 60,
    preferred_time: 'variable',
    frequency: 'casual'
  }
}
```

### createEmptyPlatformPresence

空の PlatformPresence を作成します。

```typescript
function createEmptyPlatformPresence(): PlatformPresence
```

### createEmptyAchievementRecord

空の AchievementRecord を作成します。

```typescript
function createEmptyAchievementRecord(): AchievementRecord
```

### createEmptySocialGraph

空の SocialGraph を作成します。

```typescript
function createEmptySocialGraph(): SocialGraph
```

### createEmptySkillProfile

空の SkillProfile を作成します。

```typescript
function createEmptySkillProfile(): SkillProfile
```

### mmrToSkillLevel

MMR（マッチメイキングレーティング）をスキルレベルに変換します。

```typescript
function mmrToSkillLevel(mmr: number): SkillLevel
```

**閾値:**
| MMR 範囲 | スキルレベル |
|-----------|-------------|
| 0-999 | `beginner` |
| 1000-1999 | `intermediate` |
| 2000-2999 | `advanced` |
| 3000-3999 | `expert` |
| 4000+ | `professional` |

**例:**
```typescript
mmrToSkillLevel(500)  // 'beginner'
mmrToSkillLevel(1500) // 'intermediate'
mmrToSkillLevel(2500) // 'advanced'
mmrToSkillLevel(3500) // 'expert'
mmrToSkillLevel(4500) // 'professional'
```

### calculateWinRate

勝敗数から勝率を計算します。

```typescript
function calculateWinRate(wins: number, losses: number): number
```

**戻り値:** 0-1 の小数で表した勝率

**例:**
```typescript
calculateWinRate(60, 40) // 0.6 (60% win rate)
calculateWinRate(50, 50) // 0.5 (50% win rate)
calculateWinRate(0, 0)   // 0 (no games played)
```

---

## ノーマライザー {#normalizer}

### IdiomarkGNormalizer

生のプラットフォームデータを統一された IdiomarkG スキーマに変換します。

```typescript
import { IdiomarkGNormalizer, idiomarkgNormalizer } from '@idiomark/core'

// Use singleton
const gaming = idiomarkgNormalizer.normalize(aggregatedData)

// Or create instance
const normalizer = new IdiomarkGNormalizer()
```

#### RawPlatformData

単一プラットフォームの入力データ構造です。

```typescript
interface RawPlatformData {
  platform: GamingPlatform
  account_id: string
  display_name: string
  verified: boolean

  // Optional: Games library
  games?: {
    app_id: string
    name: string
    playtime_minutes: number
    genres?: string[]
  }[]

  // Optional: Achievements
  achievements?: {
    app_id: string
    achievement_id: string
    name: string
    description?: string
    rarity?: number
    unlocked_at?: string
  }[]

  // Optional: Stats
  stats?: {
    total_achievements: number
    total_games: number
    total_playtime_minutes: number
    trophy_counts?: {
      bronze: number
      silver: number
      gold: number
      platinum: number
    }
  }

  // Optional: Friends metadata
  friends?: {
    count: number
  }

  // Optional: Competitive rankings
  rankings?: {
    game: string
    rank?: string
    tier?: string
    mmr?: number
    percentile?: number
  }[]

  // Optional: Performance stats
  performance?: {
    wins?: number
    losses?: number
    kills?: number
    deaths?: number
    assists?: number
  }
}
```

#### AggregatedPlatformData

複数のプラットフォームデータソースのコンテナです。

```typescript
interface AggregatedPlatformData {
  platforms: RawPlatformData[]
}
```

#### メソッド

##### normalize()

集約データを IdiomarkGGaming に変換します。

```typescript
normalize(aggregated: AggregatedPlatformData): IdiomarkGGaming
```

**例:**
```typescript
const gaming = normalizer.normalize({
  platforms: [
    {
      platform: 'steam',
      account_id: '76561198000000000',
      display_name: 'ProGamer',
      verified: true,
      games: [
        { app_id: '730', name: 'CS2', playtime_minutes: 5000, genres: ['fps'] }
      ]
    }
  ]
})

// gaming.play_style.archetype => ['fighter']
// gaming.play_style.competition => 0.9+
```

##### createIdiomarkGFile()

集約データから完全な IdiomarkGFile を作成します。

```typescript
createIdiomarkGFile(
  aggregated: AggregatedPlatformData,
  personality?: Record<string, unknown>
): IdiomarkGFile
```

**例:**
```typescript
const file = normalizer.createIdiomarkGFile(
  { platforms: [steamData, riotData] },
  { voice: { tone: 'casual' } }
)

// file.idiomark => '1.0.0'
// file.extensions.idiomarkg.version => '1.0.0'
// file.extensions.idiomarkg.gaming => { ... }
```

---

## インポート

```typescript
// Import everything
import * as IdiomarkG from '@idiomark/core'

// Import specific types
import type {
  PlayStyle,
  PlatformPresence,
  IdiomarkGFile
} from '@idiomark/core'

// Import schemas
import {
  PlayStyleSchema,
  IdiomarkGFileSchema
} from '@idiomark/core'

// Import validation functions
import {
  validatePlayStyle,
  validateIdiomarkGFile
} from '@idiomark/core'

// Import helpers
import {
  createEmptyPlayStyle,
  mmrToSkillLevel,
  calculateWinRate
} from '@idiomark/core'

// Import normalizer
import {
  IdiomarkGNormalizer,
  idiomarkgNormalizer,
  type RawPlatformData,
  type AggregatedPlatformData
} from '@idiomark/core'
```
