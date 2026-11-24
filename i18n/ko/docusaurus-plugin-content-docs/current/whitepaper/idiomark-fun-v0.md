# Idiomark-Fun V0: 백서

**날짜:** 2026-02-14
**버전:** 0.1.0
**상태:** 발행됨

---

## 요약

Idiomark-Fun V0는 공개 GitHub 및 Twitter 데이터로부터 성격 프로파일을 생성하는 경량의 상태 비저장(stateless) 웹 애플리케이션입니다. Idiomark 생태계로 들어가는 바이럴 온램프로 설계된 이 앱은 Silly Tavern 호환 캐릭터 카드 내보내기를 통해 즉각적인 가치를 제공하는 동시에, 그 기반이 되는 Idiomark 인프라의 힘을 보여줍니다.

**주요 특징:**

- **플랫폼이 아닌 발행 도구** - 사용자는 프로파일을 만들고 떠납니다 (계정 없음, 저장 없음)
- **공개 데이터만 사용** - 공개적으로 이용 가능한 소스로부터의 윤리적 추출
- **다중 포맷 내보내기** - Silly Tavern 카드, Idiomark 파일, 시스템 프롬프트, 마크다운 요약
- **재미 레이어** - 장난스러운 "roast me" 인사이트와 성격 팩트가 참여를 유도
- **상태 비저장 아키텍처** - 데이터베이스 없음, 일시적 rate limiting, 서버리스 배포

---

## 문제 정의

### 과제

Idiomark는 성격 프로파일을 포착하고 공유하기 위한 강력하고 확장 가능한 포맷입니다. 그러나 주류 채택에는 몇 가지 장벽이 존재합니다:

1. **복잡성에 대한 인식** - 기술 프로토콜은 일반 사용자에게 위압적으로 느껴집니다
2. **즉각적인 가치 부족** - "이 CLI 도구를 설치하세요"는 바이럴성이 약합니다
3. **사회적 증거 부재** - 사용자가 결과를 친구에게 쉽게 보여줄 수 없습니다
4. **재미 요소 부재** - 진지한 문서는 자연스러운 공유를 유도하지 못합니다

### 기회

AI 애호가와 기술 애호가는 성격 분석 도구를 즐깁니다 (예: "roast me" 유행, 바이럴 Twitter 스레드). 다음과 같은 경량의 재미있는 경험은:

- **빠른 추출** - 30초 미만(&lt;30초)에 완료
- **사람이 직접 쓸 수 있음** - 수동 편집 가능
- 즉시 공유 가능한 결과를 제공하고
- 기존 AI 도구 (Silly Tavern, Cursor, VS Code)와 통합되며
- 설정이나 계정 생성이 전혀 필요 없습니다

...즉, 더 넓은 Idiomark 생태계로 가는 이상적인 **관문(gateway)** 역할을 합니다.

---

## 설계 철학

### 핵심 원칙

**1. 발행하되, 축적하지 않는다**

우리는 플랫폼을 만드는 것이 아닙니다. Idiomark 파일을 위한 **발행 기계(minting machine)**를 만드는 것입니다. 사용자는 방문하고, 프로파일을 생성하고, 파일을 다운로드하고, 떠납니다. 저장도, 소셜 기능도 없으며, 또 다른 프로파일을 발행하려는 목적 외에 돌아올 이유가 없습니다.

**2. 공개 데이터만 사용**

모든 성격 추출은 공개적으로 이용 가능한 데이터에서 이루어집니다:

- **GitHub:** 공개 저장소, 커밋, 이슈, 풀 리퀘스트, 토론
- **Twitter:** 공개 트윗 및 답글

비공개 데이터에는 접근하지 않습니다. 사용자로부터 API 키를 요구하지 않습니다. 모든 시점에 명확한 공지를 제공합니다.

**3. 기본적으로 상태 비저장**

이 애플리케이션에는 사용자 계정이라는 개념이 없습니다:

- 프로파일 데이터베이스 없음
- rate limiting 외의 인증 없음
- 세션 관리 없음
- 공유 URL은 24시간 후 만료 (일시적 저장소만 사용)

**4. 재미가 먼저, 기술은 나중에**

