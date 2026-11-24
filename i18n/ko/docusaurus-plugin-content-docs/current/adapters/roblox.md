---
title: Roblox
sidebar_label: Roblox
---

# Roblox 어댑터

Roblox 사용자 프로필, 게임, 활동에서 성격 데이터를 추출하는 Idiomark 어댑터입니다.

## 기능

- 🎮 **사용자 프로필** - 사용자 설명과 바이오 정보 추출
- 🕹️ **게임 히스토리** - 플레이한 게임과 플레이 시간 분석
- 👥 **친구 활동** - 친구 상호작용 추적
- 📊 **플레이스타일 분석** - 빌더, 파이터, 탐험가, 소셜 플레이어 감지
- 🏆 **업적 추적** - 게이밍 선호도와 목표 이해

## 설치

```bash
npm install @idiomark/adapter-roblox
```

## 사용법

```typescript
import { createRobloxAdapter, fetchRobloxUser } from '@idiomark/adapter-roblox'

// Basic usage
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeGames: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### CLI와 함께 사용

```bash
# Extract from Roblox profile
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o personality.json

# With options
idiomark extract --roblox \
  --cookie .ROBLOSECURITY=xxx \
  --include-games \
  --include-friends \
  -o personality.json
```

## 인증

### 쿠키 (.ROBLOSECURITY)

1. 브라우저에서 Roblox에 로그인
2. 개발자 도구 → Application → Cookies 열기
3. `.ROBLOSECURITY` 쿠키 찾기
4. 쿠키 값 복사

```typescript
const adapter = createRobloxAdapter('your_cookie_value')
```

### 보안 참고

**경고**: `.ROBLOSECURITY` 쿠키는 패스워드처럼 취급하세요. 절대 버전 관리에 커밋하지 마세요.

## 추출되는 성격 신호

### 게이밍 스타일 분석

| 스타일 | 지표 |
|--------|-------------|
| **빌더** | 타이쿤, 건축, 도시 게임 |
| **파이터** | 배틀, 전쟁, 슈터 게임 |
| **탐험가** | 어드벤처, 서바이벌 게임 |
| **소셜** | 롤플레이, 행아웃, 채팅 게임 |
| **크리에이터** | 스튜디오, 디자인, 메이커 게임 |

### 가치관 분석

- **사교성** - 친구 수와 활동 기반
- **창의성** - 건축, 디자인, 제작 게임
- **리더십** - 클랜, 밀리터리, 팀 게임
- **경쟁심** - PvP와 랭킹 기반 게임
- **탐험** - 어드벤처와 서바이벌 성향

### 관심사

- 선호 게임 장르 (예: 어드벤처, Obby, 타이쿤)
- 가장 많이 플레이한 게임
- 선호 크리에이터/개발자
- 그룹 가입 현황

## 설정 옵션

| 옵션 | 타입 | 기본값 | 설명 |
|--------|------|----------|-------------|
| `cookie` | string | required | `.ROBLOSECURITY` 쿠키 토큰 |
| `apiKey` | string | undefined | 선택적 API 키 |
| `limit` | number | 100 | 가져올 최대 활동 수 |
| `includeGames` | boolean | true | 게임 히스토리 포함 |
| `includeFriends` | boolean | false | 친구 활동 포함 |
| `includeChat` | boolean | false | 채팅 히스토리 포함 |
| `startDate` | Date | undefined | 이 날짜 이후의 활동 필터 |
| `endDate` | Date | undefined | 이 날짜까지의 활동 필터 |

## 예제

### 게이밍 선호도 분석

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true,
  limit: 50
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'social']

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['Tycoon', 'Building', 'Adventure']
```

### 소셜 대 솔로 게이밍 비교

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## 레이트 리밋

- **분당 60회 요청**
- 레이트 리밋 시 지수 백오프를 사용한 자동 재시도

## 라이선스

BUSL 1.1
