# Idiomark v1.0 기술 명세

**현재**: Production | **버전**: 1.0.0 | **상태**: Stable

---

## 파일 포맷

`.idiomark` 파일은 다음 구조를 따릅니다:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-01-15T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-10-15T00:00:00Z",
        "to": "2025-01-15T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

---

## 성격 차원

### Voice

엔티티가 소통하는 방식을 정의합니다:

| 필드 | 타입 | 범위 | 설명 |
|-------|------|-------|-------------|
| tone.primary | string | - | 주요 톤 서술어 |
| tone.secondary | string | - | 보조 톤 서술어 |
| tone.confidence | number | 0.0-1.0 | 톤 분류에 대한 신뢰도 |
| formality | number | 0.0-1.0 | 0.0=캐주얼, 1.0=격식 |
| humor | number | 0.0-1.0 | 0.0=진지, 1.0=매우 유머러스 |
| sarcasm | number | 0.0-1.0 | 0.0=진심, 1.0=질퍽한 냉소 |
| enthusiasm | number | 0.0-1.0 | 0.0=밋밋, 1.0=높은 에너지 |
| directness | number | 0.0-1.0 | 0.0=완곡, 1.0=노골적 |

### Patterns

통계적 커뮤니케이션 패턴:

| 필드 | 타입 | 설명 |
|-------|------|-------------|
| sentence_length.mean | number | 단어 기준 평균 문장 길이 |
| sentence_length.stddev | number | 평균으로부터의 표준편차 |
| emoji_usage.frequency | string | "low", "medium", "high" |
| emoji_usage.top_emojis | array[] | 가장 자주 사용되는 이모지 |
| emoji_usage.position | string | "start", "end", "mixed" |
| punctuation.exclamation_frequency | number | 문장 대비 느낌표 비율 |
| punctuation.question_frequency | number | 문장 대비 물음표 비율 |
| punctuation.ellipsis_usage | string | "low", "medium", "high" |

### Domains

전문성의 영역:

| 필드 | 타입 | 설명 |
|-------|------|-------------|
| name | string | 도메인 이름 (예: "javascript") |
| confidence | number | 0.0-1.0 신뢰도 점수 |
| evidence | array[] | 뒷받침하는 증거 유형 |

### Values

추론된 신념과 입장:

| 필드 | 타입 | 설명 |
|-------|------|-------------|
| name | string | 가치 이름 (예: "open_source") |
| sentiment | string | "positive", "negative", "neutral" |
| confidence | number | 0.0-1.0 신뢰도 점수 |

### Knowledge

구체적인 엔티티와 개념:

| 필드 | 타입 | 설명 |
|-------|------|-------------|
| frequent_terms | array[] | 가장 흔한 기술 용어 |
| mentions.people | array[] | 자주 언급되는 사람 |
| mentions.projects | array[] | 자주 언급되는 프로젝트 |
| mentions.organizations | array[] | 자주 언급되는 조직 |
| topics.primary | array[] | 주요 논의 토픽 |
| topics.secondary | array[] | 부차적 논의 토픽 |

---

## 검증 규칙

### 필수 필드

모든 Idiomark 파일은 다음을 「반드시(MUST)」 포함해야 합니다:
- `idiomark` 버전 문자열
- `id` 고유 식별자
- `created` ISO 8601 타임스탬프
- 최소한 `tone.primary`를 갖춘 `personality.voice` 객체

### 스키마 검증

```typescript
import { Validator } from '@idiomark/core'

const result = Validator.validate(idiomarkFile)

if (!result.valid) {
  console.error('Validation failed:', result.errors)
}
```

### 최소 신뢰도 임계값

신뢰도가 0.5 미만(< 0.5)인 성격 차원은 제외하거나 실험적(experimental)으로 표시해야 합니다:

```json
{
  "domains": [
    {
      "name": "rust",
      "confidence": 0.42,
      "_experimental": true
    }
  ]
}
```

---

## 버전 호환성

| 버전 | 변경 사항 |
|---------|---------|
| 1.0.0 | 최초 안정 릴리스 |
| 1.1.0 | `metadata.entity.sources` 배열 추가 |
| 1.2.0 | `personality.knowledge.mentions.organizations` 추가 |

---

**Copyright © 2026 Idiomark Contributors**

**라이선스**: MIT
