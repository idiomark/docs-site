# IdiomarkG - Idiomark for Gaming

Idiomark를 위한 포터블 게이밍 아이덴티티 인프라입니다.

## 개요

IdiomarkG(PEP-4)는 포터블하고 크로스 플랫폼인 게이밍 아이덴티티를 만들기 위해 게이밍 전용 타입으로 Idiomark를 확장합니다. 다음을 가능하게 합니다:

- **크로스 플랫폼 아이덴티티** - Steam, Xbox, PlayStation, Epic 등에 걸친 통합 프로필
- **NPC 개인화** - 플레이어 성격에 맞춰 적응하는 게임
- **더 나은 매치메이킹** - 성격 + 실력 기반 매칭
- **소셜 디스커버리** - 취향이 비슷한 게이머들이 서로를 찾는 것

## 문서

| 문서 | 설명 |
|----------|-------------|
| [시작하기](./GETTING_STARTED.md) | 퀵스타트 가이드와 예제 |
| [API 참조](./API_REFERENCE.md) | 완전한 API 문서 |
| [테스팅 가이드](./TESTING.md) | IdiomarkG 통합 테스트 방법 |
| [PEP-4 사양](/whitepaper/peps/pep-0004) | 프로토콜 사양 |

## 간단한 예제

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

## 핵심 타입

| 타입 | 설명 |
|------|-------------|
| `PlayStyle` | 게임에 접근하는 방식 (아키타입, 경쟁, 협동) |
| `PlatformPresence` | 어디서 플레이하는지 (Steam, Xbox, PS, Epic 등) |
| `AchievementRecord` | 무엇을 이뤄냈는지 (주목할 만한 업적, 통계) |
| `SocialGraph` | 누구와 함께 플레이하는지 (친구, 길드, 클랜) |
| `SkillProfile` | 얼마나 실력이 좋은지 (랭킹, MMR, 퍼포먼스) |

## 아키텍처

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

## 지원 플랫폼

| 플랫폼 | API 상태 | 우선순위 |
|----------|------------|----------|
| Steam | 우수 | P0 |
| Xbox | 좋음 | P0 |
| PlayStation | 비공식 | P0 |
| Epic Games | 좋음 | P0 |
| Riot Games | 공식 | P0 |
| Discord | 좋음 | P1 |
| Nintendo | 미흡 | P1 |
| Roblox | 제한적 | P2 |

## 관련 자료

- Idiomark Core - 핵심 프로토콜 구현
- [PEP 시스템](/whitepaper/peps) - 프로토콜 확장 제안
- [게이밍 아이덴티티 블로그](/blog/2025/01/22/why-gaming-identity-is-the-killer-feature) - 게이밍 아이덴티티가 중요한 이유

## 라이선스

BUSL 1.1
