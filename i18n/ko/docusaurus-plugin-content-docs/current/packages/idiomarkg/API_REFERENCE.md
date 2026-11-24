# IdiomarkG API 참조

IdiomarkG(Idiomark for Gaming) 타입 및 유틸리티의 완전한 API 문서입니다.

## 목차

- [타입](#types)
- [스키마](#schemas)
- [유효성 검사 함수](#validation-functions)
- [헬퍼 함수](#helper-functions)
- [노멀라이저](#normalizer)

---

## 타입 {#types}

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

게이머가 게임에 접근하는 방식입니다.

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

게이머가 어디서 플레이하는지 나타냅니다.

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

게이머가 이뤄낸 것들입니다.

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
  rarity: number        // 0-1 (0.01 = 플레이어의 1%)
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

게이머가 누구와 함께 플레이하는지 나타냅니다.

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

게이머의 실력 수준입니다.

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

결합된 게이밍 데이터입니다.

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

버전이 관리되는 익스텐션 래퍼입니다.

```typescript
interface IdiomarkGExtension {
  version: '1.0.0'
  gaming: IdiomarkGGaming
}
```

### IdiomarkGFile

완전한 IdiomarkG 파일 구조입니다.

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

## 스키마 {#schemas}

모든 타입에는 유효성 검사를 위한 Zod 스키마가 대응됩니다:

| 타입 | 스키마 |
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

## 유효성 검사 함수 {#validation-functions}

### validatePlayStyle

PlayStyle 객체의 유효성을 검사합니다.

```typescript
function validatePlayStyle(data: unknown): ValidationResult
```

**예제:**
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

PlatformPresence 객체의 유효성을 검사합니다.

```typescript
function validatePlatformPresence(data: unknown): ValidationResult
```

### validateAchievementRecord

AchievementRecord 객체의 유효성을 검사합니다.

```typescript
function validateAchievementRecord(data: unknown): ValidationResult
```

### validateSocialGraph

SocialGraph 객체의 유효성을 검사합니다.

```typescript
function validateSocialGraph(data: unknown): ValidationResult
```

### validateSkillProfile

SkillProfile 객체의 유효성을 검사합니다.

```typescript
function validateSkillProfile(data: unknown): ValidationResult
```

### validateIdiomarkGFile

완전한 IdiomarkGFile의 유효성을 검사합니다.

```typescript
function validateIdiomarkGFile(data: unknown): ValidationResult
```

---

## 헬퍼 함수 {#helper-functions}

### createEmptyPlayStyle

합리적인 기본값을 가진 PlayStyle을 생성합니다.

```typescript
function createEmptyPlayStyle(): PlayStyle
```

**반환값:**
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

빈 PlatformPresence를 생성합니다.

```typescript
function createEmptyPlatformPresence(): PlatformPresence
```

### createEmptyAchievementRecord

빈 AchievementRecord를 생성합니다.

```typescript
function createEmptyAchievementRecord(): AchievementRecord
```

### createEmptySocialGraph

빈 SocialGraph를 생성합니다.

```typescript
function createEmptySocialGraph(): SocialGraph
```

### createEmptySkillProfile

빈 SkillProfile을 생성합니다.

```typescript
function createEmptySkillProfile(): SkillProfile
```

### mmrToSkillLevel

MMR(매치메이킹 레이팅)을 스킬 레벨로 변환합니다.

```typescript
function mmrToSkillLevel(mmr: number): SkillLevel
```

**임계값:**
| MMR 범위 | 스킬 레벨 |
|-----------|-------------|
| 0-999 | `beginner` |
| 1000-1999 | `intermediate` |
| 2000-2999 | `advanced` |
| 3000-3999 | `expert` |
| 4000+ | `professional` |

**예제:**
```typescript
mmrToSkillLevel(500)  // 'beginner'
mmrToSkillLevel(1500) // 'intermediate'
mmrToSkillLevel(2500) // 'advanced'
mmrToSkillLevel(3500) // 'expert'
mmrToSkillLevel(4500) // 'professional'
```

### calculateWinRate

승수와 패수로부터 승률을 계산합니다.

```typescript
function calculateWinRate(wins: number, losses: number): number
```

**반환값:** 0-1 소수로 표현된 승률

**예제:**
```typescript
calculateWinRate(60, 40) // 0.6 (60% win rate)
calculateWinRate(50, 50) // 0.5 (50% win rate)
calculateWinRate(0, 0)   // 0 (no games played)
```

---

## 노멀라이저 {#normalizer}

### IdiomarkGNormalizer

raw 플랫폼 데이터를 통합된 IdiomarkG 스키마로 변환합니다.

```typescript
import { IdiomarkGNormalizer, idiomarkgNormalizer } from '@idiomark/core'

// Use singleton
const gaming = idiomarkgNormalizer.normalize(aggregatedData)

// Or create instance
const normalizer = new IdiomarkGNormalizer()
```

#### RawPlatformData

단일 플랫폼의 입력 데이터 구조입니다.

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

여러 플랫폼 데이터 소스를 담는 컨테이너입니다.

```typescript
interface AggregatedPlatformData {
  platforms: RawPlatformData[]
}
```

#### 메서드

##### normalize()

집계된 데이터를 IdiomarkGGaming으로 변환합니다.

```typescript
normalize(aggregated: AggregatedPlatformData): IdiomarkGGaming
```

**예제:**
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

집계된 데이터로부터 완전한 IdiomarkGFile을 생성합니다.

```typescript
createIdiomarkGFile(
  aggregated: AggregatedPlatformData,
  personality?: Record<string, unknown>
): IdiomarkGFile
```

**예제:**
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

## 임포트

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
