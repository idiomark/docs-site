---
title: Steam
sidebar_label: Steam
---

# Idiomark용 Steam 어댑터

성격 분석을 위해 Steam Web API에서 게임 라이브러리, 업적, 리뷰, 프로필 데이터를 가져옵니다.

## 기능

- ✅ 플레이 시간 통계가 포함된 게임 라이브러리
- ✅ 업적 데이터 (컴플리션니스트 패턴)
- ✅ 사용자 리뷰 (성격 분석에 유용한 리치 텍스트)
- ✅ Workshop 기여 (창의성 신호)
- ✅ 친구 목록 (소셜 커넥션)
- ✅ 프로필 정보
- ✅ 레이트 리밋 (분당 300회 요청)
- ✅ Vanity URL에서 Steam ID 자동 해석

## 인증

**Steam Web API 키**가 필요합니다:

1. [steamcommunity.com/dev](https://steamcommunity.com/dev)에서 API 키 발급
2. Steam 계정으로 등록
3. 이 어댑터와 함께 키 사용

```typescript
import { createSteamAdapter } from '@idiomark/adapter-steam'

const adapter = createSteamAdapter('YOUR_API_KEY', {
  steamId: '76561198000000000', // Optional
  username: 'gaben' // Optional vanity URL
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeLibrary: true,
  includeAchievements: true,
  includeReviews: true,
  includeWorkshop: true
})
```

## 추출되는 성격 신호

| 신호 타입 | 설명 |
|-------------|-------------|
| **플레이스타일** | completionist, explorer, competitive, social, 또는 casual |
| **장르 선호** | 가장 많이 플레이한 게임 장르 |
| **헌신도** | low, medium, high, 또는 extreme (플레이 시간 기반) |
| **업적 달성률** | 달성한 업적의 비율 |
| **소셜 게이밍** | 협동 대 경쟁 플레이 시간 분석 |
| **커뮤니케이션** | 리뷰 텍스트 분석 (감성, 어휘) |
| **창의성** | Workshop 기여와 모드 |

## 사용되는 API 엔드포인트

| 엔드포인트 | 용도 |
|----------|---------|
| `ISteamUser/GetPlayerSummaries` | 프로필 데이터 |
| `IPlayerService/GetOwnedGames` | 게임 라이브러리 |
| `ISteamUserStats/GetPlayerAchievements` | 업적 |
| `ISteamUser/GetReviews` | 사용자 리뷰 |
| `ISteamRemoteStorage/GetPublishedFileDetails` | Workshop 아이템 |
| `ISteamUser/GetFriendList` | 친구 목록 |
| `ISteamUser/ResolveVanityURL` | 사용자 이름에서 Steam ID로 |

## 레이트 리밋

- **분당 300회 요청** (보수적인 한도)
- 일일 약 100,000회 호출 (Steam의 실제 한도)
- 자동 스로틀링 내장

## 데이터 타입

```typescript
interface SteamProfileStats {
  totalGames: number
  totalPlaytime: number // Hours
  favoriteGenres: string[]
  achievementCount: number
  achievementCompletionRate: number
  reviewCount: number
  workshopContributions: number
  friendCount: number
  accountAge: number // Days
  mostPlayedGames: Array<{
    name: string
    playtime: number
  }>
  genrePreferences: Array<{
    genre: string
    totalPlaytime: number
    gameCount: number
  }>
}
```

## 라이선스

BUSL 1.1
