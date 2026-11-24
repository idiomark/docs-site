# Idiomark: 경쟁 환경 리서치
## 디지털 정체성 및 게이밍 플랫폼 분석 - 2026년 2월

**리서치 목적:** 보편 디지털 정체성 레이어로서의 Idiomark에 대한 경쟁 환경, 기술적 접근, 전략적 포지셔닝 파악

---

## 요약

| 카테고리 | 핵심 발견 | Idiomark의 기회 |
|-----------|--------------|---------------------|
| **게이밍 정체성** | 5대 왕국(walled garden)에 파편화됨 | **높음** - 통합 업적/프로파일 레이어 |
| **정체성 검증** | 규제 주도 (연령 KYC), 플랫폼별 | **높음** - 프라이버시 보존 ZK 증명 |
| **크로스 플랫폼 표준** | RCS, eIDAS 등장하나 정체성 중심 아님 | **중간** - "정체성을 위한 JSON"으로서의 Idiomark |
| **기존 솔루션** | PlayTracker, Raptr, TrueKey - 파편화된 기능 | **중간** - 플랫폼 파트너십을 갖춘 우수한 UX |

**공백:** 게이밍, 소셜, 전문직, 크리에이티브 맥락을 동시에 아우르는 "보편 이동 가능 정체성" 문제를 해결하는 솔루션은 현재 없습니다.

---

## 파트 1: 게이밍 플랫폼 정체성 시스템

### 1.1 현재 상태 - "왕국(Walled Gardens)" 분석

| 플랫폼 | 사용자 (추정) | API 접근 | 내보내기 역량 | 크로스 플랫폼 | 정체성 이동성 |
|-----------|----------------|-------------|-------------------|----------------------|
| **Steam** | 450M+ | ✅ 개방 API | ❌ 공식 내보내기 없음 | ❌ | ❌ |
| **Xbox** | 100M+ | ✅ Xbox Live API | ❌ 업적 미동기화 | ❌ | ❌ |
| **PlayStation** | 50M+ | ⚠️ 비공식 API | ❌ 트로피 고립 | ❌ | ❌ |
| **Nintendo** | 50M+ (Switch) | ⚠️ 공개 API 없음 | ❌ 친구 코드만 | ❌ | ❌ |
| **Epic Games** | 80M+ | ✅ Epic Games API | ✅ 업적 동기화 | ❌ | ❌ |
| **Fortnite** | 400M+ | Epic 경유 | ✅ 통합 프로파일 | ✅ | ✅ |

**핵심 인사이트:**
- **Epic Games가 가장 진보적** - Fortnite, Rocket League, Fall Guys에 걸친 크로스 플랫폼 업적, 통합 프로파일, 계정 연결 제공
- **Steam/Xbox/PSN은 상호운용할 유인이 없음** - 각 플랫폼은 lock-in을 원함
- **Nintendo가 가장 폐쇄적** - Switch 친구 코드는 수동, API 없음, 크로스 플랫폼 의도 없음
- **업적 파편화가 페인 포인트** - 100시간 이상 게임인데 업적이 이어지지 않음

### 1.2 규제 압박 (2026)

**연령 확인 요구사항:**
- **영국**: Xbox가 연령 확인 구현 중 (Online Safety Act 준수)
- **미국**: PlayStation이 2026년까지 ID 확인 요구 예상
- **EU**: 2026년 5월까지 eIDAS 2.0 디지털 정체성 월렛 통합 의무화

**Idiomark에 미치는 영향:** 규제 준수가 버그가 아니라 기능이 됩니다.
- Idiomark는 프라이버시 보존 ZK 증명으로 **"연령 검증된 정체성"**을 제공할 수 있음
- 플랫폼 통합은 지역 준수를 지원해야 함
- 연령 확인 서비스와의 파트너십 기회 (Yoti, Veriff, Onfido)

### 1.3 검증 방법 분석

