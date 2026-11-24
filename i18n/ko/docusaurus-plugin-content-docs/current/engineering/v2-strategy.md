# Idiomark V2 전략: 메타 스타일 병렬 개발

## 철학

"브레이킹 체인지"나 메이저 버전 난립 대신 **Meta/Facebook 스타일 접근법**을 취합니다:

- **V1 코어 (안정)** - 검증됨, 하위 호환, 지루하지만 신뢰할 수 있음
- **V2 베타 (실험)** - 병렬로 동작하는 연구 기반 차원
- **데이터 기반 졸업** - 사용량/피드백이 V2 → V1 이동을 결정

이것이 출시하는 방식입니다: **안정적인 제품 + 베타 실험을 동시에**.

---

## 아키텍처

### Idiomark 파일 구조

```typescript
interface IdiomarkFile {
  idiomark: string              // "1.0.0" or "2.0.0-beta"
  personality: Personality  // V1 core (always present)
  personality_v2?: PersonalityV2  // V2 experimental (optional)
}
```

### 성격 버전

| 버전 | 상태 | 필드 | 사용 시점 |
|----------|----------|---------|-------------|
| **V1** | 안정 | `voice`, `patterns`, `domains`, `values`, `knowledge` | 프로덕션, 호환성 보장 |
| **V2** | 베타 | `big_five`, `linguistic_markers`, `communication_style`, `cognitive_patterns`, `emotional_patterns`, `social_dynamics` | 실험, 연구 검증 |

### 폴백 동작

```typescript
// Readers/generators automatically use V2 if available, fall back to V1
export function buildResponsePromptFromIdiomarkFile(idiomarkFile, message, options) {
  const personality = idiomarkFile.personality_v2 || idiomarkFile.personality
  return idiomarkFile.personality_v2
    ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
    : buildResponsePrompt(idiomarkFile.personality, message, options)
}
```

---

## V2 실험적 차원

### 1. Big Five (OCEAN) 모델

연구 기반 성격 심리학 표준:

```typescript
big_five: {
  openness: number           // curiosity, creativity, adventure
  conscientiousness: number  // discipline, organization
  extraversion: number        // social energy
  agreeableness: number       // empathy, cooperation
  neuroticism: number        // emotional stability (low = stable)
}
```

**이유**: 심리학에서 가장 많이 연구된 성격 모델. 커스텀 톤 속성보다 우수.

**성공 지표**: 성격이 더 "일관되게" 느껴지는 LLM 출력

---

### 2. 언어 마커

심리언어학 연구에서 나온 미묘한 언어 패턴:

```typescript
linguistic_markers: {
  pronouns: {
    first_person_singular: number  // "I" = self-focus
    first_person_plural: number    // "we" = group identity
  },
  hedging: {
    frequency: 'low' | 'medium' | 'high'
    common_hedges: ["maybe", "perhaps", "might be"]
  },
  absolutist_language: {
    frequency: number
    common_absolutes: ["always", "never", "every"]
  }
}
```

**이유**: 연구에 따르면 대명사/완화 표현 패턴이 성격을 강하게 예측합니다.

**성공 지표**: 생성된 응답이 완화/절대주의 패턴과 일치

---

### 3. 커뮤니케이션 스타일

```typescript
communication_style: {
  question_frequency: number
  self_disclosure: number
  task_vs_social: number           // -1 (task) to 1 (social)
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant'
}
```

**이유**: 단순한 "톤"이 놓치는 상호작용 스타일을 포착.

**성공 지표**: 채팅이 더 자연스럽고 일관되게 느껴짐

---

### 4. 인지 패턴

```typescript
cognitive_patterns: {
  thinking_style: 'analytical' | 'intuitive' | 'creative'
  decision_making: 'quick' | 'deliberate' | 'data_driven'
  information_processing: 'detailed' | 'big_picture'
}
```

**이유**: 무엇을 생각하는지(WHAT)만큼 어떻게 생각하는지(HOW)가 중요합니다.

