# Idiomark: 보편 디지털 정체성 전략
## "모든 것을 지배할 하나의 파일" - 심층 분석 및 구현 로드맵

**날짜:** 2026-02-11
**비전:** Idiomark를 "AI 성격 포맷" → "보편 디지털 정체성 레이어"로 전환

---

## 파트 1: 현재 상태 인벤토리

### 오늘 우리가 가진 것

| 구성 요소 | 상태 | 위치 | 목적 |
|-----------|--------|----------|----------|
| **핵심 스키마** | ✅ Stable | `packages/core/src/types.ts` | Idiomark 파일 구조 |
| **V2 차원** | ✅ Beta | `packages/core/src/types-v2.ts` | Big Five, 언어학, 인지 패턴 |
| **추출 엔진** | ✅ 동작 | `packages/core/src/analyzer.ts` | LLM 기반 성격 추출 |
| **프롬프트** | ✅ 독점 | `packages/core/src/prompts.ts` | 추출을 위한 시크릿 소스 |
| **생성/추론** | ✅ 동작 | `packages/core/src/generator.ts` + `packages/inference/` | Idiomark → AI 응답 변환 |
| **프롬프트 빌더** | ✅ 동작 | `packages/core/src/personality-prompt.ts` | 성격 → 시스템 프롬프트 |
| **어댑터 프레임워크** | ✅ 완료 | `packages/core/src/adapters/` | 플랫폼 통합 |
| **CLI 도구** | ✅ 완료 | `packages/cli/` | 커맨드라인 인터페이스 |
| **웹 UI** | ✅ 동작 | `web/` | OAuth를 갖춘 Next.js 앱 |
| **바운티 시스템** | ✅ 준비됨 | `bounties.yaml` | 커뮤니티 어댑터 개발 |
| **SDK** | ✅ 존재 | `packages/sdk/` | 프로그래매틱 접근 |

**이용 가능한 패키지:**
- `@idiomark/core` - 핵심 추출과 추론
- `@idiomark/cli` - 커맨드라인 도구
- `@idiomark/sdk` - 개발자용 SDK
- `@idiomark/inference` - 추론 서버
- `@idiomark/projectors` - 게이밍 프로젝터

**구축된/진행 중인 어댑터:**
- ✅ GitHub, Twitter - 완료
- 🚧 Discord, YouTube, LinkedIn, TikTok, Reddit, Medium, DEV.to, Hacker News, Twitch, WordPress, Tumblr, Pinterest, Instagram, Facebook, Slack, Telegram, Mastodon, Bluesky, Substack, Vimeo, SoundCloud
- 🚧 GitLab, Bitbucket, CodeWars, LeetCode, Steam, Epic Games, Goodreads, Letterboxd, Spotify, Yelp, TripAdvisor, Quora, Ask.fm, Discourse, phpBB, XenForo, Gmail, Outlook, DEV (개발자 플랫폼)

---

## 파트 2: 비전 - 보편 정체성으로서의 Idiomark

### 현재 포지션: "AI 성격 주입"

오늘 Idiomark가 해결하는 것:
```
User uploads tweets/GitHub → Idiomark extracts personality → AI uses personality
```

### 확장된 비전: "디지털 정본"

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                     UNIFIED DIGITAL IDENTITY                         │
│                                                                      │
│   One Idiomark File = The Complete "Who I Am"                        │
│                                                                      │
│   ┌──────────────────────────────────────────────────────────────────────┐      │
│   │                                                          │      │
│   │  IDENTITY CLAIMS (verifiable)                              │      │
│   │  ┌────────────────────────────────────────────────────────────┐      │      │
│   │  🎮 Gaming: Steam ID, Xbox Gamertag, PSN ID,     │      │      │
│   │  Nintendo Switch Code, Fortnite/Epic account        │      │      │
│   │                                                          │      │      │
│   │  💼 Professional: LinkedIn, GitHub, Portfolio,        │      │      │
│   │  Resume data, certifications, work preferences     │      │      │
│   │                                                          │      │      │
│   │  📱 Social: Twitter handle, Reddit, Discord,         │      │      │
│   │  Mastodon, Bluesky, follower counts, verified status   │      │      │
│   │                                                          │      │      │
│   │  🎨 Creative: Behance, Dribbble, ArtStation,          │      │      │
│   │  Medium, Substack, writing portfolio                │      │      │
│   │                                                          │      │      │
│   │  🎵 Music: Spotify, Last.fm, SoundCloud,             │      │      │
│   │  Play history, playlists, favorite genres             │      │      │
│   │                                                          │      │      │
│   │  📚 Reading: Goodreads, Letterboxd,                   │      │      │
│   │  Reading history, reviews, book ratings               │      │      │
│   │                                                          │      │      │
│   │  🎬 Film/TV: Letterboxd, IMDb, Trakt,             │      │      │
│   │  Watch history, ratings, reviews                   │      │      │
│   │                                                          │      │      │
│   │  💬 Communication Style: Email signatures, Slack          │      │      │
│   │  etiquette, emoji usage, formality level           │      │      │
│   │                                                          │      │      │
│   │  🧠 Cognitive: MBTI, Enneagram, Big Five,        │      │      │
│   │  learning style, decision-making patterns           │      │      │
│   │                                                          │      │      │
│   │  💭 Values: Political, religious, philosophical             │      │      │
│   │  stances, causes supported, privacy preferences        │      │      │
│   └──────────────────────────────────────────────────────────────┘      │
│   │                                                          │
│   │  🔐 CRYPTOGRAPHIC PROOF (optional)                          │
│   │  - Sign identity claims with private key                         │      │
│   │  - Platform-verifiable (Steam can confirm via API)                 │      │
│   │  - Selective disclosure (show friends, not full history)          │      │
│   └──────────────────────────────────────────────────────────────┘      │
│                                                                      │
│   Every Platform/App Reads This Profile                                  │
│   - NPC dialogue adapts to your personality                          │
│   - Matchmaking suggests compatible personality types                   │
│   - Professional tools auto-format to your communication style              │
│   - AI apps inject your "voice" automatically                       │
│                                                                      │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 파트 3: 갭 분석 - 무엇이 빠져 있는가