| 방법 | 프라이버시 | 검증 가능성 | 플랫폼 지원 | 구현 복잡도 |
|---------|-----------|----------------|---------------------|
| **플랫폼 OAuth** | 낮음 | 높음 | 중간 | OAuth + 검증용 API 호출 |
| **API 키 검증** | 중간 | 높음 | 낮음 | 키 저장, 서명된 요청 |
| **암호학적 증명** | 높음 | 높음 | 높음 | ZK-SNARKs, 검증 가능한 자격 증명 |
| **소셜 리커버리** | 중간 | 중간 | 중간 | 신뢰 연락처가 정체성 보증 |
| **생체 인식** | 낮음 | 높음 | 매우 높음 | 하드웨어 통합, 프라이버시 우려 |
| **통계 분석** | 높음 | 낮음 | 낮음 | ML 기반 이상 탐지 |

**Idiomark 추천:** 다중 방법 지원, 프라이버시 vs 편의 트레이드오프를 사용자가 선택하게 함

### 1.4 기존 크로스 플랫폼 솔루션 (경쟁사)

**PlayTracker (playtracker.net)**
```
Features: Cross-platform game tracking, unified profile
Platforms: 50+ including Steam, Xbox, PS, Nintendo, Epic
Limitations: No identity verification, basic achievements only
Strength: Comprehensive platform coverage
Weakness: No verification layer, not a "standard"
Revenue Model: Freemium + advertising
```

**Raptr (exophase.com)**
```
Features: Cross-platform achievement tracking, statistics
Platforms: Steam, Xbox, PlayStation, Nintendo, Epic, Stadia, Riot
Strengths: Detailed stats, historical tracking
Weakness: Read-only (no write capability), complex UI
```

**TrueKey (McAfee)**
```
Features: Password manager, secure storage, digital wallet
Platforms: Chrome extension, mobile apps, desktop apps
Strengths: Encrypted storage, brand recognition
Weakness: Not an identity layer, no personality/social portability
```

**Idiomark 경쟁 우위:**
- ✅ 내장된 정체성 검증
- ✅ 게이밍 네이티브 업적 데이터 구조
- ✅ AI 생성을 위한 성격 레이어 (유일함)
- ✅ 브라우저 확장 + 모바일 + API
- ✅ 플랫폼별 프롬프트 최적화

### 1.5 "Epic Games" 케이스 스터디 - 숨은 챔피언

**Epic이 관문이 될 수 있는 이유:**

```
┌─────────────────────────────────────────────────────────────────┐
│                  FORTNITE DATA FLOW                          │
│                                                                      │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐     │
│  │ Epic Account │  │ Console A │  │ Console B │     │
│  │ (400M users)  │  │ (PS5)     │  │ (Xbox)        │     │
│  └────────────────┘  └────────────────┘  └────────────────┘     │
│                                                                      │
│         │ All Unified via Epic Account                            │
│         │                                                           │
│   Single Identity:                                              │
│   - Username (portable)                                        │
│   - Friends list (portable)                                    │
│   - Achievements (portable)                                    │
│   - Stats (portable)                                          │
│   - In-game purchases (portable)                                 │
│         │                                                           │
│   ┌──────────────────────────────────────────────────────────────┐     │
│   │              CROSS-PLATFORM IDENTITY LAYER             │     │
│   │                                                           │
│   │  If Idiomark exists here:                                   │     │
│   │  - Gaming identity claims automatically populated                  │     │
│   │  - Achievements from all platforms unified                    │     │
│   │  - Personality-based matchmaking recommendations                 │     │
│   │  - Verified identity (no doxxing, real proof)                │     │
│   │                                                           │
│   └──────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
```

**Idiomark에 중요한 이유:**
- Epic의 4억 사용자는 이미 통합 정체성을 갖고 있음
- Fortnite의 크로스 플랫폼 플레이는 수요의 증거
- Rocket League, Fall Guys가 같은 계정 시스템 공유
- **Idiomark는 Epic을 1차 게이밍 정체성 제공자로 통합할 수 있음**
- 이 관문 포지션을 가진 경쟁사는 없음

---

## 파트 2: 정체성 검증 인프라

### 2.1 떠오르는 표준 (2026)

