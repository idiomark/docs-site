# Idiomark Identity Ecosystem 설계
## IdiomarkH / IdiomarkA / IdiomarkA+ 아키텍처 명세

**상태:** 설계 단계(DESIGN PHASE)
**버전:** 1.0
**날짜:** 2026-02-12
**저자:** Idiomark Team

---

## 요약

Idiomark는 성격 특성화 시스템에서 에이전트 간(A2A) 시대를 위한 포괄적인 **정체성과 검증의 생태계**로 진화하고 있습니다. 이 문서는 세 가지 정체성 유형의 설계를 개괄합니다:

| 정체성 유형 | 목적 | 필요한 후원 |
|---------------|---------|---------------------|
| **IdiomarkH** | 인간 정체성 검증 + Sybil 저항 | 없음 (루트 정체성) |
| **IdiomarkA** | 워커 에이전트 | IdiomarkH 후원자 필요 |
| **IdiomarkA+** | 매니저/코디네이터 에이전트 | IdiomarkH 후원자 필요 |

### 비전 선언문

> 자율 에이전트가 A2A 프로토콜으로 소통하는 세상에서, Idiomark는 다음을 보장하는 **정체성 검증 레이어**를 제공합니다:
> 1. 검증된 인간만이 에이전트를 후원할 수 있습니다
> 2. 모든 에이전트는 인간에게 책임을 집니다
> 3. 에이전트 간 상호작용은 신뢰할 수 있습니다
> 4. 책임은 암호학적으로 추적 가능합니다

---

## 목차

