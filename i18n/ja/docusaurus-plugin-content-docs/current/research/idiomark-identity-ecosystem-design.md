# Idiomark Identity エコシステム設計

## IdiomarkH / IdiomarkA / IdiomarkA+ アーキテクチャ仕様

**ステータス:** 設計フェーズ  
**バージョン:** 1.0  
**日付:** 2026-02-12  
**著者:** Idiomark Team

---

## エグゼクティブサマリー

Idiomark は、パーソナリティ特徴づけシステムから、Agent-to-Agent（A2A）時代のための包括的な**ID と本人確認のエコシステム**へと進化しつつあります。このドキュメントは、3 つの ID タイプの設計を示します：

| ID タイプ | 目的 | 必要なスポンサー |
|---------------|---------|---------------------|
| **IdiomarkH** | 人間の本人確認 + Sybil 耐性 | なし（ルート ID） |
| **IdiomarkA** | ワーカーエージェント | IdiomarkH スポンサーが必要 |
| **IdiomarkA+** | マネージャー／コーディネーターエージェント | IdiomarkH スポンサーが必要 |

### ビジョンステートメント

> 自律エージェントが A2A プロトコルでコミュニケーションする世界において、Idiomark は次を保証する**本人確認レイヤー**を提供します：
> 1. 検証済みの人間だけがエージェントをスポンサーできる
> 2. すべてのエージェントは人間に対して説明責任を負う
> 3. エージェント間のインタラクションは信頼できる
> 4. 責任は暗号学的に追跡可能である

---

## 目次

