---
title: Xbox
sidebar_label: Xbox
---

# Idiomark용 Xbox 어댑터

성격 분석을 위해 Xbox Live API에서 게임 라이브러리, 업적, 클립, 프로필 데이터를 가져옵니다.

## 기능

- ✅ 게이머스코어와 사용 기간이 포함된 프로필
- ✅ 업적 데이터가 포함된 게임 라이브러리
- ✅ 업적 진행률 추적
- ✅ 게임 클립 (콘텐츠 제작 신호)
- ✅ 활동 피드
- ✅ 친구 목록과 소셜 커넥션
- ✅ 레이트 리밋 (분당 200회 요청)
- ✅ Microsoft Identity Platform을 통한 OAuth 2.0 인증

## 인증

**Microsoft OAuth 2.0** 액세스 토큰이 필요합니다:

1. [Azure Portal](https://portal.azure.com/)에서 앱 등록
2. OAuth 2.0 리디렉션 흐름 구성
3. 사용자가 승인하면 액세스 토큰 수신
4. 이 어댑터와 함께 토큰 사용

```typescript
import { createXboxAdapter } from '@idiomark/adapter-xbox'

const adapter = createXboxAdapter('YOUR_ACCESS_TOKEN', {
  userId: 'xuid(123456789)', // Optional
  gamertag: 'Gamertag' // Optional
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeProfile: true,
  includeGames: true,
  includeAchievements: true,
  includeClips: true,
  includeActivity: true
})
```

## 추출되는 성격 신호

| 신호 타입 | 설명 |
|-------------|-------------|
| **플레이스타일** | achievement-focused, social, competitive, casual, 또는 creator |
| **장르 선호** | 가장 많이 플레이한 게임 장르 |
| **헌신도** | 일일 게이머스코어 기반 |
| **창의성** | 클립 제작 빈도 |
| **소셜 게이밍** | 멀티플레이어 집중도, 파티 활동 |
| **가치관** | 헌신, 창의성, 사회적 참여, 경쟁심 |

## 사용되는 API 엔드포인트

| 엔드포인트 | 용도 |
|----------|---------|
| Achievements API | 사용자 업적 |
| Profile API | 사용자 프로필과 게이머스코어 |
| Titles API | 게임 라이브러리 |
| Activity API | 활동 피드 |
| Clips API | 게임 클립 |
| People/Social API | 친구 목록 |

## 레이트 리밋

- **분당 200회 요청** (보수적인 한도)
- 자동 스로틀링 내장

## 데이터 타입

```typescript
interface XboxProfileStats {
  totalGames: number
  totalGamerscore: number
  totalAchievements: number
  achievementCompletionRate: number
  clipCount: number
  screenshotCount: number
  friendCount: number
  accountAge: number // Days
  favoriteGenres: string[]
  mostPlayedGames?: Array<{
    name: string
    gamerscore: number
  }>
  activityLevel: 'low' | 'medium' | 'high'
}
```

## 인증 흐름

Xbox 어댑터는 OAuth 2.0 액세스 토큰이 필요합니다. 프로덕션 사용 시:

1. Azure Portal에서 **앱 등록**
2. Microsoft 로그인으로 **사용자 리디렉션**
3. 인증 코드가 포함된 **콜백 수신**
4. 코드를 액세스 토큰으로 **교환**
5. Xbox 프로필 서비스에서 **XUID 조회**

## 라이선스

BUSL 1.1
