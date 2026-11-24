# Idiomark 신원 검증 서비스
## 구현 명세 - 프라이버시 보호 신원 검증을 위한 ZK 증명 시스템

**상태:** 구현 준비 완료
**우선순위:** P0 (핵심 기반)
**예상 소요:** 3-4주
**의존성:** 없음 (신규 패키지)

---

## 1. 개요

### 목적

다음을 수행하는 프라이버시 보호 신원 검증 서비스를 구축합니다:
- 신원 클레임을 위한 영지식 증명(ZK-SNARK) 생성
- 플랫폼 인증(Steam, Xbox, Epic 등) 수행
- 신뢰도 점수와 함께 검증 메타데이터 저장
- 다른 서비스를 위한 클레임 검증 API 제공

### 이것이 중요한 이유

- **신뢰 레이어**: 사용자가 민감한 데이터를 노출하지 않고 "이것은 내 Steam 계정입니다"를 증명해야 함
- **사칭 방지**: ZK 증명이 가짜 계정과 봇을 막음
- **프라이버시 우선**: 근본 정보를 노출하지 않고 명제를 증명
- **플랫폼 파트너십**: 게이밍 플랫폼이 Idiomark 클레임을 통합하려면 검증이 필요

---

## 2. 시스템 아키텍처

### 컴포넌트 다이어그램

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         IDENTITY VERIFICATION SERVICE                 │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  VERIFICATION ENGINE                          │       │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ ZK PROOFS   │  │ OPTIMISTIC    │  │ PROVING      │  │      │
│  │  │ (Privacy)   │  │ (Research)  │  │              │  │      │
│  │  │              │  │              │  │  │              │  │      │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                          │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  PROOF STORAGE                          │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Encrypted at Rest  │  │ In-Memory     │  │      │
│  │  │              │  │              │  │  │              │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  CLAIM VALIDATION                    │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Input      │  │ Storage     │  │              │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  PLATFORM ATTESTATION                │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Steam API  │  │ Xbox API    │  │ Epic API     │  │ Future   │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. 핵심 컴포넌트

### 3.1 ZK 증명 엔진

**목적:** 근본 데이터를 노출하지 않고 영지식 증명을 생성합니다

```typescript
interface ZKProofEngine {
  // Generate ZK-SNARK for identity claim
  generateProof(claim: IdentityClaim): Promise<IdentityProof>

  // Verify proof structure
  verifyProof(proof: IdentityProof): Promise<boolean>

  // Get proving circuit parameters
  getProvingCircuit(claimType: string): CircuitConfig
}

interface CircuitConfig {
  circuitType: 'groth16' | 'plonk' | 'babyjub'
  proverAddress: string
}
```

**핵심 결정:**
| 결정 | 옵션 | 근거 |
|-----------|---------|----------|
| **ZK 회로 유형** | Groth16 | 검증됨, 실전 테스트 완료, 효율적인 증명 |
| **증명 백엔드** | 초기에는 별도 유지 | 나중에 증명 서비스 사용 가능 |
| **신뢰 설정(Trusted Setup)** | 초기에는 세레모니 서비스 사용 | 시간이 지나며 자체 증명으로 전환 |

### 3.2 클레임 스토리지

**목적:** 메타데이터와 함께 신원 클레임을 저장하고 조회합니다

```typescript
interface ClaimStorage {
  // Store claim with generated ZK proof
  storeClaim(claim: IdentityClaim): Promise<string>

  // Retrieve claims for user/profile
  getClaims(userId: string, filter?: ClaimFilter): Promise<IdentityClaim[]>

  // Revoke claim (emergency)
  revokeClaim(claimId: string): Promise<void>

  // Search claims across users/platforms
  searchClaims(query: string): Promise<IdentityClaim[]>
}
```

**스토리지 옵션:**
- PostgreSQL (프로덕션) - 관계형 쿼리, ACID 트랜잭션
- Redis (캐싱 레이어) - 핫 데이터, 세션 상태
- S3 (블롭 스토리지) - 대용량 증명 파일

### 3.3 플랫폼 인증(Attestation)

**목적:** 공식 플랫폼 API와 대조하여 신원 클레임을 검증합니다

```typescript
interface PlatformAttestation {
  // Verify Steam ID
  verifySteamClaim(steamId: string): Promise<VerificationMetadata>

  // Verify Xbox gamertag
  verifyXboxClaim(xboxId: string): Promise<VerificationMetadata>

  // Verify PlayStation trophies (unofficial)
  verifyPlayStationClaim(psnId: string): Promise<VerificationMetadata>

  // Verify Epic Games account
  verifyEpicClaim(epicId: string): Promise<VerificationMetadata>
}
```

**구현 우선순위:**
1. **Steam** - OAuth + Web API (가장 문서화가 잘 됨)
2. **Xbox** - OAuth + Xbox Live API
3. **Epic Games** - OAuth (4억 사용자 진입로!)
4. **PlayStation** - 커뮤니티 API + 트로피 추적

---

## 4. API 명세

### 4.1 REST 엔드포인트

```
POST   /verify
Body: {
  "claim": {
    "type": "gaming",
    "platform": "steam",
    "identifier": "765611980123456"
  }
}
Response: {
  "proof_id": "proof_abc123",
  "verification_metadata": {
    "verified": true,
    "method": "oauth",
    "verified_at": "2026-02-11T12:00:00Z",
    "confidence": 0.95,
    "verifier": "steam-api"
  },
  "proof": {
    "type": "zk_snark",
    "value": "base64encodedproof...",
    "created_at": "2026-02-11T12:00:00Z"
  }
}

POST   /claims/{claimId}/revoke
Response: { success: true }

GET   /claims?userId={userId}&platform={platform}&verified={boolean}
Response: {
  "claims": [...],
  "page": 1,
  "total_pages": 10
}
```

