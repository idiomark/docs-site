# IdiomarkG API 参考

IdiomarkG（面向游戏玩家的 Idiomark）类型与工具函数的完整 API 文档。

## 目录

- [类型](#types)
- [Schemas](#schemas)
- [校验函数](#validation-functions)
- [辅助函数](#helper-functions)
- [Normalizer](#normalizer)

---

## 类型 {#types}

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

玩家对待游戏的方式。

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

玩家在哪些平台游戏。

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

玩家取得过哪些成就。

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

玩家和谁一起游戏。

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

玩家的水平如何。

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

汇总的游戏数据。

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

带版本号的扩展包装结构。

```typescript
interface IdiomarkGExtension {
  version: '1.0.0'
  gaming: IdiomarkGGaming
}
```

### IdiomarkGFile

完整的 IdiomarkG 文件结构。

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

## Schemas {#schemas}

所有类型都有对应的 Zod schema 用于校验：

| 类型 | Schema |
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

## 校验函数 {#validation-functions}

### validatePlayStyle

校验 PlayStyle 对象。

```typescript
function validatePlayStyle(data: unknown): ValidationResult
```

**示例：**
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

校验 PlatformPresence 对象。

```typescript
function validatePlatformPresence(data: unknown): ValidationResult
```

### validateAchievementRecord

校验 AchievementRecord 对象。

```typescript
function validateAchievementRecord(data: unknown): ValidationResult
```

### validateSocialGraph

校验 SocialGraph 对象。

```typescript
function validateSocialGraph(data: unknown): ValidationResult
```

### validateSkillProfile

校验 SkillProfile 对象。

```typescript
function validateSkillProfile(data: unknown): ValidationResult
```

### validateIdiomarkGFile

校验完整的 IdiomarkGFile。

```typescript
function validateIdiomarkGFile(data: unknown): ValidationResult
```

---

## 辅助函数 {#helper-functions}

### createEmptyPlayStyle

创建带合理默认值的 PlayStyle。

```typescript
function createEmptyPlayStyle(): PlayStyle
```

**返回：**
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

创建空的 PlatformPresence。

```typescript
function createEmptyPlatformPresence(): PlatformPresence
```

### createEmptyAchievementRecord

创建空的 AchievementRecord。

```typescript
function createEmptyAchievementRecord(): AchievementRecord
```

### createEmptySocialGraph

创建空的 SocialGraph。

```typescript
function createEmptySocialGraph(): SocialGraph
```

### createEmptySkillProfile

创建空的 SkillProfile。

```typescript
function createEmptySkillProfile(): SkillProfile
```

### mmrToSkillLevel

将 MMR（Matchmaking Rating，匹配评级）转换为技能等级。

```typescript
function mmrToSkillLevel(mmr: number): SkillLevel
```

**阈值：**
| MMR 范围 | 技能等级 |
|-----------|-------------|
| 0-999 | `beginner` |
| 1000-1999 | `intermediate` |
| 2000-2999 | `advanced` |
| 3000-3999 | `expert` |
| 4000+ | `professional` |

**示例：**
```typescript
mmrToSkillLevel(500)  // 'beginner'
mmrToSkillLevel(1500) // 'intermediate'
mmrToSkillLevel(2500) // 'advanced'
mmrToSkillLevel(3500) // 'expert'
mmrToSkillLevel(4500) // 'professional'
```

### calculateWinRate

根据胜场和负场计算胜率。

```typescript
function calculateWinRate(wins: number, losses: number): number
```

**返回：** 胜率，0-1 之间的小数

**示例：**
```typescript
calculateWinRate(60, 40) // 0.6 (60% win rate)
calculateWinRate(50, 50) // 0.5 (50% win rate)
calculateWinRate(0, 0)   // 0 (no games played)
```

---

## Normalizer {#normalizer}

### IdiomarkGNormalizer

将各平台的原始数据转换为统一的 IdiomarkG schema。

```typescript
import { IdiomarkGNormalizer, idiomarkgNormalizer } from '@idiomark/core'

// Use singleton
const gaming = idiomarkgNormalizer.normalize(aggregatedData)

// Or create instance
const normalizer = new IdiomarkGNormalizer()
```

#### RawPlatformData

单个平台的输入数据结构。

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

承载多个平台数据源的容器。

```typescript
interface AggregatedPlatformData {
  platforms: RawPlatformData[]
}
```

#### 方法

##### normalize()

将聚合数据转换为 IdiomarkGGaming。

```typescript
normalize(aggregated: AggregatedPlatformData): IdiomarkGGaming
```

**示例：**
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

从聚合数据创建完整的 IdiomarkGFile。

```typescript
createIdiomarkGFile(
  aggregated: AggregatedPlatformData,
  personality?: Record<string, unknown>
): IdiomarkGFile
```

**示例：**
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

## 导入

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
