# 게이밍 어댑터 프레임워크

게이밍 플랫폼과 게임에서 성격 데이터를 추출하기 위한 Idiomark 어댑터입니다.

## 개요 {#overview}

게이밍 프레임워크는 여러 플랫폼에서 플레이어 행동, 커뮤니케이션 패턴, 게이밍 취향을 분석하기 위한 어댑터를 제공합니다:

| 플랫폼 | 카테고리 | 데이터 소스 | 상태 |
|----------|----------|---------------|--------|
| [Minecraft](./adapters/minecraft.md) | 샌드박스 | 서버 로그, 채팅, 통계 | ✅ 안정 |
| [Roblox](./adapters/roblox.md) | MMO | 사용자 프로필, 게임, 친구 | ✅ 안정 |
| [VRChat](./adapters/vrchat.md) | VR/소셜 | 프로필, 월드, 채팅 | ✅ 안정 |
| [Fortnite](./adapters/fortnite.md) | 배틀 로얄 | 플레이어 통계, 매치 기록 | ✅ 안정 |

## 추출되는 성격 신호

모든 게이밍 어댑터는 일관된 성격 신호를 추출합니다:

### 게이밍 스타일 분석

| 스타일 | 설명 | 플랫폼 |
|--------|-------------|------------|
| **Builder** | 창의적인 건설, 디자인 지향 | Minecraft, Roblox |
| **Fighter** | 전투 지향, 경쟁적 | Fortnite, Minecraft (PvP) |
| **Explorer** | 탐험, 모험 지향 | Minecraft, VRChat |
| **Social** | 멀티플레이, 커뮤니티 중심 | Roblox, VRChat, Minecraft |
| **Creator** | 콘텐츠 제작, 아바타, 월드 | Roblox, VRChat, Minecraft |

### 가치관 차원

| 가치관 | 지표 | 용도 |
|-------|-----------|----------|
| **협동(Cooperation)** | 타인 돕기, 팀워크, 공유 | 멀티플레이 게이밍 행동 |
| **창의성(Creativity)** | 건설, 디자인, 커스터마이징 | 아바타 선택, 월드 생성 |
| **리더십(Leadership)** | 타인 인도, 조직화 | 파티 이끌기, 이벤트 주최 |
| **탐험(Exploration)** | 탐험, 다양성 | 새 게임, 월드 다양성 |
| **경쟁심(Competitiveness)** | 승률, K/D 비율 | 성과 중심 플레이 |
| **전략적 사고(Strategic Thinking)** | 계획, 전술 | 높은 순위 일관성 |

### 커뮤니케이션 분석

- **자주 쓰는 표현** - 반복되는 표현과 용어
- **이모지 사용** - 이모지 취향과 빈도
- **은어 감지** - 게임 전용 용어 (예: "oof", "gg", "EZ")
- **메시지 패턴** - 대화 시작 비율, 응답 시간, 평균 길이

### 관심사 프로파일링

- **즐겨 하는 게임/모드** - 가장 많이 플레이한 콘텐츠
- **플랫폼 취향** - 장르와 유형 선호
- **소셜 연결** - 친구, 그룹, 커뮤니티
- **크리에이터 관심사** - 팔로우하는 개발자, 크리에이터

## 설치

```bash
# Install all gaming adapters
npm install @idiomark/adapter-minecraft @idiomark/adapter-roblox @idiomark/adapter-vrchat @idiomark/adapter-fortnite

# Or install individually
npm install @idiomark/adapter-minecraft
```

## 사용 예시

### 멀티 플랫폼 분석

```typescript
import { createMinecraftAdapter } from '@idiomark/adapter-minecraft'
import { createRobloxAdapter } from '@idiomark/adapter-roblox'
import { createVRChatAdapter } from '@idiomark/adapter-vrchat'
import { createFortniteAdapter } from '@idiomark/adapter-fortnite'

// Extract from multiple gaming platforms
const minecraftAdapter = createMinecraftAdapter('./logs/latest.log')
const robloxAdapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)
const vrchatAdapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)
const fortniteAdapter = createFortniteAdapter(apiKey, 'player_username')

const [minecraftData, robloxData, vrchatData, fortniteData] = await Promise.all([
  minecraftAdapter.getStructuredOutput({ limit: 500 }),
  robloxAdapter.getStructuredOutput({ includeGames: true }),
  vrchatAdapter.getStructuredOutput({ includeWorlds: true }),
  fortniteAdapter.getStructuredOutput({ includeMatches: true })
])

// Combine for comprehensive gaming personality profile
const allContent = [
  ...minecraftData.rawContent,
  ...robloxData.rawContent,
  ...vrchatData.rawContent,
  ...fortniteData.rawContent
]
```