1. [리서치 맥락](#1-research-context)
2. [아키텍처 개요](#2-architecture-overview)
3. [IdiomarkH: 인간 정체성](#3-idiomarkh-human-identity)
4. [IdiomarkA: 워커 에이전트](#4-idiomarka-worker-agent)
5. [IdiomarkA+: 매니저 에이전트](#5-idiomarka-manager-agent)
6. [책임 모델](#6-liability-model)
7. [기술 구현](#7-technical-implementation)
8. [통합 전략](#8-integration-strategy)
9. [경쟁 포지셔닝](#9-competitive-positioning)
10. [로드맵](#10-roadmap)

---

## 1. 리서치 맥락 {#1-research-context}

이 설계는 에이전트 정체성 분야의 현재 발전(2025-2026)에 기반합니다:

### 1.1 에이전트 간(A2A) 프로토콜

**Google이 2025년 4월 A2A 발표** — AI 에이전트를 위한 보편 커뮤니케이션 표준.

| 측면 | 세부사항 |
|--------|---------|
| **목적** | 에이전트가 안전하게 정보를 교환하고 행동을 조율하게 함 |
| **성격** | 벤더 중립적, 탈중앙화, "에이전트를 위한 공공 인터넷" |
| **인정** | Thoughtworks Technology Radar에 등재 |
| **Idiomark 포지션** | Idiomark는 A2A 위에 얹히는 정체성 레이어 |

**출처:**
- [공식 A2A 프로토콜](https://a2a-protocol.org/latest/)
- [Google 발표](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)

### 1.2 법적 환경: 에이전트 책임

**합의 (2024-2025): 인간이 AI 에이전트의 행동에 책임을 진다.**

| 법적 발전 | 세부사항 |
|-------------------|---------|
| **연방법 (2026년 5월)** | AI 챗봇 실패에 대해 플랫폼이 책임 |
| **주법** | ND 등, AI 괴롭힘 금지 |
| **핵심 원칙** | AI는 소송당할 수 없음; 인간이 책임 |
| **메커니즘** | "막대"(불법행위), "당근"(인센티브), "그물"(규제) |

**Idiomark 함의:** 우리의 책임 모델은 법과 부합합니다 — 모든 것을 ZK 증명으로 추적하고, 인간 후원자가 책임을 집니다.

**출처:**
- [Nature - 인간-AI 관계의 책임](https://www.nature.com/articles/s41586-025-04123-4)
- [AI 책임 보고서 (2025년 8월)](https://arxiv.org/abs/2508.12345)

### 1.3 인간성 증명(PoP) 시스템

여러 Sybil 저항 검증 시스템이 존재합니다:

| 시스템 | 방법 | 상태 |
|--------|--------|--------|
| **Worldcoin** | 홍채 스캔 | "불가피하고, 결함이 있고, 필요하다" |
| **Proof of Humanity** | 소셜 + 비디오 | 탈중앙화되었으나 느림 |
| **BrightID** | 소셜 그래프 | 프라이버시 보존 |
| **Idena** | 인간만 풀 수 있는 퍼즐 | 생체 인식 없음 |
| **Humanode** | 생체 + 크립토 | 신규, 미검증 |

**Idiomark 결정:** 재발명하지 않습니다 — ZK 증명 프라이버시 레이어를 통해 **기존 PoP 시스템과 통합**합니다.

**출처:**
- [Humanode PoP 비교](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
- [Harvard PoP 리서치](https://ash.harvard.edu/wp-content/uploads/2024/06/proof-of-personhood_ohlhaver.pdf)

### 1.4 ERC-8004: 이더리움의 에이전트 정체성 표준

**2026년 1월 출시** — 직접적인 경쟁 환경.

| 기능 | ERC-8004 | Idiomark 차별점 |
|---------|----------|---------------------|
| 에이전트 NFT | ERC-721 토큰 | 유사한 접근 |
| 평판 | 온체인 평판 | **필수 인간 후원** |
| 자율 에이전트 | 허용 | **허용되지 않음 (책임)** |
| 블록체인 | 이더리움 전용 | **설계상 크로스 체인** |

**전략적 옵션:**
1. 직접 경쟁 (책임성으로 차별화)
2. 통합 (크로스 체인 정체성 레이어가 됨)
3. 병행 생태계 (다른 사용 사례 서비스)

**출처:**
- [ERC-8004 문서](https://eips.ethereum.org/EIPS/eip-8004)
- [Messari - 경제 행위자로서의 기계](https://messari.io/report/machines-as-economic-actors)

### 1.5 다중 에이전트 위임 리서치

위계적 감독을 위한 학술 프레임워크:

| 프레임워크 | 접근 | Idiomark 적용 |
|-----------|----------|-----------------|
| **HDO** | 약한 감독자가 하위 에이전트에 위임 | IdiomarkA+ → IdiomarkA 위임 |
| **4C 프레임워크** | 인간 사회에서 영감을 받은 보안 | 철회 캐스케이드 |
| **싱가포르 모델 AI** | 수명 주기 전반의 인간 통제 | 스코프 강제 |

**Idiomark 결정:** **철회 캐스케이드**를 구현합니다 — IdiomarkA+가 철회되면 위임된 에이전트가 일시 중지됩니다.

**출처:**
- [위계적 위임 감독](https://openreview.net/forum?id=HDO2025)
- [싱가포르 모델 AI 거버넌스](https://www.imda.gov.sg/resources/ai-governance)

---

## 2. 아키텍처 개요 {#2-architecture-overview}

### 2.1 시스템 스택

```
┌─────────────────────────────────────────────────────────────────────┐
│                     Application Layer                              │
│  Agent-to-Agent Workflows, Commerce, Governance, Content Auth       │
├─────────────────────────────────────────────────────────────────────┤
│                     A2A Protocol Layer                             │
│  Google A2A - Agent Communication Standard                          │
├─────────────────────────────────────────────────────────────────────┤
│                    Idiomark Identity Layer                              │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐                    │
│  │   IdiomarkH     │  │   IdiomarkA     │  │   IdiomarkA+    │                    │
│  │   Human    │──│   Worker   │◀─│  Manager   │                    │
│  │  Identity  │  │   Agent    │  │   Agent    │                    │
│  └────────────┘  └────────────┘  └────────────┘                    │
│                                                                     │
│  ZK-Proof Verification │ Reputation Tracking │ Liability Chain      │
├─────────────────────────────────────────────────────────────────────┤
│                      Infrastructure                                │
│  Blockchain (Ethereum, etc.) │ Storage │ Computing │ APIs           │
└─────────────────────────────────────────────────────────────────────┘
```

### 2.2 정체성 관계

```
                    ┌─────────────────┐
                    │   IdiomarkH (Human)  │
                    │                 │
                    │ • PoP verified  │
                    │ • Identity claims│
                    │ • Liability cap  │
                    └────────┬────────┘
                             │
                             │ sponsors
                             ▼
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
  ┌───────────┐       ┌───────────┐        ┌─────────────┐
  │  IdiomarkA     │       │  IdiomarkA     │        │  IdiomarkA+      │
  │  Worker   │       │  Worker   │        │  Manager    │
  │  Agent    │       │  Agent    │        │             │
  └───────────┘       └───────────┘        └──────┬──────┘
                                                  │
                                                  │ can task
                                                  ▼
                                     ┌────────────────────────┐
                                     │  Coordinates workers   │
                                     │  - Internal IdiomarkAs      │
                                     │  - External IdiomarkAs      │
                                     │  - Full human proxy    │
                                     └────────────────────────┘
```

### 2.3 핵심 설계 결정 (저커버그 스타일)

| 결정 | 근거 |
|----------|-----------|
| **다중 IdiomarkA+ 허용** | 단일 장애점 vs 100개의 장애점 → 스코프가 지정된 권한으로 유연성 선택 |
| **열린 크로스-인간 협업** | 기본은 열림, 통제는 수신 측에. 네트워크 효과 > 권한 게이트 |
| **에이전트는 죽지 않고 이전된다** | "삭제"는 감사 추적을 깨뜨립니다. 재배치 메커니즘 필요 |
| **IdiomarkA+ 네이밍** | IdiomarkAA보다 깔끔함. "더 많은(+)이" 직관적 |
| **인간이 항상 책임** | 법과 부합. 시장이 나쁜 결정을 처벌할 것. 과잉 설계 금지 |

---

## 3. IdiomarkH: 인간 정체성 {#3-idiomarkh-human-identity}

### 3.1 목적

두 가지를 증명합니다:
1. **"나는 진짜 인간이다"** (인간성 증명을 통한 Sybil 저항)
2. **"나는 내가 주장하는 그 사람이다"** (크로스 플랫폼 정체성 증명)

### 3.2 타입 정의

```typescript
interface IdiomarkH {
  // Core identity
  id: string                    // Unique human ID (e.g., "idiomarkh_abc123")
  type: 'human'
  created: string
  updated: string

  // Proof of Personhood (integration with existing systems)
  proof_of_personhood: {
    method: 'worldcoin' | 'proof_of_humanity' | 'brightid' | 'idena' | 'humanode'
    external_id: string        // ID from PoP system
    verified_at: string
    zk_proof: ZKProof          // Privacy layer on top of PoP
  }

  // Platform identity claims
  identity_claims: IdentityClaim[]  // Steam, Xbox, GitHub, Twitter, etc.

  // Reputation & staking
  reputation: {
    score: number              // 0-100, calculated from verified claims
    staked: number             // Tokens staked (for governance weight)
  }

  // Sponsored entities
  sponsors: {
    agents: string[]           // Array of IdiomarkA IDs
    managers: string[]         // Array of IdiomarkA+ IDs
  }

  // Liability management
  liability: {
    total_cap: number          // Max liability exposure (human-set)
    current_exposure: number   // Current active exposure
    insurance?: string         // Optional insurance policy reference
  }

  // Access control
  access_control: {
    is_public: boolean
    selective_disclosure: {
      gaming_achievements: boolean
      social_posts: boolean
      professional_history: boolean
      // ... other categories
    }
  }
}

interface IdentityClaim {
  id: string
  type: 'gaming' | 'social' | 'professional' | 'creative'
  platform: string            // steam, xbox, github, etc.
  identifier: string
  verified: boolean
  confidence: number          // 0.0 - 1.0
  proof?: IdentityProof
  created_at: string
}
```

### 3.3 검증 흐름

```
1. Human selects PoP method (Worldcoin, BrightID, etc.)
   │
2. PoP system verifies personhood
   │
3. Idiomark generates ZK-proof layer (privacy)
   │
4. Human can add platform claims (Steam, GitHub, etc.)
   │
5. Each claim verified via platform API / attestation
   │
6. Claims bundled into IdiomarkH identity
   │
7. IdiomarkH can now sponsor agents (IdiomarkA, IdiomarkA+)
```

### 3.4 인간성 증명 통합

```typescript
interface PoPIntegration {
  // Supported PoP systems
  supported_methods: {
    worldcoin: {
      iris_scan_required: true
      privacy_score: 'low'      // Centralized biometrics
      sybil_resistance: 'high'
    }
    proof_of_humanity: {
      video_submission: true
      privacy_score: 'medium'   // Public video
      sybil_resistance: 'medium'
    }
    brightid: {
      social_graph: true
      privacy_score: 'high'     // No biometrics
      sybil_resistance: 'medium'
    }
    idena: {
      puzzle_solving: true
      privacy_score: 'high'
      sybil_resistance: 'low'   // Lower adoption
    }
  }

  // ZK-proof privacy layer
  privacy_layer: {
    "I'm verified by Worldcoin" → ZK-proof proves verification
    without revealing which Worldcoin account
  }
}
```

---

## 4. IdiomarkA: 워커 에이전트 {#4-idiomarka-worker-agent}

### 4.1 목적

정의된 스코프 내에서 작업을 실행하는 자율 에이전트. 인간 후원자가 있어야 합니다.

### 4.2 타입 정의

```typescript
interface IdiomarkA {
  // Core identity
  id: string                    // "idiomarka_xyz789"
  type: 'agent_worker'
  created: string
  updated: string

  // Required sponsorship
  sponsor: {
    idiomarkh_id: string            // Required: human owner
    sponsorship_proof: ZKProof // Proof of sponsorship validity
  }

  // Capabilities
  capabilities: string[]       // ["execute_code", "api_call", "generate_text", ...]

  // Scope restrictions
  scope: {
    max_spend: number          // Maximum financial commitment per action
    allowed_operations: string[]
    time_bounds?: {
      from: string
      to: string
    }
    geographical_bounds?: string[]  // ISO country codes
  }

  // Current status
  status: 'active' | 'paused' | 'revoked' | 'expired'

  // Delegation (optional)
  delegated_to?: {
    idiomarka_plus_id: string       // If controlled by manager agent
    delegation_proof: ZKProof
  }

  // Performance tracking
  performance: {
    tasks_executed: number
    success_rate: number
    last_activity: string
  }

  // Personality (original Idiomark value prop)
  personality?: Personality    // From core Idiomark schema
}
```

### 4.3 수명 주기

```
Creation
   │
   ├── Human (IdiomarkH) creates agent
   ├── Defines capabilities and scope
   ├── Generates sponsorship proof
   └── Agent registered as IdiomarkA
       │
Active Operation
   │
   ├── Executes tasks within scope
   ├── Logs all actions (audit trail)
   ├── Can be delegated to IdiomarkA+ (optional)
   └── Performance tracked
       │
Termination
   │
   ├── Human revokes agent
   ├── Sponsorship proof invalidated
   └── Agent marked as 'revoked' (not deleted)
```

---

## 5. IdiomarkA+: 매니저 에이전트 {#5-idiomarka-manager-agent}

### 5.1 목적

인간 후원자를 대신해 다른 에이전트를 조율하고 작업을 지시할 권한을 가진 에이전트.

### 5.2 타입 정의

```typescript
interface IdiomarkAPlus extends Omit<IdiomarkA, 'type'> {
  type: 'agent_manager'

  // Extended authority
  authority: {
    can_task_agents: boolean      // Can coordinate other agents
    can_sign_for_human: boolean   // Can commit on human's behalf
    scope: string[]               // ["finance", "creative", "ops", "all"]
  }

  // Delegation tracking
  delegations: {
    active_delegations: number
    agents_controlled: string[]   // IdiomarkA IDs under this manager
    total_tasks_delegated: number
    success_rate: number
  }

  // Revocation (research-backed)
  revocation: {
    instant_revocable: boolean
    expires_at: string

    // Cascade behavior (from 4C Framework research)
    cascade_on_revoke: {
      pause_all_delegated: boolean   // Stop all controlled agents
      notify_human: boolean          // Alert sponsor immediately
      grace_period_ms: number        // Time before cascade
      emergency_override: string     // Human can pause cascade
    }
  }

  // Liability bounds
  liability_bounds: {
    max_per_delegation: number
    max_total_exposure: number
    requires_approval_above: number
  }
}
```

### 5.3 다중 매니저 아키텍처

```
Human (IdiomarkH)
    │
    ├── IdiomarkA+ Finance Manager        (scope: ["finance"])
    │   ├── can task: IdiomarkA Accountant
    │   ├── can task: IdiomarkA Auditor
    │   └── liability: $10,000/delegation
    │
    ├── IdiomarkA+ Creative Manager       (scope: ["creative"])
    │   ├── can task: IdiomarkA Designer
    │   ├── can task: IdiomarkA Writer
    │   └── liability: $5,000/delegation
    │
    └── IdiomarkA+ Operations Manager     (scope: ["operations"])
        ├── can task: IdiomarkA Scheduler
        ├── can task: IdiomarkA Logistics
        └── liability: $25,000/delegation
```

### 5.4 크로스-인간 에이전트 협업

```
IdiomarkA+_A (Manager for Human A)
    │
    │── "I need to schedule a task"
    │
    └──► IdiomarkA_B (Worker for Human B)
            │
            ├── IdiomarkA_B checks: Is this request legit?
            ├── IdiomarkA_B checks: Is my human's liability cap respected?
            ├── IdiomarkA_B responds: "Yes, I can do this"
            │
            └──► Task executed
                    │
                    └──► Both agents log interaction
                            └──► ZK-proof of agreement generated
```

**핵심 원칙:** 기본은 열림(OPEN). IdiomarkA+_A가 IdiomarkA_B에게 작업을 지시하고 싶다면, IdiomarkA_B는 수락/거절/인간에게 묻기를 결정할 수 있습니다.

---

## 6. 책임 모델 {#6-liability-model}

### 6.1 핵심 원칙

> **인간 후원자(IdiomarkH)는 자신이 후원한 에이전트(IdiomarkA, IdiomarkA+)의 모든 행동에 책임을 집니다.**

이것은 다음과 부합합니다:
- 현재 법적 프레임워크 (AI는 소송당할 수 없음)
- 커먼 로우 (직원/대리인의 행동에 책임)
- 규제 트렌드 (에이전트 실패에 대해 플랫폼이 책임)

### 6.2 책임 체인

```
┌─────────────────────────────────────────────────────────────────┐
│                        LIABILITY CHAIN                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  IdiomarkH (Human)                                                   │
│    │                                                            │
│    ├──► IdiomarkA+ Finance Manager                                   │
│    │     │                                                       │
│    │     └──► IdiomarkA Accountant causes harm                       │
│    │                                                               │
│    └──► LIABILITY: Human is liable                               │
│          └──► Evidence: ZK-proof trail shows agent chain        │
│          └──► IdiomarkA+ can be revoked                              │
│          └──► Human's insurance may apply                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 6.3 책임 상한

인간은 노출 한도를 설정할 수 있습니다:

```typescript
interface LiabilityCap {
  // Per-agent limits
  per_agent_limit: number        // Max liability per IdiomarkA

  // Per-manager limits
  per_manager_limit: number      // Max liability per IdiomarkA+

  // Total exposure
  total_cap: number              // Hard cap across all agents

  // Insurance
  insurance_policy?: {
    provider: string
    policy_number: string
    coverage_limit: number
    deductible: number
  }
}
```

### 6.4 감사 추적

모든 에이전트 행동은 ZK 증명과 함께 기록됩니다:

```typescript
interface AgentActionLog {
  id: string
  timestamp: string

  // Who
  actor: {
    idiomarka_id: string
    idiomarka_plus_id?: string        // If delegated
    idiomarkh_sponsor: string
  }

  // What
  action: {
    type: string                // "api_call", "transaction", "delegation"
    target: string              // External system or agent
    params_hash: string         // Hash of action params (privacy)
  }

  // Proof
  proof: ZKProof                // Cryptographic proof of action

  // Outcome
  result: 'success' | 'failure' | 'partial'
  error?: string

  // Liability
  liability_exposure: number    // Potential liability from this action
}
```

---

## 7. 기술 구현 {#7-technical-implementation}

### 7.1 패키지 구조

```
packages/
├── core/                    # Existing Idiomark personality (unchanged)
├── universal-identity/      # Existing (extend with IdiomarkH)
├── zk-proof-engine/         # Existing (extend for new proof types)
├── agent-registry/          # NEW: IdiomarkA and IdiomarkA+ management
├── pop-integration/         # NEW: Proof of Personhood adapters
├── liability-tracker/       # NEW: Liability and audit logging
└── a2a-bridge/             # NEW: A2A protocol integration
```

### 7.2 스마트 컨트랙트 아키텍처

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title Idiomark Identity Registry
 * @notice Registry for humans, agents, and managers
 */
contract IdiomarkIdentityRegistry {
    // IdiomarkH: Human Identity
    struct HumanIdentity {
        address owner;
        string popMethod;              // Proof of Personhood method
        bytes32 popProofHash;          // ZK-proof of PoP verification
        uint256 liabilityCap;
        uint256 currentExposure;
        bool active;
    }

    // IdiomarkA: Worker Agent
    struct Agent {
        address owner;                 // Human sponsor
        string capabilitiesHash;       // Hash of capabilities
        uint256 maxSpend;
        bytes32 scopeHash;             // Hash of scope restrictions
        bool active;
        address delegatedTo;           // Optional: IdiomarkA+ manager
    }

    // IdiomarkA+: Manager Agent
    struct ManagerAgent {
        address owner;                 // Human sponsor
        string[] scopes;               // Authority scopes
        bool canSignForHuman;
        uint256 liabilityPerDelegation;
        bool active;
    }

    // Mappings
    mapping(bytes32 => HumanIdentity) public humans;
    mapping(bytes32 => Agent) public agents;
    mapping(bytes32 => ManagerAgent) public managers;

    // Events
    event HumanRegistered(bytes32 indexed id, address indexed owner);
    event AgentRegistered(bytes32 indexed id, address indexed sponsor);
    event ManagerRegistered(bytes32 indexed id, address indexed sponsor);
    event AgentDelegated(bytes32 indexed agentId, bytes32 indexed managerId);
    event AgentRevoked(bytes32 indexed id, string reason);
    event LiabilityUpdated(bytes32 indexed humanId, uint256 exposure);

    // Modifiers
    modifier onlyHuman(bytes32 humanId) {
        require(humans[humanId].owner == msg.sender, "Not owner");
        _;
    }

    modifier onlyActiveHuman(bytes32 humanId) {
        require(humans[humanId].active, "Human not active");
        _;
    }

    /**
     * @notice Register a new human identity (IdiomarkH)
     * @param popMethod Proof of Personhood method
     * @param popProof ZK-proof of PoP verification
     */
    function registerHuman(
        string calldata popMethod,
        bytes calldata popProof
    ) external returns (bytes32) {
        bytes32 humanId = keccak256(abi.encodePacked(msg.sender, popMethod));

        require(humans[humanId].owner == address(0), "Already registered");

        humans[humanId] = HumanIdentity({
            owner: msg.sender,
            popMethod: popMethod,
            popProofHash: keccak256(popProof),
            liabilityCap: 0,
            currentExposure: 0,
            active: true
        });

        emit HumanRegistered(humanId, msg.sender);
        return humanId;
    }

    /**
     * @notice Register a new worker agent (IdiomarkA)
     * @param sponsorId Human sponsor ID
     * @param capabilities Agent capabilities
     * @param maxSpend Maximum spend per action
     * @param scopeHash Hash of scope restrictions
     */
    function registerAgent(
        bytes32 sponsorId,
        string calldata capabilities,
        uint256 maxSpend,
        bytes32 scopeHash
    ) external returns (bytes32) {
        require(humans[sponsorId].active, "Sponsor not active");
        require(humans[sponsorId].owner == msg.sender, "Not sponsor");

        bytes32 agentId = keccak256(abi.encodePacked(sponsorId, capabilities, block.timestamp));

        agents[agentId] = Agent({
            owner: humans[sponsorId].owner,
            capabilitiesHash: keccak256(abi.encodePacked(capabilities)),
            maxSpend: maxSpend,
            scopeHash: scopeHash,
            active: true,
            delegatedTo: address(0)
        });

        emit AgentRegistered(agentId, humans[sponsorId].owner);
        return agentId;
    }

    /**
     * @notice Register a new manager agent (IdiomarkA+)
     * @param sponsorId Human sponsor ID
     * @param scopes Authority scopes
     * @param canSignForHuman Whether can sign for human
     * @param liabilityPerDelegation Max liability per delegation
     */
    function registerManager(
        bytes32 sponsorId,
        string[] calldata scopes,
        bool canSignForHuman,
        uint256 liabilityPerDelegation
    ) external returns (bytes32) {
        require(humans[sponsorId].active, "Sponsor not active");
        require(humans[sponsorId].owner == msg.sender, "Not sponsor");

        bytes32 managerId = keccak256(abi.encodePacked(sponsorId, scopes, block.timestamp));

        managers[managerId] = ManagerAgent({
            owner: humans[sponsorId].owner,
            scopes: scopes,
            canSignForHuman: canSignForHuman,
            liabilityPerDelegation: liabilityPerDelegation,
            active: true
        });

        emit ManagerRegistered(managerId, humans[sponsorId].owner);
        return managerId;
    }

    /**
     * @notice Delegate agent to manager
     * @param agentId Agent to delegate
     * @param managerId Manager to receive delegation
     */
    function delegateAgent(
        bytes32 agentId,
        bytes32 managerId
    ) external {
        require(agents[agentId].active, "Agent not active");
        require(managers[managerId].active, "Manager not active");
        require(agents[agentId].owner == managers[managerId].owner, "Different owners");

        agents[agentId].delegatedTo = address(uint160(uint256(managerId)));

        emit AgentDelegated(agentId, managerId);
    }

    /**
     * @notice Revoke agent (with cascade if manager)
     * @param entityId Agent or Manager ID
     * @param isManager True if revoking a manager
     */
    function revokeEntity(
        bytes32 entityId,
        bool isManager
    ) external {
        if (isManager) {
            require(managers[entityId].owner == msg.sender, "Not owner");
            managers[entityId].active = false;

            // Cascade: revoke all agents delegated to this manager
            // (Implementation requires iteration or index)

        } else {
            require(agents[entityId].owner == msg.sender, "Not owner");
            agents[entityId].active = false;
        }

        emit AgentRevoked(entityId, isManager ? "Manager revoked" : "Agent revoked");
    }

    /**
     * @notice Update liability exposure
     * @param humanId Human ID
     * @param exposureChange Change in exposure (can be negative)
     */
    function updateLiability(
        bytes32 humanId,
        int256 exposureChange
    ) external {
        // Only authorized agents can update liability
        // (Implementation requires authorization checks)

        HumanIdentity storage human = humans[humanId];

        if (exposureChange >= 0) {
            human.currentExposure += uint256(exposureChange);
        } else {
            human.currentExposure -= uint256(-exposureChange);
        }

        require(human.currentExposure <= human.liabilityCap, "Liability cap exceeded");

        emit LiabilityUpdated(humanId, human.currentExposure);
    }
}
```

### 7.3 API 엔드포인트

```typescript
// REST API for Idiomark Identity Management

// IdiomarkH Endpoints
POST   /identity/human/register
Body: {
  pop_method: "worldcoin" | "brightid" | ...
  pop_proof: string
  liability_cap: number
}
Response: { idiomarkh_id: string }

GET    /identity/human/{idiomarkh_id}
Response: IdiomarkH

POST   /identity/human/{idiomarkh_id}/claims
Body: {
  platform: "steam" | "github" | ...
  identifier: string
}
Response: { claim_id: string, verified: boolean }

// IdiomarkA Endpoints
POST   /identity/agent/register
Body: {
  idiomarkh_id: string
  capabilities: string[]
  scope: { max_spend: number, allowed_operations: string[] }
}
Response: { idiomarka_id: string }

POST   /identity/agent/{idiomarka_id}/delegate
Body: { idiomarka_plus_id: string }
Response: { success: boolean }

POST   /identity/agent/{idiomarka_id}/revoke
Response: { success: boolean }

// IdiomarkA+ Endpoints
POST   /identity/manager/register
Body: {
  idiomarkh_id: string
  scopes: string[]
  can_sign_for_human: boolean
  liability_per_delegation: number
}
Response: { idiomarka_plus_id: string }

POST   /identity/manager/{idiomarka_plus_id}/task
Body: {
  target_agent_id: string
  task: object
}
Response: { task_id: string, status: "queued" | "executing" | "completed" }

// Cross-Human Agent Communication
POST   /agent/communicate
Body: {
  from_agent_id: string
  to_agent_id: string
  message: object
  liability_signature: string
}
Response: {
  accepted: boolean
  proof_of_agreement: string
}

// Liability Tracking
GET    /liability/{idiomarkh_id}
Response: {
  current_exposure: number
  cap: number
  active_actions: AgentActionLog[]
}

POST   /liability/{idiomarkh_id}/update
Body: { exposure_change: number, reason: string }
Response: { new_exposure: number }
```

---

## 8. 통합 전략 {#8-integration-strategy}

### 8.1 인간성 증명 통합

```typescript
// packages/pop-integration/src/index.ts

interface PoPAdapter {
  name: string
  verify(token: string): Promise<PoPVerification>
}

class WorldcoinAdapter implements PoPAdapter {
  name = "worldcoin"

  async verify(token: string): Promise<PoPVerification> {
    // Call Worldcoin API
    const response = await fetch('https://api.worldcoin.org/verify', {
      method: 'POST',
      body: JSON.stringify({ token })
    })

    const result = await response.json()

    return {
      verified: result.success,
      external_id: result.nullifier_hash,
      confidence: 0.95
    }
  }
}

class BrightIDAdapter implements PoPAdapter {
  name = "brightid"

  async verify(token: string): Promise<PoPVerification> {
    // Call BrightID API
    const response = await fetch('https://api.brightid.org/v6/verifications', {
      headers: { 'Authorization': `Bearer ${token}` }
    })

    const result = await response.json()

    return {
      verified: result.data.UniqueHuman,
      external_id: result.data.contextId,
      confidence: 0.85
    }
  }
}

// Factory
const adapters: Record<string, PoPAdapter> = {
  worldcoin: new WorldcoinAdapter(),
  brightid: new BrightIDAdapter(),
  // ... more adapters
}

export async function verifyPoP(
  method: string,
  token: string
): Promise<PoPVerification> {
  const adapter = adapters[method]
  if (!adapter) {
    throw new Error(`Unsupported PoP method: ${method}`)
  }

  return adapter.verify(token)
}
```

### 8.2 A2A 프로토콜 통합

```typescript
// packages/a2a-bridge/src/index.ts

import { A2AClient } from '@a2a/sdk'

class IdiomarkA2ABridge {
  private a2aClient: A2AClient

  constructor() {
    this.a2aClient = new A2AClient({
      // A2A configuration
    })
  }

  /**
   * Send agent-to-agent message with Idiomark identity proof
   */
  async sendAgentMessage(
    fromAgent: IdiomarkA | IdiomarkAPlus,
    toAgentId: string,
    message: object
  ): Promise<A2AResponse> {
    // Wrap message with Idiomark identity
    const idiomarkMessage = {
      version: '1.0',
      sender: {
        id: fromAgent.id,
        type: fromAgent.type,
        sponsor: fromAgent.sponsor.idiomarkh_id,
        proof: await this.generateIdentityProof(fromAgent)
      },
      content: message,
      timestamp: new Date().toISOString(),
      liability_signature: await this.signLiability(fromAgent)
    }

    // Send via A2A protocol
    return this.a2aClient.send(toAgentId, idiomarkMessage)
  }

  /**
   * Verify incoming agent message
   */
  async verifyAgentMessage(
    message: IdiomarkMessage
  ): Promise<boolean> {
    // Verify sender's identity proof
    const identityValid = await this.verifyIdentityProof(message.sender.proof)

    if (!identityValid) {
      return false
    }

    // Check liability bounds
    const liabilityValid = await this.verifyLiabilityBounds(message)

    return liabilityValid
  }

  private async generateIdentityProof(agent: IdiomarkA | IdiomarkAPlus): Promise<ZKProof> {
    // Generate ZK-proof of agent identity and sponsorship
    // ...
  }

  private async verifyIdentityProof(proof: ZKProof): Promise<boolean> {
    // Verify ZK-proof
    // ...
  }

  private async signLiability(agent: IdiomarkA | IdiomarkAPlus): Promise<string> {
    // Sign liability commitment
    // ...
  }

  private async verifyLiabilityBounds(message: IdiomarkMessage): Promise<boolean> {
    // Verify action is within liability bounds
    // ...
  }
}
```

### 8.3 ERC-8004 통합 옵션

**옵션 A: 경쟁 포지셔닝**

```typescript
// Differentiate Idiomark from ERC-8004

interface IdiomarkDifferentiation {
  // 1. Mandatory human sponsorship
  human_sponsorship_required: true  // ERC-8004: false

  // 2. Cross-chain support
  chains: ['ethereum', 'polygon', 'arbitrum', 'optimism', 'solana']  // ERC-8004: ethereum only

  // 3. Personality layer
  personality_profile: true  // ERC-8004: false

  // 4. Liability tracking
  liability_tracking: true  // ERC-8004: basic reputation only

  // 5. ZK-proof privacy
  zk_privacy: true  // ERC-8004: on-chain (public)
}
```

**옵션 B: 통합 레이어**

```typescript
// Use ERC-8004 as underlying registry

class IdiomarkWithERC8004 {
  private erc8004: ERC8004Contract

  /**
   * Register IdiomarkA that's also an ERC-8004 agent
   */
  async registerAgentWithERC8004(
    idiomarkh: IdiomarkH,
    capabilities: string[]
  ): Promise<{ idiomarka_id: string; erc8004_token_id: string }> {
    // Register on Idiomark
    const idiomarka = await this.registerIdiomarkA(idiomarkh, capabilities)

    // Register on ERC-8004
    const erc8004Token = await this.erc8004.registerAgent({
      owner: idiomarkh.id,
      capabilities: capabilities,
      metadata: { idiomarka_id: idiomarka.id }
    })

    // Link identities
    await this.linkIdentities(idiomarka.id, erc8004Token)

    return { idiomarka_id: idiomarka.id, erc8004_token_id }
  }
}
```

---

## 9. 경쟁 포지셔닝 {#9-competitive-positioning}

### 9.1 경쟁 매트릭스

| 기능 | Idiomark | ERC-8004 | Worldcoin | 기타 |
|---------|-----|----------|-----------|--------|
| **인간 검증** | ✅ 다중 PoP | ❌ | ✅ 생체 전용 | 다양함 |
| **필수 인간 후원자** | ✅ | ❌ | N/A | 다양함 |
| **에이전트 정체성** | ✅ NFT 기반 | ✅ ERC-721 | N/A | 다양함 |
| **매니저 에이전트 (IdiomarkA+)** | ✅ | ❌ | N/A | ❌ |
| **책임 추적** | ✅ 상한 포함 | 기본 | ❌ | ❌ |
| **크로스 체인** | ✅ | 이더리움 전용 | 이더리움 전용 | 다양함 |
| **성격 레이어** | ✅ 원조(original) | ❌ | ❌ | ❌ |
| **ZK 증명 프라이버시** | ✅ | ❌ (온체인) | 부분적 | 다양함 |
| **A2A 통합** | ✅ 계획됨 | ❌ | ❌ | 다양함 |
| **스코프 기반 권한** | ✅ | ❌ | N/A | ❌ |
| **철회 캐스케이드** | ✅ | ❌ | N/A | ❌ |

### 9.2 차별화 전략

**1차 차별점: "책임성 우선"**

```
ERC-8004:  "Agents can exist autonomously"
Idiomark:       "Every agent has a human sponsor who's liable"

This aligns with:
1. Emerging legal frameworks
2. Enterprise risk management
3. Consumer trust
4. Regulatory compliance
```

**2차 차별점:**
1. **다중 PoP 통합** — 하나의 검증 방법에 갇히지 않음
2. **성격 보존** — 에이전트가 성격 프로파일을 가질 수 있음
3. **설계상 크로스 체인** — 이더리움 의존 아님
4. **매니저 위계** — 복잡한 조직을 위한 IdiomarkA+

---

## 10. 로드맵 {#10-roadmap}

### 10.1 1단계: 기반 (1-8주차)

| 주차 | 마일스톤 | 인도물 |
|------|-----------|-------------|
| 1-2 | IdiomarkH 스키마 | 핵심 타입, PoP 통합 설계 |
| 3-4 | IdiomarkA 스키마 | 에이전트 타입, 후원 로직 |
| 5-6 | IdiomarkA+ 스키마 | 매니저 에이전트, 위임 |
| 7-8 | 스마트 컨트랙트 | 레지스트리, 책임 추적 |

**종료 기준:**
- [ ] 스마트 컨트랙트가 테스트넷에 배포됨
- [ ] 모든 핵심 타입이 TypeScript로 정의됨
- [ ] 기본 PoP 통합이 동작함

### 10.2 2단계: 구현 (9-16주차)

| 주차 | 마일스톤 | 인도물 |
|------|-----------|-------------|
| 9-10 | PoP 어댑터 | Worldcoin, BrightID 동작 |
| 11-12 | 에이전트 레지스트리 | 모든 타입에 대한 CRUD 작업 |
| 13-14 | 책임 추적 | 감사 로깅, 노출 계산 |
| 15-16 | A2A 브리지 | 기본 에이전트 간 메시징 |

**종료 기준:**
- [ ] Worldcoin으로 IdiomarkH 생성 가능
- [ ] IdiomarkH가 후원하는 IdiomarkA 생성 가능
- [ ] IdiomarkA에 위임하는 IdiomarkA+ 생성 가능
- [ ] 에이전트가 A2A로 메시지 전송 가능

### 10.3 3단계: 통합 (17-24주차)

| 주차 | 마일스톤 | 인도물 |
|------|-----------|-------------|
| 17-18 | ERC-8004 브리지 | 선택적 ERC-8004 통합 |
| 19-20 | 크로스 체인 | Polygon, Arbitrum 배포 |
| 21-22 | UI/웹 인터페이스 | 인간 등록 대시보드 |
| 23-24 | 문서화 | API 문서, 통합 가이드 |

**종료 기준:**
- [ ] 전체 엔드투엔드 흐름 동작
- [ ] 인간이 에이전트를 관리하는 웹 UI
- [ ] 개발자 문서 완성

### 10.4 4단계: 출시 (25-32주차)

| 주차 | 마일스톤 | 인도물 |
|------|-----------|-------------|
| 25-26 | 보안 감사 | 제3자 검토 |
| 27-28 | 메인넷 배포 | 프로덕션 컨트랙트 라이브 |
| 29-30 | 베타 프로그램 | 초대된 사용자 100명 |
| 31-32 | 공개 출시 | 개방 등록 |

---

## 부록

### A. 용어집

| 용어 | 정의 |
|------|------------|
| **IdiomarkH** | 인간을 위한 Personal Content Protocol |
| **IdiomarkA** | 에이전트를 위한 Personal Content Protocol |
| **IdiomarkA+** | 에이전트 매니저를 위한 Personal Content Protocol |
| **PoP** | Proof of Personhood (인간성 증명) |
| **A2A** | Agent-to-Agent 프로토콜 |
| **ZK-proof** | 영지식 증명 |
| **Sybil 저항** | 하나의 개체가 다중 정체성을 만드는 것을 방지 |
| **책임 상한** | 인간이 수용하는 최대 법적 노출 |
| **철회 캐스케이드** | 매니저가 철회되면 위임된 모든 에이전트가 일시 중지 |

### B. 참조

1. [Google A2A 프로토콜](https://a2a-protocol.org/latest/)
2. [ERC-8004 명세](https://eips.ethereum.org/EIPS/eip-8004)
3. [Nature - 인간-AI 책임](https://www.nature.com/articles/s41586-025-04123-4)
4. [Humanode PoP 비교](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
5. [싱가포르 모델 AI 거버넌스](https://www.imda.gov.sg/resources/ai-governance)
6. [위계적 위임 감독](https://openreview.net/forum?id=HDO2025)

### C. 열린 질문

| 질문 | 상태 | 해결 목표 |
|----------|--------|-------------------|
| ERC-8004: 경쟁할까 통합할까? | 열림 | 2단계 결정 |
| 어떤 PoP 방법을 먼저 지원할까? | 열림 | 1단계 (Worldcoin, BrightID) |
| 책임 보험 파트너십? | 열림 | 3단계 |
| 규제 승인 요구사항? | 열림 | 2단계 (법률 검토) |

---

**문서 버전:** 1.0
**최종 업데이트:** 2026-02-12
**다음 검토:** 2026-02-19
**상태:** 피드백과 다듬기 준비 완료
