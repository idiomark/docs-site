# Idiomark V2 졸업 기준 타임라인

**버전**: 1.0.0 | **마지막 업데이트**: 2026-02-11 | **상태**: 활성

---

## 요약

이 문서는 V2 실험적 기능을 안정적인 V1 코어로 졸업시키기 위한 기준, 타임라인, 프로세스를 정의합니다. V2 차원은 안정적인 프로토콜의 일부가 되기 전에 데이터로 가치를 증명해야 합니다.

**핵심 원칙**: 졸업은 의견이 아닌 데이터 기반입니다. 메트릭이 명확한 가치를 보일 때 기능이 졸업합니다.

---

## 졸업 프레임워크

### 졸업 파이프라인

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    V2 TO V1 GRADUATION PIPELINE                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐          │
│  │ V2      │───▶│ COLLECT │───▶│ ANALYZE │───▶│ DECIDE  │          │
│  │ RELEASE │    │ DATA    │    │ METRICS│    │         │          │
│  └─────────┘    └────┬────┘    └────┬────┘    └────┬────┘          │
│                      │              │              │                      │
│                      ▼              ▼              ▼                      │
│                 ┌─────────┐   ┌─────────┐   ┌─────────┐             │
│                 │  1000+  │   │Stat Sig │   │GRADUATE│             │
│                 │extractions│   │p < 0.05│   │OR ITER │             │
│                 └─────────┘   └─────────┘   └─────────┘             │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 졸업 결정 흐름

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                         │
│  START: V2 dimension released in beta                                    │
│         │                                                               │
│         ▼                                                               │
│    ┌─────────────┐                                                       │
│    │ Collect for  │                                                       │
│    │ 30 days min │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│           ▼                                                              │
│    ┌─────────────┐     NO      ┌─────────────┐                           │
│    │ Minimum     │────────────▶│ Continue    │                           │
│    │ 1000        │             | collecting  │                           │
│    │ extractions?│             | for 30 more │                           │
│    └──────┬──────┘             | days       │                           │
│           │ YES                └─────────────┘                           │
│           ▼                                                              │
│    ┌─────────────┐                                                       │
│    │ Calculate   │                                                       │
│    │ metrics     │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│           ▼                                                              │
│    ┌─────────────┐                                                       │
│    │ All criteria │                                                       │
│    │ met?        │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│     ┌─────┴─────┐                                                        │
│     │ YES       │ NO                                                       │
│     ▼          ▼                                                          │
│ ┌────────┐ ┌────────┐                                                      │
│ │GRADUATE││ ITERATE│                                                      │
│ │ TO V1  ││ PROMPT │                                                      │
│ └────────┘ └────────┘                                                      │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 차원별 졸업 기준

### 차원 1: Big Five (OCEAN)

**졸업 가능성**: 높음 | **예상 타임라인**: 3-4개월차

| 기준 | 임계값 | 가중치 | 상태 |
|-----------|-----------|---------|--------|
| **추출 성공률** | 98% 초과 | 10% | ⬜ |
| **연구 검증** | 상관계수 r > 0.7 | 25% | ⬜ |
| **사용자 선호** | V2 출력 선호 60% 초과 | 20% | ⬜ |
| **사용량** | 추출 1,000회 초과 | 15% | ⬜ |
| **성능** | 오버헤드 500ms 미만 | 10% | ⬜ |
| **진정성 평점** | 5.0점 만점 4.0 초과 | 20% | ⬜ |
| **합계** | 가중 점수 70% 초과 | 100% | ⬜ |

**높은 가능성인 이유**:
- 강한 과학적 기반 (Big Five는 골드 스탠다드)
- 명확한 검증 경로 (IPIP-NEO 상관관계)
- 성격 깊이에 대한 높은 사용자 수요

**졸업 체크리스트**:
- [ ] 1,000개 이상 프로필에서 추출 완료
- [ ] IPIP-NEO 인벤토리 대비 검증 (n > 50)
- [ ] 5개 트레이트 모두 상관계수 r > 0.7
- [ ] A/B 테스트에서 사용자 선호 60% 초과
- [ ] 성능 오버헤드 500ms 미만
- [ ] 문서화 완료
- [ ] 마이그레이션 경로 테스트

**목표 졸업일**: 2026-05

---

### 차원 2: 언어 마커

**졸업 가능성**: 높음 | **예상 타임라인**: 4-5개월차

