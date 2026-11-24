# Idiomark V2 구현 로드맵

**버전**: 1.0.0 | **마지막 업데이트**: 2026-02-11 | **상태**: 활성 계획

---

## 요약

이 문서는 Idiomark V2 실험적 기능의 구체적인 구현 로드맵을 개략합니다. 고수준 제품 로드맵과 달리 이 문서는 V2 성격 차원 검증을 위한 **기술적 마일스톤**, **기능 전달**, **데이터 수집**에 집중합니다.

**핵심 원칙**: V2 기능은 안정적인 V1과 병렬로 동작합니다. 성공은 전달이 아닌 데이터로 측정됩니다.

---

## 타임라인 개요

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         V2 IMPLEMENTATION TIMELINE                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Q1 2026                    Q2 2026                    Q3 2026           │
│  │                            │                            │              │
│  ▼                            ▼                            ▼              │
│  ┌─────────┐    ┌─────────────┐    ┌───────────────┐    ┌─────────┐   │
│  │  Phase  │───▶│   Phase 2  │───▶│   Phase 3    │───▶│ Phase 4 │   │
│  │    1    │    │ (Data &    │    │ (Validation & │    │(Graduate│   │
│  │          │    │  Collect)  │    │  Refinement)  │    │   V1.1) │   │
│  └─────────┘    └─────────────┘    └───────────────┘    └─────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 1단계: 기반 (1-4주차) | 2026-02

**목표**: V2 인프라 구축 및 병렬 추출 활성화

### 1.1 코어 타입 시스템 (1주차)

**소유자**: 코어 팀 | **우선순위**: P0

```typescript
// packages/core/src/types-v2.ts
export interface PersonalityV2 {
  big_five?: BigFivePersonality
  linguistic_markers?: LinguisticMarkers
  communication_style?: CommunicationStyle
  cognitive_patterns?: CognitivePatterns
  emotional_patterns?: EmotionalPatterns
  social_dynamics?: SocialDynamics
}

export interface IdiomarkFileV2 extends IdiomarkFile {
  personality_v2?: PersonalityV2
}
```

**산출물**:
- [ ] 모든 V2 인터페이스를 갖춘 `types-v2.ts`
- [ ] TypeScript strict 모드 호환성
- [ ] 모든 필드에 대한 JSDoc 문서
- [ ] 타입 검증 단위 테스트

**성공 기준**:
- 타입 정의가 에러 없이 컴파일
- 모든 V2 필드에 적절한 문서 존재
- V1 IdiomarkFile과의 하위 호환성

---

### 1.2 추출 파이프라인 V2 (2-3주차)

**소유자**: 코어 팀 | **우선순위**: P0

**아키텍처**:

```
                          ┌──────────────────────┐
                          │   PersonalityAnalyzer  │
                          │   (V1 + V2 Mode)     │
                          └──────────┬───────────┘
                                     │
                    ┌────────────────┴────────────────┐
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Analyzer     │             │  V2 Analyzer    │
           │  (Stable)        │             │  (Experimental) │
           └────────┬─────────┘             └────────┬────────┘
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Prompt       │             │  V2 Prompt      │
           │  Builder         │             │  Builder         │
           └──────────────────┘             └─────────────────┘
```

**산출물**:
- [ ] 선택적 활성화가 있는 V2 애널라이저 클래스
- [ ] `enableV2: boolean` 플래그를 지원하는 `analyzeText()`
- [ ] V2 프롬프트 빌더 (`buildResponsePromptV2`)
- [ ] 자동 폴백 로직 (V2 → V1)
- [ ] 폴백 시나리오에 대한 통합 테스트

**코드 예제**:

```typescript
// packages/core/src/analyzer.ts
export class PersonalityAnalyzer {
  constructor(options: {
    provider: LLMProvider
    apiKey: string
    enableV2?: boolean  // NEW: V2 opt-in
  }) {
    this.enableV2 = options.enableV2 ?? false
  }

  async analyze(textSamples: string[]): Promise<AnalysisResult> {
    const v1Result = await this.analyzeV1(textSamples)

    if (!this.enableV2) {
      return v1Result
    }

    // Run V2 analysis in parallel
    const v2Result = await this.analyzeV2(textSamples)

    return {
      ...v1Result,
      personality_v2: v2Result.personality
    }
  }
}
```

