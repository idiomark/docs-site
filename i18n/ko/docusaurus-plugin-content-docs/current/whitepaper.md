# Idiomark 백서
## Idiomark v1.0

**상태**: 살아있는 문서 | **버전**: 1.1.0 | **날짜**: 2026년 2월

*이 백서는 Idiomark의 비전과 기술 명세를 제시합니다. 현재 구현 상태와 상세 마일스톤은 [로드맵](/roadmap)을 참고하세요.*

---

## 초록

**지능적 상호 운용성(Intelligent Interoperability)**은 AI 시스템이 플랫폼 락인 없이 플랫폼을 넘나들며 성격과 행동 데이터를 교환하고, 해석하고, 활용할 수 있는 능력입니다. 이것은 신원(당신이 누구인가)과 애플리케이션(당신이 무엇을 하는가) 사이에 위치하며, 데이터를 폐쇄된 정원에 넘겨주지 않고도 "Cheers 효과"(어디를 가든 모든 것이 당신을 앎)를 실현합니다.

Idiomark는 지능적 상호 운용성의 **참조 구현**입니다. 인간의 성격과 커뮤니케이션 스타일을 구조화되고 기계가 읽을 수 있는 형식으로 표현하는 오픈 표준입니다. Idiomark는 **어떤** 디지털 발자국에서도 추출할 수 있고 **어떤** AI 시스템에도 주입할 수 있는, 내구성 있고 휴대 가능한 성격 프로필을 실현합니다.

우리의 비전은 **보편적 성격 캡처**입니다. 어떤 인간의 커뮤니케이션 스타일이든 실제 그 사람과 대화하는 것과 구분할 수 없을 만큼 진정성 있게 표현하는 능력입니다. Idiomark는 **무한한** 플랫폼과 애플리케이션에 걸쳐 성격 특성을 캡처, 저장, 소비하는 표준화된 접근을 제공함으로써 AI 능력과 인간의 커뮤니케이션 기대 사이의 커지는 괴리를 해소합니다.

이 문서는 AI 시스템에서의 성격 표현의 떠오르는 표준으로서 Idiomark의 기술 명세, 아키텍처, 구현 패턴, 그리고 야심 찬 비전을 다룹니다. 인간이 자신을 표현하는 **모든** 플랫폼을 지원하는 것을 목표로 합니다.

---

## 목차