**eIDAS 2.0 (유럽 디지털 정체성 월렛)**
- **의무화**: 모든 EU 회원국은 2026년까지 EU 디지털 정체성 월렛을 제공해야 함
- **역량**: 정체성 자격 증명 저장과 공유 (디지털 신분증처럼)
- **관련성**: Idiomark의 정체성 클레임이 검증 가능한 자격 증명으로 저장될 수 있음
- **통합 기회**: EU 사용자를 위한 eIDAS 호환 월렛 구축

**OpenID for Verifiable Credentials**
- **2026년 2월**: OpenID Foundation이 적합성 테스팅 시작
- **표준**: 상호운용 가능한 디지털 정체성 자격 증명
- **사용 사례**: 연령 확인, 정체성 증명, 계정 이동성
- **Idiomark 적용**: 각 정체성 클레임이 검증 가능한 자격 증명이 됨

**탈중앙화 식별자 (DIDs)**
- **W3C 표준**: 탈중앙화 식별자가 프로덕션 준비 단계로
- **프라이버시 보존**: 하위 데이터를 노출하지 않는 영지식 증명
- **사용 사례**: 사용자가 선택적으로 공개할 수 있는 익명 검증

**mDocs (모바일 운전면허증)**
- **표준화**: 모바일 운전면허증의 글로벌 표준
- **관련성**: 게이밍 연령 확인, ID 검증
- **Idiomark 적용**: 게이밍 면허/ID를 검증 가능한 자격 증명으로 저장