| 기준 | 임계값 | 가중치 | 상태 |
|-----------|-----------|---------|--------|
| **LIWC 대비 정확도** | 95% 초과 정확도 | 30% | ⬜ |
| **추출 성공률** | 99% 초과 (룰 기반) | 15% | ⬜ |
| **성능** | 10k 단어 50ms 미만 | 20% | ⬜ |
| **사용자 피드백** | 긍정적 피드백 70% 초과 | 15% | ⬜ |
| **사용량** | 추출 500회 초과 | 10% | ⬜ |
| **문서화** | 완전한 예제 | 10% | ⬜ |
| **합계** | 가중 점수 70% 초과 | 100% | ⬜ |

**높은 가능성인 이유**:
- 룰 기반 (LLM 의존성 없음)
- 빠른 성능
- LIWC 연구 대비 검증됨

**졸업 체크리스트**:
- [ ] 100개 이상 텍스트에서 LIWC2015 대비 테스트
- [ ] 대명사 감지 정확도 95% 초과
- [ ] 완화/절대주의 표현 감지 정확도 90% 초과
- [ ] 10,000 단어 기준 성능 50ms 미만
- [ ] 긍정적 사용자 피드백 70% 초과

**목표 졸업일**: 2026-06

---

### 차원 3: 커뮤니케이션 스타일

**졸업 가능성**: 중간 | **예상 타임라인**: 5-6개월차

| 기준 | 임계값 | 가중치 | 상태 |
|-----------|-----------|---------|--------|
| **추출 성공률** | 95% 초과 | 15% | ⬜ |
| **사용자 선호** | V2 선호 55% 초과 | 25% | ⬜ |
| **사용량** | 추출 1,000회 초과 | 15% | ⬜ |
| **A/B 테스트 유의성** | p < 0.05 | 20% | ⬜ |
| **응답 품질** | 5.0점 만점 4.0 초과 | 15% | ⬜ |
| **문서화** | 완전한 예제 | 10% | ⬜ |
| **합계** | 가중 점수 70% 초과 | 100% | ⬜ |

**중간 가능성인 이유**:
- Big Five보다 약한 연구 기반
- 추출이 더 주관적
- 사용 사례에 따라 사용자 선호가 달라질 수 있음

**목표 졸업일**: 2026-07

---

### 차원 4: 인지 패턴

**졸업 가능성**: 중간 | **예상 타임라인**: 6-8개월차

| 기준 | 임계값 | 가중치 | 상태 |
|-----------|-----------|---------|--------|
| **추출 성공률** | 90% 초과 | 15% | ⬜ |
| **전문가 검증** | 합의 70% 초과 | 30% | ⬜ |
| **사용자 선호** | V2 선호 55% 초과 | 25% | ⬜ |
| **사용량** | 추출 500회 초과 | 10% | ⬜ |
| **문서화** | 완전한 예제 | 10% | ⬜ |
| **케이스 스터디** | 문서화된 예제 3개 이상 | 10% | ⬜ |
| **합계** | 가중 점수 70% 초과 | 100% | ⬜ |

**중간/낮은 가능성인 이유**:
- 객관적 검증이 어려움
- 다른 차원보다 추상적
- 사용 사례 간 일반화되지 않을 수 있음

**목표 졸업일**: 2026-08

---

### 차원 5: 감정 패턴

**졸업 가능성**: 중간 | **예상 타임라인**: 7-9개월차

| 기준 | 임계값 | 가중치 | 상태 |
|-----------|-----------|---------|--------|
| **추출 성공률** | 90% 초과 | 15% | ⬜ |
| **사용자 선호** | V2 선호 55% 초과 | 30% | ⬜ |
| **사용량** | 추출 500회 초과 | 15% | ⬜ |
| **응답 품질** | 5.0점 만점 3.8 초과 | 20% | ⬜ |
| **사용 사례 명확성** | 명확한 적용 분야 | 10% | ⬜ |
| **문서화** | 완전한 예제 | 10% | ⬜ |
| **합계** | 가중 점수 70% 초과 | 100% | ⬜ |

**목표 졸업일**: 2026-09

---

### 차원 6: 사회적 역학

**졸업 가능성**: 낮음/중간 | **예상 타임라인**: 8-10개월차

