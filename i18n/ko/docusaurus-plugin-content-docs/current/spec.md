# Idiomark 명세 v1.0

**상태**: Draft | **버전**: 1.0.0-draft | **날짜**: 2026-02-10

---

## 초록

**Idiomark**는 AI 애플리케이션을 위해 인간의 성격과 커뮤니케이션 스타일을 표현하는 표준화된 형식을 정의합니다. 이 명세는 다음을 다룹니다:

1. 소셜 플랫폼으로부터의 데이터 추출
2. 성격 분석과 정량화
3. 파일 형식 명세 (.idiomark)
4. 추론 통합 패턴
5. 보안과 프라이버시 고려 사항

---

## 목차

1. [개요](#overview)
2. [용어](#terminology)
3. [Idiomark 파일 형식](#the-idiomark-file-format)
4. [추출 과정](#extraction-process)
5. [성격 모델](#personality-model)
6. [추론 통합](#inference-integration)
7. [보안 고려 사항](#security-considerations)
8. [구현 가이드](#implementation-guide)

---

## 개요 {#overview}

### 설계 원칙

1. **모델 중립** - Idiomark는 어떤 AI 모델과도 동작합니다 (GPT, Claude, Llama 등)
2. **플랫폼 보편성** - 공개/발행된 콘텐츠가 있는 어떤 플랫폼에서도 추출합니다
3. **프라이버시 우선** - 원본 데이터는 절대 사용자의 통제를 벗어나지 않습니다
4. **확장 가능** - 호환성을 깨지 않고 새로운 성격 차원을 추가할 수 있습니다
5. **사람이 읽을 수 있음** - Idiomark 파일은 JSON으로, 읽고 디버깅하기 쉽습니다

### 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────────┐
│                        USER LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Mastodon │ ...     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                     Idiomark EXTRACTOR                           │
├─────────────────────────────────────────────────────────────┤
│  • OAuth authentication                                      │
│  • Data fetching (posts, comments, reactions)                │
│  • Normalization to intermediate format                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   Idiomark ANALYZER                               │
├─────────────────────────────────────────────────────────────┤
│  • NLP processing (sentiment, tone patterns)                │
│  • Statistical analysis (frequencies, distributions)        │
│  • Domain extraction (topics, expertise)                    │
│  • Value inference (beliefs, positions)                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    .Idiomark FILE OUTPUT                          │
├─────────────────────────────────────────────────────────────┤
│  Structured JSON personality blueprint                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   INFERENCE LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Idiomark + User Query → Enhanced System Prompt → AI Response   │
└─────────────────────────────────────────────────────────────┘
```

---

## 용어 {#terminology}

| 용어 | 정의 |
|------|------------|
| **개체(Entity)** | 표현 대상이 되는 사람, 브랜드 또는 캐릭터 |
| **소스(Source)** | 개체가 콘텐츠를 발행한 플랫폼 또는 서비스 (Twitter, GitHub 등) |
| **추출(Extraction)** | 소스에서 데이터를 가져오는 과정 |
| **분석(Analysis)** | 원본 데이터를 성격 지표로 변환하는 과정 |
| **청사진(Blueprint)** | Idiomark 형식으로 구조화된 성격 출력물 |
| **주입(Injection)** | AI 추론 호출에 Idiomark 청사진을 적용하는 것 |

---

## Idiomark 파일 형식 {#the-idiomark-file-format}

### 파일 구조

`.idiomark` 파일은 다음 구조를 가진 JSON 문서입니다:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 1250,
      "timeframe": {
        "from": "2023-01-01T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  },
  "personality": {
    "voice": {},
    "patterns": {},
    "domains": [],
    "values": [],
    "knowledge": {}
  },
  "signature": "<hash>"
}
```

### 성격 객체

#### Voice

개체가 어떻게 소통하는지 정의합니다:

```json
"voice": {
  "tone": {
    "primary": "casual",
    "secondary": "humorous",
    "confidence": 0.87
  },
  "formality": 0.3,
  "humor": 0.8,
  "sarcasm": 0.6,
  "enthusiasm": 0.7,
  "directness": 0.5
}
```

**값 범위**: 0.0부터 1.0까지

**톤 옵션**: `casual`, `formal`, `professional`, `friendly`, `sarcastic`, `dry`, `enthusiastic`, `technical`, `poetic`, `abrupt`

#### Patterns

커뮤니케이션의 통계적 패턴입니다:

```json
"patterns": {
  "sentence_length": {
    "mean": 12.4,
    "stddev": 5.2,
    "distribution": "normal"
  },
  "paragraph_length": {
    "mean": 2.1,
    "stddev": 1.3
  },
  "emoji_usage": {
    "frequency": "high",
    "top_emojis": ["🚀", "💻", "🔥", "👀"],
    "position": "end"
  },
  "punctuation": {
    "exclamation_frequency": 0.12,
    "question_frequency": 0.08,
    "ellipsis_usage": "low"
  },
  "capitalization": {
    "all_caps_frequency": 0.02,
    "random_caps": false
  }
}
```

#### Domains

지식과 전문성의 영역입니다:

```json
"domains": [
  {
    "name": "javascript",
    "confidence": 0.92,
    "evidence": ["technical_terms", "code_blocks", "project_mentions"]
  },
  {
    "name": "crypto",
    "confidence": 0.78,
    "evidence": ["terminology", "community_engagement"]
  }
]
```

#### Values

추론된 신념과 입장입니다:

```json
"values": [
  {
    "name": "open_source",
    "sentiment": "positive",
    "confidence": 0.89
  },
  {
    "name": "privacy",
    "sentiment": "positive",
    "confidence": 0.85
  },
  {
    "name": "centralization",
    "sentiment": "negative",
    "confidence": 0.72
  }
]
```

#### Knowledge

자주 언급되는 특정 개체와 개념입니다:

```json
"knowledge": {
  "frequent_terms": ["react", "typescript", "web3", "github"],
  "mentions": {
    "people": ["@dan_abramov", "@sebastienlorber"],
    "projects": ["react", "nextjs", "tailwindcss"],
    "organizations": ["vercel", "facebook", "openai"]
  },
  "topics": {
    "primary": ["frontend", "web_development"],
    "secondary": ["ai", "crypto", "gaming"]
  }
}
```

---

## 추출 과정 {#extraction-process}

### 지원되는 소스

| 플랫폼 | 데이터 유형 | 인증 | 상태 |
|----------|------------|----------------|--------|
| Twitter | 트윗, 답글, 좋아요 | OAuth 2.0 | ✅ Planned |
| GitHub | 이슈, PR, 댓글, 저장소 | OAuth/Token | ✅ Planned |
| Reddit | 포스트, 댓글, 업보트 | OAuth | ✅ Planned |
| LinkedIn | 포스트, 댓글 | OAuth 2.0 | 🔄 Roadmap |
| Mastodon | 포스트, 부스트 | OAuth 2.0 | 🔄 Roadmap |
| YouTube | 댓글, 자막 | OAuth 2.0 | 🔄 Roadmap |
| Discord | 메시지 | Bot Token | 🔄 Roadmap |
| 범용 | RSS, Atom, JSON 피드 | N/A | ✅ Planned |

### 추출 흐름

```mermaid
sequenceDiagram
    participant User
    participant Idiomark_CLI
    participant Source
    participant Analyzer
    participant Output

    User->>Idiomark_CLI: idiomark extract --twitter --github
    Idiomark_CLI->>Source: OAuth authorization
    Source-->>Idiomark_CLI: Access token
    Idiomark_CLI->>Source: Fetch recent content
    Source-->>Idiomark_CLI: Raw data (posts, comments)
    Idiomark_CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### 샘플 크기 요구 사항

| 최소 콘텐츠 | 권장 | 최적 |
|-----------------|-------------|---------|
| 500 단어 | 2,500 단어 | 10,000+ 단어 |
| ~50 포스트 | ~250 포스트 | ~1,000+ 포스트 |
| 1개월 | 6개월 | 12개월 이상 |

---

## 성격 모델 {#personality-model}

### 차원 정의

#### 격식 (Formality) (0.0 - 1.0)
- **0.0**: 매우 캐주얼 (속어, 약어, 문장 부호 없음)
- **0.5**: 혼합 (전문적이지만 친근함)
- **1.0**: 매우 격식 있음 (완전한 문장, 올바른 문법, 정중함)

#### 유머 (Humor) (0.0 - 1.0)
- **0.0**: 진지함/유머 없음
- **0.5**: 가끔 농담
- **1.0**: 끊임없는 유머, 농담, 말장난

#### 비꼼 (Sarcasm) (0.0 - 1.0)
- **0.0**: 문자 그대로, 진심 어림
- **0.5**: 약간의 비꼼
- **1.0**: 짙은 비꼼과 아이러니

#### 열정 (Enthusiasm) (0.0 - 1.0)
- **0.0**: 단조로움, 무표정, 차분함
- **0.5**: 보통의 에너지
- **1.0**: 높은 에너지, 느낌표, 신나는 텐션

#### 직접성 (Directness) (0.0 - 1.0)
- **0.0**: 간접적, 완곡함, 정중함
- **0.5**: 균형 잡힌 직접성
- **1.0**: 노골적, 솔직함, 필터 없음

### 분석 알고리즘

#### 톤 분류
- **방법**: 트랜스포머 기반 감성 분석 + 패턴 매칭
- **학습**: 라벨링된 톤을 갖춘 소셜 미디어 코퍼스
- **신뢰도**: 모델의 확신 점수

#### 패턴 추출
- **방법**: n-그램, 문장 부호, 이모지 사용의 통계적 분석
- **스무딩**: 변화를 반영하기 위한 시간 이동 평균

#### 도메인 추출
- **방법**: TF-IDF + 토픽 모델링 (LDA/BERTopic)
- **검증**: 알려진 도메인 어휘와 교차 참조

---

## 추론 통합 {#inference-integration}

### 프롬프트 템플릿

```python
def generate_idiomark_prompt(user_query: str, idiomark_data: dict) -> str:
    """Generate a system prompt with Idiomark personality injection."""

    voice = idiomark_data['personality']['voice']
    patterns = idiomark_data['personality']['patterns']

    prompt = f"""You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: {voice['tone']['primary']} (confidence: {voice['tone']['confidence']})
- Formality: {voice['formality']} (0.0=casual, 1.0=formal)
- Humor: {voice['humor']} (0.0=serious, 1.0=very humorous)
- Sarcasm: {voice['sarcasm']} (0.0=sincere, 1.0=heavily sarcastic)
- Enthusiasm: {voice['enthusiasm']} (0.0=flat, 1.0=high energy)
- Directness: {voice['directness']} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: {patterns['emoji_usage']['frequency']}
- Typical sentence length: {patterns['sentence_length']['mean']} words
- Exclamation frequency: {patterns['punctuation']['exclamation_frequency']}

DOMAINS: {', '.join([d['name'] for d in idiomark_data['personality']['domains']])}

VALUES: {', '.join([v['name'] for v in idiomark_data['personality']['values']])}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: {user_query}
"""

    return prompt
```

### 모델 호환성

| 모델 | 통합 방식 | 테스트됨 |
|-------|-------------------|--------|
| GPT-4 | 시스템 프롬프트 | ✅ |
| GPT-3.5 | 시스템 프롬프트 | ✅ |
| Claude 3 | 시스템 프롬프트 | ✅ |
| Llama 2 | 프롬프트 접두사 | 🔄 |
| Mistral | 프롬프트 접두사 | 🔄 |

### 품질 지표

```python
def evaluate_response_quality(response: str, idiomark_data: dict) -> dict:
    """Evaluate how well a response matches the Idiomark personality."""

    return {
        "tone_match": compare_tone(response, idiomark_data),
        "pattern_match": compare_patterns(response, idiomark_data),
        "vocabulary_match": compare_vocabulary(response, idiomark_data),
        "overall_score": 0.0  # 0.0 to 1.0
    }
```

---

## 보안 고려 사항 {#security-considerations}

### 프라이버시 요구 사항

1. **사용자 동의**: 추출에는 명시적인 동의가 필요합니다
2. **데이터 최소화**: 필요한 데이터만 수집합니다
3. **삭제권**: 사용자는 자신의 Idiomark 파일을 삭제할 수 있습니다
4. **원본 미보관**: 원본 플랫폼 데이터는 영구 저장하지 않아야 합니다

### 파일 무결성

```json
"signature": {
  "algorithm": "sha256",
  "hash": "<hash-of-content>",
  "signed_by": "optional-identity"
}
```

### OAuth 스코프

| 플랫폼 | 필요 스코프 |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### 속도 제한

모든 추출은 플랫폼의 속도 제한을 존중해야 합니다:

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## 구현 가이드 {#implementation-guide}

### 참조 구현

공식 Idiomark 구현은 다음에서 유지보수됩니다:

```
github.com/idiomark
```

### Idiomark 추출기 만들기

```typescript
import { IdiomarkExtractor, PlatformAdapter } from '@idiomark/sdk'

class TwitterAdapter implements PlatformAdapter {
  async authenticate(credentials: OAuthCredentials): Promise<string> {
    // OAuth flow
  }

  async fetchData(token: string, options: FetchOptions): Promise<RawContent[]> {
    // Fetch tweets, replies
  }

  normalize(raw: RawContent): NormalizedContent {
    // Convert to Idiomark intermediate format
  }
}

const extractor = new IdiomarkExtractor()
extractor.registerAdapter('twitter', new TwitterAdapter())

const idiomarkFile = await extractor.extract({
  sources: ['twitter', 'github'],
  options: { sampleSize: 1000 }
})

await idiomarkFile.save('me.idiomark')
```

### Idiomark 파일 검증하기

```bash
idiomark validate me.idiomark
# ✓ Valid Idiomark file v1.0.0
# ✓ All required fields present
# ✓ Signature valid
```

---

## 버저닝

Idiomark는 시맨틱 버저닝을 사용합니다. 메이저 버전은 파일 형식의 주요 변경을 나타냅니다.

### 마이그레이션 전략

```json
{
  "idiomark": "2.0.0",
  "compatibility": {
    "can_read": ["1.0.0"],
    "migration": "automatic"
  }
}
```

---

## 기여하기

명세 변경에는 다음이 필요합니다:
1. RFC를 통한 제안
2. 커뮤니티 논의
3. 참조 구현
4. 테스트 스위트

자세한 내용은 [contributing.md](./contributing.md)를 참고하세요.

---

## 라이선스

Idiomark 명세는 MIT 라이선스로 배포됩니다. 구현체는 다른 라이선스를 가질 수 있습니다.

---

**Copyright © 2026 Idiomark contributors**
