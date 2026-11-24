# IdiomarkG 시작하기 가이드

IdiomarkG(Idiomark for Gaming)를 사용해 포터블한 게이밍 아이덴티티 프로필을 만들기 위한 퀵스타트 가이드입니다.

## IdiomarkG란 무엇인가요?

IdiomarkG는 게이밍을 위해 Idiomark를 확장한 것입니다. 다음을 캡처합니다:

- **플레이 스타일(Play Style)**: 게임에 접근하는 방식 (아키타입, 경쟁, 협동, 탐험)
- **플랫폼 프레즌스(Platform Presence)**: 어디서 플레이하는지 (Steam, Xbox, PlayStation, Epic 등)
- **업적 기록(Achievement Record)**: 무엇을 이뤄냈는지 (주목할 만한 희귀 업적, 통계)
- **소셜 그래프(Social Graph)**: 누구와 함께 플레이하는지 (친구 메타데이터, 길드, 클랜)
- **스킬 프로필(Skill Profile)**: 얼마나 실력이 좋은지 (랭킹, MMR, 퍼포먼스 통계)

## 왜 IdiomarkG인가요?

게이머들은 아이덴티티 파편화에 직면해 있습니다:

1. **플랫폼 종속**: Steam 업적은 Xbox에 표시되지 않습니다
2. **성격 이식성 부재**: NPC가 플레이어의 플레이 스타일에 적응할 수 없습니다
3. **제한된 매치메이킹**: 실력 기반만 있고 성격 기반은 없습니다
4. **소셜 사일로**: 친구 목록이 각 플랫폼에 갇혀 있습니다

IdiomarkG는 플랫폼, 게임, 서비스가 사용할 수 있는 **포터블한 게이밍 아이덴티티 인프라**를 제공함으로써 이 문제들을 해결합니다.

## 빠른 시작

### 옵션 1: 프로그래매틱 사용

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

### 옵션 2: IdiomarkG 프로필 수동 생성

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

### 옵션 3: 헬퍼 함수 사용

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

## 핵심 개념

### 플레이 스타일 아키타입

| 아키타입 | 설명 | 대표적인 게임 |
|-----------|-------------|---------------|
| **Builder** | 만들고, 건설하고, 디자인함 | Minecraft, Cities: Skylines |
| **Fighter** | 경쟁적, 전투 지향 | CS2, Valorant, Street Fighter |
| **Explorer** | 발견하고, 조사함 | Zelda, Skyrim, No Man's Sky |
| **Social** | 멀티플레이, 커뮤니티 지향 | MMO, Among Us |
| **Creator** | 콘텐츠와 모드를 만듦 | Roblox, Dreams |

### 게이밍 플랫폼

| 플랫폼 | API 상태 | 이용 가능한 데이터 |
|----------|------------|----------------|
| **Steam** | 우수 | 게임, 업적, 플레이타임 |
| **Xbox** | 좋음 | 업적, 친구 |
| **PlayStation** | 비공식 | 트로피, 게임 |
| **Epic Games** | 좋음 | Fortnite 통계, 계정 |
| **Riot Games** | 공식 | LoL/Valorant 랭크, MMR |
| **Discord** | 좋음 | 연결, 활동 |

### 게임 장르

- `fps` - 1인칭 슈팅 게임
- `moba` - 멀티플레이 온라인 배틀 아레나
- `rpg` - 롤플레잉 게임
- `strategy` - RTS, 턴제 전략
- `sports` - 스포츠 시뮬레이션
- `racing` - 레이싱 게임
- `puzzle` - 퍼즐 게임
- `sandbox` - 크리에이티브/오픈월드
- `mmo` - 대규모 멀티플레이
- `battle_royale` - 배틀 로얄 게임

## 사용 사례

### 1. NPC 개인화

```typescript
const profile = await getIdiomarkGProfile(playerId)
const dialogueStyle = profile.play_style.archetype.includes('explorer')
  ? 'curious_and_helpful'
  : 'direct_and_efficient'
```

### 2. 매치메이킹 향상

```typescript
function calculateCompatibility(p1: PlayStyle, p2: PlayStyle): number {
  const archetypeMatch = p1.archetype.filter(a => p2.archetype.includes(a)).length
  const competitionDiff = Math.abs(p1.competition - p2.competition)
  return (archetypeMatch * 0.5) + ((1 - competitionDiff) * 0.5)
}
```

### 3. 소셜 디스커버리

```typescript
// Find similar gamers
const similar = gamers.filter(g => {
  const sharedArchetypes = g.play_style.archetype.filter(
    a => myProfile.play_style.archetype.includes(a)
  )
  return sharedArchetypes.length > 0
})
```

## 유효성 검사

모든 IdiomarkG 타입에는 런타임 유효성 검사를 위한 Zod 스키마가 포함되어 있습니다:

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

## 다음 단계

- [API 참조](./API_REFERENCE.md) - 전체 API 문서
- [테스팅 가이드](./TESTING.md) - IdiomarkG 통합 테스트 방법
- [PEP-4 사양](/whitepaper/peps/pep-0004) - 프로토콜 사양