### 보편 정체성 플레이를 위한 치명적 갭

| 카테고리 | 빠진 것 | 영향 | 복잡도 |
|----------|---------|--------|--------------|
| **정체성 검증** | "이게 내 Steam 계정이다"를 증명할 방법 없음 | 높음 |
| **플랫폼 통합** | 100개 이상의 플랫폼, 통합된 게이밍 플랫폼 없음 | 중간 |
| **저장소/백엔드** | 클라우드 동기화 없음, 사용자 계정 없음 | 높음 |
| **암호화/보안** | 암호화 없음, 키 관리 없음 | 높음 |
| **실시간 동기화** | 푸시 업데이트 없음, WebSocket 레이어 없음 | 중간 |
| **플랫폼별 변형** | 플랫폼별 최적화 프롬프트 없음 | 낮음 |
| **정체성 페더레이션** | 탈중앙화 정체성 없음, DID 지원 없음 | 중간 |
| **소셜 그래프** | 계정 연결 없음, 소유권 검증 없음 | 중간 |
| **버전 관리** | 히스토리 없음, 롤백 없음, diff 보기 없음 | 중간 |
| **접근 통제** | 공유 없음, 팀 없음, 세분화된 권한 없음 | 높음 |
| **철회** | 유출된 정체성을 무효화할 방법 없음 | 높음 |
| **백업/리커버리** | 정체성 분실 시 리커버리 메커니즘 없음 | 높음 |
| **브라우저 확장** | 웹 앱으로의 자동 주입 없음 | 높음 |
| **모바일 SDK** | 네이티브 모바일 통합 없음 | 중간 |

---

## 파트 4: 필요한 기술 아키텍처

### 4.1 확장 Idiomark 스키마

```typescript
interface ExtendedIdiomarkFile extends IdiomarkFile {
  // ===== EXISTING =====
  idiomark: string
  id: string
  created: string
  updated: string
  metadata: IdiomarkMetadata
  personality: Personality
  personality_v2?: PersonalityV2

  // ===== NEW: IDENTITY CLAIMS =====
  identity_claims: IdentityClaim[]

  // ===== NEW: VERIFICATION =====
  verification?: Verification
  signatures?: CryptographicSignatures

  // ===== NEW: SYNCS =====
  sync_state?: SyncState

  // ===== NEW: ACCESS CONTROL =====
  access_control?: AccessControl

  // ===== NEW: VERSIONING =====
  version_history?: Version[]
}

interface IdentityClaim {
  type: 'gaming' | 'professional' | 'social' | 'creative'
  platform: string        // 'steam', 'xbox', 'playstation', etc.
  identifier: string    // Platform-specific ID
  display_name?: string
  verified?: boolean    // Has this been cryptographically verified?
  proof?: string       // Verifiable proof (signature, API response hash)
  proof_date?: string   // When was this verified?
}

interface Verification {
  // Self-verification: user signs claims with their private key
  self_verified: boolean

  // Third-party verification: platform APIs confirm ownership
  platform_verified: Record<string, {
    verified: boolean
    verified_at: string
    verification_method: 'oauth' | 'api_key' | 'manual_upload'
  }>

  // Reusable verification scores
  trust_score?: number   // 0-100, based on verification strength
}

interface SyncState {
  last_sync: string
  sync_enabled: boolean
  devices: Device[]
  conflicts?: SyncConflict[]
}

interface AccessControl {
  // Sharing
  is_public: boolean
  shared_with?: string[]  // User IDs who can access

  // Teams/Enterprise
  owner?: string
  team_id?: string
  permissions?: Permission[]

  // Granular controls
  selective_disclosure?: {
    include_gaming?: boolean
    include_social?: boolean
    include_professional?: boolean
  }
}

interface CryptographicSignatures {
  file_signature: string    // Signs entire Idiomark file
  claim_signatures?: Record<string, string>  // Sign individual identity claims

  // Key management
  key_rotation_enabled: boolean
  primary_key_id: string
  recovery_keys?: string[]
}
```

---

### 4.2 클라우드 저장소 아키텍처

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                    Idiomark CLOUD INFRASTRUCTURE                       │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │  API LAYER                                                │      │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ Identity      │  │ Personality  │  │ Sync        │  │      │
│  │  │ Service      │  │ Injection    │  │ Service     │  │      │
│  │  │              │  │             │  │             │  │      │
│  │  POST /identity │  │ POST /inject │  │ WS /sync     │  │      │
│  │              │  │             │  │             │  │      │
│  │  Store &     │  │ Convert Idiomark  │  │ Push        │  │      │
│  │  Verify claims │  │ to platform  │  │ updates     │  │      │
│  │              │  │ prompts      │  │             │  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│                        │              │             │             │      │
│  ┌────────────────────────────────────────────────────────────┐       │      │
│  │              STORAGE LAYER                           │       │      │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐ │       │      │
│  │  │ PostgreSQL  │  │ Redis       │  │ S3/R2       │ │       │      │
│  │  │             │  │             │  │             │ │       │      │
│  │  │ Encrypted   │  │ Cache       │  │ File Storage │ │       │      │
│  │  │ Idiomark files   │  │ Hot data    │  │ Assets       │ │       │      │
│  │  └────────────┘  └──────────────┘  └──────────────┘ │       │      │
│                                                           │       │      │
│  ┌────────────────────────────────────────────────────────────┐        │      │
│  │              AUTHENTICATION & AUTHZ                   │        │      │
│  │  ┌────────────┐  ┌──────────────┐  ┌──────────┐ │        │      │
│  │  │ OAuth 2.0   │  │ API Keys     │  │ Web3/DID  │ │        │      │
│  │  │ (GitHub,     │  │ (OpenAI,     │  │ (Ethereum, │ │        │      │
│  │  │ Steam, etc.)  │  │ Anthropic)    │  │ Solana)    │ │        │      │
│  │  └────────────┘  └──────────────┘  └──────────┘ │        │      │
│  └────────────────────────────────────────────────────────────┘        │      │
│                                                                 │
│  Users access via:                                                    │
│ - Web Dashboard (app.idiomark.protocol)                                   │
│ - Browser Extension                                                  │
│ - Mobile SDK                                                        │
│ - CLI tool                                                          │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**핵심 서비스:**

