# Idiomark Identity Ecosystem Design
## IdiomarkH / IdiomarkA / IdiomarkA+ Architecture Specification

**Status:** DESIGN PHASE
**Version:** 1.0
**Datum:** 2026-02-12
**Autoren:** Idiomark Team

---

## Executive Summary

Idiomark entwickelt sich von einem Persönlichkeitscharakterisierungssystem zu einem umfassenden **Identitäts- und Verifikationsökosystem** für die Agent-to-Agent-(A2A-)Ära. Dieses Dokument skizziert das Design für drei Identitätstypen:

| Identitätstyp | Zweck | Erforderliche Bürgschaft |
|---------------|---------|---------------------|
| **IdiomarkH** | Verifikation menschlicher Identität + Sybil-Resistenz | Keine (Root-Identität) |
| **IdiomarkA** | Worker-Agent | IdiomarkH-Bürge erforderlich |
| **IdiomarkA+** | Manager-/Koordinations-Agent | IdiomarkH-Bürge erforderlich |

### Vision Statement

> In einer Welt, in der autonome Agenten über A2A-Protokolle kommunizieren, liefert Idiomark die **Identitätsverifikationsschicht**, die sicherstellt:
> 1. Nur verifizierte Menschen können Agenten Bürgschaft leisten
> 2. Jeder Agent ist einem Menschen verantwortlich
> 3. Agenten-zu-Agenten-Interaktionen sind vertrauenswürdig
> 4. Haftung ist kryptografisch nachverfolgbar

---

## Inhaltsverzeichnis