"재미" 레이어는 부수적인 것이 아니라 핵심 제품입니다:

- 로스트(roast)는 패턴 기반이지만 개인화된 느낌을 줍니다
- 재미있는 사실은 실제 통계적 이례 현상에서 파생됩니다
- "매운맛 측정기(spiciness meter)"는 즉각적인 성격 평가를 제공합니다
- 비주얼은 장난스럽습니다 (애니메이션, 이모지, 그라디언트)

이것이 바이럴성을 만들어내고, 기술 구현은 Idiomark의 역량을 시연합니다.

**5. 내보내기 이동성**

사용자가 우리 포맷에 갇혀서는 안 됩니다. 모든 내보내기 포맷은 다른 곳에서도 동작하도록 설계되었습니다:

- **Silly Tavern 카드** - `extensions.idiomark` 네임스페이스를 갖춘 완전한 V2/V3 명세 준수
- **시스템 프롬프트** - Cursor, VS Code, 모든 LLM 인터페이스에 붙여넣기 가능
- **Idiomark 파일** - 미래의 도구를 위한 표준 프로토콜 포맷
- **마크다운** - GitHub README 호환, 어디서든 공유 가능

---

## 기술 아키텍처

### 시스템 개요

```
┌─────────────────────────────────────────────────────────────────┐
│                     User Browser                          │
├─────────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────┐  POST /api/mint              │
│  │                   │                              │
│  │         ┌────────┴──────────────────┐       │
│  └────┬─────┤ Serverless Edge Function      │
│                 │                                    │
│                 │  ┌──────────────────────────┐      │
│                 │         │                   │      │
│                 │    ┌────────────────┐   │      │
│                 │    │ Idiomark Core &        │      │
│                 │    │ Adapters           │      │
│                 │    └──────────────────┘      │
│                 │                             │      │
│                 └─────────────┬──────────────┘   │
│                                            │      │
└───────────────────────┬────────────────┴──────┘
                    │
                    ▼
           ┌─────────────────────────────────┐
           │  Idiomark File + Exports │
           └─────────────────────────────────┘
                    │
    ┌──────────────┬───────────┐
    │ Silly Tavern │ AI Tools │ Social |
    └──────────────┬───────────┘
```

### 구성 요소 아키텍처

#### 프론트엔드 (`@idiomark/fun-web`)

**프레임워크:** Next.js 14 (App Router)
**스타일링:** Tailwind CSS + shadcn/ui 컴포넌트
**애니메이션:** Framer Motion
**배포:** Vercel Edge (iad1 리전)

**컴포넌트:**

- `MintForm` - 소스 선택 (GitHub/Twitter) + 쿼리 입력
- `LoadingState` - 회전하는 메시지가 담긴 애니메이션 스피너
- `ResultDisplay` - 로스트, 팩트, 다운로드가 있는 탭형 내보내기 인터페이스
- `PersonalityRadar` - 캔버스 기반 레이더 차트 시각화

**데이터 흐름:**

1. 사용자가 폼 제출 → `/api/mint`로 POST
2. API가 성격 데이터 반환 → `localStorage`에 저장
3. `/result/[id]`로 리디렉션 → localStorage에서 조회
4. 내보내기 옵션과 함께 결과 표시

서버 측 세션 저장은 없습니다. 결과는 브라우저 메모리에만 존재합니다.

#### 백엔드 (`@idiomark/fun-api`)

**프레임워크:** Next.js Route Handlers
**런타임:** Vercel Edge Functions
**Rate Limiting:** 인메모리 Map (개발), Upstash Redis (프로덕션)
**LLM 제공자:** Mock (개발), Anthropic/OpenAI (프로덕션)

**API 엔드포인트:** `POST /api/mint`

**요청 스키마:**

```typescript
{
  source: "github" | "twitter",
  query: string,
  options?: {
    limit?: number,        // Default: 100
    includeReplies?: boolean
  }
}
```

**응답 스키마:**

