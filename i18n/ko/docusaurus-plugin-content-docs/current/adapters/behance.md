---
title: Behance
sidebar_label: Behance
---

# @idiomark/adapter-behance

웹 스크래핑을 사용하는 Idiomark 추출용 Behance 어댑터입니다.

## 중요 사항

**Behance는 공개 API를 제공하지 않습니다.** 이 어댑터는 웹 스크래핑을 사용해 공개 Behance 프로필에서 성격 관련 신호를 추출합니다. 이 어댑터는:

- 차단을 피하기 위해 보수적인 레이트 리밋을 사용합니다
- 요청 수를 최소화하기 위해 지능적인 캐싱을 구현합니다
- 구조 변경에 대비한 폴백(fallback)과 함께 HTML 파싱을 처리합니다
- robots.txt와 모범 사례를 존중합니다

책임 있게 사용하고, 스크래핑이 Behance의 서비스 약관을 위반할 수 있음을 유의하세요. 이 어댑터는 교육 및 연구 목적으로만 사용됩니다.

## 기능

- **사용자 프로필**: 표시 이름, 소개, 위치, 스킬, 고용 정보
- **프로젝트**: 설명, 태그, 도구, 분야, 스타일이 포함된 창작물
- **댓글**: 프로젝트에 대한 피드백과 토론
- **컬렉션**: 테마가 있는 큐레이션 프로젝트 모음
- **참여 지표**: 조회수, 감상, 댓글, 팔로워
- **창의성 신호**: 색상 선호, 도구 사용, 스타일 패턴
- **협업 데이터**: 팀 프로젝트 대 개인 작업 분석

## 인증

Behance 어댑터는 사용자 이름 기반 인증을 사용합니다 (공개 프로필만 해당).

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'behance_username'
  // Optional: sessionCookie for authenticated requests
})
```

## 레이트 리밋

Behance는 공식 API가 없으므로, 어댑터는 보수적인 레이트 리밋을 구현합니다:

- **기본값**: 분당 30회 요청
- **설정 가능**: `requestsPerMinute` 옵션으로 조정
- **자동 대기**: 한도에 근접하면 일시 중지
- **429 응답 존중**: 레이트 리밋 에러 시 대기 후 재시도

**경고**: 공격적인 스크래핑은 IP 차단이나 계정 제한으로 이어질 수 있습니다. 항상 필요한 최소한의 속도만 사용하세요.

## 사용법

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'creative_user'
}, {
  requestsPerMinute: 20, // Conservative limit
  cacheEnabled: true,
  respectRateLimit: true
})

// Authenticate (verifies profile exists)
const authenticated = await adapter.authenticate()

// Fetch data
const data = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const result = await adapter.extractRawText({ limit: 100 })

// Extract personality signals specifically from Behance data
const signals = await adapter.extractPersonalitySignals()
console.log(signals.creativity)
console.log(signals.skills)
console.log(signals.collaboration)
```

## 설정 옵션

```typescript
interface BehanceAdapterConfig {
  maxRetries?: number        // Default: 3
  retryDelay?: number        // Default: 1000ms
  requestTimeout?: number    // Default: 30000ms
  userAgent?: string        // Custom user agent
  respectRateLimit?: boolean // Default: true
  requestsPerMinute?: number // Default: 30
  cacheEnabled?: boolean     // Default: true
}
```

## 데이터 타입

| 타입 | 설명 |
|------|-------------|
| `profile` | 사용자 프로필 정보, 소개, 스킬 |
| `project` | 설명과 메타데이터가 포함된 창작 프로젝트 |
| `comment` | 프로젝트에 대한 댓글과 토론 |
| `collection` | 큐레이션된 프로젝트 모음 |

## 성격 신호

어댑터는 창의적 전문가와 관련된 특정 성격 신호를 추출합니다:

### 창의성 지표
- **태그 및 분야**: 전문 분야 (UI/UX, 일러스트레이션, 브랜딩 등)
- **도구**: 소프트웨어 숙련도 (Photoshop, Illustrator, Figma 등)
- **스타일**: 비주얼 스타일 선호도
- **색상 선호**: 작업에서 지배적인 색상

### 작업 스타일
- **프리랜서 대 회사**: 고용 형태 선호
- **협업 비율**: 팀 대 개인 프로젝트
- **프로젝트 볼륨**: 산출 빈도
- **참여도**: 오디언스가 작업에 반응하는 방식

### 스킬 분석
- **주요 스킬**: 최상위 전문 분야
- **도구 숙련도**: 소프트웨어 전문성
- **창의 분야**: 업계 전문 분야

### 소셜 프레즌스
- **팔로워 수**: 오디언스 규모
- **참여율**: 프로젝트당 조회수/감상 수
- **댓글 활동**: 커뮤니티 상호작용