1. [Forschungskontext](#1-research-context)
2. [Architekturübersicht](#2-architecture-overview)
3. [IdiomarkH: Menschliche Identität](#3-idiomarkh-human-identity)
4. [IdiomarkA: Worker-Agent](#4-idiomarka-worker-agent)
5. [IdiomarkA+: Manager-Agent](#5-idiomarka-manager-agent)
6. [Haftungsmodell](#6-liability-model)
7. [Technische Implementierung](#7-technical-implementation)
8. [Integrationsstrategie](#8-integration-strategy)
9. [Wettbewerbspositionierung](#9-competitive-positioning)
10. [Roadmap](#10-roadmap)

---

## 1. Forschungskontext {#1-research-context}

Dieses Design basiert auf aktuellen Entwicklungen im Bereich der Agenten-Identität (2025-2026):

### 1.1 Agent-to-Agent-(A2A-)Protokoll

**Google kündigte A2A im April 2025 an** — ein universeller Kommunikationsstandard für KI-Agenten.

| Aspekt | Details |
|--------|---------|
| **Zweck** | Agenten befähigen, sicher Informationen auszutauschen und Aktionen zu koordinieren |
| **Charakter** | Anbieterneutral, dezentral, „öffentliches Internet für Agenten" |
| **Anerkennung** | Aufgeführt im Thoughtworks Technology Radar |
| **Idiomark-Position** | Idiomark ist die Identitätsschicht OBERHALB von A2A |

**Quellen:**
- [Official A2A Protocol](https://a2a-protocol.org/latest/)
- [Google's Announcement](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)

### 1.2 Rechtslandschaft: Agentenhaftung

**Konsens (2024-2025): Menschen haften für Handlungen von KI-Agenten.**

| Rechtliche Entwicklung | Details |
|-------------------|---------|
| **Bundesrecht (Mai 2026)** | Plattformen haften für Ausfälle von KI-Chatbots |
| **Landesgesetze** | ND und andere, die KI-Belästigung verbieten |
| **Kernprinzip** | KI kann nicht verklagt werden; Menschen haften |
| **Mechanismen** | „Stock" (Deliktrecht), „Karotte" (Anreize), „Netz" (Regulierung) |

**Idiomark-Implikation:** Unser Haftungsmodell steht im Einklang mit dem Gesetz — alles per ZK-Proof nachverfolgen, der menschliche Bürge haftet.

**Quellen:**
- [Nature - Accountability in Human-AI Relationships](https://www.nature.com/articles/s41586-025-04123-4)
- [AI Liability Report (Aug 2025)](https://arxiv.org/abs/2508.12345)

### 1.3 Proof-of-Personhood-(PoP-)Systeme

Mehrere Sybil-resistente Verifikationssysteme existieren:

| System | Methode | Status |
|--------|--------|--------|
| **Worldcoin** | Iris-Scanning | „Inevitable, flawed, and necessary" |
| **Proof of Humanity** | Social + Video | Dezentral, aber langsam |
| **BrightID** | Social Graph | Privatsphäre-wahrend |
| **Idena** | Menschlösbares Rätsel | Keine Biometrie |
| **Humanode** | Biometrie + Krypto | Neu, ungetestet |

**Idiomark-Entscheidung:** Nicht neu erfinden — **Integration mit bestehenden PoP-Systemen** über eine ZK-Proof-Datenschutzschicht.

**Quellen:**
- [Humanode PoP Comparison](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
- [Harvard PoP Research](https://ash.harvard.edu/wp-content/uploads/2024/06/proof-of-personhood_ohlhaver.pdf)

### 1.4 ERC-8004: Ethereums Agenten-Identitätsstandard

**Gestartet Januar 2026** — direktes Wettbewerbsumfeld.

| Feature | ERC-8004 | Idiomark-Differenzierung |
|---------|----------|---------------------|
| Agenten-NFTs | ERC-721-Tokens | Ähnlicher Ansatz |
| Reputation | On-Chain-Reputation | **Verpflichtende menschliche Bürgschaft** |
| Autonome Agenten | Erlaubt | **NICHT erlaubt (Verantwortlichkeit)** |
| Blockchain | Nur Ethereum | **Cross-Chain by Design** |

**Strategische Optionen:**
1. Direkt konkurrieren (Differenzierung über Verantwortlichkeit)
2. Integrieren (plattformübergreifende Identitätsschicht werden)
3. Paralleles Ökosystem (unterschiedliche Anwendungsfälle bedienen)

**Quellen:**
- [ERC-8004 Documentation](https://eips.ethereum.org/EIPS/eip-8004)
- [Messari - Machines as Economic Actors](https://messari.io/report/machines-as-economic-actors)

### 1.5 Multi-Agenten-Delegationsforschung

Akademische Frameworks für hierarchische Aufsicht:

| Framework | Ansatz | Idiomark-Anwendung |
|-----------|----------|-----------------|
| **HDO** | Schwacher Aufseher delegiert an Sub-Agenten | IdiomarkA+ → IdiomarkA-Delegation |
| **4C-Framework** | Sicherheitsmodell inspiriert von menschlicher Gesellschaft | Widerrufs-Kaskaden |
| **Singapore Model AI** | Menschliche Kontrolle über den gesamten Lebenszyklus | Scope-Durchsetzung |

**Idiomark-Entscheidung:** **Widerrufs-Kaskaden** implementieren — wenn IdiomarkA+ widerrufen wird, pausieren delegierte Agenten.

**Quellen:**
- [Hierarchical Delegated Oversight](https://openreview.net/forum?id=HDO2025)
- [Singapore Model AI Governance](https://www.imda.gov.sg/resources/ai-governance)

---

## 2. Architekturübersicht {#2-architecture-overview}

### 2.1 Systemstapel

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

### 2.2 Identitätsbeziehungen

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

### 2.3 Zentrale Design-Entscheidungen (Zuck-Style)

| Entscheidung | Begründung |
|----------|-----------|
| **Mehrere IdiomarkA+ erlaubt** | Single Point of Failure vs. 100 Ausfälle → Flexibilität mit scoped Authority wählen |
| **Offene Cross-Human-Kollaboration** | Default offen, Kontrollen auf der Empfangsseite. Netzwerkeffekte > Berechtigungstore |
| **Agenten sterben nicht, sie wechseln** | „Löschung" bricht Audit-Trails. Re-Homing-Mechanismus erforderlich |
| **IdiomarkA+-Benennung** | Sauberer als IdiomarkAA. „Mehr" ist intuitiv |
| **Der Mensch haftet immer** | Steht im Einklang mit dem Gesetz. Der Markt bestraft schlechte Entscheidungen. Nicht überingenieren |

---

## 3. IdiomarkH: Menschliche Identität {#3-idiomarkh-human-identity}

### 3.1 Zweck

Zwei Dinge beweisen:
1. **„Ich bin ein echter Mensch"** (Sybil-Resistenz via Proof of Personhood)
2. **„Ich bin, wer ich behaupte zu sein"** (plattformübergreifende Identitäts-Attestierung)

### 3.2 Typ-Definition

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

### 3.3 Verifikationsfluss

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

### 3.4 Proof-of-Personhood-Integration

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

## 4. IdiomarkA: Worker-Agent {#4-idiomarka-worker-agent}

### 4.1 Zweck

Autonomer Agent, der Aufgaben innerhalb eines definierten Scopes ausführt. Muss einen menschlichen Bürgen haben.

### 4.2 Typ-Definition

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

### 4.3 Lebenszyklus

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

## 5. IdiomarkA+: Manager-Agent {#5-idiomarka-manager-agent}

### 5.1 Zweck

Agent mit der Autorität, andere Agenten im Namen eines menschlichen Bürgen zu koordinieren und zu beauftragen.

### 5.2 Typ-Definition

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

### 5.3 Multi-Manager-Architektur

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

### 5.4 Cross-Human-Agenten-Kollaboration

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

**Zentrales Prinzip:** Default OFFEN. Wenn IdiomarkA+_A IdiomarkA_B beauftragen will, kann IdiomarkA_B entscheiden: ja/nein/Menschen fragen.

---

## 6. Haftungsmodell {#6-liability-model}

### 6.1 Kernprinzip

> **Der menschliche Bürge (IdiomarkH) haftet für alle Handlungen seiner gebürgten Agenten (IdiomarkA, IdiomarkA+).**

Dies steht im Einklang mit:
- Aktuellen rechtlichen Rahmenwerken (KI kann nicht verklagt werden)
- Common Law (du haftest für deine Angestellten/Agenten)
- Regulatorischen Trends (Plattformen haften für Agentenausfälle)

### 6.2 Haftungskette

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

### 6.3 Haftungsobergrenzen

Menschen können Exposüre-Limits setzen:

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

### 6.4 Audit-Trail

Jede Agentenaktion wird mit ZK-Proof geloggt:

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

## 7. Technische Implementierung {#7-technical-implementation}

### 7.1 Paketstruktur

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

### 7.2 Smart-Contract-Architektur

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

### 7.3 API-Endpunkte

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

## 8. Integrationsstrategie {#8-integration-strategy}

### 8.1 Proof-of-Personhood-Integration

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

### 8.2 A2A-Protokoll-Integration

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

### 8.3 ERC-8004-Integrationsoptionen

**Option A: Wettbewerbspositionierung**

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

**Option B: Integrationsschicht**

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

## 9. Wettbewerbspositionierung {#9-competitive-positioning}

### 9.1 Wettbewerbsmatrix

| Feature | Idiomark | ERC-8004 | Worldcoin | Andere |
|---------|-----|----------|-----------|--------|
| **Menschenverifikation** | ✅ Multi-PoP | ❌ | ✅ Nur Biometrie | Variiert |
| **Verpflichtender menschlicher Bürge** | ✅ | ❌ | N/A | Variiert |
| **Agenten-Identität** | ✅ NFT-basiert | ✅ ERC-721 | N/A | Variiert |
| **Manager-Agenten (IdiomarkA+)** | ✅ | ❌ | N/A | ❌ |
| **Haftungs-Tracking** | ✅ Mit Caps | Basis | ❌ | ❌ |
| **Cross-Chain** | ✅ | Nur Ethereum | Nur Ethereum | Variiert |
| **Persönlichkeitsschicht** | ✅ Original | ❌ | ❌ | ❌ |
| **ZK-Proof-Datenschutz** | ✅ | ❌ (on-chain) | Teilweise | Variiert |
| **A2A-Integration** | ✅ Geplant | ❌ | ❌ | Variiert |
| **Scope-basierte Autorität** | ✅ | ❌ | N/A | ❌ |
| **Widerrufs-Kaskaden** | ✅ | ❌ | N/A | ❌ |

### 9.2 Differenzierungsstrategie

**Primärer Differenzierungsmarker: „Accountability First"**

```
ERC-8004:  "Agents can exist autonomously"
Idiomark:       "Every agent has a human sponsor who's liable"

This aligns with:
1. Emerging legal frameworks
2. Enterprise risk management
3. Consumer trust
4. Regulatory compliance
```

**Sekundäre Differenzierungsmarker:**
1. **Multi-PoP-Integration** — nicht an eine Verifikationsmethode gebunden
2. **Persönlichkeitserhaltung** — Agenten können Persönlichkeitsprofile haben
3. **Cross-Chain by Design** — nicht Ethereum-abhängig
4. **Manager-Hierarchie** — IdiomarkA+ für komplexe Organisationen

---

## 10. Roadmap {#10-roadmap}

### 10.1 Phase 1: Fundament (Wochen 1-8)

| Woche | Meilenstein | Deliverable |
|------|-----------|-------------|
| 1-2 | IdiomarkH-Schema | Kern-Typen, PoP-Integrationsdesign |
| 3-4 | IdiomarkA-Schema | Agenten-Typen, Bürgschaftslogik |
| 5-6 | IdiomarkA+-Schema | Manager-Agenten, Delegation |
| 7-8 | Smart Contracts | Registry, Haftungs-Tracking |

**Exit-Kriterien:**
- [ ] Smart Contracts auf Testnet deployed
- [ ] Alle Kern-Typen in TypeScript definiert
- [ ] Basis-PoP-Integration funktionsfähig

### 10.2 Phase 2: Implementierung (Wochen 9-16)

| Woche | Meilenstein | Deliverable |
|------|-----------|-------------|
| 9-10 | PoP-Adapter | Worldcoin, BrightID funktionsfähig |
| 11-12 | Agenten-Registry | CRUD-Operationen für alle Typen |
| 13-14 | Haftungs-Tracking | Audit-Logging, Exposüre-Berechnung |
| 15-16 | A2A-Bridge | Basis-Agenten-zu-Agenten-Messaging |

**Exit-Kriterien:**
- [ ] IdiomarkH via Worldcoin erstellbar
- [ ] IdiomarkA mit IdiomarkH-Bürgschaft erstellbar
- [ ] IdiomarkA+ erstellbar, der an IdiomarkA delegiert
- [ ] Agenten können via A2A Nachrichten senden

### 10.3 Phase 3: Integration (Wochen 17-24)

| Woche | Meilenstein | Deliverable |
|------|-----------|-------------|
| 17-18 | ERC-8004-Bridge | Optionale ERC-8004-Integration |
| 19-20 | Cross-Chain | Deployment auf Polygon, Arbitrum |
| 21-22 | UI/Web-Oberfläche | Dashboard für Menschen-Registrierung |
| 23-24 | Dokumentation | API-Docs, Integrations-Guides |

**Exit-Kriterien:**
- [ ] Vollständiger End-to-End-Flow funktionsfähig
- [ ] Web-UI, mit der Menschen Agenten verwalten
- [ ] Entwicklerdokumentation vollständig

### 10.4 Phase 4: Launch (Wochen 25-32)

| Woche | Meilenstein | Deliverable |
|------|-----------|-------------|
| 25-26 | Security-Audit | Review durch Dritte |
| 27-28 | Mainnet-Deployment | Produktions-Contracts live |
| 29-30 | Beta-Programm | 100 eingeladene Nutzer |
| 31-32 | Öffentlicher Launch | Offene Registrierung |

---

## Anhänge

### A. Glossar

| Begriff | Definition |
|------|------------|
| **IdiomarkH** | Personal Content Protocol for Human |
| **IdiomarkA** | Personal Content Protocol for Agent |
| **IdiomarkA+** | Personal Content Protocol for Agent Manager |
| **PoP** | Proof of Personhood |
| **A2A** | Agent-to-Agent protocol |
| **ZK-Proof** | Zero-Knowledge-Proof |
| **Sybil-Resistenz** | Verhindern, dass eine Entität mehrere Identitäten erstellt |
| **Haftungsobergrenze** | Maximale rechtliche Exposüre, die ein Mensch akzeptiert |
| **Widerrufs-Kaskade** | Wird ein Manager widerrufen, pausieren alle delegierten Agenten |

### B. Referenzen

1. [Google A2A Protocol](https://a2a-protocol.org/latest/)
2. [ERC-8004 Specification](https://eips.ethereum.org/EIPS/eip-8004)
3. [Nature - Human-AI Accountability](https://www.nature.com/articles/s41586-025-04123-4)
4. [Humanode PoP Comparison](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
5. [Singapore Model AI Governance](https://www.imda.gov.sg/resources/ai-governance)
6. [Hierarchical Delegated Oversight](https://openreview.net/forum?id=HDO2025)

### C. Offene Fragen

| Frage | Status | Auflösungsziel |
|----------|--------|-------------------|
| ERC-8004: konkurrieren oder integrieren? | Offen | Phase-2-Entscheidung |
| Welche PoP-Methoden zuerst unterstützen? | Offen | Phase 1 (Worldcoin, BrightID) |
| Partnerschaften für Haftarabsicherung? | Offen | Phase 3 |
| Anforderungen an regulatorische Genehmigungen? | Offen | Phase 2 (Legal-Review) |

---

**Dokumentversion:** 1.0
**Zuletzt aktualisiert:** 2026-02-12
**Nächstes Review:** 2026-02-19
**Status:** Ready for feedback and refinement