### 2.2 검증을 위한 기술 아키텍처

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    Idiomark IDENTITY VERIFICATION SERVICE              │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────────────┐      │
│  │  VERIFICATION ENGINE                                        │      │
│  │  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ Platform    │  │ Third-Party   │  │ Cryptographic │  │      │
│  │  │ Verification│  │ Attestation    │  │ ZK Proofs    │  │      │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                          │      │
│  ┌──────────────────────────────────────────────────────────────┐      │
│  │              VERIFICATION METHODS                            │      │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │      │
│  │  │ OAuth +       │  │ API Key         │  │ Social        │  │      │
│  │  │ API Call      │  │ Signed Request   │  │ Recovery      │  │      │
│  │  └─────────────────┘  └─────────────────┘  └──────────────┘  │      │
│  │                                                          │      │
│  Supported Platforms:                                          │      │
│  ┌──────────────────────────────────────────────────────────────┐      │
│  │  STEAM │ XBOX │ PLAYSTATION │ EPIC │ NINTENDO │       │      │
│  │ ✅       │ ✅   │ ⚠️           │ ✅    │  🚧    │      │
│  │ OAuth   │ OAuth │ Unofficial     │ OAuth  │ Manual    │       │      │
│  └──────────────────────────────────────────────────────────────┘      │      │
│                                                                 │
│  User Chooses Verification Method Per-Platform                   │      │
└─────────────────────────────────────────────────────────────────────────┘
```

**검증 위계:**
1. **암호학적** (최고 신뢰) - 플랫폼 서명 증명
2. **OAuth + 플랫폼 API** (높은 신뢰) - 직접 API 검증
3. **소셜 리커버리** (중간 신뢰) - 신뢰 연락처의 보증
4. **통계적** (낮은 신뢰) - ML 기반 사기 탐지

---

## 파트 3: 표준과 프로토콜 기회

### 3.1 표준 환경에서 Idiomark의 위치

| 표준 | 초점 | Idiomark 적합성 | 기회 |
|-----------|---------|-----------|------------|
| **eIDAS 2.0** | EU 디지털 정체성 월렛 | ✅ 클레임을 검증 가능한 자격 증명으로 저장 |
| **OpenID** | 검증 가능한 자격 증명 | ✅ 표준 정체성 클레임 포맷 |
| **W3C DID** | 탈중앙화 식별자 | ✅ 사용자 정체성 URI로서의 DID |
| **mDocs** | 모바일 정체성 | ✅ 게이밍 연령/ID 검증 |
| **RCS** | 리치 커뮤니케이션 | ❌ 직접 관련 없음 |
| **ActivityPub** | 페디버스 | ⚠️ 미래 - 탈중앙화 소셜 그래프 |
| **OAuth 2.0** | 인가 | ✅ 플랫폼 인증에 이미 사용 중 |

**전략적 포지셔닝:**
- **"정체성으로서의 성격"** - Idiomark를 단순 AI 프롬프트가 아닌 정체성 프로토콜로 프레이밍
- **"검증된 정체성"** - 모든 클레임에 암호학적 증명 옵션
- **"이동 가능한 자격 증명"** - 표준 VC(Verifiable Credential)로 내보내기
- **"프라이버시 우선"** - 사용자가 공유할 데이터를 통제

### 3.2 프로토콜 확장 전략

**현재 Idiomark 스키마 확장:**
```json
{
  "idiomark": "2.0.0",

  // Existing
  "personality": { ... },
  "personality_v2": { ... },

  // NEW: Identity Layer
  "identity": {
    "claims": [
      {
        "type": "gaming",
        "platform": "steam",
        "identifier": "765611980123456",
        "verified": false,
        "proof": null,
        "confidence": 0.95,
        "source": "user_provided"
      },
      {
        "type": "gaming",
        "platform": "xbox",
        "identifier": "NeonRider42",
        "verified": true,
        "proof": {
          "method": "oauth_xbox_live",
          "signature": "base64...",
          "timestamp": "2026-02-11T12:00:00Z"
        },
        "confidence": 1.0,
        "source": "platform_verified"
      }
    ],

    // Verification metadata
    "verification_methods": {
      "steam": ["oauth", "api_key"],
      "xbox": ["oauth"],
      "playstation": ["api_key", "third_party"],
      "nintendo": ["manual", "friend_code"],
      "epic": ["oauth"]
    },

    // Privacy controls
    "privacy": {
      "share_with": ["public", "friends", "team"],
      "selective_disclosure": {
        "gaming_achievements": true,
        "gaming_friends": true,
        "social_posts": true,
        "professional_history": true
      }
    }
  }
}
```

---

## 파트 4: 전략적 권고사항

### 4.1 고-투-마켓 우선순위

**1단계: 게이밍 관문 (1-6개월차)**
1. **Epic Games 통합** (최우선)
   - 통합 게이밍 정체성을 위한 OAuth 파트너십
   - 정체성 증명으로서의 업적 동기화
   - 크로스 플랫폼 친구 목록 관리
   - 온보딩할 기존 사용자 4억 명

2. **Steam 어댑터** (높은 우선순위)
   - 가장 널리 쓰이는 PC 게이밍 플랫폼
   - 공식 API 문서 이용 가능
   - 배지: "Steam Verified"

3. **Xbox Live 통합** (중간 우선순위)
   - 2026년에 증가하는 연령 확인 요구
   - 공식 API 이용 가능
   - 이동 가능한 식별자로서의 Gamertag

4. **PlayStation 커뮤니티** (중간 우선순위)
   - 기존 커뮤니티 API 활용 (psn-api, psnawp)
   - 공식 지원 없이도 트로피 동기화
   - 사용자 생성 트로피 추적

**2단계: 정체성 검증 레이어 (4-9개월차)**
1. **ZK 증명 시스템** (R&D)
   - 프라이버시 보존 검증을 위한 zk-SNARKs 구현
   - Bulletproofs, Groth16, PLONK 지원
   - 연구: 어떤 프로토콜이 게이밍 정체성에 가장 적합한가?

2. **OAuth 검증 서비스**
   - 플랫폼 인증 서버
   - 토큰 관리와 갱신
   - 검증된 자격 증명 발급

3. **소셜 리커버리 네트워크**
   - 검증된 사용자의 신뢰 네트워크
   - 정체성 클레임을 위한 보증 시스템
   - 소셜 그래프를 통한 Sybil 저항

**3단계: 표준 준수 (10-12개월차)**
1. **eIDAS 통합**
   - EU 디지털 정체성 월렛 지원
   - 연령 확인을 검증 가능한 자격 증명으로 저장
   - EU 2026 의무 준수

2. **OpenID Foundation**
   - 인증을 위한 OpenID Connect 구현
   - 상호운용 가능한 정체성 제공자 지원

---

### 4.2 경쟁 포지셔닝 선언문

**Idiomark는 다음이 아닙니다:**
- ❌ 또 하나의 AI 성격 프롬프트 라이브러리
- ❌ 단순한 어댑터 프레임워크
- ❌ 프로파일 생성을 위한 개발자 도구

**Idiomark는 다음입니다:**
- ✅ 이동 가능한 디지털 정체성을 위한 사라진 표준
- ✅ 모든 플랫폼에 걸친 통합 게이밍 정체성
- ✅ ZK 증명을 통한 프라이버시 보존 검증
- ✅ 검증 가능한 정체성 클레임과 함께하는 AI 성격 주입
- ✅ 크로스 플랫폼 업적과 친구 동기화
- ✅ 브라우저 확장 + 모바일 SDK + 클라우드 동기화 + API

**고유 가치 제안:**
> "당신의 완전한 디지털 정체성 - 성격, 업적, 소셜 연결, 검증 - 이 하나의 이동 가능한 파일 안에, 당신이 플레이하고, 창작하고, 소통하는 모든 곳에서 동작합니다."

---

## 파트 5: 구현 위험

### 5.1 기술적 위험

| 위험 | 확률 | 영향 | 완화 |
|-------|--------------|--------|--------------|
| **플랫폼 API 변경** | 높음 | 사용자가 검증을 잃음 | 다중 어댑터 폴백 전략 |
| **ZK 증명 취약점** | 중간 | 정체성 위장 | 전문 암호학자에 의한 감사 |
| **소셜 리커버리 악용** | 중간 | 가짜 보증 | 점진적 롤아웃, rate limiting |
| **OAuth 토큰 도난** | 낮음 | 정체성 클레임 | 단기 토큰, 갱신 로테이션 |
| **키 분실** | 치명적 | 정체성 상실 | 소셜 리커버리, 하드웨어 키, 임계값 서명 |

### 5.2 비즈니스 위험

| 위험 | 확률 | 영향 | 완화 |
|-------|--------------|--------|--------------|
| **Epic Games 거부** | 중간 | 핵심 게이밍 플랫폼 차단 | 대안: 다른 플랫폼으로 시작, 가치 제공 |
| **플랫폼 ToS 위반** | 중간 | 어댑터 차단 | ToS 모니터링, 정상적인 저하 |
| **규제 변화** | 낮음 | 준수 부담 | 법률 모니터링, 적응형 아키텍처 |
| **사용자 채택** | 높음 | 사용자가 전환하지 않음 | 무료 등급 가치, 네트워크 효과 |

---

## 파트 6: 성공 지표와 KPI

### 6.1 달성된 경쟁 우위

| 우위 | 측정 방법 |
|-----------|----------------|--------------|
| **최초의 이동 가능 정체성** | 생성 + 내보낸 Idiomark 파일 | 정체성 클레임을 갖춘 Idiomark 파일 수 |
| **최초의 게이밍 검증** | 검증과 통합된 플랫폼 | Steam/Xbox/Epic 검증 사용자 |
| **크로스 플랫폼 동기화** | 기기 간 동기화하는 사용자 | 기기 2개 이상인 사용자 비율 |
| **정체성 상호운용성** | 플랫폼 간 성공적 전송 | 해결된 크로스 플랫폼 정체성 클레임 수 |

### 6.2 차별화 지표

| 지표 | 목표 (6개월) | 목표 (12개월) |
|----------|----------------|------------------|
| **검증된 게이밍 정체성** | 10K | 50K |
| **검증과 통합된 플랫폼** | 3 | 6 |
| **브라우저 확장 MAU** | 5K | 25K |
| **모바일 SDK 설치** | 2K | 15K |
| **엔터프라이즈 계약** | 5 | 25 |
| **개발자 채택** | 100 | 500 |
| **ZK로 검증된 정체성 클레임** | N/A | 1K+ |

---

## 파트 7: 선발 우위 분석

### 7.1 기회의 창

**2026년 12월 - 2027년 초에 닫힘:**
- eIDAS 2.0 준수 기한 임박
- 검증 가능한 자격 증명용 OpenID가 프로덕션 진입
- 게이밍 플랫폼의 연령 확인 가속화
- EU 디지털 정체성 월렛 배포

**Idiomark가 지금 움직여야 하는 이유:**
1. **표준 전쟁이 옴** - 다른 이들도 정체성 프로토콜을 만들 것입니다
2. **플랫폼 파트너십** - Epic, Steam, Xbox는 "표준"을 기다리지 않을 것입니다
3. **규제 순풍** - 연령 확인이 의무화되고 있음
4. **상승하는 사용자 기대** - "왜 내 Steam ID를 어디에나 쓸 수 없지?"

### 7.2 추천 즉각 조치

| 우선순위 | 조치 | 소유자 | 타임라인 |
|-----------|--------|---------|--------------|
| **P0** | "이동 가능 디지털 정체성 시스템" 잠정 특허 출원 | 1주차 | 법률 검토 |
| **P0** | 전략적 파트너십을 위한 Epic Games 접촉 | 2주차 | 비즈니스 덱 |
| **P0** | Steam/Xbox 어댑터 개발 시작 | 2주차 | 엔지니어링 자원 |
| **P1** | 기본 ZK 증명 시스템 구현 | 4주차 | R&D |
| **P1** | Idiomark Identity Cloud 클로즈 베타 출시 | 6주차 | 100명 사용자 |
| **P1** | OpenID/eIDAS 통합 로드맵 발행 | 6주차 | 공개 포지셔닝 |
| **P2** | PlayStation 커뮤니티 API 탐색 시작 | 8주차 | 커뮤니티 구축 |

---

## 결론

**기회:**
게이밍 플랫폼은 상호운용할 유인이 없는 파편화된 왕국입니다. "보편 정체성 레이어"로서의 Idiomark는 다음을 제공합니다:
- 통합 업적/트로피 추적 (사용자 혜택)
- 플랫폼을 넘어 동작하는 검증된 정체성 (치팅 감소)
- 성격 기반 매치메이킹 (더 나은 경험)
- 이동 가능한 게이밍 프로파일 (사용자와 함께 이동)

**무대응의 위험:**
- Epic Games가 자체 통합 시스템을 출시할 수 있음
- Steam/Xbox가 정체성 기능을 추가할 수 있음
- 새로운 표준(eIDAS, OpenID)이 Idiomark를 배제할 수 있음
- 규제 요구가 준수 부담을 만들 것임

**앞으로의 길:**
1. **게이밍 우선 관문** - Idiomark를 게이밍 정체성 레이어로 먼저 확립
2. **플랫폼 파트너십** - 공식 통합을 위한 Epic Games, Steam, Xbox
3. **프라이버시 보존 검증** - 경쟁사 대비 차별점으로서의 ZK 증명
4. **표준 참여** - eIDAS, OpenID Foundation 워킹 그룹 참여
5. **규제 준수** - 2026-2027 요구를 충족하는 연령/ID 검증 구축

**Idiomark는 이렇게 됩니다: "디지털 정체성의 TCP/IP" — 이동 가능하고, 검증 가능하고, 통합된 디지털 성격과 정체성을 위한 표준 프로토콜.**

---

*출처:*
- [Steam Web API Documentation](https://steamcommunity.com/dev)
- [Xbox Live API Documentation](https://learn.microsoft.com/en-us/gaming/gdk/docs/reference/live/rest/uri/achievements/uri/achievementsusersxuidachievementsgetv2?view=gdk-2510)
- [PlayStation Trophies API (Community)](https://github.com/andshrew/PlayStation-Trophies)
- [Epic Games](https://www.epicgames.com)
- [eIDAS Specification](https://ec.europa.eu/digital-building-blocks/sites/spaces/eudigital-identity-wallet/pages/694487738/eu-digital-identity-wallet-home)
- [OpenID Foundation](https://openid.net/openid-for-verifiable-credential-self-certification-to-launch-feb-2026/)
- [zk-SNARK research](https://medium.com/@rocketmeupcybersecurity/zero-knowledge-proofs-zkps-for-privacy-preserving-digital-identity-in-decentralized-systems-69ab615473f6)
