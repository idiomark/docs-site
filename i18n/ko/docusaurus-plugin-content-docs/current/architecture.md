# Idiomark - 아키텍처 문서

Idiomark 시스템 아키텍처, 데이터 흐름, 설계 결정에 대한 심층 분석입니다.

---

## 목차

1. [시스템 아키텍처](#system-architecture)
2. [컴포넌트 설계](#component-design)
3. [데이터 흐름](#data-flows)
4. [보안 모델](#security-model)
5. [확장성 고려 사항](#scalability-considerations)
6. [설계 결정](#design-decisions)

---

## 데이터 흐름 개요

Idiomark는 구조화된 파이프라인을 통해 사용자 데이터를 처리하며, 다양한 플랫폼의 원본 콘텐츠를 AI가 바로 사용할 수 있는 성격 프로필로 변환합니다.

```mermaid
---
title: Idiomark Data Flow
---
flowchart LR
    subgraph Sources["Data Sources"]
        direction TB
        A1["Twitter/X"]
        A2["GitHub"]
        A3["Reddit"]
        A4["Discord"]
        A5["Bluesky"]
    end

    subgraph Adapters["Platform Adapters"]
        direction TB
        B1["Twitter Adapter"]
        B2["GitHub Adapter"]
        B3["Reddit Adapter"]
        B4["Discord Adapter"]
        B5["Bluesky Adapter"]
    end

    subgraph Core["Idiomark Core"]
        direction TB
        C1["Extractor"]
        C2["Analyzer"]
        C3["Generator"]
    end

    subgraph Output["Output"]
        direction TB
        D1["Idiomark File"]
        E1["Inference Engine"]
        F1["AI Response"]
    end

    A1 --> B1
    A2 --> B2
    A3 --> B3
    A4 --> B4
    A5 --> B5

    B1 & B2 & B3 & B4 & B5 --> C1

    C1 --> C2
    C2 --> C3
    C3 --> D1

    D1 --> E1
    E1 --> F1

    style Sources fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    style Adapters fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Core fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style Output fill:#fce4ec,stroke:#880e4f,stroke-width:2px
```

### 주요 단계

| 단계 | 설명 |
|-------|-------------|
| **데이터 소스** | 소셜 플랫폼, 코드 리포지토리, 포럼, 메신저 앱의 사용자 콘텐츠 |
| **어댑터** | 데이터를 공통 형식으로 정규화하는 플랫폼 전용 커넥터 |
| **추출기(Extractor)** | 원본 콘텐츠를 처리하고 관련 성격 신호를 추출 |
| **분석기(Analyzer)** | NLP 분석, 패턴 감지, 특성 식별 수행 |
| **생성기(Generator)** | 검증된 성격 프로필로 구조화된 Idiomark 파일 생성 |
| **추론 엔진** | Idiomark 파일을 로드하고 맥락 인지 AI 응답 생성 |

---

## 시스템 아키텍처 {#system-architecture}

### 고수준 개요

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              Applications                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Web App    │  │   iOS App    │  │ Android App  │  │    CLI       │  │
│  │   (Next.js)  │  │   (Swift)    │  │  (Kotlin)    │  │   (Node.js)  │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
└─────────┼─────────────────┼─────────────────┼─────────────────┼────────────┘
          │                 │                 │                 │
          └─────────────────┴─────────────────┴─────────────────┘
                                    │
          ┌───────────────────────────────────────────────────┐
          │              Idiomark Layer (Monorepo)        │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │  Core   │  │Storage  │  │  Sync   │  │ ... │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │Adapters │  │Identity │  │  Teams  │  │ ... │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │ Mobile  │  │Version  │  │ Browser │  │ ... │  │
          │  │  SDKs   │  │ History │  │Extension│  │     │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          └──────────────────────────┬────────────────────────────┘
                                     │
          ┌──────────────────────────┴────────────────────────────┐
          │                   External Services                     │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐   │
          │  │   AWS   │  │Cloudflare│  │  OpenAI  │  │ ... │   │
          │  │   S3    │  │    R2    │  │  Anthropic│ │     │   │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘   │
          └──────────────────────────────────────────────────────┘
```

### 패키지 의존성

```
@idiomark/core
  └── (no internal dependencies)

@idiomark/adapters
  └── @idiomark/core

@idiomark/storage
  ├── @idiomark/core
  ├── @aws-sdk/client-s3
  └── @cloudflare/workers-types

@idiomark/sync
  ├── @idiomark/storage
  └── ws (WebSocket)

@idiomark/identity
  └── @idiomark/core
  ├── tweetnacl (crypto)
  ├── @noble/curves (crypto)
  └── uuid

@idiomark/teams
  ├── @idiomark/core
  ├── @idiomark/storage
  └── zod (validation)

@idiomark/mobile-sdk-ios
  ├── @idiomark/storage
  ├── @idiomark/sync
  └── @idiomark/inference

@idiomark/mobile-sdk-android
  ├── @idiomark/storage
  ├── @idiomark/sync
  ├── @idiomark/inference
  └── okhttp3 (networking)
```

---

## 컴포넌트 설계 {#component-design}

### 1. Core (@idiomark/core)

**목적**: Idiomark 파일의 추출, 검증, 생성.

**핵심 클래스**:

```typescript
IdiomarkExtractor     // Extract personality from content
IdiomarkGenerator     // Generate Idiomark file from personality
IdiomarkValidator     // Validate Idiomark file structure
IdiomarkReader        // Consume personality for inference
```

**설계 원칙**:
- 데이터 변환을 위한 순수 함수형 프로그래밍
- 불변 데이터 구조
- 런타임 검증을 위한 Zod
- 확장성을 위한 어댑터 패턴

### 2. Storage (@idiomark/storage)

**목적**: 캐싱과 암호화를 갖춘 멀티 프로바이더 클라우드 스토리지.

**아키텍처**:

```
┌──────────────────────────────────────────────┐
│              IdiomarkStorage (Manager)             │
│  ┌─────────────────────────────────────────┐  │
│  │     AbstractStorageAdapter (Base)      │  │
│  │  - Event emission                       │  │
│  │  - Retry logic with exponential backoff  │  │
│  │  - In-memory caching with TTL            │  │
│  │  - Rate limiting                         │  │
│  └─────────────────────────────────────────┘  │
│                     │                        │
│  ┌──────────────┐   ┌──────────────┐        │
│  │ S3Adapter    │   │ R2Adapter    │   ...   │
│  └──────────────┘   └──────────────┘        │
└──────────────────────────────────────────────┘
```

**설계 패턴**:
- **어댑터 패턴**: 프로바이더별 구현을 갖춘 추상 베이스
- **전략 패턴**: 다양한 스토리지 전략 (캐시 우선, write-through)
- **옵저버 패턴**: 수명 주기 훅을 위한 이벤트 발생

### 3. Sync (@idiomark/sync)

**목적**: WebSocket 기반의 실시간 동기화.

**아키텍처**:

```
┌─────────────────────────────────────────────────────┐
│                    Sync Server                        │
│  ┌──────────────────────────────────────────────┐  │
│  │     WebSocket Server (ws library)          │  │
│  │  - Connection manager                        │  │
│  │  - JWT authentication                        │  │
│  │  - Broadcast engine                           │  │
│  │  - Heartbeat monitor                         │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐                │
│  │ Channel:     │  │ Channel:     │                │
│  │ idiomark:{fileId}  │  │ user:{userId} │                │
│  └──────────────┘  └──────────────┘                │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                    Sync Client                        │
│  ┌──────────────────────────────────────────────┐  │
│  │     WebSocket Client                         │  │
│  │  - Auto-reconnection                          │  │
│  │  - Offline event queue                       │  │
│  │  - Message routing                            │  │
│  │  - Subscription management                   │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │        Offline Queue                         │   │
│  │  - Stores events when disconnected          │   │
│  │  - Flushes on reconnect                      │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**설계 패턴**:
- **퍼블리셔-구독자**: 채널 기반 메시징
- **커맨드 패턴**: 메시지 타입으로 캡슐화된 동작
- **상태 패턴**: 연결 상태 관리

### 4. Identity (@idiomark/identity)

**목적**: ZK 증명을 활용한 프라이버시 보호 신원 검증.

**아키텍처**:

```
┌─────────────────────────────────────────────────────┐
│                 Identity Verification                 │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │   Crypto     │  │    Claims   │  │Verifier │  │
│  │  - Keys      │  │  - Issue     │  │- Verify │  │
│  │  - Sign      │  │  - Revoke    │  │- Score  │  │
│  │  - DID       │  │  - Validate  │  │         │  │
│  └──────────────┘  └──────────────┘  └─────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │     Zero-Knowledge Proof System             │   │
│  │  - Ownership proofs                         │   │
│  │  - Timestamp proofs                         │   │
│  │  - Authorship proofs                         │   │
│  │  - Membership proofs                        │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**설계 패턴**:
- **빌더 패턴**: 유연한(fluent) 클레임 구성
- **전략 패턴**: 다양한 증명 유형
- **팩토리 패턴**: 키와 클레임 생성

### 5. Teams (@idiomark/teams)

**목적**: RBAC를 갖춘 팀 협업.

**아키텍처**:

```
┌─────────────────────────────────────────────────────┐
│                   Team Collaboration                   │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │ TeamManager  │  │MemberManager │  │Resource │  │
│  │ - CRUD       │  │ - Add/Remove  │  │Manager │  │
│  │ - Stats      │  │ - Roles      │  │- Share  │  │
│  └──────────────┘  └──────────────┘  └─────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │         Permission Checker (RBAC)           │   │
│  │  - Role-based access control                │   │
│  │  - Resource ownership checks                │   │
│  │  - Permission conditions                    │   │
│  └─────────────────────────────────────────────┘   │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │         Invitation Manager                   │   │
│  │  - Token-based invites                     │   │
│  │  - Email delivery                          │   │
│  │  - Expiration handling                      │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**설계 패턴**:
- **ACL 패턴**: 역할 상속을 갖춘 접근 제어 목록
- **스페시피케이션 패턴**: 권한 조건
- **리포지토리 패턴**: 데이터 접근 추상화

### 6. 모바일 SDK

#### iOS SDK

```
┌─────────────────────────────────────────────┐
│              IdiomarkSDK (Swift)                    │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         State Management               │  │
│  │  - @Published properties                │  │
│  │  - ObservableObject protocol           │  │
│  └─────────────────────────────────────────┘  │
│                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Storage  │  │  Sync    │  │Inference │  │
│  │  Client  │  │  Client  │  │  Client  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         Swift Concurrency               │  │
│  │  - async/await                         │  │
│  │  - Actor pattern                        │  │
│  └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

#### Android SDK

```
┌─────────────────────────────────────────────┐
│             IdiomarkSDK (Kotlin)                    │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         State Management               │  │
│  │  - StateFlow                            │  │
│  │  - Coroutines                           │  │
│  └─────────────────────────────────────────┘  │
│                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │Storage  │  │  Sync    │  │Inference │  │
│  │  Client  │  │  Client  │  │  Client  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         Android Architecture           │  │
│  │  - Singleton object                    │  │
│  │  - Lazy initialization                  │  │
│  │  - OkHttp networking                   │  │
│  └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

---

## 데이터 흐름 {#data-flows}

### 흐름 1: 성격 추출

```
User Content (Tweets, Posts, Code)
        ↓
┌─────────────────────────────────────────────────┐
│              Platform Adapters                  │
│  - TwitterAdapter                            │
│  - GitHubAdapter                             │
│  - RedditAdapter                             │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│               IdiomarkAnalyzer                     │
│  - NLP processing                            │
│  - Pattern extraction                        │
│  - Domain detection                          │
│  - Value analysis                            │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│              IdiomarkGenerator                     │
│  - Structure validation                      │
│  - File creation                            │
│  - Signature generation                     │
└──────────────┬────────────────────────────────┘
               │
               ↓
        ┌─────┴─────┐
        │ Idiomark File │
        └─────────┘
```

### 흐름 2: 클라우드 스토리지

```
┌─────────────────────────────────────────────────┐
│               Application                      │
│  - Web, iOS, Android, CLI                     │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│              IdiomarkStorage                        │
│  - Encryption (AES-256-GCM)                   │
│  - Compression                               │
│  - ETag calculation                          │
└──────────────┬────────────────────────────────┘
               │
               ↓
        ┌───────┴────────┐
        │ Storage Adapter │
        │  (S3, R2, FS)  │
        └────────────────┘
               │
               ↓
        ┌─────────────────┐
        │  Cloud Storage   │
        │  (S3, R2, etc.) │
        └─────────────────┘
```

### 흐름 3: 실시간 싱크

```
┌──────────────────────┐         ┌──────────────────────┐
│    Client A          │         │    Client B          │
│  ┌────────────────┐  │         │  ┌────────────────┐  │
│  │  Local Storage │  │         │  │  Local Storage │  │
│  └───────┬────────┘  │         │  └───────┬────────┘  │
└────────┼───────────┘         └────────┼───────────┘
         │                             │
         └──────────┬──────────────────┘
                    │ WebSocket
                    ↓
         ┌──────────────────────┐
         │   Sync Server        │
         │  - Broadcast engine  │
         │  - Presence tracker │
         └──────────────────────┘
```

### 흐름 4: 신원 검증

```
┌──────────────────────┐
│      User            │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Generate Keys       │
│  - ed25519 keypair  │
│  - DID generation   │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Issue Claim         │
│  - Platform link     │
│  - ZK proof         │
│  - Signature        │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Verify Claim        │
│  - Proof validation │
│  - Signature check  │
│  - Trust scoring    │
└──────────────────────┘
```

---

## 보안 모델 {#security-model}

### 암호화 전략

1. **클라이언트 측 암호화**
   - 업로드 전 파일 암호화
   - AES-256-GCM 암호화
   - 키를 안전하게 저장 (Keychain/Keystore)

2. **영지식 증명**
   - 비공개 데이터를 노출하지 않고 소유권 증명
   - 컴팩트한 증명을 위한 zk-SNARKs
   - 온체인 검증자 컨트랙트

3. **인증**
   - JWT 기반 API 인증
   - 토큰 로테이션 및 갱신
   - 다단계 인증 지원

### 데이터 프라이버시

| 데이터 유형 | 저장 방식 | 암호화 | 접근 |
|-----------|---------|------------|--------|
| Idiomark 파일 | 저장 시 암호화 | AES-256-GCM | 소유자 + 공유된 사용자 |
| 신원 키 | 암호화 | 하드웨어 기반 | 소유자만 |
| 싱크 토큰 | 일시적 | 전송 중 TLS | 인증된 사용자 |
| 감사 로그 | 암호화 | AES-256 | 팀 관리자 |

---

## 확장성 고려 사항 {#scalability-considerations}

### 스토리지 확장

- **S3/R2**: 무한 수평 확장을 위해 설계
- **CDN 캐싱**: 공개 파일을 엣지에서 캐시
- **ETag 캐싱**: 불필요한 전송 감소
- **페이지네이션**: 모든 목록 작업이 페이지네이션 지원

### 싱크 확장

- **커넥션 풀링**: WebSocket 서버가 수평 확장
- **채널 샤딩**: 채널 하위 집합으로 브로드캐스트
- **메시지 큐**: 신뢰성을 위한 오프라인 큐
- **하트비트**: ping-pong으로 연결 유지

### API 속도 제한

| 등급 | 요청/분 | 동시 처리 | 버스트 |
|------|-------------|-----------|-------|
| Free | 60 | 5 | 10 |
| Pro | 600 | 50 | 100 |
| Enterprise | 6000 | 500 | 1000 |

---

## 설계 결정 {#design-decisions}

### 왜 모노레포인가?

- **공유 타입**: 모든 패키지 전반의 일관된 모델
- **통합 테스팅**: 패키지 간 통합 테스트
- **간소화된 릴리스**: 모든 패키지를 함께 버전 관리
- **코드 공유**: 공통 유틸리티를 한곳에

### 왜 TypeScript인가?

- **타입 안전성**: 컴파일 타임에 오류 포착
- **뛰어난 IDE 지원**: 자동 완성, 리팩토링
- **쉬운 도입**: 대부분의 개발자에게 익숙
- **크로스 플랫폼**: Node.js, 브라우저, 모바일에서 실행

### 왜 패키지를 분리했는가?

- **트리 셰이킹**: 필요한 것만 임포트
- **독립적인 릴리스**: 패키지를 별도로 버전 관리
- **명확한 경계**: 각 패키지가 단일 책임을 가짐
- **유연성**: 필요에 따라 조합

### 왜 모바일 SDK인가?

- **네이티브 성능**: 웹 뷰보다 우수
- **오프라인 지원**: 로컬 캐싱과 싱크
- **푸시 알림**: 실시간 업데이트
- **플랫폼 기능**: 네이티브 UI 컴포넌트

---

## 성능 최적화 {#performance-optimization}

### 추출 최적화

- **청킹(Chunking)**: 큰 콘텐츠를 청크로 분할
- **병렬 처리**: 여러 소스를 동시에 처리
- **캐싱**: 이전 추출 결과 재사용
- **점진적 갱신**: 변경된 콘텐츠만 업데이트

### 스토리지 최적화

- **압축**: 업로드 전 Gzip 압축
- **배치 작업**: 여러 작업을 결합
- **지연 로딩**: 필요한 것만 로드
- **인덱싱**: ID, 태그, 메타데이터로 빠른 조회

### 싱크 최적화

- **델타 싱크**: 변경된 데이터만 동기화
- **압축**: WebSocket 메시지 압축
- **커넥션 풀링**: 연결 재사용
- **스마트 재연결**: 지수 백오프

---

**아키텍처 문서 끝**