**성공 기준**:
- V1과 V2를 독립적으로 실행 가능
- V2 분석이 유효한 `PersonalityV2` 출력 생성
- V2 실패 시 V1으로 폴백 동작
- 분석당 성능 오버헤드 200ms 미만

---

### 1.3 CLI V2 지원 (4주차)

**소유자**: CLI 팀 | **우선순위**: P1

**산출물**:
- [ ] `idiomark extract`를 위한 `--experimental` 플래그
- [ ] 존재 시 V2 데이터를 표시하는 `idiomark info`
- [ ] V2 프롬프트를 자동으로 사용하는 `idiomark chat`
- [ ] V2 스키마를 검사하는 `idiomark validate`

**사용 예제**:

```bash
# Extract with V2 dimensions
idiomark extract --twitter --output me.idiomark.json --experimental

# View V2 data
idiomark info me.idiomark.json
# → Shows both V1 and V2 personality sections

# Chat with V2 personality
idiomark chat me.idiomark.json
# → Automatically detects and uses V2 if available
```

**성공 기준**:
- 모든 CLI 명령어가 V2 데이터를 우아하게 처리
- `--experimental` 플래그가 명확히 문서화됨
- V2 추출 실패 시 에러 메시지가 사용자를 안내

---

## 2단계: 데이터 수집 및 검증 (5-12주차) | 2026-03 - 2026-04

**목표**: 사용 데이터 수집 및 V2 차원 검증

### 2.1 Big Five 구현 (5-6주차)

**소유자**: 코어 팀 | **우선순위**: P0

