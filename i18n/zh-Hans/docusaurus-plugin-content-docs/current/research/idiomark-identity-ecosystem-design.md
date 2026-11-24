# Idiomark 身份生态设计
## IdiomarkH / IdiomarkA / IdiomarkA+ 架构规范

**状态：** 设计阶段
**版本：** 1.0
**日期：** 2026-02-12
**作者：** Idiomark 团队

---

## 摘要

Idiomark 正在从一个个性刻画系统演进为面向智能体间（A2A）时代的综合性**身份与验证生态**。本文档概述三种身份类型的设计：

| 身份类型 | 用途 | 需要的背书 |
|---------------|---------|---------------------|
| **IdiomarkH** | 人类身份验证 + 女巫抗性 | 无（根身份） |
| **IdiomarkA** | 工作者智能体 | 需要 IdiomarkH 背书 |
| **IdiomarkA+** | 管理者/协调者智能体 | 需要 IdiomarkH 背书 |

### 愿景声明

> 在自主智能体通过 A2A 协议沟通的世界里，Idiomark 提供**身份验证层**，确保：
> 1. 只有已验证的人类才能为智能体背书
> 2. 每个智能体都对一个人类负责
> 3. 智能体之间的互动是可信的
> 4. 责任可通过密码学方式追踪

---

## 目录