```typescript
{
  success: boolean,
  data?: {
    personality: IdiomarkFile,           // Full Idiomark personality object
    metadata: {
      samples_analyzed: number,
      sources: string[],
      generated_at: ISO8601,
      confidence: number
    },
    fun: {
      roast: string,                // Playful insult
      facts: string[],             // Fun insights
      spiciness: number            // 0-100 scale
    },
    exports: {
      tavern_card: TavernCardV2,    // Primary format
      idiomark_file: IdiomarkFile,           // Protocol format
      system_prompt: string,          // For Cursor/etc.
      markdown: string                // README format
    }
  },
  error?: {
    code: "RATE_LIMITED" | "INVALID_REQUEST" | "EXTRACTION_FAILED",
    message: string,
    retry_after?: number            // Seconds until retry
  }
}
```

#### 재미 레이어 생성기

**로스트 생성** (`lib/roasts.ts`)

성격 특성에 대한 패턴 기반 매칭:

- **낮은 격식도 (&lt;0.3)** → 캐주얼/짧은 농담
- **높은 격식도 (&gt;0.7)** → 격식 있는/딱딱한 농담
- **높은 이모지 사용** → "Is this a commit or a rave?"
- **높은 냉소 (&gt;0.7)** → "Your commits have negative sincerity"
- **과도한 대문자** → "YOUR CODE IS SO LOUD!!!"

매운맛(spice) 점수 계산:

```typescript
score = 50  // Base
+20 if casual          -10 if formal
+15 if humorous        +25 if sarcastic
+20 if emoji-heavy    +10 if exclamations
+15 if all-caps
→ Clamped to 0-100
```

**재미있는 팩트 생성** (`lib/fun-facts.ts`)

통계적 이례 현상 탐지:

```typescript
// Friday obsession
if (fridayCommits > avgCommits * 1.3)
  → "Commits 40% more on Fridays (TGIF?)"

// Efficiency legend?
if (shortestCommit < 15 chars)
  → "Shortest commit: 8 chars. Legend or lazy?"

// Emoji addiction
if (topEmojiCount > totalCommits * 0.5)
  → "Uses 🔥 52 times. It's fine. Everything's fine."

// Polyglot cred
if (languages.length > 5)
  → "Fluent in 9 languages. Jack of all trades, master of none?"
```

#### 내보내기 포매터

**Silly Tavern 카드** (`lib/exporters/tavern-card.ts`)

```typescript
{
  spec: "chara_card_v2",
  spec_version: "2.0",
  data: {
    name: "username",
    description: "Uses 🔥 way too much • Idiomark profile",
    personality: "casual coder",
    first_mes: "Hey! I'm username, ready to pair program.",
    extensions: {
      idiomark: {                          // ← Idiomark namespace
        idiomark: "1.0.0",
        personality: { /* Full Idiomark object */ },
        metadata: {
          generated_at: "2026-02-14T...",
          source: "github",
          fun_version: "0.1.0"
        }
      }
    }
  }
}
```

**핵심 설계 결정:** `extensions` 필드는 V2/V3 명세에서 필수이며, 앱 고유 데이터를 위해 명시적으로 설계된 필드입니다. `idiomark` 아래에 네임스페이싱함으로써 충돌을 방지하는 동시에, 전체 Idiomark 데이터가 카드와 함께 전달되도록 보장합니다.

**시스템 프롬프트** (`lib/exporters/system-prompt.ts`)

LLM 형식의 성격 주입:

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0 (casual)
- Humor: 0.6/1.0 (humorous)
- Sarcasm: 0.3/1.0
- Enthusiasm: 0.7/1.0
- Directness: 0.5/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high
- Punctuation: 0.4 exclamations per sentence

[... domains, values, knowledge base ...]

When generating code:
1. Match tone and personality described above
2. Use similar sentence structures and emoji usage
3. Reflect values and communication style
4. Draw from domains and knowledge areas listed
```

이를 통해 사용자는 Cursor, VS Code 확장 또는 모든 LLM 인터페이스에 붙여넣어 "AI 페어 프로그래머로서의 자기 자신"을 얻을 수 있습니다.

---

## 데이터 흐름 및 프라이버시

### 추출 파이프라인

```
Public Data Source
     │
     ▼