**연구 기반**: [Big Five personality traits](https://en.wikipedia.org/wiki/Big_Five_personality_traits)

**구현**:

```typescript
// packages/core/src/prompts.ts
const BIG_FIVE_EXTRACTION_PROMPT = `
Analyze the following text and extract Big Five personality traits (OCEAN):

For each trait, provide:
1. Score (0.0 - 1.0)
2. Confidence (0.0 - 1.0)
3. Evidence (2-3 quotes supporting score)

Traits:
- Openness: Curiosity, creativity, preference for variety
- Conscientiousness: Organization, discipline, reliability
- Extraversion: Social energy, assertiveness, enthusiasm
- Agreeableness: Empathy, cooperation, trust in others
- Neuroticism: Emotional stability (LOW score = stable)

Text to analyze:
{text_samples}

Output JSON:
{
  "big_five": {
    "openness": {"score": 0.75, "confidence": 0.85, "evidence": ["..."]},
    "conscientiousness": {...},
    "extraversion": {...},
    "agreeableness": {...},
    "neuroticism": {...}
  }
}
`
```

**산출물**:
- [ ] Big Five 추출 프롬프트
- [ ] LLM 제공자 통합
- [ ] 샘플 성격을 사용한 단위 테스트
- [ ] 알려진 성격에 대한 검증

**성공 기준**:
- 추출이 유효한 OCEAN 점수 생성
- 신뢰도 점수가 텍스트 품질과 상관관계
- 알려진 성격 유형 간 구분 가능

---

### 2.2 언어 마커 (7-8주차)

**소유자**: 코어 팀 | **우선순위**: P1

**연구 기반**: [Linguistic Inquiry and Word Count (LIWC)](https://liwc.wpengine.com/)

**구현 접근법**:

```typescript
// packages/core/src/analyzers/linguistic-markers.ts
export class LinguisticMarkerAnalyzer {
  private pronounPatterns = {
    firstPersonSingular: /\b(I|me|my|mine|myself)\b/gi,
    firstPersonPlural: /\b(we|us|our|ours|ourselves)\b/gi,
    secondPerson: /\b(you|your|yours|yourself|yourselves)\b/gi
  }

  private hedgeWords = [
    'maybe', 'perhaps', 'possibly', 'might', 'could',
    'sort of', 'kind of', 'somewhat', 'rather'
  ]

  private absolutistWords = [
    'always', 'never', 'every', 'all', 'none', 'impossible',
    'absolutely', 'completely', 'totally', 'entirely'
  ]

  analyze(text: string): LinguisticMarkers {
    const wordCount = text.split(/\s+/).length

    // Count pronouns
    const firstSingular = (text.match(this.pronounPatterns.firstPersonSingular) || []).length
    const firstPlural = (text.match(this.pronounPatterns.firstPersonPlural) || []).length
    const second = (text.match(this.pronounPatterns.secondPerson) || []).length

    // Count hedging
    const hedgeCount = this.hedgeWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    // Count absolutist language
    const absolutistCount = this.absolutistWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    return {
      pronouns: {
        first_person_singular: firstSingular / wordCount,
        first_person_plural: firstPlural / wordCount,
        second_person: second / wordCount
      },
      hedging: {
        frequency: this.classifyFrequency(hedgeCount / wordCount),
        common_hedges: this.extractCommonHedges(text)
      },
      absolutist_language: {
        frequency: absolutistCount / wordCount,
        common_absolutes: this.extractCommonAbsolutes(text)
      }
    }
  }

  private classifyFrequency(ratio: number): 'low' | 'medium' | 'high' {
    if (ratio < 0.02) return 'low'
    if (ratio < 0.05) return 'medium'
    return 'high'
  }
}
```

**산출물**:
- [ ] LinguisticMarkerAnalyzer 클래스
- [ ] 패턴 매칭 단위 테스트
- [ ] LIWC 연구 대비 검증
- [ ] 성능 벤치마크 (목표: 1000단어 50ms 미만)

**성공 기준**:
- 정확한 대명사 카운팅
- 완화/절대주의 표현 감지 정밀도 90% 초과
- 성능 목표 달성
- 연구 데이터셋 대비 검증됨

---

### 2.3 커뮤니케이션 스타일 (9-10주차)

**소유자**: 코어 팀 | **우선순위**: P1

**구현**:

```typescript
// packages/core/src/analyzers/communication-style.ts
const COMMUNICATION_STYLE_PROMPT = `
Analyze communication style from the following text:

Metrics to extract:
1. Question Frequency: % of sentences that are questions
2. Self-Disclosure: Amount of personal information shared (0-1)
3. Task vs Social: -1 (purely task-focused) to 1 (purely social)
4. Conflict Approach: direct | diplomatic | avoidant | collaborative
5. Explanation Style: terse | concise | balanced | detailed

Text:
{text_samples}

Output JSON:
{
  "communication_style": {
    "question_frequency": 0.25,
    "self_disclosure": 0.4,
    "task_vs_social": -0.2,
    "conflict_approach": "diplomatic",
    "explanation_style": "detailed",
    "confidence": 0.78
  }
}
`
```

**산출물**:
- [ ] 커뮤니케이션 스타일 추출 프롬프트
- [ ] LLM 통합
- [ ] 분류 로직
- [ ] 다양한 스타일에 대한 테스트 케이스

---

### 2.4 인지 및 감정 패턴 (11-12주차)

**소유자**: 코어 팀 | **우선순위**: P2

**산출물**:
- [ ] 인지 패턴 애널라이저
- [ ] 감정 패턴 애널라이저
- [ ] 결합 추출 파이프라인
- [ ] 검증 프레임워크

---

## 3단계: 검증 및 정교화 (13-20주차) | 2026-05 - 2026-06

**목표**: 품질 측정 및 데이터 기반 반복

### 3.1 A/B 테스팅 프레임워크 (13-14주차)

**소유자**: 데이터 팀 | **우선순위**: P0

**아키텍처**:

```typescript
// packages/core/src/testing/ab-test.ts
export interface ABTestConfig {
  name: string
  description: string
  variants: {
    control: { prompt: string }  // V1 prompt
    treatment: { prompt: string }  // V2 prompt
  }
  metrics: ['preference' | 'quality' | 'accuracy']
}

export class ABTestRunner {
  async runTest(
    personality: PersonalityV2,
    testCases: TestCase[]
  ): Promise<ABTestResults> {
    // Generate responses with both V1 and V2 prompts
    // Collect human evaluations
    // Calculate statistical significance
  }
}
```

**산출물**:
- [ ] A/B 테스트 프레임워크
- [ ] 평가 기준
- [ ] 통계적 유의성 계산기
- [ ] 결과 대시보드

**성공 기준**:
- 하루 100개 이상 테스트 케이스 실행 가능
- 유의미한 차이에 대한 통계적 신뢰도 95% 초과
- 명확한 결과 시각화

---

### 3.2 품질 메트릭 대시보드 (15-16주차)

**소유자**: 데이터 팀 | **우선순위**: P1

**추적할 메트릭**:

| 메트릭 | 설명 | 목표 |
|--------|-------------|--------|
| **추출 성공률** | 완료된 추출의 비율 | 98% 초과 |
| **V2 데이터 커버리지** | V2 데이터가 있는 추출의 비율 | 80% 초과 |
| **사용자 선호** | 블라인드 테스트에서 V2 vs V1 선호 | 60% 초과 |
| **응답 품질** | 사람이 평가한 응답 품질 | 5점 만점 4점 초과 |
| **신뢰도 보정** | 신뢰도 vs 실제 정확도 | ± 10% |
| **성능 오버헤드** | V2 분석의 추가 시간 | 200ms 미만 |

**산출물**:
- [ ] 메트릭 수집 파이프라인
- [ ] 대시보드 UI (웹)
- [ ] 자동 보고
- [ ] 이상 징후 알림 시스템

---

### 3.3 반복 사이클 (17-20주차)

**소유자**: 코어 팀 | **우선순위**: P0

**사이클 프로세스**:

```
┌─────────────────────────────────────────────────────────────┐
│                    VALIDATION CYCLE                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. COLLECT     →  Gather A/B test data                    │
│  2. ANALYZE     →  Identify underperforming dimensions       │
│  3. REFACTOR    →  Improve prompts/algorithms               │
│  4. RETEST      →  Validate improvements                    │
│  5. DECIDE      →  Graduate, iterate, or deprecate         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**산출물**:
- [ ] 주간 분석 리포트
- [ ] 데이터 기반 프롬프트 개선
- [ ] 알고리즘 정교화
- [ ] 졸업 권고

---

## 4단계: V1으로의 졸업 (21-24주차) | 2026-07

**목표**: 검증된 V2 기능을 안정적인 V1으로 승격

### 4.1 졸업 기준 체크리스트

각 V2 차원에 대해 졸업 전 완료:

| 기준 | 임계값 | 상태 |
|-----------|-----------|--------|
| **추출 품질** | 사람 평가 정확도 80% 초과 | ⬜ |
| **사용자 선호** | V2 출력 선호 60% 초과 | ⬜ |
| **사용량** | 30일간 추출 1,000회 초과 | ⬜ |
| **성능** | 오버헤드 200ms 미만 | ⬜ |
| **문서화** | 완전한 가이드와 예제 | ⬜ |
| **테스트** | 코드 커버리지 90% 초과 | ⬜ |
| **안정성** | 실패율 1% 미만 | ⬜ |

---

### 4.2 V1.1.0 릴리스 계획

**소유자**: 릴리스 매니저 | **우선순위**: P0

**파일 형식 변경**:

```typescript
// Idiomark 1.1.0 - V1 core + graduated V2 features
export interface IdiomarkFileV1_1 extends IdiomarkFile {
  idiomark: "1.1.0"

  // V1 core (unchanged)
  personality: Personality

  // Graduated V2 features now in core
  personality_extended?: {
    // Dimensions that graduated from V2
    big_five?: BigFivePersonality  // Likely first graduate
    linguistic_markers?: LinguisticMarkers  // Likely second
  }
}
```

**마이그레이션 가이드**:

```typescript
// Automatic migration for existing files
export function migrateV2ToV1_1(idiomarkV2: IdiomarkFileV2): IdiomarkFileV1_1 {
  return {
    ...idiomarkV2,
    idiomark: "1.1.0",
    personality_extended: {
      big_five: idiomarkV2.personality_v2?.big_five,
      linguistic_markers: idiomarkV2.personality_v2?.linguistic_markers
    }
  }
}
```

**산출물**:
- [ ] 마이그레이션 도구
- [ ] 하위 호환성 셈
- [ ] 문서 업데이트
- [ ] 릴리스 노트
- [ ] Changelog

**성공 기준**:
- 모든 기존 Idiomark 파일을 읽을 수 있음
- 마이그레이션이 데이터 손실 없이 완료
- 사용자를 위한 명확한 업그레이드 경로

---

## 리스크 관리

### 기술 리스크

| 리스크 | 영향 | 완화 | 소유자 |
|------|--------|------------|--------|
| **V2 추출 실패** | 높음 | V1으로 우아한 폴백 | 코어 |
| **낮은 V2 품질** | 높음 | 릴리스 전 A/B 테스팅 | 데이터 |
| **성능 저하** | 중간 | 캐싱, 레이지 로딩 | 코어 |
| **타입 혼동** | 중간 | 엄격한 TypeScript, 런타임 검증 | 코어 |

### 운영 리스크

| 리스크 | 영향 | 완화 | 소유자 |
|------|--------|------------|--------|
| **낮은 채택률** | 중간 | 명확한 문서, 예제 | 문서 |
| **지원 부담** | 중간 | 셀프서비스 진단 | 코어 |
| **오도하는 데이터** | 높음 | 신뢰도 점수, 면책 조항 | 데이터 |

---

## 리소스 요구사항

### 엔지니어링 공수

| 단계 | 기간 | 엔지니어 | 총 주차 |
|-------|----------|------------|-------------|
| 1단계 | 4주 | 2명 | 8 |
| 2단계 | 8주 | 2명 | 16 |
| 3단계 | 8주 | 1명 | 8 |
| 4단계 | 4주 | 2명 | 8 |
| **합계** | **24주** | **약 2 FTE** | **40주** |

### 인프라

- [ ] A/B 테스팅 스토리지 (PostgreSQL)
- [ ] 메트릭 데이터베이스 (TimescaleDB)
- [ ] 결과 대시보드 (Next.js)
- [ ] 평가 파이프라인 (Python 스크립트)

---

## 마일스톤과 의존성

```
┌───────────────────────────────────────────────────────────────────────────┐
│                      MILESTONE TIMELINE                                │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  WK 4                   WK 12                   WK 24                 │
│  │                         │                       │                    │
│  ▼                         ▼                       ▼                    │
│  ┌──────────┐        ┌──────────┐         ┌──────────┐             │
│  │V1+V2 CLI │        │All V2    │         │V1.1      │             │
│  │Working   │────────▶│Dimensions │────────▶│Release   │             │
│  │          │        │Extracting │         │          │             │
│  └──────────┘        └──────────┘         └──────────┘             │
│                                                                       │
└───────────────────────────────────────────────────────────────────────────┘
```

**크리티컬 패스**:
1. 타입 → 추출 파이프라인 → CLI (1단계)
2. Big Five → 언어 마커 → 커뮤니케이션 (2단계)
3. A/B 프레임워크 → 데이터 수집 → 분석 (3단계)
4. 졸업 → 마이그레이션 → V1.1 릴리스 (4단계)

---

## 성공 지표

### 1단계 성공
- [ ] CLI 명령어의 100%가 V2 데이터 처리
- [ ] V2 추출이 유효한 결과 생성
- [ ] 실패 케이스의 100%에서 V1 폴백 동작

### 2단계 성공
- [ ] 6개 V2 차원 모두 구현
- [ ] 테스트 추출 500회 이상 완료
- [ ] 추출 성공률 70% 초과

### 3단계 성공
- [ ] A/B 테스트 평가 1,000회 이상
- [ ] 2개 이상 차원의 통계적 유의성 달성
- [ ] 명확한 졸업 권고

### 4단계 성공
- [ ] 2개 이상 V2 차원이 V1으로 졸업
- [ ] 하위 호환성을 갖춘 V1.1.0 릴리스
- [ ] 사용자의 90% 이상이 성공적으로 마이그레이션

---

## 다음 단계

1. **즉시 (이번 주)**:
   - [ ] 이 로드맵 검토 및 승인
   - [ ] 1단계 티켓 배정
   - [ ] 프로젝트 추적 설정

2. **단기 (다음 2주)**:
   - [ ] types-v2.ts 완료
   - [ ] 추출 파이프라인 구현
   - [ ] CLI --experimental 플래그 추가

3. **중기 (다음 8주)**:
   - [ ] 모든 V2 차원 완료
   - [ ] A/B 테스팅 프레임워크 시작
   - [ ] 데이터 수집 시작

---

**문서 소유자**: Idiomark 코어 팀
**리뷰 주기**: 1-2단계 동안 주간, 3-4단계 동안 격주
**마지막 업데이트**: 2026-02-11
**다음 리뷰**: 2026-02-18