| 서비스 | 목적 | 기술 스택 |
|---------|-----------|-------------|
| **Identity Service** | 정체성 클레임 저장, 검증, 서명 | Node.js + PostgreSQL |
| **Personality Service** | 확장 프롬프트, V2 추출 | Node.js + 기존 프롬프트 |
| **Injection Service** | Idiomark → 플랫폼별 프롬프트 변환 | Node.js + Redis |
| **Sync Service** | 기기 간 실시간 업데이트 | WebSocket + Redis |
| **Verification Service** | 플랫폼 API 검증 | 다중 언어 워커 |
| **Storage Service** | 암호화된 파일 저장, 버전 히스토리 | S3/R2 + CDN |

---

### 4.3 게이밍 플랫폼 통합 아키텍처

**"킬러 기능" - 게이밍 정체성 통합**

```typescript
interface GamingIdentity extends IdentityClaim {
  type: 'gaming'

  // Steam
  steam?: {
    steam_id_64: string           // 64-bit Steam ID
    profile_url: string            // steamcommunity.com/id/...
    avatar_url: string            // Custom avatar
    country?: string               // From profile
    state?: string                // From profile
    created_at?: string            // Account creation
    // Verified via Steam Web API key
    verified?: boolean
    // Import achievements/playtime via Steam API
    achievements?: Achievement[]
    playtime_hours?: number
    recent_games?: Game[]
  }

  // Xbox
  xbox?: {
    gamertag: string            // Xbox Live gamertag
    xbox_id?: string              // Internal Xbox ID
    gamerscore?: number           // Achievement score
    tier?: 'gold' | 'game_ultimate' | 'game_pass_core'
    // Verified via Xbox Live API
    verified?: boolean
    // Import via Xbox API
    achievements_unlocked?: number
    reputation?: string          // Player reputation
  }

  // PlayStation
  playstation?: {
    psn_id: string              // Online ID
    account_id?: string           // PSN account ID
    country?: string
    // Verified via PlayStation Network API
    verified?: boolean
    // Import via PlayStation API
    trophies?: {
      platinum: number
      gold: number
      silver: number
      bronze: number
      progress: number
      total: number
    }
    plus_tier?: boolean
    psn_title?: string          // trophy title
  }

  // Nintendo
  nintendo?: {
    switch_friend_code?: string    // Friend code for sharing
    nintendo_id?: string         // Nintendo Network ID
    // Wii, DS, 3DS, etc.
    legacy_consoles?: {
      friend_code?: string
      mii_hash?: string
    }
  }

  // Epic Games
  epic?: {
    display_name: string
    epic_account_id?: string
    // Verified via Epic Games API
    verified?: boolean
    achievements?: Achievement[]
    friends?: string[]
  }

  // Fortnite
  fortnite?: {
    account_id?: string
    display_name: string
    // Verified via Fortnite API (Epic)
    verified?: boolean
    // Season stats, wins, K/D, etc.
    stats?: PlayerStats
    battle_pass_level?: number
  }

  // VRChat
  vrchat?: {
    display_name: string
    unique_id?: string           // VRChat instance ID
    verified?: boolean           // Verified via VRChat API
    // No API for achievements - relies on log parsing
    // avatar info, groups, etc.
  }

  // Roblox
  roblox?: {
    username: string
    user_id?: number            // Internal Roblox ID
    verified?: boolean           // Verified via Roblox API
    // Verified via Roblox API
    followers?: number
    following?: number
    friends?: string[]
    // Roblox has no achievement API - store username/ID
  }

  // General gaming metadata
  gaming_metadata?: {
    primary_platforms: string[]     // ['steam', 'xbox', 'playstation']
    playtime_total_hours?: number    // Aggregated across platforms
    favorite_genres?: string[]       // ['fps', 'rpg', 'strategy']
    competitive_rating?: number        // ELO, MMR, rank
    streaming?: boolean              // Do they stream gameplay?
    content_creation?: boolean        // Do they create gaming content?
  }
}
```

**검증 전략:**

| 플랫폼 | API 이용 가능 | 검증 방법 | 복잡도 |
|-----------|----------------|-------------------|--------------|
| **Steam** | ✅ Web API | OAuth + 프로파일과 업적 검증용 API 호출 | 중간 |
| **Xbox** | ✅ Xbox Live API | OAuth + 업적 검증 | 중간 |
| **PlayStation** | ✅ PSN API | OAuth + 트로피 동기화 | 높음 (rate limit 적용) |
| **Nintendo** | ⚠️ 제한적/공개 API 없음 | 수동 친구 코드 입력 | 낮음 |
| **Epic Games** | ✅ Epic Games API | OAuth + 업적 검증 | 중간 |
| **Fortnite** | ✅ Epic API | Epic 경유 (위 참조) | 중간 |
| **VRChat** | ⚠️ 공식 API 없음 | 로그 파싱 + 사용자명 검증 | 높음 |
| **Roblox** | ⚠️ 제한적 API | 사용자명 검증 + 기본 프로파일 | 낮음 |

