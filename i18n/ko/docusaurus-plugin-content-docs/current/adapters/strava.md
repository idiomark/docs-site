---
title: Strava
sidebar_label: Strava
---

# @idiomark/adapter-strava

Idiomark(Personality Compute Protocol) 추출을 위한 Strava 어댑터입니다.

## 기능

- **사용자 프로필**: 이름, 위치, 클럽, 장비를 포함한 선수 프로필 데이터 조회
- **활동**: 상세 메트릭이 포함된 달리기, 자전거, 수영 등 피트니스 활동 조회
- **루트**: 사용자가 만든 GPS 루트와 코스 데이터 접근
- **댓글**: 활동에 달린 댓글 가져오기
- **통계**: 포괄적인 누적 및 최근 활동 통계 조회

## 데이터 타입

| 데이터 타입 | 설명 | 성격 인사이트 |
|-----------|-------------|---------------------|
| 활동 | 거리, 시간, 고도가 포함된 달리기/자전거/수영 | 목표 지향성, 끈기, 규율 |
| 루트 | GPS 루트와 계획된 코스 | 계획 행동, 탐험 패턴 |
| 댓글 | 활동 댓글과 kudos | 사회적 참여, 격려 스타일 |
| 통계 | 누적 및 올해 통계 | 장기적 헌신, 성취 지향 |

## 인증

이 어댑터는 Strava와의 OAuth2 인증을 사용합니다.

```typescript
import { StravaAdapter } from '@idiomark/adapter-strava'

const adapter = new StravaAdapter({
  accessToken: 'your-access-token',
  refreshToken: 'your-refresh-token' // optional
})
```

### 액세스 토큰 발급

1. https://www.strava.com/settings/api 에서 Strava 앱 생성
2. OAuth 흐름을 완료하여 액세스 토큰 획득
3. 토큰은 6시간 후 만료되며, 리프레시 토큰으로 새 토큰을 발급받으세요

## 사용법

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch activities with options
const activities = await adapter.fetchActivities({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Extract personality-relevant content
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Get raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText()
```

## 레이트 리밋

Strava는 다음 레이트 리밋을 적용합니다:
- **단기**: 15분당 100회 요청
- **장기**: 일일 1,000회 요청

이 어댑터는 레이트 리밋을 자동으로 처리하며, 한도에 근접하면 대기합니다.

## 성격 분석

Strava 어댑터는 다음에 대한 인사이트를 제공합니다:

- **목표 지향성**: 활동 빈도, 목표 설정 행동
- **끈기**: 시간에 따른 일관성, 연속 기록, 완료한 챌린지
- **사회적 참여**: 주고받은 kudos, 클럽 참여
- **성취 지향**: PR 추적, 구간 경쟁, 챌린지
- **규율**: 이른 아침 운동, 훈련 일관성
- **위험 감수**: 산악 자전거, 테크니컬 루트, 익스트림 스포츠

## API 커버리지

| 엔드포인트 | 접근 | 데이터 타입 |
|----------|--------|-----------|
| `/athlete` | Profile | 사용자 프로필 데이터 |
| `/athlete/activities` | Activities | 활동 목록 |
| `/athlete/routes` | Routes | 생성한 루트 |
| `/activities/{id}/comments` | Comments | 활동 댓글 |
| `/athletes/{id}/stats` | Stats | 누적 통계 |

## 제한사항

- 인증된 사용자의 데이터만 접근 가능
- 비공개 활동은 포함되지만 다른 사용자의 것은 접근 불가
- 일부 프리미엄 기능은 Strava 구독이 필요할 수 있음
- 과거 데이터 접근은 사용자의 Strava 계정 나이에 따라 다름

## 라이선스

BUSL 1.1

## 링크

- [Strava API Documentation](https://developers.strava.com/docs/reference/)
- [Idiomark Documentation](https://docs.idiomark.org)