| 기준 | 임계값 | 가중치 | 상태 |
|-----------|-----------|---------|--------|
| **추출 성공률** | 85% 초과 | 15% | ⬜ |
| **사용자 선호** | V2 선호 50% 초과 | 25% | ⬜ |
| **사용량** | 추출 300회 초과 | 15% | ⬜ |
| **전문가 검증** | 합의 60% 초과 | 25% | ⬜ |
| **사용 사례 명확성** | 명확한 적용 분야 | 10% | ⬜ |
| **문서화** | 완전한 예제 | 10% | ⬜ |
| **합계** | 가중 점수 70% 초과 | 100% | ⬜ |

**낮은 가능성인 이유**:
- 가장 추상적인 차원
- 검증이 어려움
- 모든 사용 사례에 적용되지 않을 수 있음

**목표 졸업일**: 2026-10

---

## 타임라인 요약

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      GRADUATION TIMELINE                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  2026-05           2026-06           2026-07           2026-08       │
│  │                  │                  │                  │               │
│  ▼                  ▼                  ▼                  ▼               │
│  ┌────────┐        ┌────────┐        ┌────────┐        ┌────────┐      │
│  │BIG FIVE│────────▶│LINGUISTIC│────────▶│COMM     │────────▶│COGNITIVE│      │
│  │V1.1    │        │MARKERS  │        │STYLE    │        │PATTERNS │      │
│  │         │        │V1.1      │        │V1.1     │        │V1.1     │      │
│  └────────┘        └────────┘        └────────┘        └────────┘      │
│                                                                         │
│  2026-09           2026-10                                            │
│  │                  │                                                  │
│  ▼                  ▼                                                  │
│  ┌────────┐        ┌────────┐                                            │
│  │EMOTIONAL│────────▶│SOCIAL   │                                            │
│  │PATTERNS │        │DYNAMICS │                                            │
│  │V1.1?    │        │V1.1?    │                                            │
│  └────────┘        └────────┘                                            │
│                                                                         │
│  Legend:                                                                  │
│    ───────  Expected graduation                                           │
│    ─ ─ ─ ─  Possible graduation (data dependent)                            │
│    ?        Uncertain (may not graduate)                                    │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 졸업 프로세스

### 1단계: 데이터 수집 (최소 30일)

- 추출 성공률 추적
- 사용량 통계 모니터링
- 사용자 피드백 수집
- A/B 테스트 실행

### 2단계: 메트릭 계산 (수집 후 1주차)

```typescript
interface GraduationMetrics {
  dimension: string
  collectionPeriod: {
    start: Date
    end: Date
    extractions: number
  }

  performance: {
    successRate: number
    avgDuration: number
    overheadMs: number
  }

  quality: {
    userPreference: number  // % prefer V2
    avgRating: number
    statisticallySignificant: boolean
  }

  validation: {
    researchCorrelation?: number  // For Big Five
    liwcAccuracy?: number        // For Linguistic Markers
    expertAgreement?: number     // For subjective dimensions
  }

  summary: {
    weightedScore: number
    passesThreshold: boolean
    recommendation: 'GRADUATE' | 'ITERATE' | 'EXTEND' | 'DEPRECATE'
  }
}
```

### 3단계: 졸업 리뷰 (격주 미팅)

**참석자**:
- 코어 팀 리드
- 데이터 애널리스트
- 품질 보증
- 문서 (졸업 시)

**안건**:
1. 각 차원의 메트릭 검토
2. 사용자 피드백 논의
3. 연구 검증 평가
4. 졸업 결정
5. 다음 단계 계획

### 4단계: 졸업 실행 (승인 시)

#### 4.1 타입 업데이트

```typescript
// packages/core/src/types-v1.1.ts
export interface PersonalityV1_1 extends Personality {
  // V1 core (unchanged)
  voice: Voice
  patterns: Patterns
  domains: Domain[]
  values: Value[]
  knowledge: Knowledge

  // Graduated V2 features
  big_five?: BigFivePersonality  // Graduated from V2
  linguistic_markers?: LinguisticMarkers  // Graduated from V2
}
```

#### 4.2 프롬프트 업데이트

```typescript
// V1.1 prompt now includes graduated dimensions
export function buildResponsePromptV1_1(
  personality: PersonalityV1_1,
  message: string,
  options: PromptOptions
): string {
  let prompt = buildV1Core(personality, message, options)

  // Add graduated dimensions if present
  if (personality.big_five) {
    prompt += buildBigFivePrompt(personality.big_five)
  }

  if (personality.linguistic_markers) {
    prompt += buildLinguisticMarkersPrompt(personality.linguistic_markers)
  }

  return prompt
}
```

#### 4.3 마이그레이션 가이드

