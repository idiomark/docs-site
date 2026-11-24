---
title: Fitbit
sidebar_label: Fitbit
---

# @idiomark/adapter-fitbit

Idiomark(Personality Compute Protocol) 추출을 위한 Fitbit 어댑터입니다.

## 기능

- **사용자 프로필**: 기본 사용자 정보 및 인구통계 정보
- **활동 요약**: 일일 걸음 수, 칼로리, 층수, 활동 시간
- **활동 로그**: GPS, 심박수 존이 포함된 상세 운동 로그
- **수면 데이터**: 수면 효율, 수면 단계(REM, 깊은 수면, 얕은 수면), 수면 일관성
- **심박수**: 안정 심박수, 심박수 존, 일일 추이
- **체중**: 체중, BMI, 체지방률 추적
- **배지**: 획득 배지와 달성한 목표
- **친구**: 소셜 커넥션과 활동 비교

## 데이터 타입

| 데이터 타입 | 설명 | 성격 인사이트 |
|-----------|-------------|---------------------|
| 활동 요약 | 일일 걸음 수, 칼로리, 거리 | 목표 지향성, 일관성 |
| 활동 로그 | 개별 운동 | 운동 규율, 스포츠 선호 |
| 수면 | 수면 단계, 효율 | 수면 패턴, 자기관리 |
| 심박수 | 안정 심박수, 존 | 신체 건강 인식 |
| 체중 | 체중, BMI 추이 | 건강 의식 |
| 배지 | 획득한 성취 | 목표 달성, 경쟁심 |

## 인증

이 어댑터는 Fitbit Web API와의 OAuth2 인증을 사용합니다.

```typescript
import { FitbitAdapter } from '@idiomark/adapter-fitbit'

const adapter = new FitbitAdapter({
  accessToken: 'your-access-token'
})
```

### 액세스 토큰 발급

1. https://dev.fitbit.com/apps 에서 Fitbit 앱 생성
2. OAuth2 흐름을 완료하여 액세스 토큰 획득
3. 토큰은 일반적으로 8시간 후 만료됩니다 (갱신 로직 구현 필요)

## 사용법

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch activity logs
const activities = await adapter.fetchActivityLogs({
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

Fitbit은 레이트 리밋을 적용합니다:
- **요청 한도**: 시간당 150회 요청

이 어댑터는 레이트 리밋을 구현하며, 한도에 근접하면 대기합니다.

## 성격 분석

Fitbit 어댑터는 다음에 대한 인사이트를 제공합니다:

- **건강 의식**: 걸음 수 목표, 체중 추적, 수면 최적화
- **목표 지향성**: 일일 목표 달성의 일관성, 배지 성취
- **규율**: 운동 규칙성, 시간에 따른 활동 패턴
- **자기 모니터링**: 상세 로깅, 포괄적인 추적
- **사회적 동기**: 친구 활동, 챌린지, 리더보드 참여
- **수면 인식**: 수면 추적, 취침 시간, 기상 시간
- **성취 지향**: 배지 수집, 목표 마일스톤

## API 커버리지

| 엔드포인트 | 접근 | 데이터 타입 |
|----------|--------|-----------|
| `/user/-/profile.json` | Profile | 사용자 프로필 데이터 |
| `/user/-/activities/date/{date}/1d.json` | Activity | 일일 요약 |
| `/user/-/activities/list.json` | Workouts | 활동 로그 |
| `/user/-/sleep/list.json` | Sleep | 수면 로그 |
| `/user/-/activities/heart/date/{date}/1d.json` | Heart Rate | 일일 심박수 데이터 |
| `/user/-/body/log/weight/list.json` | Weight | 체중 로그 |
| `/user/-/badges.json` | Badges | 사용자 성취 |
| `/user/-/friends.json` | Social | 친구 목록 |

## 제한사항

- 인증된 사용자의 데이터만 접근 가능
- 활성화된 Fitbit 기기와 계정 필요
- 과거 데이터는 기기 보유 기간에 따라 다름
- 일부 기능은 Fitbit Premium 구독이 필요할 수 있음
- 인트라데이 데이터(분 단위)에는 추가 레이트 리밋이 있을 수 있음

## 라이선스

BUSL 1.1

## 링크

- [Fitbit API Documentation](https://dev.fitbit.com/build/reference/web-api/)
- [Idiomark Documentation](https://docs.idiomark.org)