**게이밍 어댑터 우선순위:**
1. **Steam** - 가장 큰 PC 게이밍 플랫폼, 좋은 API
2. **Xbox** - 강한 API, 거대한 시장
3. **PlayStation** - 프리미엄 기능, 트로피
4. **Epic Games/Fortnite** - 크로스 플랫폼, 거대한 플레이어 기반
5. **Nintendo Switch** - 현재 콘솔, 까다로운 API
6. **VRChat** - 성장하는 메타버스, 소셜 게이밍
7. **Roblox** - 거대한 청소년 시장

---

### 4.4 브라우저 확장 아키텍처

**"성격을 위한 1Password" - 웹 앱으로의 자동 주입**

```typescript
// Background service that detects platforms and injects personality
class IdiomarkBrowserExtension {
  // === DETECTION ===
  detectPlatform(url: string): 'chatgpt' | 'claude' | 'perplexity' | 'other'

  // === INJECTION ===
  injectPersonality(idiomarkFile: ExtendedIdiomarkFile): void

  // === PLATFORM-SPECIFIC PROMPTS ===
  // Convert Idiomark personality to ChatGPT-optimal prompt
  buildChatGPTPrompt(personality: Personality): string
  buildClaudePrompt(personality: Personality): string
  buildPerplexityPrompt(personality: Personality): string
  buildGenericPrompt(personality: Personality): string

  // === CONTEXT SWITCHING ===
  // User can have multiple Idiomark files (work vs casual)
  switchProfile(profileId: string): void

  // === VISUALIZATION ===
  showIndicator(): void  // Show when personality is active
  showConflicts(userPersonality: any, sitePersonality: any): void
}
```

**주입 방법:**

| 대상 사이트 | 주입 방법 | 복잡도 |
|--------------|-------------------|--------------|
| **ChatGPT** | 채팅 입력에 MutationObserver, 시스템 메시지 수정 | 중간 |
| **Claude.ai** | API 기반 (가능하다면) 또는 DOM 주입 | 높음 |
| **Perplexity** | ChatGPT와 유사 | 중간 |
| **일반 사이트** | 휴리스틱 기반 텍스트 확장 | 낮음 |

---

### 4.5 모바일 SDK 아키텍처

```typescript
// Native mobile integration
class IdiomarkMobileSDK {
  // === CORE ===
  loadProfile(profileId: string): Promise<ExtendedIdiomarkFile>
  getActiveProfile(): ExtendedIdiomarkFile | null

  // === SYNC ===
  sync(): Promise<void>
  syncProgress(): SyncProgress

  // === KEYBOARD/AUTOCOMPLETE ===
  // When user types in any app, expand with their personality
  expandWithPersonality(text: string): Promise<string>

  // === CLIPBOARD ===
  copyPersonalityAsText(): string
  copyPersonalityAsJSON(): string

  // === SHARING ===
  shareProfile(destination: 'user' | 'link' | 'qrcode'): void

  // === CROSS-APP INTEGRATION ===
  openInApp(packageName: string, profileId: string): boolean

  // === NOTIFICATION ===
  notifyProfileUpdated(profile: ExtendedIdiomarkFile): void
  notifySyncConflict(conflict: SyncConflict): void
}
```

**플랫폼:**
- iOS SDK (Swift + SwiftUI)
- Android SDK (Kotlin + Jetpack Compose)

---

## 파트 5: 비즈니스 모델 분석

### 5.1 수익 스트림

| 스트림 | 모델 | 가격 | 월 추정치 (1만 사용자) |
|---------|----------|---------|---------------------------|
| **프리미엄 클라우드 저장소** | 무제한 파일 + 기기 + 암호화 | $3.99 | $400K |
| **팀 저장소** | 최대 10명 사용자, 공유 성격 | $9.99 | $100K |
| **엔터프라이즈 저장소** | 무제한 + SSO + 맞춤 한도 + SLA | $49.99 | $50K |
| **정체성 검증** | 플랫폼별 검증 크레딧 | 건당 $0.10-0.50 | $5K |
| **고빈도 동기화** | 실시간 WebSocket + 우선순위 | $1.99 | $200K |
| **플랫폼 통합** | 기업용 화이트라벨 어댑터 | 플랫폼당 $49-99 | $50K+ |
| **API 접근** | 등급별 1만-100만 호출 | $9-99.99 | $500K |
| **준수/보안** | 보안 감사, SOC2, HIPAA 옵션 | 맞춤형 | $100K+ |

**총 잠재 시장(1단계):** 규모 달성 시 월 약 $2M

---

### 5.2 경쟁 해자 분석

| 방어 유형 | 강도 | 내구성 |
|--------------|----------|--------------|
| **네트워크 효과** | 더 많은 사용자 = 더 많은 플랫폼 지원 = 더 강함 | 높음 |
| **데이터 해자** | 50개 이상 플랫폼 데이터 내보내기 = 거대한 전환 비용 | 매우 높음 |
| **전환 비용** | 모든 곳에 통합된 후 떠나기 = 고통스러움 | 매우 높음 |
| **통합 깊이** | 브라우저 확장 + 모바일 + API = 복제가 어려움 | 높음 |
| **플랫폼 관계** | Steam/Xbox 등과의 독점 계약 | 중간 |
| **브랜드 신뢰** | 보안 우선, 사용자 소유 데이터 = 프라이버시 평판 | 중간 |
| **암호화/보관** | 사용자가 키 통제 = 규제 친화적 | 높음 |
| **준수** | SOC2, GDPR, 프라이버시 인증 = 엔터프라이즈 세일즈 | 높음 |

**가장 약한 고리:** 프롬프트 전용 서비스 (복제 가능, lock-in 없음)

