---
title: Whoop
sidebar_label: Whoop
---

# @idiomark/adapter-whoop

Idiomark(Personality Compute Protocol) 추출을 위한 Whoop 어댑터입니다.

## 기능

- **사용자 프로필**: 기본 사용자 정보 및 인구통계 정보
- **데일리 사이클**: 매일의 스트레인, 회복, 수면 점수
- **수면 데이터**: 상세 수면 단계(REM, 깊은 수면, 얕은 수면), 호흡수, 수면 사이클
- **운동**: 스트레인 점수, 심박수 존, 에너지 소비가 포함된 운동 세션
- **저널 항목**: 피로, 스트레스, 통증, 행동에 대한 사용자 기록
- **신체 메트릭**: 체중, 체지방률, 제지방량, BMI 추적

## 데이터 타입

| 데이터 타입 | 설명 | 성격 인사이트 |
|-----------|-------------|---------------------|
| 사이클 | 일일 스트레인/회복 점수 | 스트레스 관리, 회복 패턴 |
| 수면 | 수면 단계, 효율, HRV | 수면 규율, 자기 인식 |
| 운동 | 활동 스트레인, 심박수, 에너지 | 목표 지향성, 피트니스 규율 |
| 저널 | 자기 보고한 피로, 스트레스, 통증 | 자기 성찰, 정서 인식 |
| 신체 | 체중, 신체 구성 추이 | 건강 의식, 신체 이미지 |

## 인증

이 어댑터는 Whoop API와의 OAuth2 인증을 사용합니다.

```typescript
import { WhoopAdapter } from '@idiomark/adapter-whoop'

const adapter = new WhoopAdapter({
  accessToken: 'your-access-token'
})
```

### 액세스 토큰 발급

1. Whoop Developer Portal에서 애플리케이션 등록
2. OAuth2 흐름을 완료하여 액세스 토큰 획득
3. 토큰에 API 요청용 user_id가 포함됩니다

## 사용법

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch cycles (daily strain/recovery)
const cycles = await adapter.fetchCycles({
  limit: 90,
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

Whoop은 레이트 리밋을 적용합니다:
- **요청 한도**: 15분당 약 1,000회 요청

이 어댑터는 레이트 리밋을 구현하며, 한도에 근접하면 대기합니다.

## 성격 분석

Whoop 어댑터는 다음에 대한 인사이트를 제공합니다:

- **회복 규율**: 일관된 회복 점수, 몸의 신호에 귀 기울이기
- **스트레스 관리**: 높은 스트레인 기간에 대한 대응 방식
- **목표 지향성**: 운동 일관성, 스트레인 목표
- **자기 인식**: 저널 사용, 정확한 피로/스트레스 보고
- **건강 의식**: 수면 최적화, 신체 추적
- **퍼포먼스 지향**: 스트레인 관리, 훈련 부하 균형
- **정서 조절**: 스트레스와 통증 추적 패턴

## API 커버리지

| 엔드포인트 | 접근 | 데이터 타입 |
|----------|--------|-----------|
| `/users/profile/basic` | Profile | 사용자 프로필 데이터 |
| `/cycles/users/{id}/cycles` | Cycles | 일일 스트레인/회복/수면 |
| `/activities/sleep/users/{id}/sleeps` | Sleep | 상세 수면 데이터 |
| `/activities/workouts/users/{id}/workouts` | Workouts | 운동 세션 |
| `/metrics/body/users/{id}/body` | Body | 신체 구성 |
| `/journal-service/journal/users/{id}/journalEntries` | Journal | 사용자 저널 항목 |

## 제한사항

- 인증된 사용자의 데이터만 접근 가능
- 활성 Whoop 멤버십 필요
- 과거 데이터 가용성은 계정 나이에 따라 다름
- 일부 메트릭은 모든 사용자에게 제공되지 않을 수 있음 (예: 신체 구성)

## 라이선스

BUSL 1.1

## 링크

- [Whoop API Documentation](https://developer.whoop.com/)
- [Idiomark Documentation](https://docs.idiomark.org)
