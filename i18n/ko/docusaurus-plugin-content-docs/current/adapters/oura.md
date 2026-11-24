---
title: Oura
sidebar_label: Oura
---

# @idiomark/adapter-oura

Idiomark(Personality Compute Protocol) 추출을 위한 Oura Ring 어댑터입니다.

## 기능

- **개인 정보**: 기본 사용자 프로필 및 인구통계 데이터
- **수면 데이터**: 일일 수면 점수, 수면 단계(REM, 깊은 수면, 얕은 수면), 효율
- **활동 데이터**: 일일 활동 점수, 걸음 수, 칼로리, 서 있는 시간
- **레디니스**: 수면과 회복 기반의 일일 컨디션 점수
- **심박수**: 안정 심박수, HRV, 일일 심박수 패턴
- **수면 세션**: HRV 메트릭이 포함된 상세 수면 세션 데이터
- **운동**: 자동 및 수동 운동 감지
- **태그**: 건강 이벤트와 연결된 사용자 노트 및 태그

## 데이터 타입

| 데이터 타입 | 설명 | 성격 인사이트 |
|-----------|-------------|---------------------|
| 일일 수면 | 수면 점수, 효율, 단계 | 자기 규율, 수면 패턴 |
| 일일 활동 | 걸음 수, 칼로리, 움직임 | 에너지 수준, 활동 패턴 |
| 레디니스 | 회복 및 컨디션 점수 | 자기 인식, 스트레스 관리 |
| 심박수 | RHR, HRV, 패턴 | 신체 건강 인식 |
| 운동 | 운동 세션 | 목표 지향성, 피트니스 규율 |
| 태그 | 사용자 노트 | 자기 성찰 패턴 |

## 인증

이 어댑터는 Oura API v3와의 OAuth2 개인 액세스 토큰 인증을 사용합니다.

```typescript
import { OuraAdapter } from '@idiomark/adapter-oura'

const adapter = new OuraAdapter({
  accessToken: 'your-access-token'
})
```

### 액세스 토큰 발급

1. https://cloud.ouraring.com/oauth/applications 에서 Oura 앱 생성
2. OAuth 흐름을 완료하여 액세스 토큰 획득
3. 토큰은 만료되므로 리프레시 토큰 로직을 구현하세요

## 사용법

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch sleep data with options
const sleepData = await adapter.fetchDailySleep({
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

Oura는 구독 등급에 따라 레이트 리밋을 적용합니다:
- **Free 등급**: 일일 요청 수 제한
- **Membership 등급**: 구독 수준에 따른 더 높은 한도

이 어댑터는 레이트 리밋을 구현하며, 한도에 근접하면 대기합니다.

## 성격 분석

Oura 어댑터는 다음에 대한 인사이트를 제공합니다:

- **건강 의식**: 수면 추적, HRV 모니터링, 활동 목표
- **자기 규율**: 일관된 수면 일정, 운동 루틴
- **스트레스 패턴**: 레디니스 점수, 시간에 따른 HRV 추이
- **수면-각성 리듬**: 취침 시간의 일관성, 기상 패턴
- **회복 인식**: 신체적 스트레스에 대한 대응 방식
- **목표 설정**: 활동 목표, 수면 목표
- **자기 모니터링**: 태그 사용, 건강 추적 행동

## API 커버리지

| 엔드포인트 | 접근 | 데이터 타입 |
|----------|--------|-----------|
| `/usercollection/personalinfo` | Profile | 사용자 프로필 데이터 |
| `/usercollection/daily_sleep` | Sleep | 일일 수면 점수 |
| `/usercollection/daily_activity` | Activity | 일일 활동 점수 |
| `/usercollection/daily_readiness` | Readiness | 일일 레디니스 점수 |
| `/usercollection/heartrate` | Heart Rate | 일일 HRV 및 심박수 데이터 |
| `/usercollection/workout` | Workouts | 운동 세션 |
| `/usercollection/tag` | Tags | 사용자 노트/태그 |

## 제한사항

- 인증된 사용자의 데이터만 접근 가능
- Oura Ring 기기와 활성 계정 필요
- 일부 데이터는 구독 등급에 따라 제한될 수 있음
- 과거 데이터 가용성은 기기 보유 기간에 따라 다름
- Oura API v3가 필요하며, 이 어댑터는 최신 버전을 사용합니다

## 라이선스

BUSL 1.1

## 링크

- [Oura API Documentation](https://cloud.ouraring.com/docs/authentication)
- [Idiomark Documentation](https://docs.idiomark.org)