### CLI 사용

```bash
# Minecraft - Extract from server logs
idiomark extract --minecraft --log-path ./logs/latest.log -o minecraft-idiomark.json

# Roblox - Extract user profile
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o roblox-idiomark.json

# VRChat - Extract profile and worlds
idiomark extract --vrchat --auth-token xxx --include-worlds -o vrchat-idiomark.json

# Fortnite - Extract player stats
idiomark extract --fortnite --api-key xxx --account-name player -o fortnite-idiomark.json
```

## 플랫폼별 참고 사항

### Minecraft
- **데이터 소스**: 서버 로그 파일 (로컬)
- **인증**: 파일 경로 접근
- **속도 제한**: 없음 (로컬 파일 파싱)
- **고유 신호**: 플레이 스타일(builder, fighter, explorer), 협동, 창의성, PvP 성향

### Roblox
- **데이터 소스**: Roblox Web API
- **인증**: `.ROBLOSECURITY` 쿠키
- **속도 제한**: 분당 60회 요청
- **고유 신호**: 게임 장르 취향, 소셜 vs 솔로, 아바타 관심사

### VRChat
- **데이터 소스**: VRChat API
- **인증**: 인증 토큰
- **속도 제한**: 분당 100회 요청
- **고유 신호**: 월드 다양성, 아바타 커스터마이징, 소셜 선호

### Fortnite
- **데이터 소스**: 서드파티 트래커 API (Epic은 공개 API를 제공하지 않음)
- **인증**: 트래커 서비스의 API 키
- **속도 제한**: 분당 60회 요청 (트래커별 상이)
- **고유 신호**: K/D 분석, 경쟁심, 팀워크(듀오/스쿼드), 플레이 스타일

## Idiomark 통합

모든 게이밍 어댑터는 Idiomark 어댑터 인터페이스를 따릅니다:

```typescript
interface PlatformAdapter {
  readonly name: string
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

출력은 Idiomark 코어 추출과 호환됩니다:

```typescript
import { IdiomarkExtractor } from '@idiomark/core'

const extractor = new IdiomarkExtractor({
  sources: ['minecraft', 'roblox', 'vrchat', 'fortnite'],
  sampleSize: allContent.length
})

const result = await extractor.extractFromContent(allContent)
```

## 게이밍 프레임워크 확장

새 게이밍 어댑터를 추가하려면:

1. **어댑터 패키지 생성**
   ```bash
   pnpm --filter @idiomark/cli adapter create new-game --template rest
   ```

2. **성격 신호 추출 구현**
   - 게이밍 스타일 (builder, fighter, explorer 등)
   - 가치관 (협동, 경쟁심 등)
   - 커뮤니케이션 패턴
   - 관심사 프로파일링

3. **네이밍 컨벤션 준수**
   - 패키지: `@idiomark/adapter-{game}`
   - 클래스: `{Game}Adapter`
   - 타입: `{Game}Auth`, `{Game}User` 등

4. **레지스트리 갱신**
   `packages/adapters/registry.json`에 항목 추가

## 비교 매트릭스

| 기능 | Minecraft | Roblox | VRChat | Fortnite |
|---------|-----------|--------|---------|----------|
| 채팅 분석 | ✅ | ⚠️ 제한적 | ✅ | ❌ 해당 없음 |
| 게임 기록 | ✅ 플레이한 월드 | ✅ 게임 목록 | ✅ 월드 방문 | ✅ 매치 |
| 플레이어 통계 | ✅ 추론됨 | ✅ 공개 | ✅ 공개 | ✅ 전체 통계 |
| 친구 데이터 | ✅ 로그가 있을 때 | ✅ 전체 | ✅ 전체 | ❌ 해당 없음 |
| 업적 데이터 | ✅ 로그 파싱 | ⚠️ 제한적 | ⚠️ 제한적 | ✅ 시즌 데이터 |
| 실시간 | ❌ | ❌ | ✅ 부분적 | ❌ |
| API 접근 | ❌ (파일 기반) | ✅ | ✅ | ✅ (트래커 통해) |

## 기여

일반 기여 가이드라인은 [contributing.md](./contributing.md)를 참고하세요.

게이밍 어댑터에 기여할 때:
- 가능하면 실제 게임 데이터로 테스트
- API 속도 제한 존중
- 인증 실패를 우아하게 처리
- 플랫폼별 특이 사항 문서화
- 어댑터 README에 예시 포함

## 라이선스

BUSL 1.1

## 함께 보기

- [어댑터 프레임워크 문서](adapter-framework.md)
- [어댑터 품질 가이드라인](adapter-quality.md)
- [커뮤니티 가이드](community-guide.md)
