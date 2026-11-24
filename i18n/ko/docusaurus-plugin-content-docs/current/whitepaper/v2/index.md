# Idiomark v2: 성격 포착의 미래

**상태**: Vision | **버전**: 2.0.0 | **날짜**: 2026년 2월

*이 문서는 Idiomark의 미래 비전을 담고 있습니다. 현재 안정 명세는 [v1.0](/whitepaper/v1)을 참조하세요.*

---

## 초록

Idiomark v2는 프로토콜을 **보편적 성격 포착** 방향으로 확장합니다 — 커뮤니티 주도 어댑터를 통해 플랫폼 지원을 넓히고, 확립된 심리학 프레임워크를 통해 성격 분석을 심화합니다.

이 문서는 Idiomark의 진화 로드맵을 설명합니다: 60개 이상의 어댑터에서 무한한 플랫폼 지원으로, 그리고 핵심 성격 차원에서 포괄적인 심리학적 모델링으로.

---

## 목차

1. [보편적 비전](#1-universal-vision)
2. [확장 성격 차원](#2-extended-personality-dimensions)
3. [보편 어댑터 프레임워크](#3-universal-adapter-framework)
4. [크로스 플랫폼 지식 그래프](#4-cross-platform-knowledge-graphs)
5. [문화적 적응](#5-cultural-adaptation)
6. [시간에 따른 성격 변화](#6-temporal-personality-evolution)
7. [이진 포맷](#7-binary-format)
8. [로드맵](#8-roadmap)

---

## 1. 보편적 비전 {#1-universal-vision}

### 1.1 다수에서 무한으로

Idiomark v2는 어떤 개발자든 어떤 플랫폼을 위한 어댑터를 만들 수 있는 **커뮤니티 어댑터 프레임워크**를 도입합니다.

이것은 다음을 가능하게 합니다:
- **어떤 플랫폼이든** — 개발자가 공개 콘텐츠가 있는 플랫폼의 어댑터를 생성
- **미래 대응성** — 커뮤니티가 어댑터를 만드는 대로 새로운 플랫폼 지원
- **글로벌 규모** — 지역 플랫폼, 지역 네트워크, 틈새 커뮤니티

### 1.2 보편적 성격 포착

현재 차원(voice, patterns, domains, values, knowledge)을 넘어, v2는 다음을 도입합니다:

| 카테고리 | 상태 |
|----------|--------|
| **핵심 차원** | ✅ Voice, patterns, domains, values, knowledge |
| **Big Five** | 🔄 개방성, 성실성, 외향성, 우호성, 신경성 |
| **언어학적 마커** | 🔄 1/3인칭 사용, 대명사 패턴, 관사 비율 |
| **인지 패턴** | 🔄 분석적/구체적 사고, 서사 구조 |
| **문화적 차원** | ⏳ 문화별 커뮤니케이션 스타일 |
| **시간적 변화** | ⏳ 시간에 따른 성격 변화 |

---

## 2. 확장 성격 차원 {#2-extended-personality-dimensions}

### 2.1 Big Five 통합

```json
{
  "personality_v2": {
    "big_five": {
      "openness": 0.92,
      "conscientiousness": 0.78,
      "extraversion": 0.65,
      "agreeableness": 0.71,
      "neuroticism": 0.34
    }
  }
}
```

### 2.2 언어학적 마커 분석

```json
{
  "personality_v2": {
    "linguistic_markers": {
      "first_person_singular": 0.08,
      "first_person_plural": 0.03,
      "second_person": 0.12,
      "third_person": 0.04,
      "articles": 0.15,
      "prepositions": 0.11
    }
  }
}
```

### 2.3 인지 패턴 탐지

```json
{
  "personality_v2": {
    "cognitive_patterns": {
      "analytical_thinking": 0.87,
      "concrete_thinking": 0.45,
      "abstract_thinking": 0.82,
      "narrative_structure": "linear_with_examples",
      "reasoning_style": "evidence_based"
    }
  }
}
```

---

## 3. 보편 어댑터 프레임워크 {#3-universal-adapter-framework}

### 3.1 커뮤니티 어댑터 레지스트리

어떤 개발자든 어댑터를 기여할 수 있습니다:

```typescript
import { UniversalAdapter } from '@idiomark/adapters'

export default class MyPlatformAdapter implements UniversalAdapter {
  async register(): Promise<void> {
    // Register with community registry
  }

  async fetchContent(user: string): Promise<UniversalContent[]> {
    // Fetch from your platform
  }

  normalizeContent(raw: any): UniversalNormalizedContent {
    // Normalize to Idiomark intermediate format
  }
}
```

### 3.2 어댑터 요구사항

- **스키마 준수** — Idiomark 중간 포맷을 출력해야 합니다
- **프라이버시** — 공개 데이터만, 비공개 콘텐츠 없음
- **Rate Limits** — 플랫폼 rate limit을 준수
- **테스트** — 테스트 스위트를 포함해야 합니다

### 3.3 플랫폼 카테고리

| 카테고리 | 현재 | 비전 |
|----------|---------|--------|
| 소셜 미디어 | 12+ | ∞ |
| 개발 | 7+ | ∞ |
| 포럼 | 6+ | ∞ |
| 콘텐츠 | 12+ | ∞ |
| 전문직 | 3+ | ∞ |
| 게이밍 | 7+ | ∞ |
| 건강 | 4+ | ∞ |
| 이메일 | 2+ | ∞ |
| **합계** | 60 | ∞ |

---

## 4. 크로스 플랫폼 지식 그래프 {#4-cross-platform-knowledge-graphs}

여러 플랫폼에 걸친 콘텐츠에서 드러나는 전문성을 추출합니다:

```json
{
  "personality_universal": {
    "domains_unlimited": [
      {
        "name": "cross_platform_development",
        "confidence": 0.94,
        "sources": ["github", "stackoverflow", "devto", "reddit"],
        "evidence_count": 847
      }
    ]
  }
}
```

---

## 5. 문화적 적응 {#5-cultural-adaptation}

V2는 문화적 맥락에 적응하는 AI 응답을 가능하게 합니다:

```typescript
const culturalResponse = await reader.respond(
  "Explain this concept",
  {
    targetCulture: "jp",
    formality: "high",
    indirectness: 0.8
  }
)
```

---

## 6. 시간에 따른 성격 변화 {#6-temporal-personality-evolution}

성격이 시간에 따라 어떻게 진화하는지 추적합니다:

```json
{
  "temporal_evolution": {
    "2024-01": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-06": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-01": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## 7. 이진 포맷 {#7-binary-format}

V2는 다음을 위한 `.idiomarkb` 이진 파일을 도입합니다:
- 효율적인 저장과 빠른 파싱
- 추가 데이터 타입 지원
- 섹션 수준 권한
- 압축과 암호화

---

## 8. 로드맵 {#8-roadmap}

### 1단계: 기반 ✅
- 핵심 Idiomark 포맷
- 60개 이상의 어댑터
- CLI, SDK, 웹
- 다국어 문서

### 2단계: 확장 차원 🔄
- Big Five 통합
- 언어학적 마커
- 인지 패턴
- 보편 어댑터 프레임워크

### 3단계: 보편 플랫폼 ⏳
- 문화적 적응
- 시간적 변화
- 커뮤니티 어댑터 마켓플레이스
- 무한한 플랫폼 지원
- 이진 포맷

---

## 결론

Idiomark v2는 성격 포착의 미래를 나타냅니다:

- **무한한 플랫폼 지원** — 커뮤니티 어댑터를 통한 어떤 플랫폼이든
- **확장 차원** — Big Five, 언어학적 마커, 인지 패턴
- **문화적 적응** — 성격은 문화적 맥락에 따라 달라짐
- **시간적 변화** — 시간에 따라 추적되는 성격
- **이진 포맷** — 효율적, 암호화, 권한 부여

이 비전은 Idiomark v1의 안정적인 기반 위에 세워져, 모든 플랫폼과 문화와 맥락에서 진정으로 인간적으로 느껴지는 AI를 가능하게 합니다.

---

**Copyright © 2026 Idiomark Contributors**

**라이선스**: MIT
