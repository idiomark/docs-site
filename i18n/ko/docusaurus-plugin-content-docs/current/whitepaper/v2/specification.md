# Idiomark v2.0 기술 명세

**상태**: Vision | **버전**: 2.0.0 | **날짜**: 2026년 2월

---

## 확장 파일 포맷

`.idiomark` 파일 v2.0은 선택적 v2 차원으로 v1.0을 확장합니다:

```json
{
  "idiomark": "2.0.0",
  "id": "idiomark_universal_abc123",
  "created": "2026-02-13T00:00:00Z",
  "updated": "2026-02-13T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github", "reddit", "linkedin"]
    },
    "extraction": {
      "date": "2026-02-13T00:00:00Z",
      "sample_size": 10000,
      "timeframe": {
        "from": "2025-01-01T00:00:00Z",
        "to": "2026-02-13T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  },
  "personality_v2": {
    "big_five": { ... },
    "linguistic_markers": { ... },
    "cognitive_patterns": { ... },
    "cultural_dimensions": { ... },
    "temporal_evolution": { ... }
  }
}
```

---

## v2 성격 차원

### Big Five (OCEAN)

표준 심리학 프레임워크:

| 필드 | 타입 | 범위 | 설명 |
|-------|------|-------|-------------|
| openness | number | 0.0-1.0 | 경험에 대한 개방성 |
| conscientiousness | number | 0.0-1.0 | 체계성, 신뢰성 |
| extraversion | number | 0.0-1.0 | 사교성, 자기주장성 |
| agreeableness | number | 0.0-1.0 | 협동성, 공감 능력 |
| neuroticism | number | 0.0-1.0 | 정서적 안정성 |

### Linguistic Markers

통계적 언어 패턴:

| 필드 | 타입 | 범위 | 설명 |
|-------|------|-------|-------------|
| first_person_singular | number | 0.0-1.0 | "I", "me", "my" 빈도 |
| first_person_plural | number | 0.0-1.0 | "we", "us", "our" 빈도 |
| second_person | number | 0.0-1.0 | "you", "your" 빈도 |
| third_person | number | 0.0-1.0 | "he", "she", "they" 빈도 |
| impersonal_pronouns | number | 0.0-1.0 | "one", "people", "it" 빈도 |
| articles | number | 0.0-1.0 | "a", "an", "the" 빈도 |
| prepositions | number | 0.0-1.0 | "in", "on", "at" 빈도 |
| conjunctions | number | 0.0-1.0 | "and", "but", "or" 빈도 |

### Cognitive Patterns

사고와 추론의 패턴:

| 필드 | 타입 | 값 | 설명 |
|-------|------|--------|-------------|
| analytical_thinking | number | 0.0-1.0 | 논리적이고 체계적인 추론 |
| concrete_thinking | number | 0.0-1.0 | 실용적이고 구체적인 초점 |
| abstract_thinking | number | 0.0-1.0 | 개념적이고 이론적인 초점 |
| narrative_structure | string | linear, circular, examples | 스토리텔링 스타일 |
| reasoning_style | string | evidence_based, intuitive, emotional | 판단의 근거 |

### Cultural Dimensions

문화별 커뮤니케이션:

| 필드 | 타입 | 값 | 설명 |
|-------|------|--------|-------------|
| target_culture | string | en, jp, de, fr 등 | 주요 문화 코드 |
| formality_level | string | casual, neutral, formal, high | 어투의 격식 |
| context_style | string | low, high | 직접적 vs 간접적 |
| individualism | number | 0.0-1.0 | 개인 vs 집단 초점 |

### Temporal Evolution

시간에 따른 성격:

```json
{
  "temporal_evolution": {
    "2024-Q1": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-Q2": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-Q1": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## 보편 어댑터 명세

### 어댑터 인터페이스

```typescript
interface UniversalAdapter {
  register(): Promise<void>
  fetchContent(user: string): Promise<UniversalContent[]>
  normalizeContent(raw: any): UniversalNormalizedContent
}
```

### 중간 포맷

모든 어댑터는 Idiomark 중간 포맷을 출력합니다:

```json
{
  "platform": "platform_name",
  "user": "username_or_id",
  "content": [
    {
      "id": "content_id",
      "text": "Content text",
      "timestamp": "2026-02-13T00:00:00Z",
      "metadata": { ... }
    }
  ]
}
```

### 품질 지표

| 지표 | 임계값 | 설명 |
|--------|-----------|-------------|
| extraction_rate | > 90% | 성공적으로 가져온 콘텐츠 |
| parsing_accuracy | > 95% | 올바르게 파싱됨 |
| privacy_compliance | 100% | 공개 데이터만 사용 |

---

## 하위 호환성

v2.0 파일은 v1.0과 호환되어야 「반드시(MUST)」 합니다:

| 요구사항 | 명세 |
|------------|---------------|
| v1 필드 | 모든 v1.0 필드가 필수 |
| v2 필드 | 선택적, 확장 전용 |
| 검증 | v1.0 스키마 검증을 통과해야 함 |
| 마이그레이션 | v1.0 리더는 v2.0 필드를 무시 |

---

## 버전 마이그레이션

### v1.0 → v2.0 마이그레이션 스크립트

```javascript
function migrateToV2(v1File) {
  return {
    idiomark: "2.0.0",
    id: v1File.id,
    created: v1File.created,
    updated: new Date().toISOString(),
    metadata: v1File.metadata,
    personality: v1File.personality,
    personality_v2: {
      big_five: extractBigFive(v1File),
      linguistc_markers: extractLinguisticMarkers(v1File),
      cognitive_patterns: extractCognitivePatterns(v1File),
      cultural_dimensions: extractCulturalDimensions(v1File),
      temporal_evolution: initializeTemporalTracking()
    }
  };
}
```

---

## 검증 규칙

### 필수 v1 필드

모든 v2.0 파일은 유효한 v1.0 필드를 「반드시(MUST)」 포함해야 합니다:
- `idiomark` 버전 문자열
- `id` 고유 식별자
- `created` ISO 8601 타임스탬프
- 최소한 `tone.primary`를 갖춘 `personality.voice` 객체

### 선택적 v2 필드

v2.0 차원은 「선택적(OPTIONAL)」입니다:
- `personality_v2.big_five`
- `personality_v2.linguistic_markers`
- `personality_v2.cognitive_patterns`
- `personality_v2.cultural_dimensions`
- `personality_v2.temporal_evolution`

### 실험적 필드 표시

신뢰도가 충분하지 않은 v2.0 차원은 표시되어야 합니다:

```json
{
  "personality_v2": {
    "big_five": {
      "_experimental": true,
      "_confidence": 0.42
    }
  }
}
```

---

**Copyright © 2026 Idiomark Contributors**

**라이선스**: MIT