**성공 지표**: 응답이 일관된 추론 패턴을 보여줌

---

### 5. 감정 패턴

```typescript
emotional_patterns: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic'
  expressiveness: number
  emotional_contagion: number       // picks up others' emotions
}
```

**이유**: "열정" 하나만으로는 너무 거칩니다.

**성공 지표**: 감정 범위가 더 인간적으로 느껴짐

---

### 6. 사회적 역학

```typescript
social_dynamics: {
  leadership_style: 'directive' | 'collaborative' | 'supportive'
  status_orientation: number
  humor_targets: {
    self_deprecating: boolean
    targets_others: boolean
  }
}
```

**이유**: 사람들이 위계/집단을 어떻게 헤쳐나가는지.

**성공 지표**: 사회적 상호작용이 진정성 있게 느껴짐

---

## 졸업 기준

각 V2 차원에는 명확한 **성공 지표**가 있습니다. 데이터가 다음을 보이면:

| 지표 임계값 | 조치 |
|-----------------|--------|
| 긍정적 피드백 80% 초과 | V1 코어로 졸업 검토 |
| 폴백 10% 미만인 10k 이상 사용 | V1 표준으로 편입 |
| 사용자 만족도와의 명확한 상관관계 | 다음 마이너 버전에 반영 |

이것이 **깨뜨리지 않고 반복하는** 방식입니다.

---

## 사용법

### 사용자용

```typescript
import { IdiomarkReader, loadReader } from '@idiomark/core'

// Load a Idiomark file - automatically uses V2 if available
const reader = await loadReader('./my-personality.idiomark.json')

// Check if V2 data is present
const summary = reader.getPersonalitySummary()
// summary will include V2 fields if personality_v2 exists

// Generate response - automatically uses best available personality data
const response = await reader.respond("What's your opinion?")
```

### 개발자용

```typescript
import { buildResponsePromptFromIdiomarkFile } from '@idiomark/core'

// Automatically uses V2 or falls back to V1
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage, {
  userName: 'User',
  task: 'Answer the question'
})

// Send to LLM...
```

---

## 버저닝 전략

### Idiomark 버전 문자열

- `1.0.0` - V1 코어만 (안정)
- `1.1.0` - V1 코어 + 일부 V2 기능 졸업
- `2.0.0-beta` - V2 실험 활성
- `2.0.0` - V2가 안정화됨 (미래)

### 마이그레이션 경로

1. **1단계** (현재): V2 데이터 선택 사항, 병렬 추출
2. **2단계**: V2 차원에 대한 메트릭 추적
3. **3단계**: 성공한 V2 기능을 V1으로 졸업
4. **4단계**: 검증된 V2 기능을 코어로 하는 V1.1.0

---

## 연구 출처

- [LMLPA: Language Model Linguistic Personality Assessment](https://direct.mit.edu/coli/article/51/2/599/127544/LMLPA-Language-Model-Linguistic-Personality) - MIT
- [Extracting Personality Traits from Online Texts (IJIRSET, 2026)](https://www.ijirset.com/upload/2026/january/62_Extracting%20Personality%20Traits%20from%20Online%20Traits.pdf)
- [Big Five personality model](https://en.wikipedia.org/wiki/Big_Five_personality_traits) - OCEAN
- [Psycholinguistic markers research](https://www.researchgate.net/publication/397105791_Linguistic_feature_selection_for_personality_trait_identification_from_textual_data) - 성격 식별을 위한 특징 선택

---

## 요약

- ✅ V1은 안정 유지, 절대 깨지지 않음
- ✅ V2 실험은 병렬로 동작
- ✅ 하위 호환 - 기존 파일도 여전히 동작
- ✅ 상위 호환 - 새 코드가 V2를 감지하고 사용
- ✅ 데이터 기반 - 메트릭이 졸업 항목을 결정
- ✅ 연구 기반 - 실제 심리언어학에서 나온 차원

**이것이 성격을 출시하는 방법입니다.**