**가장 강한 고리:** 풀스택 클라우드 + 플랫폼 통합 + 브라우저/모바일 클라이언트

---

### 5.3 고객 세분화

| 세그먼트 | 가치 제안 | 가격 민감도 | 기능 |
|----------|-------------------|--------------------|------------|
| **개인** | 내 앱들에 걸친 이동 가능한 성격 | 낮음 | 프리미엄, 기본 동기화 |
| **크리에이터/인플루언서** | 어디서나 일관된 브랜드 보이스 | 중간 | Pro 기능, 커스텀 도메인 |
| **게이머** | 크로스 플랫폼 정체성 + 통계 | 중간 | 게이밍 통합, 업적 |
| **전문직** | 도구들에 걸친 업무 성격 | 높음 | 엔터프라이즈, 보안, 검증 |
| **개발자** | API 접근 + 다중 프로파일 | 높음 | API 등급, 웹훅 |
| **엔터프라이즈/팀** | 공유 성격, 관리자 | 낮음 | 맞춤 가격, SLA |

---

## 파트 6: 구현 로드맵

### 1단계: 기반 (1-3개월차) ✅ 기존

**목표:** Idiomark를 AI 성격 표준으로 확립

| 기능 | 상태 | 소유자 |
|---------|----------|--------|
| 핵심 스키마 (V1) | ✅ 완료 | @idiomark/core |
| V2 실험적 차원 | ✅ 완료 | @idiomark/core |
| 추출 엔진 | ✅ 완료 | @idiomark/core |
| 프롬프트 템플릿 | ✅ 독점 | @idiomark/core |
| 어댑터 프레임워크 | ✅ 완료 | @idiomark/core |
| CLI 도구 | ✅ 완료 | @idiomark/cli |
| 웹 앱 | ✅ MVP | web/ |
| 기본 어댑터 | ✅ 5개 완료 | adapters/* |
| 바운티 시스템 | ✅ 준비됨 | bounties.yaml |
| BUSL 1.1 라이선스 | ✅ 적용됨 | LICENSE |

**달성된 KPI:**
- 생성된 Idiomark 파일: N/A
- CLI 다운로드: N/A
- 웹 앱 사용자: N/A
- 커뮤니티 어댑터: N/A

---

### 2단계: 클라우드와 동기화 (4-6개월차) 🚧 다음

**목표:** "성격을 위한 1Password"가 되기 - 클라우드 동기화 + 어디서나 접근

| 기능 | 우선순위 | 노력 | 의존성 |
|---------|----------|----------|----------------|
| **클라우드 저장소 API** | P0 | 8주 | - DB 설계 |
| | | | - 암호화 (Libsodium) |
| | | | - 파일 버저닝 |
| | | | - S3 통합 |
| **사용자 계정 시스템** | P0 | 6주 | - OAuth (GitHub, Google) |
| | | | - 이메일/비밀번호 인증 |
| | | | - 2FA (TOTP) |
| **실시간 동기화 서비스** | P0 | 6주 | - WebSocket 서버 |
| | | | - 충돌 해결 |
| | | | - 기기 관리 |
| **브라우저 확장** | P0 | 4주 | - Chrome + Firefox |
| | | | - 플랫폼 탐지 |
| | | | - 프롬프트 주입 |
| **모바일 SDK** | P1 | 10주 | - iOS (Swift) |
| | | | - Android (Kotlin) |
| **버전 히스토리** | P1 | 4주 | - Git 스타일 버저닝 |
| | | | - diff 뷰어 |
| | | | - 롤백 |

**인도물:**
- 사용자가 암호화된 클라우드에 Idiomark 파일 저장 가능
- 모든 기기에 걸쳐 동기화
- 브라우저 확장이 ChatGPT, Claude 등에 성격을 자동 주입
- 모바일 앱이 Idiomark 파일에 접근하고 사용 가능

**KPI:**
- 활성 사용자: 1,000
- 저장된 Idiomark 파일: 5,000
- 월간 동기화 이벤트: 10만
- 브라우저 확장 설치: 1만

---

### 3단계: 플랫폼 통합 (7-12개월차) 🚧 계획됨

**목표:** 정체성 검증과 데이터 수집을 위해 주요 플랫폼과 통합

| 카테고리 | 플랫폼 | 우선순위 | API 유형 | 노력 |
|----------|----------|----------|-----------|----------|
| **게이밍 - 주요** | Steam | P0 | OAuth + Web API | 4주 |
| | Xbox | P0 | Xbox Live API | 4주 |
| | PlayStation | P0 | PSN API | 6주 (rate limit 적용) |
| | Epic Games | P1 | Epic Games API | 3주 |
| **게이밍 - 틈새** | Nintendo Switch | P2 | 수동 입력 | 2주 |
| | VRChat | P2 | 로그 파싱 | 3주 |
| | Roblox | P2 | 프로파일 스크래핑 | 3주 |
| **소셜** | Reddit | P0 | OAuth + API | 3주 |
| | Discord | P0 | OAuth + Bot API | 4주 |
| | Mastodon | P2 | OAuth + API | 2주 |
| | Bluesky | P2 | AT Protocol | 2주 |
| **전문직** | LinkedIn | P1 | OAuth + API | 6주 |
| | GitLab | P2 | OAuth + API | 3주 |

**인도물:**
- 정체성 검증이 갖춰진 10개 이상의 플랫폼 어댑터
- 플랫폼별 OAuth 흐름
- 데이터 가져오기: 업적, 친구, 게시물 등
- "내 Steam ID 검증하기" 기능
- "Xbox에서 업적 동기화" 기능

**KPI:**
- 통합된 플랫폼: 15
- 일간 정체성 검증: 5천
- 데이터 가져오기: 5만

---

### 4단계: 고급 기능 (13-18개월차) 🚧 미래

**목표:** 엔터프라이즈 기능과 네트워크 효과

| 기능 | 우선순위 | 노력 | 설명 |
|----------|----------|----------|--------------|
| **팀** | P0 | 6주 | 공유 성격, 관리자 통제 |
| **세분화된 접근** | P0 | 4주 | 카테고리별 선택적 공개 |
| **API 키 관리** | P0 | 4주 | 사용자가 자체 LLM 키를 가져옴 |
| **Web3/DID 통합** | P1 | 6주 | 탈중앙화 정체성, Ethereum 등 |
| **고급 암호화** | P0 | 4주 | 클라이언트 측 암호화, 키 로테이션 |
| **준수 센터** | P1 | 8주 | SOC2 보고서, GDPR 내보내기, 감사 로그 |
| **정체성 마켓플레이스** | P2 | 8주 | 사용자가 검증된 정체성을 판매/구매 |
| **애널리틱스 대시보드** | P1 | 6주 | 사용 인사이트, A/B 테스팅 |
| **성격 A/B 테스팅** | P2 | 4주 | 다른 프롬프트 변형 테스트 |

**KPI:**
- 엔터프라이즈 계약: 50
- API 수익: 월 $200K
- 준수 준비: 예
- 마켓플레이스 거래: 1천

---

## 파트 7: 위험 분석

### 기술적 위험

| 위험 | 확률 | 영향 | 완화 |
|-------|--------------|--------|--------------|
| **플랫폼 API rate limit** | 높음 | 중간 | 한도 준수, 캐싱, 백오프 |
| **플랫폼 변경/파손** | 중간 | 높음 | 폴백 전략, 플랫폼별 다중 어댑터 |
| **LLM으로부터의 데이터 품질** | 중간 | 중간 | 검증, 사용자 피드백 루프 |
| **실시간 동기화의 확장성** | 중간 | 높음 | 적절한 WebSocket 아키텍처, 메시지 큐 |
| **암호화 키 분실** | 낮음 | 치명적 | 리커버리 키, 소셜 리커버리, 하드웨어 키 |
| **브라우저 확장 스토어 승인** | 중간 | 중간 | 가이드라인 준수, 투명성, 대안적 배포 |
| **플랫폼 ToS 위반** | 중간 | 높음 | ToS 준수, rate limiting, 사용자 동의 |
| **정체성 위장** | 낮음 | 중간 | 암호학적 검증, 플랫폼 검증 |

---

### 비즈니스 위험

| 위험 | 확률 | 영향 | 완화 |
|-------|--------------|--------|--------------|
| **빅테크 시장 진입** | 중간 | 높음 | 빠르게 움직이기, 브랜드 확립, 파트너십 |
| **오픈소스 대안** | 중간 | 높음 | 우수한 UX, 브랜드 신뢰, 선발 우위 |
| **우리 없이 "Idiomark"가 표준이 됨** | 낮음 | 치명적 | 빠른 혁신, 브랜드 투자, 가능하면 특허 |
| **lock-in 전 사용자 이탈** | 높음 | 중간 | 무료 등급 가치, 빠른 통합 |
| **규제 변화** | 낮음 | 중간 | 준수 모니터링, 법률 검토 |
| **데이터 유출** | 낮음 | 치명적 | 암호화, 감사 로깅, 버그 바운티, 인시던트 대응 |
| **플랫폼 제외** | 중간 | 중간 | 플랫폼 다변화, 내보내기 기능 |

---

### 경쟁 위험

| 경쟁사 | 위협 수준 | 시나리오 |
|-------------|--------------|-----------|
| **Google** | 높음 | "Google Profile"을 AI 성격 레이어로 출시 |
| **1Password/Bitwarden** | 중간 | "성격 프로파일" 기능 추가 |
| **OpenAI/Claude** | 높음 | 자사 제품에 네이티브 성격 기능 |
| **정체성을 겨냥한 스타트업** | 중간 | 더 나은 UX, 집중된 제품 |
| **플랫폼 자체 솔루션** | 낮음 | Steam/Xbox 등이 자체 정체성 시스템 구축 |

---

## 파트 8: 성공 지표

### 제품 KPI

| 지표 | 목표 (6개월) | 목표 (12개월) | 목표 (18개월) |
|---------|----------------|----------------|------------------|
| **활성 사용자** | 10,000 | 50,000 | 250,000 |
| **생성된 Idiomark 파일** | 50,000 | 250,000 | 100만+ |
| **클라우드 저장소 사용자** | 2,000 | 15,000 | 100,000 |
| **프리미엄 구독자** | 500 | 5,000 | 50,000 |
| **엔터프라이즈 계약** | 10 | 50 | 200 |
| **플랫폼 통합** | 10 | 20 | 50+ |
| **브라우저 확장 설치** | 5,000 | 50,000 | 200,000 |
| **모바일 앱 다운로드** | 2,000 | 25,000 | 100,000 |
| **일간 API 호출** | 10만 | 100만 | 500만 |
| **월간 ARR** | $50K | $500K | $2M+ |

### 참여 KPI

| 지표 | 목표 |
|---------|----------|
| **주간 활성 사용자** | 40%+ |
| **주간 동기화 파일** | 사용자당 3개+ |
| **활성 플랫폼 통합** | 80%+ |
| **브라우저 확장 유지율 (D7)** | 70%+ |
| **NPS 점수** | 50+ |
| **첫 가치 도달 시간** | 5분 미만 |

---

## 파트 9: 고-투-마켓 전략

### 출시 포지셔닝

**1차 메시지:** "당신의 디지털 정체성, 이동 가능하고 프라이빗하게"

**2차 메시지:**
- 게이머에게: "당신의 업적, 친구, 성격 - 플레이하는 모든 곳에서"
- 크리에이터에게: "창작하는 모든 플랫폼에서 일관된 보이스"
- 전문직에게: "사용하는 모든 도구에서 당신의 업무 스타일"

**안티 포지셔닝:**
- ❌ 또 하나의 AI 도구가 아님
- ❌ 단순 프롬프트 엔지니어링 라이브러리가 아님
- ❌ 단순 개발자 SDK가 아님
- ✅ "사라진 인터넷 정체성 레이어"임

### 출시 채널

| 채널 | 전략 | 예산 |
|----------|----------|----------|
| **Product Hunt** | 1일차 출시, 다듬어진 데모 | $0 |
| **Hacker News** | "Show Idiomark: the missing identity protocol" | $0 |
| **Reddit** | r/digitalidentity, 개발자 포럼, 게이밍 서브레딧 | $0 |
| **Discord/Twitter** | 자연 성장, 개발자 커뮤니티 | 콘텐츠 제작 |
| **YouTube** | 튜토리얼 시리즈, "X 게임을 위한 Idiomark" | 콘텐츠 제작 |
| **게이밍 포럼** | ResetEra, NeoGAF 등 - 크로스 프로모션 | 커뮤니티 참여 |

### 초기 타깃 시장

| 세그먼트 | 진입점 | 후크 |
|----------|--------------|------|
| **AI 파워 유저** | "당신의 성격으로 더 나은 ChatGPT 응답" | CLI 도구 |
| **PC 게이머** | "크로스 플랫폼 업적 + 성격 기반 매치메이킹" | 게이밍 어댑터 |
| **콘텐츠 크리에이터** | "플랫폼 전반에서 일관된 브랜드 보이스 유지" | 웹 앱 + 브라우저 확장 |
| **프라이버시 옹호자** | "당신의 데이터를 당신이 소유, 저장 시 암호화" | 보안 포지셔닝 |
| **개발자** | "5분 만에 앱에 성격 주입 추가" | SDK + 문서 |

---

## 파트 10: 필요한 치명적 기술 결정

### 결정 1: 암호화 스택

| 요구사항 | 옵션 A | 옵션 B | 권고 |
|-------------|-----------|-----------|----------------|
| **파일 서명** | Ed25519 (Libsodium) | PGP/RSA | **옵션 A** - 더 빠르고 현대적 |
| **키 관리** | 사용자 키만 | 소셜 리커버리 | **옵션 A** - 더 단순, 더 프라이빗 |
| **암호화** | ChaCha20-Poly1305 | AES-256-GCM | **옵션 A** - 더 나은 성능 |
| **검증** | ZK 증명 | 서명 | **옵션 A** - 더 단순, 더 빠름 |

### 결정 2: Idiomark 파일용 데이터베이스

| 요구사항 | PostgreSQL | MongoDB | DynamoDB | 권고 |
|-------------|------------|----------|-----------|----------------|
| **스키마 유연성** | 높음 | 높음 | 높음 | **PostgreSQL** - JSONB, 관계형 |
| **쿼리 패턴** | 구조화 | 도큐먼트 | 도큐먼트 | **PostgreSQL** - ACID 트랜잭션 |
| **확장** | 수직 | 수평 | 수평 | **PostgreSQL** - 규모에서 입증됨 |
| **버저닝** | 트리거 | 수동 | 트리거 | **PostgreSQL** - 네이티브 |
| **규모에서의 비용** | $$ | $$$ | $$ | **PostgreSQL** - 더 나은 가치 |

### 결정 3: 동기화 아키텍처

| 접근 | 장점 | 단점 | 권고 |
|-----------|-------|--------|----------------|
| **WebSocket 실시간** | 즉각적 업데이트 | 복잡 | **하이브리드** - 활성은 WS, 배터리는 폴링 |
| **CRDT 기반 동기화** | 충돌 없음 | 프라이버시 문제 | 프라이버시를 위해 도큐먼트 기반 |
| **중앙화된 EKV** | 단순 | 단일 장애점 | **분산형** - 클라우드 백업을 갖춘 로컬 우선 |

### 결정 4: 수익화 트리거

| 모델 | 장점 | 단점 | 권고 |
|---------|-------|--------|----------------|
| **하드 한도가 있는 프리미엄** | 명확한 업그레이드 경로 | 사용자 고통 | **소프트 한도** - 저하되지만 사용 가능 |
| **사용량 기반 가격** | 쓴 만큼 지불 | 복잡한 청구 | **등급별 가격** - 단순한 등급 |
| **좌석당 가격** | 예측 가능한 수익 | 개인에게 부적합 | **B2B + B2C** - 별도 제품 |
| **무료 + API 키** | 바이럴 성장 | 수익 누수 | **프리미엄 + API** - 성장과 수익의 균형 |

---

## 파트 11: 첫 90일 - 실행 계획

### 1개월차: 기반

**1-2주차:**
- [ ] 확장 Idiomark 스키마 확정 (정체성 클레임, 검증, 접근 통제)
- [ ] 정체성 저장을 위한 데이터베이스 스키마 설계
- [ ] 개발 환경 설정 (dev, staging, prod)
- [ ] 디자인 시스템 제작 (Figma)
- [ ] 프로젝트 관리 도구 설정 (Linear/Jira)
- [ ] 보안 정책 정의 (암호화 표준, 키 로테이션)
- [ ] 프라이버시 정책과 서비스 약관 초안

**3-4주차:**
- [ ] 암호화 레이어 구현 (Libsodium 래퍼)
- [ ] 사용자 인증 시스템 구축 (OAuth + 이메일/비밀번호)
- [ ] Idiomark 파일 저장 API 생성 (CRUD + 버저닝)
- [ ] 기본 동기화 서비스 구현 (폴링 기반 MVP)
- [ ] CI/CD 파이프라인 설정
- [ ] 모니터링과 알림 구축 (Sentry, Datadog)
- [ ] API 문서 작성 (OpenAPI/Swagger)

### 2개월차: MVP 클라우드 서비스

**5-6주차:**
- [ ] 저장 시 암호화가 적용된 파일 저장 서비스 구축
- [ ] 파일 버저닝과 히스토리 구현
- [ ] 공유 기능 생성 (공개 프로파일, 공유 링크)
- [ ] 동기화 서비스 구축 (기기 등록, 푸시 업데이트)
- [ ] 실시간 동기화를 위한 WebSocket 구현
- [ ] 충돌 해결 시스템 생성
- [ ] 사용자 계정 관리용 관리자 대시보드 구축

**7-8주차:**
- [ ] 정체성 클레임 시스템 구현 (게이밍, 소셜, 전문직)
- [ ] 검증 서비스 생성 (플랫폼 API 통합)
- [ ] 플랫폼별 프롬프트 어댑터 구축 (ChatGPT, Claude 등)
- [ ] 접근 통제 구현 (팀, 세분화된 권한)
- [ ] API rate limiting과 스로틀링 생성
- [ ] 청구 통합 설정 (Stripe)
- [ ] 애널리틱스와 사용 추적 구축

### 3개월차: 플랫폼 통합

**9-10주차:**
- [ ] Steam 어댑터 (OAuth + 프로파일 + 업적 가져오기)
- [ ] Xbox 어댑터 (Xbox Live API + gamertag 검증)
- [ ] PlayStation 어댑터 (PSN API + 트로피 동기화)
- [ ] Reddit 어댑터 (OAuth + 게시물 히스토리 가져오기)
- [ ] Discord 어댑터 (OAuth + 계정 검증)

**11-12주차:**
- [ ] 초기 브라우저 확장 (Chrome + Firefox)
- [ ] 모바일 SDK (iOS + Android) - MVP
- [ ] 프라이빗 베타 출시 (100명 사용자)

### 4-6개월차: 성장과 마감

**지속적:**
- [ ] 베타 피드백을 제품에 통합
- [ ] 성능 최적화와 부하 테스트
- [ ] 보안 감사 (제3자 또는 내부)
- [ ] 준수 검토 (GDPR, CCPA, 데이터 보호)
- [ ] 공개 출시 (Product Hunt, HN 등)
- [ ] 콘텐츠 마케팅 (블로그 글, 튜토리얼, 데모)
- [ ] 커뮤니티 구축 (Discord, 포럼, 이벤트)
- [ ] 파트너십 접촉 (게이밍 플랫폼, AI 기업)
- [ ] 추가 플랫폼 어댑터 (수요에 따라 우선순위화)
- [ ] 엔터프라이즈 기능 (SSO, SCIM, 맞춤 가격)

---

## 부록: 핵심 아키텍처 결정

### A. 확장 스키마 설계 원칙

1. **하위 호환**: 모든 V2 기능은 선택적
2. **플랫폼 불가지론**: 게이밍 정체성은 Steam/Xbox 등 어느 곳에서나 동일하게 동작
3. **프라이버시 우선**: 사용자 데이터는 저장 전 암호화
4. **사용자 통제**: 사용자가 암호화 키 소유
5. **검증 가능**: 정체성 클레임은 독립적으로 증명 가능
6. **이동 가능**: 내보내기 가능, 어떤 벤더에도 갇히지 않음

### B. 보안 요구사항

1. **저장 시 암호화**: 모든 Idiomark 파일은 저장 전 암호화
2. **전송 중 암호화**: 모든 API 호출에 TLS 1.3
3. **키 관리**: 클라이언트 측 키 생성, 서버는 절대 키를 보지 못함
4. **인증**: 가능한 곳에서 OAuth 2.0 + TOTP
5. **인가**: 클라이언트 코드의 API 키가 아닌 스코프가 있는 토큰
6. **감사 로깅**: 준수를 위해 모든 데이터 접근 기록
7. **침투 테스팅**: 연례 보안 감사, 버그 바운티 프로그램

### C. 개발자 플랫폼 우선순위

**티어 1 (출시):**
- 웹 대시보드
- REST API
- CLI 도구
- 기본 SDK (JS/TS)

**티어 2 (성장):**
- 브라우저 확장
- 모바일 SDK (네이티브)
- 웹훅
- 고급 SDK

**티어 3 (확장):**
- 실시간 동기화
- GraphQL API
- 엔터프라이즈 SSO
- 커스텀 모델
- 애널리틱스 플랫폼

---

## 요약

**비전:** Idiomark를 "AI 성격 포맷"에서 "보편 디지털 정체성 프로토콜"로 전환

**기회:** 인터넷 정체성은 통합 레이어 없이 100개 이상의 플랫폼에 파편화되어 있음

**해법:** 모든 플랫폼에 대한 검증된 정체성 클레임, 암호화된 클라우드 저장소, 실시간 동기화, 그리고 브라우저 확장/모바일 앱/API를 통한 어디서나 접근을 담은 단일 Idiomark 파일

**해자:**
- 네트워크 효과 (더 많은 사용자 = 더 많은 플랫폼이 Idiomark 지원)
- 데이터 해자 (50개 이상 플랫폼 내보내기 = 높은 전환 비용)
- 통합 깊이 (브라우저 + 모바일 + API = 복제가 어려움)
- 플랫폼 관계 (Steam/Xbox 등과의 독점 계약)
- 규제 준수 (엔터프라이즈 세일즈는 보안을 요구)

**다음 단계:** 비전을 반복 개선하며 1-2단계를 실행한 뒤, 사용자 피드백과 시장 반응에 따라 확장.

---

*문서 준비: Claude (Anthropic)*
*날짜: 2026-02-11*
*상태: DRAFT - 내부 논의 전용*