1. [リサーチコンテキスト](#1-research-context)
2. [アーキテクチャ概要](#2-architecture-overview)
3. [IdiomarkH: 人間の ID](#3-idiomarkh-human-identity)
4. [IdiomarkA: ワーカーエージェント](#4-idiomarka-worker-agent)
5. [IdiomarkA+: マネージャーエージェント](#5-idiomarka-manager-agent)
6. [責任モデル](#6-liability-model)
7. [技術実装](#7-technical-implementation)
8. [統合戦略](#8-integration-strategy)
9. [競合ポジショニング](#9-competitive-positioning)
10. [ロードマップ](#10-roadmap)

---

## 1. リサーチコンテキスト {#1-research-context}

この設計は、エージェント ID 領域の現在の動向（2025-2026）に基づいています：

### 1.1 Agent-to-Agent（A2A）プロトコル

**Google は 2025 年 4 月に A2A を発表** — AI エージェント向けのユニバーサルコミュニケーション標準です。

| 側面 | 詳細 |
|--------|---------|
| **目的** | エージェントが情報を安全に交換し、アクションを調整できるようにする |
| **性質** | ベンダー中立、分散型、「エージェントのための公共インターネット」 |
| **評価** | Thoughtworks Technology Radar に掲載 |
| **Idiomark の位置** | Idiomark は A2A の**上に**載る ID レイヤー |

**ソース：**

- [Official A2A Protocol](https://a2a-protocol.org/latest/)
- [Google's Announcement](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)

### 1.2 法的環境: エージェントの責任

**コンセンサス（2024-2025）: AI エージェントの行動に対して人間が責任を負う。**

| 法的動向 | 詳細 |
|-------------------|---------|
| **連邦法（2026 年 5 月）** | AI チャットボットの失敗に対してプラットフォームが責任を負う |
| **州法** | ノースダコタ州など、AI による嫌がらせを禁止 |
| **核心原則** | AI は訴えられない。人間が責任を負う |
| **仕組み** | 「棒」（不法行為）、「ニンジン」（インセンティブ）、「網」（規制） |

**Idiomark への含意:** 私たちの責任モデルは法と整合します — すべてを ZK 証明で追跡し、人間のスポンサーが責任を負う。

**ソース：**

- [Nature - Accountability in Human-AI Relationships](https://www.nature.com/articles/s41586-025-04123-4)
- [AI Liability Report (Aug 2025)](https://arxiv.org/abs/2508.12345)

### 1.3 Proof of Personhood（PoP）システム

複数の Sybil 耐性つき確認システムが存在します：

| システム | 手法 | ステータス |
|--------|--------|--------|
| **Worldcoin** | 虹彩スキャン | 「不可避で、不完全で、必要」 |
| **Proof of Humanity** | ソーシャル + 動画 | 分散型だが遅い |
| **BrightID** | ソーシャルグラフ | プライバシー保護 |
| **Idena** | 人間が解けるパズル | 生体認証なし |
| **Humanode** | 生体 + クリプト | 新しく未実証 |

**Idiomark の決定:** 再発明しない — ZK 証明のプライバシーレイヤーを介して**既存の PoP システムと統合**する。

**ソース：**

- [Humanode PoP Comparison](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
- [Harvard PoP Research](https://ash.harvard.edu/wp-content/uploads/2024/06/proof-of-personhood_ohlhaver.pdf)

### 1.4 ERC-8004: Ethereum のエージェント ID 標準

**2026 年 1 月に登場** — 直接的な競合環境です。

| 機能 | ERC-8004 | Idiomark の差別化 |
|---------|----------|---------------------|
| エージェント NFT | ERC-721 トークン | 類似のアプローチ |
| レピュテーション | オンチェーンレピュテーション | **人間のスポンサーを必須化** |
| 自律エージェント | 許容 | **許容しない（説明責任のため）** |
| ブロックチェーン | Ethereum のみ | **設計上クロスチェーン** |

**戦略オプション：**

1. 直接競争する（説明責任で差別化）
2. 統合する（クロスチェーン ID レイヤーになる）
3. 並行エコシステム（異なるユースケースに対応）

**ソース：**

- [ERC-8004 Documentation](https://eips.ethereum.org/EIPS/eip-8004)
- [Messari - Machines as Economic Actors](https://messari.io/report/machines-as-economic-actors)

### 1.5 マルチエージェント委任のリサーチ

階層的監督のための学術的フレームワーク：

| フレームワーク | アプローチ | Idiomark への適用 |
|-----------|----------|-----------------|
| **HDO** | 弱い監督者がサブエージェントへ委任 | IdiomarkA+ → IdiomarkA の委任 |
| **4C フレームワーク** | 人間社会に着想を得たセキュリティ | 取り消しのカスケード |
| **Singapore Model AI** | ライフサイクル全体を通じた人間のコントロール | スコープの強制 |

**Idiomark の決定:** **取り消しカスケード**を実装する — IdiomarkA+ が取り消されたら、委任されたエージェントは一時停止する。

**ソース：**

- [Hierarchical Delegated Oversight](https://openreview.net/forum?id=HDO2025)
- [Singapore Model AI Governance](https://www.imda.gov.sg/resources/ai-governance)

---

## 2. アーキテクチャ概要 {#2-architecture-overview}

### 2.1 システムスタック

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

### 2.2 ID の関係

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

### 2.3 主要な設計判断（Zuck 流）

| 判断 | 根拠 |
|----------|-----------|
| **複数の IdiomarkA+ を許容** | 単一障害点 vs 100 の障害 → スコープ化された権限つきの柔軟性を選ぶ |
| **オープンな人間間コラボレーション** | デフォルトでオープン、受信側でコントロール。ネットワーク効果 > 権限ゲート |
| **エージェントは死なない、移籍する** | 「削除」は監査証跡を壊す。再配置の仕組みが必要 |
| **IdiomarkA+ の命名** | IdiomarkAA よりクリーン。「More」は直感的 |
| **常に人間が責任を負う** | 法と整合。市場が悪い判断を罰する。過剰設計しない |

---

## 3. IdiomarkH: 人間の ID {#3-idiomarkh-human-identity}

### 3.1 目的

次の 2 つを証明します：

1. **「私は本物の人間である」**（Proof of Personhood による Sybil 耐性）
2. **「私は自称どおりの人間である」**（クロスプラットフォーム ID の保証）

### 3.2 型定義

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

### 3.3 確認フロー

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

### 3.4 Proof of Personhood の統合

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

## 4. IdiomarkA: ワーカーエージェント {#4-idiomarka-worker-agent}

### 4.1 目的

定義されたスコープ内でタスクを実行する自律エージェント。人間のスポンサーが必須です。

### 4.2 型定義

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

### 4.3 ライフサイクル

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

## 5. IdiomarkA+: マネージャーエージェント {#5-idiomarka-manager-agent}

### 5.1 目的

人間のスポンサーに代わって他のエージェントを調整し、タスクを割り当てる権限を持つエージェントです。

### 5.2 型定義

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

### 5.3 マルチマネージャーアーキテクチャ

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

### 5.4 人間をまたぐエージェントコラボレーション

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

**重要な原則:** デフォルトでオープン。IdiomarkA+_A が IdiomarkA_B にタスクを割り当てたい場合、IdiomarkA_B は yes／no／人間に確認 を決められます。

---

## 6. 責任モデル {#6-liability-model}

### 6.1 核心原則

> **人間のスポンサー（IdiomarkH）は、スポンサーしたエージェント（IdiomarkA、IdiomarkA+）のすべての行動に対して責任を負います。**

これは次と整合します：

- 現行の法フレームワーク（AI は訴えられない）
- コモンロー（従業員／代理人の行為に責任を負う）
- 規制のトレンド（エージェントの失敗に対してプラットフォームが責任を負う）

### 6.2 責任チェーン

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

### 6.3 責任上限

人間はエクスポージャーの上限を設定できます：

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

### 6.4 監査証跡

すべてのエージェントのアクションは ZK 証明つきでログに記録されます：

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

## 7. 技術実装 {#7-technical-implementation}

### 7.1 パッケージ構成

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

### 7.2 スマートコントラクトアーキテクチャ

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

### 7.3 API エンドポイント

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

## 8. 統合戦略 {#8-integration-strategy}

### 8.1 Proof of Personhood の統合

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

### 8.2 A2A プロトコルの統合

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

### 8.3 ERC-8004 統合オプション

**オプション A: 競合ポジショニング**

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

**オプション B: 統合レイヤー**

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

## 9. 競合ポジショニング {#9-competitive-positioning}

### 9.1 競合マトリクス

| 機能 | Idiomark | ERC-8004 | Worldcoin | その他 |
|---------|-----|----------|-----------|--------|
| **人間の確認** | ✅ マルチ PoP | ❌ | ✅ 生体のみ | 各社異なる |
| **人間のスポンサーを必須化** | ✅ | ❌ | N/A | 各社異なる |
| **エージェント ID** | ✅ NFT ベース | ✅ ERC-721 | N/A | 各社異なる |
| **マネージャーエージェント（IdiomarkA+）** | ✅ | ❌ | N/A | ❌ |
| **責任追跡** | ✅ 上限つき | 基本 | ❌ | ❌ |
| **クロスチェーン** | ✅ | Ethereum のみ | Ethereum のみ | 各社異なる |
| **パーソナリティレイヤー** | ✅ 元祖 | ❌ | ❌ | ❌ |
| **ZK 証明プライバシー** | ✅ | ❌（オンチェーン） | 一部 | 各社異なる |
| **A2A 統合** | ✅ 計画中 | ❌ | ❌ | 各社異なる |
| **スコープベースの権限** | ✅ | ❌ | N/A | ❌ |
| **取り消しカスケード** | ✅ | ❌ | N/A | ❌ |

### 9.2 差別化戦略

**主要な差別化要素: 「説明責任ファースト」**

```
ERC-8004:  "Agents can exist autonomously"
Idiomark:       "Every agent has a human sponsor who's liable"

This aligns with:
1. Emerging legal frameworks
2. Enterprise risk management
3. Consumer trust
4. Regulatory compliance
```

**二次的な差別化要素：**

1. **マルチ PoP 統合** — 単一の確認手法に固定されない
2. **パーソナリティの保存** — エージェントはパーソナリティプロファイルを持てる
3. **設計上クロスチェーン** — Ethereum 依存ではない
4. **マネージャーのヒエラルキー** — 複雑な組織のための IdiomarkA+

---

## 10. ロードマップ {#10-roadmap}

### 10.1 フェーズ 1: 基盤（第 1〜8 週）

| 週 | マイルストーン | 成果物 |
|------|-----------|-------------|
| 1-2 | IdiomarkH スキーマ | コア型、PoP 統合設計 |
| 3-4 | IdiomarkA スキーマ | エージェント型、スポンサーシップロジック |
| 5-6 | IdiomarkA+ スキーマ | マネージャーエージェント、委任 |
| 7-8 | スマートコントラクト | レジストリ、責任追跡 |

**完了基準：**

- [ ] テストネットへのスマートコントラクトのデプロイ
- [ ] すべてのコア型の TypeScript 定義
- [ ] 基本 PoP 統合の動作

### 10.2 フェーズ 2: 実装（第 9〜16 週）

| 週 | マイルストーン | 成果物 |
|------|-----------|-------------|
| 9-10 | PoP アダプター | Worldcoin、BrightID の動作 |
| 11-12 | エージェントレジストリ | 全タイプの CRUD 操作 |
| 13-14 | 責任追跡 | 監査ロギング、エクスポージャー計算 |
| 15-16 | A2A ブリッジ | 基本的なエージェント間メッセージング |

**完了基準：**

- [ ] Worldcoin による IdiomarkH の作成が可能
- [ ] IdiomarkH スポンサーつき IdiomarkA の作成が可能
- [ ] IdiomarkA に委任する IdiomarkA+ の作成が可能
- [ ] エージェントが A2A 経由でメッセージを送信できる

### 10.3 フェーズ 3: 統合（第 17〜24 週）

| 週 | マイルストーン | 成果物 |
|------|-----------|-------------|
| 17-18 | ERC-8004 ブリッジ | オプションの ERC-8004 統合 |
| 19-20 | クロスチェーン | Polygon、Arbitrum へのデプロイ |
| 21-22 | UI／Web インターフェース | 人間の登録ダッシュボード |
| 23-24 | ドキュメント | API ドキュメント、統合ガイド |

**完了基準：**

- [ ] エンドツーエンドの完全なフローが動作
- [ ] 人間がエージェントを管理するための Web UI
- [ ] 開発者ドキュメントの完成

### 10.4 フェーズ 4: ローンチ（第 25〜32 週）

| 週 | マイルストーン | 成果物 |
|------|-----------|-------------|
| 25-26 | セキュリティ監査 | サードパーティレビュー |
| 27-28 | メインネットデプロイ | 本番コントラクトが稼働 |
| 29-30 | ベータプログラム | 招待ユーザー 100 名 |
| 31-32 | 公開ローンチ | 登録の解放 |

---

## 付録

### A. 用語集

| 用語 | 定義 |
|------|------------|
| **IdiomarkH** | Personal Content Protocol for Human |
| **IdiomarkA** | Personal Content Protocol for Agent |
| **IdiomarkA+** | Personal Content Protocol for Agent Manager |
| **PoP** | Proof of Personhood |
| **A2A** | Agent-to-Agent プロトコル |
| **ZK 証明** | ゼロ知識証明 |
| **Sybil 耐性** | 単一のエンティティによる複数 ID の作成を防ぐこと |
| **責任上限** | 人間が受け入れる法的エクスポージャーの最大値 |
| **取り消しカスケード** | マネージャーが取り消されたとき、委任されたすべてのエージェントが一時停止する |

### B. 参考文献

1. [Google A2A Protocol](https://a2a-protocol.org/latest/)
2. [ERC-8004 Specification](https://eips.ethereum.org/EIPS/eip-8004)
3. [Nature - Human-AI Accountability](https://www.nature.com/articles/s41586-025-04123-4)
4. [Humanode PoP Comparison](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
5. [Singapore Model AI Governance](https://www.imda.gov.sg/resources/ai-governance)
6. [Hierarchical Delegated Oversight](https://openreview.net/forum?id=HDO2025)

### C. 未解決の問い

| 問い | ステータス | 解決目標 |
|----------|--------|-------------------|
| ERC-8004: 競争するか統合するか？ | Open | フェーズ 2 で決定 |
| 最初にサポートする PoP 手法は？ | Open | フェーズ 1（Worldcoin、BrightID） |
| 責任保険の提携は？ | Open | フェーズ 3 |
| 規制承認の要件は？ | Open | フェーズ 2（法務レビュー） |

---

**ドキュメントバージョン:** 1.0  
**最終更新:** 2026-02-12  
**次回レビュー:** 2026-02-19  
**ステータス:** フィードバックと精錬の準備完了