1. [서론](#1-introduction)
2. [문제 정의](#2-problem-statement)
3. [해결책 개요](#3-solution-overview)
4. [기술 명세](#4-technical-specification)
5. [시스템 아키텍처](#5-system-architecture)
6. [성격 모델](#6-personality-model)
7. [구현 패턴](#7-implementation-patterns)
8. [보안과 프라이버시](#8-security-and-privacy)
9. [사용 사례](#9-use-cases)
10. [로드맵](#10-roadmap-toward-universal-personality-capture)
11. [결론](#11-conclusion)

---

## 1. 서론 {#1-introduction}

### 1.1 사라진 표준

AI 환경에는 인간-컴퓨터 상호작용의 많은 측면에 대한 표준이 확립되어 있습니다:

| 도메인 | 표준 | 목적 |
|---------|-----------|---------|
| 인증 | OAuth 2.0, OpenID Connect | 신원 검증 |
| 데이터 교환 | JSON:API, GraphQL | 구조화된 데이터 전송 |
| 메시징 | ActivityPub, Matrix | 페더레이션 커뮤니케이션 |
| 결제 | ISO 8583, EMV | 금융 거래 |

**성격 표현에는 이에 상응하는 표준이 없습니다.**

### 1.2 성격이 중요한 이유

AI 시스템이 다음 영역에 통합될수록:
- **고객 서비스**: 자동화된 지원 전반의 브랜드 일관성
- **콘텐츠 제작**: 생성된 자료의 진정성 있는 보이스
- **개인 어시스턴트**: 친숙하고 신뢰할 수 있는 상호작용
- **소셜 플랫폼**: 매력적이고 개인화된 경험

성격을 표현하고 주입하는 능력은 기능이 아니라 근본적인 요구 사항이 됩니다.

### 1.3 Idiomark 비전

> **"지능적 상호 운용성의 참조 구현"** — 어떤 AI 시스템도 진정성 있고 개인화된 보이스로 소통할 수 있게 하는 보편 표준.

AI 신원의 프로토콜 스택:

| 레이어 | 프로토콜 | 목적 |
|-------|----------|---------|
| **당신이 누구인가** | OAuth | 신원 검증 |
| **당신이 무엇을 할 수 있는가** | MCP | 도구/액션 접근 |
| **사람으로서의 당신이 누구인가** | Idiomark | 성격/행동 데이터 |

Idiomark는 다음 영역에서 성격 주입의 사실상 표준이 되는 것을 목표로 합니다:
- AI 모델 제공사 (OpenAI, Anthropic, Meta 등)
- 애플리케이션 플랫폼 (고객 서비스, 콘텐츠 도구, 소셜 앱)
- 개발자 프레임워크 (SDK, API, 미들웨어)

---

## 2. 문제 정의 {#2-problem-statement}

### 2.1 획일적 AI 문제

현재 AI 시스템은 다음과 같은 특징을 지닌 획일적이고 기업적인 페르소나를 기본값으로 사용합니다:
- 과도한 정중함과 완곡함
- 의견이나 입장의 부재
- 세션 간 들쭉날쭉한 응답
- 사용자 선호나 맥락에 대한 인식 없음

**결과**: 상호작용이 거래적이고, 비개인적이며, 기계적으로 느껴집니다.

### 2.2 기존 해결책의 한계

| 접근 방식 | 한계 |
|-----------|-------------|
| **수동 프롬프팅** | 확장 불가, 일관성 없음, 전문성 필요 |
| **파인튜닝** | 비쌈, 플랫폼 종속, 반복이 느림 |
| **사유 시스템** | 벤더 락인, 이식성 없음, 폐쇄된 생태계 |
| **템플릿 라이브러리** | 정적이고 경직됨, 진정한 성격을 담지 못함 |

### 2.3 시장 공백

**다음을 위한 표준화되고 휴대 가능한 형식이 존재하지 않습니다:**
1. 기존 디지털 콘텐츠에서 성격 추출
2. 구조화된 형식으로 성격 프로필 저장
3. 어떤 AI 시스템에도 성격 주입
4. 플랫폼 전반의 성격 일관성 유지

Idiomark는 열리고 확장 가능한 프로토콜로 이 공백을 메웁니다.

---

## 3. 해결책 개요 {#3-solution-overview}

### 3.1 Idiomark 설계 원칙

| 원칙 | 설명 |
|-----------|-------------|
| **모델 중립** | 어떤 AI 제공사와도 동작 (OpenAI, Anthropic, 오픈 소스) |
| **플랫폼 보편성** | 공개/발행된 콘텐츠가 있는 어떤 플랫폼에서도 추출 |
| **프라이버시 우선** | 원본 데이터는 절대 사용자의 통제를 벗어나지 않음; Idiomark 파일은 소유자가 통제 |
| **확장 가능** | 호환성을 깨지 않고 새로운 성격 차원 추가 |
| **사람이 읽을 수 있음** | JSON 형식; 디버깅과 검사가 쉬움 |

### 3.2 상위 수준 아키텍처

```
┌─────────────────────────────────────────────────────────────┐
│                   SOURCES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  Idiomark EXTRACTOR                        │
│  • OAuth authentication                                │
│  • Content fetching                                   │
│  • Normalization to intermediate format                 │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                   Idiomark ANALYZER                         │
│  • NLP processing (sentiment, tone)                   │
│  • Statistical analysis (frequencies, patterns)          │
│  • Domain extraction (topics, expertise)                 │
│  • Value inference (beliefs, positions)                │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  .Idiomark FILE OUTPUT                      │
│  {                                                 │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                             │
│  }                                                  │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                INFERENCE INJECTION                     │
│  Idiomark + User Query → Enhanced System Prompt → AI        │
└─────────────────────────────────────────────────────────────┘
```

### 3.3 핵심 혁신: 휴대 가능한 성격

Idiomark는 **성격 이식성**을 실현합니다:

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

## 4. 기술 명세 {#4-technical-specification}

### 4.1 파일 형식

`.idiomark` 파일은 다음 구조를 가진 JSON 문서입니다:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-02-12T00:00:00Z",
  "updated": "2025-02-12T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-02-12T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-11-12T00:00:00Z",
        "to": "2025-02-12T00:00:00Z"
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
  "signature": "sha256:..."
}
```

### 4.2 성격 차원

#### Voice
개체가 *어떻게* 소통하는지 정의합니다:

```json
{
  "voice": {
    "tone": {
      "primary": "casual",
      "secondary": "humorous",
      "confidence": 0.87
    },
    "formality": 0.3,      // 0.0 = casual, 1.0 = formal
    "humor": 0.8,         // 0.0 = serious, 1.0 = very humorous
    "sarcasm": 0.6,        // 0.0 = sincere, 1.0 = heavily sarcastic
    "enthusiasm": 0.7,     // 0.0 = flat, 1.0 = high energy
    "directness": 0.5       // 0.0 = euphemistic, 1.0 = blunt
  }
}
```

#### Patterns
통계적 커뮤니케이션 패턴입니다:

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
      "question_frequency": 0.08,
      "ellipsis_usage": "low"
    }
  }
}
```

#### Domains
전문 분야입니다:

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    },
    {
      "name": "web3",
      "confidence": 0.78
    }
  ]
}
```

#### Values
추론된 신념과 입장입니다:

```json
{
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
    }
  ]
}
```

#### Knowledge
특정 개체와 개념입니다:

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov", "@sebastienlorber"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel", "facebook"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 4.3 버저닝 전략

Idiomark는 **메타 스타일 병렬 개발**을 따릅니다:

| 버전 | 상태 | 기능 |
|----------|----------|-----------|
| `1.x.x` | Stable | 핵심 성격 차원 (voice, patterns, domains, values, knowledge) |
| `2.x.x-beta` | Beta | 실험적 차원 (빅파이브, 언어 마커, 인지 패턴) |
| `1.1.x` | Graduated | 입증된 V2 기능이 안정 버전으로 승급 |

**핵심 원칙**: 절대 호환성을 깨지 않습니다. 새 기능은 선택적 확장입니다.

---

## 5. 시스템 아키텍처 {#5-system-architecture}

### 5.1 구성 요소 개요

```
Idiomark (Monorepo)
│
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations (Twitter, GitHub, etc.)
├── @idiomark/storage        # Multi-provider cloud storage
├── @idiomark/sync          # Real-time WebSocket synchronization
├── @idiomark/identity       # Privacy-preserving identity verification
├── @idiomark/teams         # Team collaboration with RBAC
├── @idiomark/cli            # Command-line interface
├── @idiomark/mobile-sdk-ios # Native iOS SDK
├── @idiomark/mobile-sdk-android # Native Android SDK
└── @idiomark/web           # Web application
```

### 5.2 추출 파이프라인

```mermaid
sequenceDiagram
    participant User
    participant CLI
    participant Adapter
    participant Analyzer
    participant Output

    User->>CLI: idiomark extract --twitter --github
    CLI->>Adapter: OAuth authorization
    Adapter-->>CLI: Access token
    CLI->>Adapter: Fetch recent content
    Adapter-->>CLI: Raw data (posts, comments)
    CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### 5.3 보편적 플랫폼 커버리지

**우리의 비전**: **인간이 자신을 표현하는 모든 플랫폼** 지원.

Idiomark는 플러그형 어댑터 아키텍처로 설계되어 무제한의 플랫폼 커버리지를 가능하게 합니다. 우리의 목표는 고정된 플랫폼 집합을 지원하는 것이 아니라, 사용자 생성 콘텐츠를 가진 어떤 플랫폼이든 Idiomark 어댑터를 가질 수 있는 프레임워크를 제공하는 것입니다.

#### 현재 커버리지

2026년 2월 기준으로 Idiomark는 10개 카테고리에 걸쳐 **60개 이상의 어댑터**를 지원합니다:

| 카테고리 | 어댑터 | 예시 |
|----------|----------|----------|
| **소셜 미디어** | 12+ | Twitter, Reddit, Mastodon, Bluesky, Threads, TikTok, Snapchat, Facebook |
| **개발** | 7+ | GitHub, GitLab, Bitbucket, Codeberg, Stack Overflow, DEV.to |
| **채팅과 메신저** | 5+ | Discord, Slack, Telegram, WhatsApp, Signal |
| **콘텐츠 플랫폼** | 12+ | YouTube, Twitch, Spotify, Medium, WordPress, Substack |
| **전문** | 3+ | LinkedIn, Behance, Yelp |
| **게이밍** | 7+ | Steam, Xbox, PlayStation, Roblox, Minecraft, VRChat |
| **건강과 피트니스** | 4+ | Strava, Oura, Whoop, Fitbit |
| **이메일** | 2+ | Gmail, Outlook |
| **포럼** | 6+ | Hacker News, Discourse, phpBB, XenForo, Quora |
| **생산성** | 1+ | Notion |

#### 어댑터 프레임워크

어떤 개발자든 어떤 플랫폼을 위한 Idiomark 어댑터를 만들 수 있습니다:

```typescript
// @idiomark/adapter-yourplatform
import { PlatformAdapter } from '@idiomark/adapters'

export default class YourPlatformAdapter extends PlatformAdapter {
  async fetchContent(user: string): Promise<Content[]> {
    // Fetch from any API, scrape any site, parse any export
  }

  normalizeContent(raw: any): NormalizedContent {
    // Convert to Idiomark intermediate format
  }
}
```

**→ 보편적 접근은 보편적 성격 캡처를 의미합니다.**

---

## 6. 성격 모델 {#6-personality-model}

### 6.1 이론적 기반

Idiomark의 성격 모델은 확립된 심리학 프레임워크에서 출발합니다:

| 프레임워크 | 통합 방식 |
|-----------|-------------|
| **빅파이브 (OCEAN)** | 선택적 V2 차원 |
| **LIWC 카테고리** | 언어 마커 분석 |
| **커뮤니케이션 이론** | 톤, 격식, 직접성 |
| **도메인 전문성** | TF-IDF + 토픽 모델링 |

### 6.2 차원 범위

모든 수치 차원은 **0.0부터 1.0** 범위를 사용합니다:

| 차원 | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **격식(Formality)** | 매우 캐주얼 (속어, 문장 부호 없음) | 혼합 (전문적이지만 친근함) | 매우 격식 있음 (완전한 문장, 올바른 문법) |
| **유머(Humor)** | 진지함/유머 없음 | 가끔 농담 | 끊임없는 유머, 농담, 말장난 |
| **비꼼(Sarcasm)** | 문자 그대로, 진심 어림 | 약간의 비꼼 | 짙은 비꼼과 아이러니 |
| **열정(Enthusiasm)** | 단조로움, 무표정 | 보통의 에너지 | 높은 에너지, 느낌표 |
| **직접성(Directness)** | 간접적, 완곡함 | 균형 잡힘 | 노골적, 솔직함 |

### 6.3 분석 알고리즘

| 구성 요소 | 방법 | 검증 |
|-----------|---------|-------------|
| **톤 분류** | 트랜스포머 기반 감성 분석 + 패턴 매칭 | 라벨링된 톤을 갖춘 소셜 미디어 코퍼스 |
| **패턴 추출** | n-그램, 문장 부호, 이모지의 통계적 분석 | 시간에 따른 이동 평균 |
| **도메인 추출** | TF-IDF + 토픽 모델링 (LDA/BERTopic) | 알려진 어휘와 교차 참조 |

---

## 7. 구현 패턴 {#7-implementation-patterns}

### 7.1 성격 주입

핵심 혁신은 Idiomark 데이터를 강화된 시스템 프롬프트로 변환하는 것입니다:

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality} (0.0=casual, 1.0=formal)
- Humor: ${voice.humor} (0.0=serious, 1.0=very humorous)
- Directness: ${voice.directness} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: ${patterns.emoji_usage.frequency}
- Sentence length: ~${patterns.sentence_length.mean} words
- Exclamation frequency: ${patterns.punctuation.exclamation_frequency}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: ${userQuery}`
}
```

### 7.2 모델 호환성

| 모델 | 통합 방식 | 상태 |
|-------|-------------------|--------|
| GPT-4/GPT-4o | 시스템 프롬프트 | ✅ 지원 |
| GPT-3.5 | 시스템 프롬프트 | ✅ 지원 |
| Claude 3/3.5/3.6 | 시스템 프롬프트 | ✅ 지원 |
| Llama 2/3 | 프롬프트 접두사 | ✅ 지원 |
| Mistral | 프롬프트 접두사 | ✅ 지원 |
| Gemini | 시스템 인스트럭션 | ✅ 지원 |

### 7.3 품질 지표

```typescript
interface QualityMetrics {
  tone_match: number          // 0.0 - 1.0
  pattern_match: number       // 0.0 - 1.0
  vocabulary_match: number    // 0.0 - 1.0
  overall_score: number       // 0.0 - 1.0
}
```

---

## 8. 보안과 프라이버시 {#8-security-and-privacy}

### 8.1 프라이버시 요구 사항

| 요구 사항 | 구현 |
|-------------|----------------|
| **사용자 동의** | 추출에는 명시적인 동의 필요 |
| **데이터 최소화** | 필요한 데이터만 수집 |
| **삭제권** | 사용자는 Idiomark 파일을 삭제할 수 있음 |
| **원본 미보관** | 원본 플랫폼 데이터를 영구 저장하지 않음 |
| **클라이언트 측 암호화** | 업로드 전 AES-256-GCM |

### 8.2 파일 무결성

Idiomark 파일은 선택적 암호학적 서명을 지원합니다:

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

### 8.3 OAuth 스코프

| 플랫폼 | 필요 스코프 |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### 8.4 속도 제한

모든 추출은 플랫폼의 속도 제한을 존중합니다:

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## 9. 사용 사례 {#9-use-cases}

### 9.1 고객 서비스

**문제**: 획일적인 지원 응답은 브랜드 인식을 훼손합니다.

**해결책**: 기존 콘텐츠에서 브랜드 성격을 추출하고 AI 지원 에이전트에 주입합니다.

**결과**: 모든 자동화된 상호작용에서 일관된 브랜드 보이스.

### 9.2 콘텐츠 제작

**문제**: AI 생성 콘텐츠에는 진정성 있는 보이스가 없습니다.

**해결책**: 저자가 자신의 성격을 추출하고 자신의 보이스로 초안을 생성하는 데 사용합니다.

**결과**: 편집 시간 단축; 일관된 개인 브랜드.

### 9.3 소셜 미디어 관리

**문제**: 규모 있게 여러 플랫폼에서 일관된 보이스 유지.

**해결책**: 단일 Idiomark 파일을 모든 플랫폼의 콘텐츠 생성에 주입합니다.

**결과**: 어디에서나 일관된 개인/브랜드 존재감.

### 9.4 디지털 유산

**문제**: 창작자가 세상을 떠나면 개인의 보이스가 사라집니다.

**해결책**: Idiomark 파일이 커뮤니케이션 스타일을 다음 세대를 위해 보존합니다.

**결과**: 사라진 보이스의 진정성 있는 표현.

### 9.5 게이밍과 가상 세계

**문제**: 획일적인 NPC 대화는 몰입을 깨뜨립니다.

**해결책**: Idiomark 파일이 각 캐릭터의 뚜렷한 성격을 정의합니다.

**결과**: 게임 세계에서 풍부하고 다양한 상호작용.

---

## 10. 로드맵: 보편적 성격 캡처를 향하여 {#10-roadmap-toward-universal-personality-capture}

**참고**: 상세하고 최신의 마일스톤과 진행 추적은 [메인 로드맵 문서](/roadmap)를 참고하세요.

### 10.1 점근적 비전

Idiomark의 궁극적 목표는 **보편적 성격 캡처**입니다. 인간 커뮤니케이션의 어떤 소스에서도 성격을 추출하는 능력입니다.

```
                    Platform Coverage
                            │
                            │
              ┌─────────────┴─────────────┐
              │                           │
         Current                  Our Vision
         (60+ adapters)          (∞ adapters)
              │                           │
              ▼                           ▼
    ┌─────────────────┐         ┌─────────────────┐
    │  Major Platforms │  →  │  Every Platform  │
    │  Social, Dev,   │         │  with Human     │
    │  Content, Chat  │         │  Expression     │
    └─────────────────┘         └─────────────────┘
```

### 10.2 버전 전략

| 버전 | 초점 | 타깃 |
|---------|-------|--------|
| **1.0** | 기반 | 프로토콜, CLI, 초기 어댑터 ✅ |
| **1.1** | 확장 | OAuth, 추가 SDK, 호스팅 |
| **1.2** | 지능 | 고급 분석, 시간 추적 |
| **2.0** | 생태계 | 레지스트리, 마켓플레이스, 엔터프라이즈 |
| **3.0** | 표준화 | RFC, ISO, 보편적 채택 |

### 10.3 무한한 적응성

어댑터 프레임워크는 **커뮤니티 주도의 무한한 확장**을 위해 설계되었습니다:

```bash
# Anyone can build an adapter
idiomark adapter create my-platform

# Contribute to the registry
# Automatic discovery and usage
```

**목표**: 공개 API나 내보내기 형식을 가진 모든 플랫폼이 Idiomark 어댑터를 갖추는 것.

### 10.4 성공 지표

보편적 성격 캡처를 향한 우리의 진행 상황:

| 지표 | v1.0 | v1.1 | v2.0 | 장기 |
|--------|------|------|------|-----------|
| 플랫폼 어댑터 | 60 | 100+ | 500+ | ∞ |
| 언어 SDK | 1 | 5 | 15+ | 주요 전부 |
| AI 모델 지원 | 5+ | 주요 전부 | 보편 | 네이티브 |
| 월간 사용자 | - | 1K+ | 100K+ | 수백만 |

**천장은 존재하지 않습니다.**

---

## 11. 결론 {#11-conclusion}

### 11.1 요약

Idiomark는 AI 환경의 근본적인 공백을 해소합니다. 성격 표현을 위한 표준화된 형식의 부재입니다. 다음을 제공함으로써:

1. **공개 명세** - 누구나 자유롭게 구현 가능
2. **모델 중립** - 어떤 AI 시스템과도 동작
3. **프라이버시 보호** - 사용자가 통제하는 데이터
4. **확장 가능** - 커뮤니티의 필요와 함께 성장

Idiomark는 AI 상호작용이 진정성 있고, 개인화되며, 사람다운 미래를 실현합니다.

### 11.2 행동 촉구

AI 성격의 미래를 만드는 데 함께 참여해 주세요:

| 역할 | 기여 |
|-------|-------------|
| **개발자** | 어댑터, SDK, 통합 빌드 |
| **연구자** | 성격 모델 검증, 연구 결과 발표 |
| **조직** | 고객 대면 AI에 Idiomark 채택 |
| **개인** | 자신의 Idiomark 파일 생성과 공유 |

### 11.3 성공 지표: 무한을 향한 길

| 지표 | v1.0 (현재) | v1.1 | v2.0 | 장기 |
|--------|----------------|------|------|-----------|
| 플랫폼 어댑터 | 60 | 100+ | 500+ | **∞** |
| 언어 SDK | 1 | 5 | 15+ | 주요 전부 |
| 월간 활성 사용자 | - | 1K+ | 100K+ | 수백만 |
| 모델 통합 | 5+ | 주요 전부 | 보편 | 네이티브 표준 |
| 문서 언어 | 8 | 15+ | 30+ | 보편 |

**목표는 숫자가 아닙니다. 보편성입니다.** 모든 플랫폼, 모든 언어, 모든 AI 시스템.

---

## 참고 자료

- **GitHub 저장소**: [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)
- **npm 패키지**: [@idiomark/core](https://www.npmjs.com/package/@idiomark/core)
- **문서**: [docs.idiomark.org](https://docs.idiomark.org)

---

## 부록 A: 빠른 시작

### 설치

```bash
npm install -g @idiomark/cli
```

### 성격 추출

```bash
idiomark extract --twitter --github -o my-personality.idiomark.json
```

### 검증

```bash
idiomark validate my-personality.idiomark.json
```

### 성격과 함께 채팅

```bash
idiomark chat my-personality.idiomark.json
```

### 프로그래밍 방식 사용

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

**Copyright © 2025 Idiomark Contributors**

**라이선스**: MIT
