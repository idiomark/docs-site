# Idiomark Connect 설계 문서

**날짜:** 2026-02-12
**상태:** 비전 / 설계 탐구
**저자:** Idiomark Team

## 요약

Idiomark Connect는 "성격 동기화" 프로토콜입니다 — 디지털 성격을 한 번 업데이트하면 어디에나 전파됩니다. "성격을 위한 OAuth"로 생각하세요 — AI가 성격 프로파일을 표현하고 이동 가능하게 관리하는 방식의 표준이 되는 인프라 수준의 기술입니다.

## 문제

### 개발자에게
- 서로 다른 플랫폼에 10개의 에이전트를 배포
- 각각 성격 설정이 필요
- 브랜드 보이스를 딱 한 번 업데이트하고 어디에나 전파되길 원함

### 인간에게
- 당신의 성격은 진화합니다
- 지식은 갱신됩니다
- 선호는 바뀝니다
- 왜 50개의 서로 다른 AI 서비스를 수동으로 업데이트해야 할까요?

## 해법

```
┌─────────────────────────────────────────────────────────────────────┐
│                     BEFORE                                         │
├─────────────────────────────────────────────────────────────────────┤
│  ChatGPT Settings  →  Cursor Settings  →  Midjourney               │
│  (your style)       (your style)         (your style)              │
│      │                  │                    │                     │
│      └─── separate configs, manual updates everywhere ─────────────┘
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                     WITH Idiomark                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                             │
│    Your .idiomark file ──┬──► ChatGPT (via plugin)                      │
│       ↑             ├──► Cursor (via extension)                     │
│       │             ├──► Midjourney (via API)                       │
│       │             └──► Your custom agent                          │
│       │
│    Update once, all connected services reflect the change           │
└─────────────────────────────────────────────────────────────────────┘
```

## 제품 아키텍처

### 세 개의 레이어

```
┌─────────────────────────────────────────────────────────────────────┐
│                    LAYER 3: APPLICATION                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ChatGPT   │  │Cursor    │  │Games     │  │Your Apps │          │
│  │Plugin    │  │Extension │  │NPCs      │  │Agents    │          │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘          │
└───────┼────────────┼────────────┼────────────┼──────────────────┘
        │            │            │            │
┌───────┴────────────┴────────────┴────────────┴──────────────────┐
│                    LAYER 2: Idiomark CONNECT                         │
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────────┐   │
│  │ Idiomark Registry  │  │ Idiomark Sync       │  │ Idiomark SDKs        │   │
│  │ (host/sharing)│  │ (live updates) │  │ (easy integrate) │   │
│  └────────────────┘  └────────────────┘  └─────────────────┘   │
└───────┬────────────────────────────────────┬───────────────────┘
        │                                    │
┌───────┴────────────┐          ┌────────────┴───────────────────┐
│   LAYER 1: Idiomark     │          │   YOUR .idiomark FILE               │
│   Protocol (OSS)    │          │   (stored where you want)      │
│  - Extraction       │          │   - Local                       │
│  - Validation       │          │   - Private cloud               │
│  - File format     │          │   - Encrypted                   │
└─────────────────────┘          └─────────────────────────────────┘
```

### 핵심 구성 요소

**1. Idiomark Registry** ("성격의 GitHub")
- .idiomark 파일을 공개 또는 비공개로 호스팅
- 버전 히스토리 (personality_v1, personality_v2...)
- 발견 가능성 (검색, 탐색, 카테고리)
- 성격이 업데이트되면 웹훅이 연결된 앱에 알림

**2. Idiomark Sync** ("성격의 Dropbox")
- .idiomark를 업데이트하면 연결된 모든 앱에 실시간 푸시
- 선택 사항 — 핵심 프로토콜에 필수 아님
- 단순한 API: `POST /sync` → 모든 구독자가 업데이트 수신

**3. Idiomark Connect SDK**
- 어떤 앱이든 5분 만에 통합
- JavaScript, Python, Go, Rust
- 인기 AI 프레임워크에 훅 (LangChain, Vercel AI SDK 등)

## "써줘, 돈 낼게" 기능

### Idiomark Connect - 실시간 성격 동기화

**이전:**
```
1. Find 5 different repos
2. Update 5 different prompts
3. Redeploy 5 different services
4. Pray nothing breaks
```

**이후:**
```
1. Update your .idiomark file
2. Push to Idiomark Registry
3. All agents auto-update via webhook
4. Done
```

### 개발자 통합 (5분)

