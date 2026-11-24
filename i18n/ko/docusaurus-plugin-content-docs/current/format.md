# Idiomark 파일 형식

.idiomark 파일 구조에 대한 완전한 가이드입니다.

## 개요 {#overview}

`.idiomark` 파일은 성격 청사진을 나타내는 JSON 문서입니다. [Idiomark 명세](spec.md)를 따릅니다.

## 파일 구조

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": { ... },
  "personality": { ... },
  "signature": "sha256:..."
}
```

## 최상위 필드

| 필드 | 타입 | 필수 | 설명 |
|-------|------|----------|-------------|
| `idiomark` | `string` | Yes | 프로토콜 버전 (semver) |
| `id` | `string` | Yes | 고유 식별자 (`idiomark_`로 시작해야 함) |
| `created` | `string` | Yes | ISO 8601 생성 타임스탬프 |
| `updated` | `string` | Yes | ISO 8601 최종 갱신 타임스탬프 |
| `metadata` | `object` | Yes | 엔티티와 추출에 대한 메타데이터 |
| `personality` | `object` | Yes | 성격 데이터 |
| `signature` | `string` | No | 검증을 위한 암호학적 서명 |

## 메타데이터 객체

```json
{
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2025-11-10T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  }
}
```

### 엔티티 메타데이터

| 필드 | 타입 | 필수 | 설명 |
|-------|------|----------|-------------|
| `name` | `string` | No | 사람이 읽을 수 있는 이름 |
| `type` | `string` | Yes | 엔티티 유형 |
| `sources` | `array` | Yes | 데이터를 추출한 플랫폼 |

**엔티티 유형:**
- `human` - 실존 인물
- `brand` - 회사/조직
- `bot` - 자동화된 계정
- `fictional` - 가상의 캐릭터

### 추출 메타데이터

| 필드 | 타입 | 필수 | 설명 |
|-------|------|----------|-------------|
| `date` | `string` | Yes | 추출이 발생한 시점 |
| `sample_size` | `number` | Yes | 분석된 게시물 수 |
| `timeframe.from` | `string` | Yes | 데이터 범위 시작 |
| `timeframe.to` | `string` | Yes | 데이터 범위 끝 |

## 성격 객체

```json
{
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

### 목소리(Voice)

엔티티가 소통하는 방식을 정의합니다.

```json
{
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
}
```

| 필드 | 타입 | 범위 | 설명 |
|-------|------|-------|-------------|
| `tone.primary` | `string` | - | 주요 커뮤니케이션 톤 |
| `tone.secondary` | `string` | - | 보조 톤 (선택 사항) |
| `tone.confidence` | `number` | 0-1 | 톤 분류에 대한 신뢰도 |
| `formality` | `number` | 0-1 | 0=캐주얼, 1=격식적 |
| `humor` | `number` | 0-1 | 0=진지함, 1=매우 유머러스 |
| `sarcasm` | `number` | 0-1 | 0=진심, 1=강한 냉소 |
| `enthusiasm` | `number` | 0-1 | 0=무덤덤함, 1=높은 에너지 |
| `directness` | `number` | 0-1 | 0=완곡함, 1=직설적 |

**톤 옵션:**
- `casual` - 비공식적, 편안함
- `formal` - 전문적, 예의 바름
- `professional` - 업무에 적합함
- `friendly` - 따뜻함, 친근함
- `sarcastic` - 반어적, 신랄함
- `dry` - 무표정, 문자 그대로
- `enthusiastic` - 들뜬, 활기찬
- `technical` - 정확함, 상세함
- `poetic` - 예술적, 표현력 풍부
- `abrupt` - 간결함, 요점만

### 패턴(Patterns)

커뮤니케이션의 통계적 패턴입니다.

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "paragraph_length": {
      "mean": 2.1,
      "stddev": 1.3
    },
    "emoji_usage": {
      "frequency": "high",
      "top_emojis": ["🚀", "💻", "🔥"],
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
}
```

| 필드 | 타입 | 값 | 설명 |
|-------|------|--------|-------------|
| `emoji_usage.frequency` | `string` | `none|low|medium|high` | 이모지 사용 빈도 |
| `emoji_usage.position` | `string` | `start|end|mixed` | 이모지가 나타나는 위치 |
| `ellipsis_usage` | `string` | `none|low|medium|high` | "..." 사용 |

### 도메인(Domains)

지식과 전문성의 영역입니다.

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks", "project_mentions"]
    }
  ]
}
```

| 필드 | 타입 | 설명 |
|-------|------|-------------|
| `name` | `string` | 도메인/주제 이름 |
| `confidence` | `number` | 0-1 신뢰도 점수 |
| `evidence` | `array` | 이 도메인이 감지된 근거 (선택 사항) |

### 가치관(Values)

추론된 신념과 입장입니다.

```json
{
  "values": [
    {
      "name": "open_source",
      "sentiment": "positive",
      "confidence": 0.89
    }
  ]
}
```

| 필드 | 타입 | 값 | 설명 |
|-------|------|--------|-------------|
| `name` | `string` | - | 가치관/신념 이름 |
| `sentiment` | `string` | `positive|negative|neutral` | 해당 가치관에 대한 입장 |
| `confidence` | `number` | 0-1 | 분류에 대한 신뢰도 |

### 지식(Knowledge)

언급된 구체적인 엔티티와 개념입니다.

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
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
}
```

## 서명 (선택 사항)

파일 무결성 검증용입니다.

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

## 완전한 파일 예시

완전한 예시는 [`examples/demo.idiomark`](https://github.com/idiomark/idiomarkengine/blob/main/examples/demo.idiomark)를 참고하세요.

## 검증

CLI로 파일을 검증하세요:

```bash
idiomark validate file.idiomark
idiomark validate file.idiomark --strict
```

또는 프로그래밍 방식으로:

```typescript
import { IdiomarkValidator } from '@idiomark/core'

const validator = new IdiomarkValidator({ strict: true })
const result = await validator.validate(data)

if (result.valid) {
  console.log('Valid!')
} else {
  console.log('Errors:', result.errors)
}
```

## 모범 사례

1. **필수 필드만** - 스키마 갱신 없이 커스텀 필드를 추가하지 않기
2. **범위 검증** - 모든 0-1 점수는 범위 내에 있어야 함
3. **타임스탬프 형식** - 항상 ISO 8601 사용
4. **ID 형식** - `idiomark_`로 시작해야 함
5. **버전 관리** - `idiomark` 필드를 명세 버전과 일치시키기

## 확장 지점

향후 버전에서 추가될 수 있는 것들:

- 커스텀 성격 차원
- 플랫폼별 메타데이터
- 다국어 지원
- 시간에 따른 성격 변화

버전 관리 정책은 [spec.md](spec.md)를 참고하세요.