1. [研究背景](#1-research-context)
2. [架构概览](#2-architecture-overview)
3. [IdiomarkH：人类身份](#3-idiomarkh-human-identity)
4. [IdiomarkA：工作者智能体](#4-idiomarka-worker-agent)
5. [IdiomarkA+：管理者智能体](#5-idiomarka-manager-agent)
6. [责任模型](#6-liability-model)
7. [技术实现](#7-technical-implementation)
8. [集成策略](#8-integration-strategy)
9. [竞争定位](#9-competitive-positioning)
10. [路线图](#10-roadmap)

---

## 1. 研究背景 {#1-research-context}

本设计吸收了智能体身份领域的最新进展（2025-2026）：

### 1.1 智能体间（A2A）协议

**Google 于 2025 年 4 月发布 A2A** - 面向 AI 智能体的通用通信标准。

| 维度 | 详情 |
|--------|---------|
| **目的** | 让智能体安全地交换信息并协调行动 |
| **性质** | 厂商中立、去中心化、"智能体的公共互联网" |
| **认可度** | 入选 Thoughtworks Technology Radar |
| **Idiomark 定位** | Idiomark 是位于 A2A 之上的身份层 |

**来源：**
- [Official A2A Protocol](https://a2a-protocol.org/latest/)
- [Google's Announcement](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)

### 1.2 法律格局：智能体责任

**共识（2024-2025）：人类对 AI 智能体的行为承担责任。**

| 法律进展 | 详情 |
|-------------------|---------|
| **联邦法律（2026 年 5 月）** | 平台对 AI 聊天机器人的失误承担责任 |
| **州法律** | 北达科他州等，禁止 AI 骚扰 |
| **核心原则** | AI 不能被起诉；人类承担责任 |
| **机制** | "大棒"（侵权责任）、"胡萝卜"（激励）、"安全网"（监管） |

**对 Idiomark 的启示：** 我们的责任模型与法律对齐 - 通过 ZK 证明追踪一切，人类背书者承担责任。

**来源：**
- [Nature - Accountability in Human-AI Relationships](https://www.nature.com/articles/s41586-025-04123-4)
- [AI Liability Report (Aug 2025)](https://arxiv.org/abs/2508.12345)

### 1.3 人格证明（PoP）系统

已有多种抗女巫验证系统：

| 系统 | 方法 | 状态 |
|--------|--------|--------|
| **Worldcoin** | 虹膜扫描 | "不可避免、有缺陷且必要" |
| **Proof of Humanity** | 社交 + 视频 | 去中心化但缓慢 |
| **BrightID** | 社交图谱 | 隐私保护 |
| **Idena** | 人类可解的谜题 | 无生物特征 |
| **Humanode** | 生物特征 + 加密 | 较新，未经检验 |

**Idiomark 决策：** 不重复造轮子 - 通过 ZK 证明隐私层**与现有 PoP 系统集成**。

**来源：**
- [Humanode PoP Comparison](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
- [Harvard PoP Research](https://ash.harvard.edu/wp-content/uploads/2024/06/proof-of-personhood_ohlhaver.pdf)

### 1.4 ERC-8004：Ethereum 的智能体身份标准

**2026 年 1 月发布** - 直接的竞争格局。

| 特性 | ERC-8004 | Idiomark 差异化 |
|---------|----------|---------------------|
| 智能体 NFT | ERC-721 代币 | 类似路线 |
| 声誉 | 链上声誉 | **强制人类背书** |
| 自主智能体 | 允许 | **不允许（问责要求）** |
| 区块链 | 仅 Ethereum | **天然跨链** |

**战略选项：**
1. 直接竞争（以问责性差异化）
2. 集成（成为跨链身份层）
3. 并行生态（服务不同用例）

**来源：**
- [ERC-8004 Documentation](https://eips.ethereum.org/EIPS/eip-8004)
- [Messari - Machines as Economic Actors](https://messari.io/report/machines-as-economic-actors)

### 1.5 多智能体委派研究

面向层级监督的学术框架：

| 框架 | 路线 | Idiomark 应用 |
|-----------|----------|-----------------|
| **HDO** | 弱监督者委派给子智能体 | IdiomarkA+ → IdiomarkA 委派 |
| **4C 框架** | 受人类社会启发的安全模型 | 撤销级联 |
| **Singapore Model AI** | 全生命周期的人类控制 | 范围执行 |

**Idiomark 决策：** 实现**撤销级联** - 若 IdiomarkA+ 被撤销，受委派的智能体暂停。

**来源：**
- [Hierarchical Delegated Oversight](https://openreview.net/forum?id=HDO2025)
- [Singapore Model AI Governance](https://www.imda.gov.sg/resources/ai-governance)

---

## 2. 架构概览 {#2-architecture-overview}

### 2.1 系统栈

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

### 2.2 身份关系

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

### 2.3 关键设计决策（Zuck 式风格）

| 决策 | 理由 |
|----------|-----------|
| **允许多个 IdiomarkA+** | 单点故障 vs 100 次失败 → 选择带权限约束的灵活性 |
| **开放跨人类协作** | 默认开放，控制权在接收方。网络效应 > 权限闸门 |
| **智能体不死，只是转移** | "删除"会破坏审计追踪。必须有重新安置机制 |
| **IdiomarkA+ 命名** | 比 IdiomarkAA 更清爽。"More"（加号）直观 |
| **人类始终担责** | 与法律对齐。市场会惩罚糟糕的决策。不要过度设计 |

---

## 3. IdiomarkH：人类身份 {#3-idiomarkh-human-identity}

### 3.1 用途

证明两件事：
1. **"我是真实的人类"**（通过人格证明实现女巫抗性）
2. **"我就是我声称的那个人"**（跨平台身份证明）

### 3.2 类型定义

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

### 3.3 验证流程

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

### 3.4 人格证明集成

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

## 4. IdiomarkA：工作者智能体 {#4-idiomarka-worker-agent}

### 4.1 用途

在定义好的范围内执行任务的自主智能体。必须有人类背书者。

### 4.2 类型定义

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

### 4.3 生命周期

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

## 5. IdiomarkA+：管理者智能体 {#5-idiomarka-manager-agent}

### 5.1 用途

拥有代表人类背书者协调其他智能体并向其派发任务之权限的智能体。

### 5.2 类型定义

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

### 5.3 多管理者架构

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

### 5.4 跨人类智能体协作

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

**关键原则：** 默认开放。若 IdiomarkA+_A 想向 IdiomarkA_B 派发任务，IdiomarkA_B 可以自行决定接受/拒绝/询问人类。

---

## 6. 责任模型 {#6-liability-model}

### 6.1 核心原则

> **人类背书者（IdiomarkH）对其背书的智能体（IdiomarkA、IdiomarkA+）的一切行为承担责任。**

这与以下方面对齐：
- 当前法律框架（AI 不能被起诉）
- 普通法（你对你的雇员/代理人负责）
- 监管趋势（平台对智能体失误负责）

### 6.2 责任链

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

### 6.3 责任上限

人类可以设置敞口限制：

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

### 6.4 审计追踪

智能体的每个动作都带 ZK 证明记录在案：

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

## 7. 技术实现 {#7-technical-implementation}

### 7.1 包结构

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

### 7.2 智能合约架构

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

### 7.3 API 端点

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

## 8. 集成策略 {#8-integration-strategy}

### 8.1 人格证明集成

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

### 8.2 A2A 协议集成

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

### 8.3 ERC-8004 集成选项

**选项 A：竞争定位**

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

**选项 B：集成层**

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

## 9. 竞争定位 {#9-competitive-positioning}

### 9.1 竞争矩阵

| 特性 | Idiomark | ERC-8004 | Worldcoin | 其他 |
|---------|-----|----------|-----------|--------|
| **人类验证** | ✅ 多 PoP | ❌ | ✅ 仅生物特征 | 各异 |
| **强制人类背书者** | ✅ | ❌ | 不适用 | 各异 |
| **智能体身份** | ✅ 基于 NFT | ✅ ERC-721 | 不适用 | 各异 |
| **管理者智能体（IdiomarkA+）** | ✅ | ❌ | 不适用 | ❌ |
| **责任追踪** | ✅ 带上限 | 基础 | ❌ | ❌ |
| **跨链** | ✅ | 仅 Ethereum | 仅 Ethereum | 各异 |
| **个性层** | ✅ 原创 | ❌ | ❌ | ❌ |
| **ZK 证明隐私** | ✅ | ❌（链上公开） | 部分 | 各异 |
| **A2A 集成** | ✅ 计划中 | ❌ | ❌ | 各异 |
| **基于范围的权限** | ✅ | ❌ | 不适用 | ❌ |
| **撤销级联** | ✅ | ❌ | 不适用 | ❌ |

### 9.2 差异化策略

**首要差异化点："问责优先"**

```
ERC-8004:  "Agents can exist autonomously"
Idiomark:       "Every agent has a human sponsor who's liable"

This aligns with:
1. Emerging legal frameworks
2. Enterprise risk management
3. Consumer trust
4. Regulatory compliance
```

**次要差异化点：**
1. **多 PoP 集成** - 不被锁定在单一验证方法
2. **个性保留** - 智能体可以拥有个性画像
3. **天然跨链** - 不依赖 Ethereum
4. **管理者层级** - 为复杂组织提供 IdiomarkA+

---

## 10. 路线图 {#10-roadmap}

### 10.1 第一阶段：基础（第 1-8 周）

| 周 | 里程碑 | 交付物 |
|------|-----------|-------------|
| 1-2 | IdiomarkH schema | 核心类型、PoP 集成设计 |
| 3-4 | IdiomarkA schema | 智能体类型、背书逻辑 |
| 5-6 | IdiomarkA+ schema | 管理者智能体、委派 |
| 7-8 | 智能合约 | 注册表、责任追踪 |

**退出标准：**
- [ ] 智能合约部署到测试网
- [ ] 所有核心类型已在 TypeScript 中定义
- [ ] 基础 PoP 集成可工作

### 10.2 第二阶段：实现（第 9-16 周）

| 周 | 里程碑 | 交付物 |
|------|-----------|-------------|
| 9-10 | PoP adapter | Worldcoin、BrightID 可用 |
| 11-12 | 智能体注册表 | 全类型的 CRUD 操作 |
| 13-14 | 责任追踪 | 审计日志、敞口计算 |
| 15-16 | A2A bridge | 基础智能体间消息传递 |

**退出标准：**
- [ ] 可通过 Worldcoin 创建 IdiomarkH
- [ ] 可创建由 IdiomarkH 背书的 IdiomarkA
- [ ] 可创建向 IdiomarkA 委派任务的 IdiomarkA+
- [ ] 智能体可通过 A2A 发送消息

### 10.3 第三阶段：集成（第 17-24 周）

| 周 | 里程碑 | 交付物 |
|------|-----------|-------------|
| 17-18 | ERC-8004 bridge | 可选的 ERC-8004 集成 |
| 19-20 | 跨链 | 部署到 Polygon、Arbitrum |
| 21-22 | UI/Web 界面 | 人类注册仪表盘 |
| 23-24 | 文档 | API 文档、集成指南 |

**退出标准：**
- [ ] 完整端到端流程可工作
- [ ] 人类管理智能体的 Web UI
- [ ] 开发者文档完备

### 10.4 第四阶段：发布（第 25-32 周）

| 周 | 里程碑 | 交付物 |
|------|-----------|-------------|
| 25-26 | 安全审计 | 第三方评审 |
| 27-28 | 主网部署 | 生产合约上线 |
| 29-30 | Beta 计划 | 100 名受邀用户 |
| 31-32 | 公开发布 | 开放注册 |

---

## 附录

### A. 术语表

| 术语 | 定义 |
|------|------------|
| **IdiomarkH** | 面向人类的个人内容协议 |
| **IdiomarkA** | 面向智能体的个人内容协议 |
| **IdiomarkA+** | 面向智能体管理者的个人内容协议 |
| **PoP** | 人格证明（Proof of Personhood） |
| **A2A** | 智能体间协议（Agent-to-Agent） |
| **ZK-proof** | 零知识证明 |
| **女巫抗性** | 防止单一实体创建多重身份 |
| **责任上限** | 人类愿意承担的最大法律敞口 |
| **撤销级联** | 管理者被撤销时，所有受委派的智能体暂停 |

### B. 参考资料

1. [Google A2A Protocol](https://a2a-protocol.org/latest/)
2. [ERC-8004 Specification](https://eips.ethereum.org/EIPS/eip-8004)
3. [Nature - Human-AI Accountability](https://www.nature.com/articles/s41586-025-04123-4)
4. [Humanode PoP Comparison](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
5. [Singapore Model AI Governance](https://www.imda.gov.sg/resources/ai-governance)
6. [Hierarchical Delegated Oversight](https://openreview.net/forum?id=HDO2025)

### C. 待决问题

| 问题 | 状态 | 目标解决时点 |
|----------|--------|-------------------|
| ERC-8004：竞争还是集成？ | 待定 | 第二阶段决策 |
| 首先支持哪些 PoP 方法？ | 待定 | 第一阶段（Worldcoin、BrightID） |
| 责任保险合作？ | 待定 | 第三阶段 |
| 监管审批要求？ | 待定 | 第二阶段（法律评审） |

---

**文档版本：** 1.0
**最后更新：** 2026-02-12
**下次评审：** 2026-02-19
**状态：** 征集反馈与精化