### 4.2 데이터 모델

```typescript
// Extended Idiomark File with identity layer
interface ExtendedIdiomarkFile {
  // ...existing fields...

  // Identity Layer
  identity_claims: IdentityClaim[]

  // Verification metadata
  verification?: {
    self_verified: boolean
    platform_verified: Record<string, VerificationMetadata>
    proof_cache: Map<string, IdentityProof>
  }
}

// New claim structure
interface IdentityClaim {
  id: string                    // Unique claim ID
  type: ClaimType            // gaming | social | professional | creative
  platform: string              // steam | xbox | playstation | etc.
  identifier: string            // Platform-specific ID
  verified?: boolean           // Has this been verified?
  proof?: IdentityProof         // Cryptographic proof
  created_at: string           // ISO timestamp
  confidence: number            // 0.0 - 1.0
  metadata?: VerificationMetadata  // Verification details
}
```

---

## 5. 구현 로드맵

### 1-2주차: 기반

| 작업 | 상태 | 산출물 |
|-------|--------|------------|
| **ZK 증명 엔진** | ⏳ TODO | 증명 생성 회로, Groth16 통합 |
| **클레임 스토리지 API** | ⏳ TODO | CRUD 연산, 캐싱 레이어 |
| **플랫폼 인증** | ⏳ TODO | Steam OAuth 클라이언트, Xbox 클라이언트 |
| **코어 타입 패키지** | ⏳ TODO | 모든 인터페이스 정의 |

**3-4주차: MVP 서비스**

| 작업 | 상태 | 산출물 |
|-------|--------|------------|
| **ZK 증명 서비스** | 🔨 IN PROGRESS | 기본 증명 생성, 스토리지 백엔드 |
| **클레임 스토리지 API** | 🚧 TODO | PostgreSQL 기반 REST 엔드포인트 |
| **Steam 인증** | 🚧 TODO | OAuth 플로우, 프로필 임포트 |
| **API 서버 프레임워크** | 🚧 TODO | Express 설정, 미들웨어 |

**5-6주차: 통합**

| 작업 | 상태 | 산출물 |
|-------|--------|------------|
| **Xbox 인증** | 🚧 TODO | OAuth 클라이언트 |
| **Epic Games 인증** | 🚧 TODO | OAuth 클라이언트 |
| **PlayStation 지원** | 🚧 TODO | 커뮤니티 API 통합 |

**7-8주차: 테스팅 & 출시**

| 작업 | 상태 | 산출물 |
|-------|--------|------------|
| **보안 감사** | ⏳ TODO | 서드파티 검토 |
| **비공개 베타** | 🚧 TODO | 사용자 100명, 인프라 준비 |
| **문서화** | ⏳ TODO | API 문서, 통합 가이드 |

---

## 6. 기술 요구 사항

### 6.1 ZK 증명 요구 사항

| 요구 사항 | 명세 |
|-------------|--------------|
| **프라이버시** | 영지식 증명 - 근본 데이터에 대해 아무것도 노출하지 않음 |
| **건전성** | 증명은 암호학적으로 안전하고 위조 불가해야 함 |
| **효율성** | 클레임당 증명 생성 < 2초 |
| **재귀** | 증명 검증과 갱신 지원 |

### 6.2 API 성능

| 지표 | 목표 |
|---------|--------|
| **지연 시간** | < 100ms (p95) |
| **처리량** | 초당 1000회 이상 검증 |
| **가동 시간** | 99.9% |
| **오류율** | < 0.1% |

---

## 7. 보안 고려 사항

### 7.1 위협 모델

| 위협 | 완화 방안 |
|---------|--------------|
| **증명 위조** | ZK 파라미터가 변조를 방지 |
| **클레임 스터핑** | 사용자/플랫폼별 속도 제한 |
| **리플레이 공격** | 증명에 nonce + 타임스탬프 |
| **소셜 엔지니어링** | 점진적 신뢰도 점수, 뒷받침 증거 요구 |

### 7.2 컴플라이언스

| 요구 사항 | 구현 |
|-------------|--------------|
| **GDPR** | 사용자 동의, 삭제권, 데이터 내보내기 |
| **KYC** | 플랫폼 인증 전 연령 확인 |
| **SOC 2** | 연간 보안 감사, 침투 테스트 |

---

## 8. 성공 기준

### 8.1 기능

- [ ] 테스트 클레임에 대한 유효한 ZK-SNARK 증명 생성
- [ ] 검증 메타데이터와 함께 클레임 저장
- [ ] API를 통한 Steam 신원 검증
- [ ] API를 통한 Xbox 신원 검증
- [ ] 2초 이내 증명 검증 완료

### 8.2 품질

- [ ] 모든 증명이 암호학적 검증 통과
- [ ] 검증 신뢰도 점수가 정확함 (±5%)
- [ ] 플랫폼 인증이 예상 결과와 일치
- [ ] 거짓 양성률 0 < 0.01%

---

**다음 단계:**
1. ZK 증명 엔진 구현 (snarkjs 또는 유사 도구 사용)
2. PostgreSQL로 클레임 스토리지 API 구축
3. Steam 인증 클라이언트 생성
4. 미들웨어와 함께 Express 서버 설정

**예상 완료:** 6-7주차

---

*작성: Claude (Anthropic)*
*대상: Idiomark Universal Identity 구현*
*상태: 개발 준비 완료*