```typescript
// packages/core/src/migration/v1-to-v1.1.ts
export function migrateV1ToV1_1(idiomarkV1: IdiomarkFile): IdiomarkFileV1_1 {
  // If file already has personality_v2, copy graduated fields
  if ('personality_v2' in idiomarkV1 && idiomarkV1.personality_v2) {
    return {
      ...idiomarkV1,
      idiomark: '1.1.0',
      personality: {
        ...idiomarkV1.personality,
        big_five: idiomarkV1.personality_v2.big_five,
        linguistic_markers: idiomarkV1.personality_v2.linguistic_markers
      },
      personality_v2: undefined  // Clean up
    }
  }

  // Otherwise, just update version
  return {
    ...idiomarkV1,
    idiomark: '1.1.0'
  }
}
```

#### 4.4 릴리스 노트

```markdown
# Idiomark 1.1.0 Release Notes

## Graduated Features

### Big Five (OCEAN) Personality
- Graduated from experimental V2 to stable V1
- Based on Costa & McCrae Five Factor Model
- Validated against IPIP-NEO inventory (r > 0.7)

### Linguistic Markers
- Graduated from experimental V2 to stable V1
- Based on LIWC2015 research
- Pronoun usage, hedging, absolutist language detection

## Migration

Existing Idiomark files work unchanged. To use new features:
- Re-extract with `--include-v1.1` flag
- Or run migration tool on existing V2 files

## API Changes

```typescript
// New V1.1 personality interface
import type { PersonalityV1_1 } from '@idiomark/core'

const personality: PersonalityV1_1 = {
  // V1 fields
  voice: { ... },
  // NEW: Graduated V2 fields
  big_five: { ... },
  linguistic_markers: { ... }
}
```
```

---

## 졸업되지 않는 결과

### ITERATE: 개선 후 재테스트

**시점**:
- 메트릭이 근접하지만 미달
- 명확한 개선 경로가 확인됨

**조치**:
- 추출 프롬프트 정교화
- 알고리즘 조정
- 수집 기간 30일 연장
- 재평가

### EXTEND: 수집 기간 연장

**시점**:
- 수집된 데이터 불충분
- 사용량이 증가 중이지만 임계값 미달

**조치**:
- 30일 더 수집 지속
- 메트릭 주간 모니터링
- 연장 종료 시 재평가

### DEPRECATE: V2에서 제거

**시점**:
- 지속적으로 나쁜 메트릭
- 낮은 사용자 관심
- 더 나은 대안 존재

**조치**:
- V2에서 deprecated로 표시
- 문서에서 제거
- 다음 V2 버전에서 제거

---

## 거버넌스

### 졸업 위원회

**구성원**:
- 테크니컬 리드 (의장)
- 데이터 애널리스트
- 품질 보증
- 사용자 대변인 (선택)

**권한**:
- 4분의 3 이상 찬성으로 졸업 승인 가능
- 만장일치로 추가 데이터 요구 가능
- 테크니컬 리드에게 거부권 있음

### 이의 제기 프로세스

차원이 졸업되지 않은 경우:
1. 위원회가 서면 근거 제공
2. 커뮤니티가 데이터와 함께 이의 제기 가능
3. 위원회가 2주 이내 재평가

---

## 추적 대시보드

```typescript
// Public dashboard at https://idiomark.org/v2/progress
interface GraduationDashboard {
  dimensions: Array<{
    name: string
    status: 'BETA' | 'IN_REVIEW' | 'GRADUATED' | 'DEPRECATED'
    metrics: GraduationMetrics
    targetDate: Date
    progress: number  // % to graduation threshold
  }>

  summary: {
    totalGraduated: number
    inBeta: number
    underReview: number
    deprecated: number
  }
}
```

---

## 요약

| 차원 | 목표 월 | 가능성 | 상태 |
|-----------|--------------|-------------|--------|
| Big Five | 2026-05 | 높음 | Beta |
| 언어 마커 | 2026-06 | 높음 | Beta |
| 커뮤니케이션 스타일 | 2026-07 | 중간 | Beta |
| 인지 패턴 | 2026-08 | 중간 | Beta |
| 감정 패턴 | 2026-09 | 중간 | Beta |
| 사회적 역학 | 2026-10 | 낮음/중간 | Beta |

**다음 마일스톤**: 2026-05 첫 차원 졸업 리뷰

---

**문서 소유자**: Idiomark 졸업 위원회
**리뷰 주기**: 격주
**마지막 업데이트**: 2026-02-11
**다음 리뷰**: 2026-03-01