```javascript
// Your AI agent
import { IdiomarkConnect } from '@idiomark/sdk'

const idiomark = new IdiomarkConnect({
  url: 'https://idiomark.io/u/your-brand.idiomark',
  onUpdate: (newPersonality) => {
    // Auto-update your prompt
    systemPrompt = generatePrompt(newPersonality)
  }
})
```

## 소셜 레이어 - Idiomark Social (무료, 바이럴 성장 엔진)

소셜 기능은 채택을 이끄는 무료 등급 역할을 합니다.

### 서클과 권한

```
Your Idiomark File
├── 🌐 Public (anyone can see basics)
├── 👥 Friends (gift ideas, interests)
├── 👨‍👩‍👧 Family (deep preferences, life events)
├── 💼 Professional (work style, collaboration preferences)
└── 🔒 Private (only you - full personality)
```

### 사용 사례

**선물하기**
- 친구가 실제로 원하는 것을 진화하는 선호를 바탕으로 파악
- 그들의 가치와 맞지 않는 선물 회피
- 현재 관심사 파악 (3년 전의 것이 아니라)

**인생 이벤트 레지스트리**
- 당신의 라이프스타일과 가치에 맞는 베이비 레지스트리
- 획일적이지 않은 웨딩 레지스트리
- 실제 커리어 목표를 위한 졸업 레지스트리

**이벤트 기획**
- 그들의 분위기에 맞는 생일 파티 기획
- 100가지 질문 없이 함께 여행
- 프로젝트 킥오프 전 협업 준비

## 수익화 전략

**접근:** 일론 스타일 — 유용한 것을 만들고, 직접 청구한다. 광고 없음. 데이터 판매 없음.

| 등급 | 가격 | 기능 |
|------|-------|----------|
| **Free** | $0 | 수동 .idiomark 파일, CLI만, 소셜 기능 |
| **Connect** | $20/mo | 동기화, 웹훅, 레지스트리, 버저닝 |
| **Teams** | $99/mo | 다중 프로파일, 애널리틱스, 팀 협업 |
| **Enterprise** | 맞춤형 | SSO, SLA, 셀프호스팅 옵션 |

## 타깃 시장

### 1차: 개발자
- 에이전트 빌더
- 게임 개발자 (NPC 성격)
- AI 애플리케이션 개발자
- AI 존재감을 관리하는 브랜드 팀

### 2차: 작가와 크리에이터
- 일관된 캐릭터 보이스를 만드는 소설가
- NPC를 설계하는 게임 개발자
- 브랜드 보이스를 관리하는 콘텐츠 크리에이터

### 3차: 소셜 사용자
- 사려 깊은 선물을 하고 싶은 사람
- 이벤트 기획자
- 개인화를 중요하게 여기는 사람들

## 기술 요구사항

### Idiomark의 경우 (이미 존재)
- ✅ 파일 포맷 (.idiomark)
- ✅ 소셜 미디어로부터의 추출
- ✅ 검증
- ✅ 어댑터 프레임워크

### Idiomark Connect의 경우 (구축 필요)
- 레지스트리 서비스 (호스팅, 버저닝)
- 동기화 서비스 (웹훅, 실시간 업데이트)
- SDK (JS, Python, Go, Rust)
- 인증과 권한

### Idiomark Social의 경우 (구축 필요)
- 소셜 그래프 (서클, 권한)
- 발견 기능 (검색, 탐색)
- 레지스트리 통합 (선물, 이벤트)

## 성공 지표

- 개발자 채택 (SDK 설치)
- 실제 사용 중인 .idiomark 파일 (레지스트리 수)
- 연결된 애플리케이션 (통합)
- 소셜 참여 (서클, 공유)
- 수익 (Connect 구독)

## 다음 단계

1. **MVP**: 레지스트리 + 기본 동기화 + JS SDK
2. **통합**: 2-3개 플래그십 앱 (Cursor, ChatGPT 플러그인, 게임 엔진)
3. **소셜 레이어**: 서클, 권한, 선물 제안
4. **엔터프라이즈 기능**: SSO, 셀프호스팅, SLA

## 비전 선언문

> "우리는 우리보다 오래 지속될 인프라 한 조각을 만들고 있습니다 — AI가 성격을 표현하고 관리하는 방식의 표준이 되는 프로토콜입니다. 정체성을 위한 TCP/IP처럼, Idiomark는 모든 AI 애플리케이션이 존재를 가정하게 될 기반 레이어가 됩니다."

---

*이 문서는 Idiomark Connect의 초기 비전과 설계 탐구를 담고 있습니다. 구현 세부사항은 프로젝트가 진행됨에 따라 다듬어질 것입니다.*