## API 메서드

### 핵심 메서드
- `authenticate()` - 프로필이 존재하고 접근 가능한지 확인
- `fetchData(options)` - 성격 분석에 필요한 모든 데이터 가져오기
- `normalize(raw)` - 원본 콘텐츠를 표준 형식으로 정규화

### 데이터 가져오기
- `fetchUserProfile()` - 사용자 프로필 정보 가져오기
- `fetchProjects(options)` - 사용자의 창작 프로젝트 가져오기
- `fetchProjectComments(options)` - 프로젝트에 달린 댓글 가져오기
- `fetchCollections(options)` - 큐레이션된 컬렉션 가져오기
- `extractPersonalitySignals()` - Behance 고유의 성격 데이터 추출

### 유틸리티
- `extractRawText(options)` - 분석용 원본 텍스트 추출
- `healthCheck()` - 프로필 접근 가능 여부 확인
- `reset()` - 캐시 비우기 및 상태 초기화
- `getMetrics()` - 요청/캐시 통계 조회
- `dispose()` - 리소스 정리

## 제한사항

1. **공식 API 없음**: 모든 데이터는 공개 페이지에서 스크래핑됩니다
2. **레이트 민감**: 공격적으로 사용하면 차단될 수 있습니다
3. **구조 변경**: HTML 구조가 변경되면 스크래핑이 깨질 수 있습니다
4. **인증된 콘텐츠**: 비공개/성인 콘텐츠에 접근할 수 없습니다
5. **동적 콘텐츠**: 일부 콘텐츠는 JavaScript로 로드되어 누락될 수 있습니다

## 모범 사례

1. **보수적인 한도 사용**: 분당 10~20회 요청으로 시작
2. **캐싱 활성화**: 중복 요청 감소
3. **에러 우아하게 처리**: 프로필이 비공개이거나 삭제되었을 수 있습니다
4. **차단 모니터링**: 429 또는 403 응답 주시
5. **프라이버시 존중**: 공개 프로필만 스크래핑
6. **지연 추가**: 요청 사이에 시간 간격 두기

## 법적 고지

웹 스크래핑은 Behance의 서비스 약관을 위반할 수 있습니다. 이 어댑터는 다음 목적으로 제공됩니다:

- 교육 목적
- 공개적으로 이용 가능한 데이터에 대한 연구
- 자신의 프로필에 대한 개인적 사용

**반드시:**
- 사용 전에 Behance의 약관 확인
- robots.txt 존중
- 필요한 최소한의 레이트 리밋 사용
- 가능하면 공식 API 사용 고려

## 예제: 전체 워크플로우

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

async function analyzeBehanceUser(username: string) {
  const adapter = new BehanceAdapter(
    { username },
    { requestsPerMinute: 15 }
  )

  // Check accessibility
  const health = await adapter.healthCheck()
  if (!health.healthy) {
    throw new Error('Profile not accessible')
  }

  // Extract personality signals
  const signals = await adapter.extractPersonalitySignals()
  if (!signals) {
    throw new Error('Could not extract signals')
  }

  // Analyze creative style
  console.log('Primary Domains:', signals.skills.domains)
  console.log('Work Style:', signals.workStyle)
  console.log('Collaboration Ratio:', signals.collaboration)

  // Fetch detailed content
  const projects = await adapter.fetchProjects({ limit: 50 })
  console.log(`Analyzed ${projects.length} projects`)

  // Extract text for NLP analysis
  const textData = await adapter.extractRawText({ limit: 100 })
}
```

## 문제 해결

### 레이트 리밋
- `requestsPerMinute` 값 낮추기
- 캐싱 활성화
- 배치 사이에 지연 추가

### 데이터 누락
- 일부 콘텐츠는 동적으로 로드됩니다 (JavaScript)
- 성인/비공개 콘텐츠는 접근할 수 없습니다
- HTML 구조가 변경되었을 수 있습니다

### 빌드 문제
```bash
cd packages/adapters/behance
npm install
npm run build
```

## 라이선스

BUSL 1.1

## 기여하기

이 어댑터를 수정할 때:

1. 레이트 리밋 동작 테스트
2. 여러 프로필로 HTML 파싱 검증
3. 구조 변경에 대비한 폴백 추가
4. 새 기능에 대한 문서 업데이트
5. 활성/비활성 프로필 모두로 테스트

## 리소스

- [Behance](https://www.behance.net/)
- [Adobe Behance Terms](https://www.behance.net/terms)
- [Idiomark Docs](/)

## 관련 어댑터

- `@idiomark/adapter-dribbble` - 유사한 창의적 플랫폼
- `@idiomark/adapter-github` - 개발자 포트폴리오용
- `@idiomark/adapter-linkedin` - 전문 프로필용