┌─────────────────┐
│  Platform Adapter  │ (GitHubAdapter / TwitterAdapter)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  PersonalityAnalyzer │ (Idiomark Core)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Raw Content       │ [{ id, text, timestamp, platform }]
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Fun Layer        │ Roast + Facts + Spiciness
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Export Formatters │ (4 formats)
└────────┬─────────┘
     │
     ▼
  [ Browser Download ]
```

### Rate Limiting 전략

**인메모리 저장소** (개발):

```typescript
class MemoryRateLimitStore {
  private store = Map<string, { count; resetTime }>;

  async increment(key: string) {
    const entry = this.store.get(key) || { count: 0, resetTime: now + 60000 };
    entry.count++;
    this.store.set(key, entry);
    return entry.count;
  }
}
```

**프로덕션 권장:** IP 주소별 5분 TTL의 Upstash Redis.

**제한:**

- IP당 분당 10개 요청
- Rate limit 오류에 `retry_after` 초가 포함됩니다
- 버스트 허용 없음 (남용 방지)

### 개인정보 보장

**우리는 저장하지 않습니다:**

- ❌ 생성된 성격 프로파일
- ❌ 사용자 쿼리 (어떤 사용자명이 검색되었는지)
- ❌ rate limit 기간(5분 TTL)을 넘는 IP 주소
- ❌ 요청 간의 어떠한 상관 관계

**우리는 저장합니다:**

- ✅ Rate limit 카운터 (일시적, IP 기반만)
- ✅ 공유 URL 페이로드 (암호화, 24시간 만료)

**공개 데이터 고지:**
홈 페이지에 명확한 메시지 제공:

- "계정 없음" 배지
- "추적 없음" 배지
- "공개 데이터만 사용" 배지
- 데이터 소스를 설명하는 FAQ 섹션

---

## 통합 지점

### Silly Tavern

**포맷:** `extensions.idiomark`를 통한 Character Card V2/V3
**호환성:** 100% - 모든 최신 Tavern 클라이언트에서 동작
**사용자 흐름:** 카드 다운로드 → 카드 가져오기 → extensions 필드에 전체 Idiomark 데이터
**네임스페이싱:** `extensions.idiomark.*`가 충돌을 방지

### Cursor / VS Code 확장

**포맷:** 일반 텍스트 시스템 프롬프트
**호환성:** 사용자 지정 지시문을 받아들이는 모든 LLM 인터페이스
**사용자 흐름:** 프롬프트 복사 → 설정에 붙여넣기 → AI가 성격을 모델링
**장점:** 파일 가져오기 없이 즉각적인 유틸리티

### 미래의 Idiomark 도구

**포맷:** 표준 Idiomark 1.0.0 JSON 파일
**호환성:** Idiomark 명세를 구현하는 모든 미래 도구
**사용자 흐름:** Idiomark 파일 다운로드 → 미래 도구로 가져오기
**확장성:** 메타데이터가 포함된 전체 성격 객체

### 소셜 공유

**포맷:** 이모지 스타일 섹션이 있는 마크다운 요약
**호환성:** GitHub README, 소셜 미디어, 포럼
**사용자 흐름:** 마크다운 복사 → 어디든 붙여넣기 → 시각적 프로파일
**바이럴성:** "roast me" 참여를 위한 스크린샷/텍스트 공유가 쉬움

---

## 구현 상태

### 완료됨 (V0)

✅ **인프라**

- 모노레포 구조 (`@idiomark/fun-web`, `@idiomark/fun-api`)
- App Router를 갖춘 Next.js 14
- shadcn/ui 컴포넌트 라이브러리
- Framer Motion 애니메이션
- Vercel 배포 구성

✅ **API**

- rate limiting이 적용된 `/api/mint` 엔드포인트
- GitHub 어댑터 통합
- mock 제공자를 사용하는 PersonalityAnalyzer
- 재미 레이어 생성기 (로스트 패턴 6개, 팩트 생성기 5개)
- 내보내기 포매터 4종 (Tavern, Idiomark, 시스템 프롬프트, 마크다운)

✅ **프론트엔드**

- 발행 폼 (GitHub/Twitter 소스 선택)
- 회전하는 메시지가 담긴 로딩 애니메이션
- 탭형 내보내기가 있는 결과 표시
- 성격 레이더 차트 시각화
- Framer Motion 등장 애니메이션

✅ **테스트**

- API, 생성기, 포매터 전반에 걸친 75개 이상의 테스트
- rate limiter 테스트 커버리지
- 모든 성격 유형에 대한 로스트 패턴 커버리지

### 연기됨 (V1+)

❌ **Twitter 어댑터** - OAuth 구현 필요
❌ **비교 기능** - 나란히 성격 비교
❌ **리더보드** - 특성별 가장 극단적인 성격
❌ **영속 프로파일** - 사용자 계정과 히스토리
❌ **실제 LLM 통합** - 현재는 mock 제공자
❌ **PNG 메타데이터** - 다운로드에 캐릭터 데이터 삽입
❌ **Reddit 소스** - 공개 글/댓글 추출
❌ **"Roast my code" 커뮤니티** - 재미 레이어 중심의 소셜 기능

---

## 성공 지표

### V0 목표

| 지표             | 목표           | 측정 방법                                    |
| ---------------- | -------------- | -------------------------------------------- |
| 완료율           | `>80%`         | (성공한 생성 / 전체 API 호출)                |
| 공유율           | `>30%`         | (다운로드를 포함한 내보내기 / 전체 생성)     |
| Tavern 다운로드  | `>50%`         | (Tavern 카드 포맷 / 전체 다운로드)           |
| 발행 소요 시간   | &lt;45초       | (평균 추출 시간)                             |
| 재방문           | &gt;10%        | ("다시 만들기" 클릭 / 전체 방문)             |

### 바이럴 지표

- 소셜 미디어 공유 (Twitter, Reddit, Discord)
- Idiomark-Fun을 언급하는 "roast me" 스레드
- Silly Tavern 커뮤니티 채택
- 저장소의 GitHub 스타

---

## 향후 로드맵

### V0.X (점진적 개선)

**단기** (출시 직후):

- 품질을 위한 로스트 메시지 A/B 테스트
- 더 많은 로스트 패턴 추가 (현재: 6개)
- 실제 LLM 호출 구현 (mock 교체)
- 사용자가 보고한 시각적 버그 수정
- 메타데이터가 포함된 PNG 내보내기 추가
- 모바일 경험 최적화

### V1 (플랫폼 기능)

**중기** (V0가 가치를 입증한 후):

- 프로파일 히스토리가 있는 사용자 계정
- 비교 도구 ("내 성격 vs 당신의 성격")
- 리더보드 (가장 냉소적인, 가장 격식 있는 등)
- Twitter 소스 통합
- Reddit 소스 통합
- 실시간 추출 진행 상황

### V2 (생태계 확장)

**장기** (생태계가 성숙해졌을 때):

- 네이티브 모바일 앱 (iOS/Android)
- 데스크톱 앱 (Electron/Tauri)
- 브라우저 확장 (GitHub 프로파일에서 원클릭 성격 생성)
- VS Code 확장 (개인화된 코드 리뷰)
- Cursor 통합 (네이티브, 복사-붙여넣기 아님)
- Idiomark 프로토콜 개선 (사용 패턴에서 학습)

---

## 결론

Idiomark-Fun V0는 다음을 통해 Idiomark 채택 장벽을 해소하도록 설계된 **최소 실행 가능 제품(MVP)**입니다:

1. **마찰 감소** - 30초 경험, 계정 없음
2. **가치 창출** - 즉각적인 유틸리티를 위한 다중 내보내기 포맷
3. **참여 유도** - 재미 레이어가 자연스러운 공유를 이끌어냄
4. **기술 시연** - Silly Tavern 통합이 Idiomark의 힘을 보여줌

**서비스보다 파일을 우선**하는 방식으로, Idiomark 파일이 도구 사이를 자유롭게 흐르는 미래를 향해 나아가며, V0는 그 친근하고 접근하기 쉬운 입구 역할을 합니다.

**제품은 Idiomark 파일입니다. 우리는 그저 발행소(mint)일 뿐입니다.**

---

**문서 버전:** 0.1.0
**최종 업데이트:** 2026-02-14
**저자:** Idiomark Contributors
**라이선스:** BUSL 1.1
