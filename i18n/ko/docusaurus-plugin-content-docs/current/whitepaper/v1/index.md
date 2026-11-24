# Idiomark v1.0

## AI-인간 컨텍스트를 위한 개방 표준

**상태**: Stable | **버전**: 1.1.0 | **날짜**: 2026년 2월

*이것은 Idiomark의 **안정 명세**입니다 — 오늘날 구현되어 동작하는 내용입니다.*

---

## 초록

Idiomark는 인간의 성격을 AI 시스템에 포착, 저장, 전송하기 위한 개방 표준입니다.

Idiomark는 어떤 디지털 발자국에서도 추출할 수 있고 어떤 AI 시스템에도 주입할 수 있는, 내구성 있고 이동 가능한 성격 프로파일을 가능하게 합니다. 60개 이상의 플랫폼 어댑터, 다국어 문서, 그리고 성장하는 생태계를 갖춘 Idiomark는 진정으로 인간적으로 느껴지는 AI 상호작용의 기반입니다.

---

## 목차

1. [소개](#1-introduction)
2. [Idiomark 표준](#2-the-idiomark-standard)
3. [기술 명세](#3-technical-specification)
4. [성격 모델](#4-personality-model)
5. [시스템 아키텍처](#5-system-architecture)
6. [구현 패턴](#6-implementation-patterns)
7. [보안과 프라이버시](#7-security-and-privacy)
8. [사용 사례](#8-use-cases)
9. [빠른 시작](#9-quick-start)

---

## 1. 소개 {#1-introduction}

### 1.1 Idiomark란 무엇인가

Idiomark는 AI 시스템에서의 성격 표현을 위한 개방 표준입니다.

OAuth가 인증을 표준화했고 JSON이 데이터 교환을 표준화했듯이, Idiomark는 인간의 성격과 커뮤니케이션 스타일이 AI에 포착, 저장, 전송되는 방식을 표준화합니다.

### 1.2 왜 성격이 중요한가

AI 시스템은 어디에나 있습니다:
- **고객 서비스** — 자동화된 지원 전반에서의 브랜드 일관성
- **콘텐츠 제작** — 생성된 자료 속 진정한 목소리
- **개인 비서** — 익숙하고 신뢰할 수 있는 상호작용
- **소셜 플랫폼** — 매력적이고 개인화된 경험
- **게임과 가상 세계** — 뚜렷한 성격을 지닌 NPC
- **에이전트 팀** — 일관된 커뮤니케이션으로 조율된 AI 워커

이 모든 맥락에서 성격을 표현하고 주입하는 능력은 기능(feature)이 아니라 **근본적인 요구사항**입니다.

### 1.3 Idiomark 비전

> **"성격을 위한 OAuth"** — 어떤 AI 시스템이든 진정하고 개인화된 목소리로 소통할 수 있게 하는 보편 표준.

Idiomark는 다음 전반에서 성격 주입의 사실상 표준(de facto standard)입니다:
- AI 모델 제공자 (OpenAI, Anthropic, Google, Meta)
- 애플리케이션 플랫폼 (고객 서비스, 콘텐츠 도구, 소셜 앱)
- 개발자 프레임워크 (SDK, API, 미들웨어)

---

## 2. Idiomark 표준 {#2-the-idiomark-standard}

### 2.1 설계 원칙

| 원칙 | 설명 |
|-----------|-------------|
| **모델 불가지론** | 어떤 AI 제공자와도 동작 |
| **플랫폼 보편성** | 공개 콘텐츠가 있는 어떤 플랫폼에서도 추출 |
| **프라이버시 우선** | 파일은 사용자가 통제; 원본 데이터는 저장하지 않음 |
| **확장성** | 호환성을 깨지 않고 새로운 차원 추가 |
| **사람이 읽을 수 있음** | JSON 포맷; 디버깅과 검사 가능 |
| **오픈소스** | MIT 라이선스; 어떤 용도로든 무료 |

### 2.2 상위 수준 아키텍처

```
┌─────────────────────────────────────────────────────────┐
│                   SOURCES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark EXTRACTOR                      │
│  • OAuth authentication                               │
│  • Content fetching                                  │
│  • Normalization to intermediate format         │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark ANALYZER                         │
│  • NLP processing (sentiment, tone)             │
│  • Statistical analysis (frequencies, patterns)    │
│  • Domain extraction (topics, expertise)           │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  .Idiomark FILE                      │
│ {                                                  │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                           │
│ }                                                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                INFERENCE INJECTION                     │
│  Idiomark + User Query → Enhanced System Prompt → AI    │
└─────────────────────────────────────────────────────┘
```

### 2.3 성격 이동성

한 번 추출하고, 어디서든 사용:

```typescript
// Extract once
const idiomark = await IdiomarkExtractor.extract({
  sources: ['twitter', 'github'],
  user: '@developer'
})

// Consume anywhere
await openai.generate('Write a blog post', { personality: idiomark })
await anthropic.generate('Review this PR', { personality: idiomark })
await llama.generate('Explain this concept', { personality: idiomark })
```

---

## 3. 기술 명세 {#3-technical-specification}

### 3.1 파일 포맷

`.idiomark` 파일은 JSON 문서입니다:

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

### 3.2 성격 차원

#### Voice

엔티티가 소통하는 방식:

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

#### Patterns

통계적 커뮤니케이션 패턴:

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "emoji_usage": {
      "frequency": "high",
      "top_emojis": ["🚀", "💻", "🔥"],
      "position": "end"
    },
    "punctuation": {
      "exclamation_frequency": 0.12,
      "question_frequency": 0.08
    }
  }
}
```

#### Domains

전문성의 영역:

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    }
  ]
}
```

#### Values

추론된 신념과 입장:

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

#### Knowledge

구체적인 엔티티와 개념:

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 3.3 버저닝

| 버전 | 상태 | 기능 |
|---------|--------|-----------|
| `1.x.x` | **Stable** | 핵심 성격 차원 |
| `2.x.x-beta` | **Beta** | 확장 차원 (Big Five, 언어학적 마커) |

**원칙**: 절대 호환성을 깨지 않는다. 새로운 기능은 선택적 확장이다.

---

## 4. 성격 모델 {#4-personality-model}

### 4.1 이론적 기반

Idiomark의 성격 모델은 확립된 심리학 프레임워크에서 파생됩니다:

| 프레임워크 | 통합 방식 |
|-----------|-------------|
| **Big Five (OCEAN)** | 선택적 v2 차원 |
| **LIWC 범주** | 언어학적 마커 분석 |
| **커뮤니케이션 이론** | 톤, 격식도, 직접성 |
| **도메인 전문성** | TF-IDF + 토픽 모델링 |

### 4.2 차원 범위

모든 수치 차원은 **0.0부터 1.0**까지를 사용합니다:

| 차원 | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **격식도** | 매우 캐주얼 | 혼합 | 매우 격식 |
| **유머** | 진지 | 가끔 농담 | 끊임없는 유머 |
| **냉소** | 문자 그대로 | 약간의 냉소 | 짙은 냉소 |
| **열정** | 밋밋 | 보통의 에너지 | 높은 에너지 |
| **직접성** | 완곡 | 균형 | 노골적 |

---

## 5. 시스템 아키텍처 {#5-system-architecture}

### 5.1 구성 요소 개요

```
Idiomark (Monorepo)
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations
├── @idiomark/cli            # Command-line interface
├── @idiomark/web            # Web application
├── @idiomark/mobile-sdk-*   # Native mobile SDKs
```

### 5.2 지원 플랫폼

10개 카테고리에 걸친 **60개 이상의 어댑터**:

| 카테고리 | 수 | 예제 |
|----------|-------|----------|
| 소셜 미디어 | 12+ | Twitter, Reddit, Mastodon, Bluesky |
| 개발 | 7+ | GitHub, GitLab, DEV.to, LeetCode |
| 포럼 | 6+ | Stack Exchange, Hacker News, Quora |
| 채팅 | 5+ | Discord, Slack, Telegram |
| 콘텐츠 | 12+ | YouTube, Medium, Twitch, Spotify |
| 전문직 | 3+ | LinkedIn, Behance |
| 게이밍 | 7+ | Steam, Xbox, PlayStation |
| 건강 | 4+ | Strava, Oura, Fitbit |
| 이메일 | 2+ | Gmail, Outlook |
| 생산성 | 1+ | Notion |

---

## 6. 구현 패턴 {#6-implementation-patterns}

### 6.1 성격 주입

Idiomark 데이터를 향상된 시스템 프롬프트로 변환:

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality}
- Humor: ${voice.humor}
- Sarcasm: ${voice.sarcasm}
- Enthusiasm: ${voice.enthusiasm}
- Directness: ${voice.directness}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond following these personality characteristics. Stay in character.`
}
```

### 6.2 모델 호환성

| 모델 | 통합 방식 | 상태 |
|-------|-------------|--------|
| GPT-4/GPT-4o | 시스템 프롬프트 | ✅ |
| Claude 3/3.5/3.6 | 시스템 프롬프트 | ✅ |
| Llama 2/3 | 프롬프트 접두어 | ✅ |
| Mistral | 프롬프트 접두어 | ✅ |
| Gemini | 시스템 지시문 | ✅ |

---

## 7. 보안과 프라이버시 {#7-security-and-privacy}

### 7.1 설계에 의한 프라이버시(Privacy by Design)

| 요구사항 | 구현 |
|-------------|----------------|
| **사용자 동의** | 추출에는 명시적 동의 필요 |
| **데이터 최소화** | 필요한 데이터만 수집 |
| **삭제권** | 사용자는 언제든지 Idiomark 파일 삭제 가능 |
| **원본 저장 없음** | 원본 플랫폼 데이터는 영구 저장하지 않음 |
| **사용자 통제** | 파일은 이동 가능하며 사용자 소유 |

### 7.2 OAuth 스코프

| 플랫폼 | 요구 스코프 |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read` |

---

## 8. 사용 사례 {#8-use-cases}

### 8.1 고객 서비스
기존 콘텐츠에서 브랜드 성격을 추출하고, AI 지원 에이전트에 주입합니다. 결과: 모든 자동화된 상호작용 전반에서 일관된 브랜드 보이스.

### 8.2 콘텐츠 제작
작가가 자신의 성격을 추출하고, 자신의 목소리로 초안을 생성하는 데 사용합니다. 결과: 편집 시간 감소, 일관된 개인 브랜드.

### 8.3 소셜 미디어 관리
단일 Idiomark 파일을 모든 플랫폼의 콘텐츠 생성에 주입합니다. 결과: 어디서나 일관된 존재감.

### 8.4 디지털 유산
Idiomark 파일은 미래 세대를 위해 커뮤니케이션 스타일을 보존합니다. 결과: 후손을 위한 목소리의 진정한 표현.

### 8.5 게임과 가상 세계
Idiomark 파일이 각 캐릭터의 뚜렷한 성격을 정의합니다. 결과: 풍부하고 다양한 NPC 상호작용.

### 8.6 에이전트 팀
조율되고 일관된 커뮤니케이션을 갖춘 여러 AI 워커. 결과: 매끄러운 팀 경험.

---

## 9. 빠른 시작 {#9-quick-start}

### 설치

```bash
npm install -g @idiomark/cli
```

### 성격 추출

```bash
# Extract from Twitter and GitHub
idiomark extract --twitter --github -o my-personality.idiomark.json

# Validate
idiomark validate my-personality.idiomark.json
```

### 성격과 함께 채팅

```bash
idiomark chat my-personality.idiomark.json
```

### 프로그래매틱 사용

```typescript
import { IdiomarkReader, loadIdiomarkFile } from '@idiomark/core'

const reader = await IdiomarkReader.fromFile('./profile.idiomark.json', {
  provider: 'anthropic',
  apiKey: process.env.ANTHROPIC_API_KEY
})

const response = await reader.respond("What's your opinion on React?")
console.log(response.content)
```

---

## 결론

Idiomark는 AI-인간 컨텍스트를 위한 개방 표준입니다:

- **개방 명세** — MIT 라이선스, 어떤 용도로든 무료
- **모델 불가지론** — 어떤 AI 시스템과도 동작
- **프라이버시 우선** — 파일은 사용자가 통제
- **확장성** — 호환성을 깨지 않고 새로운 차원 추가
- **프로덕션 준비** — 60개 이상의 어댑터, 안정 API, 성장하는 생태계

**생태계에 참여하세요:**

| 역할 | 기여 |
|-------|-------------|
| **개발자** | 어댑터, SDK, 통합 구축 |
| **연구자** | 성격 모델 검증, 연구 결과 발표 |
| **조직** | 고객 대면 AI에 Idiomark 채택 |
| **개인** | 자신의 Idiomark 파일 생성과 공유 |

---

**Copyright © 2026 Idiomark Contributors**

**라이선스**: MIT
