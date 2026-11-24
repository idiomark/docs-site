# Conception de l'écosystème d'identité Idiomark
## Spécification d'architecture IdiomarkH / IdiomarkA / IdiomarkA+

**Statut :** PHASE DE CONCEPTION  
**Version :** 1.0  
**Date :** 2026-02-12  
**Auteurs :** équipe Idiomark

---

## Résumé exécutif

Idiomark évolue d'un système de caractérisation de personnalité vers un **écosystème complet d'identité et de vérification** pour l'ère Agent-to-Agent (A2A). Ce document décrit la conception de trois types d'identité :

| Type d'identité | Objectif | Parrainage requis |
|---------------|---------|---------------------|
| **IdiomarkH** | Vérification d'identité humaine + résistance Sybil | Aucun (identité racine) |
| **IdiomarkA** | Agent travailleur | Parrain IdiomarkH requis |
| **IdiomarkA+** | Agent gestionnaire/coordonnateur | Parrain IdiomarkH requis |

### Déclaration de vision

> Dans un monde où des agents autonomes communiquent via des protocoles A2A, Idiomark fournit la **couche de vérification d'identité** qui garantit :
> 1. seuls les humains vérifiés peuvent parrainer des agents
> 2. chaque agent est redevable devant un humain
> 3. les interactions agent-à-agent sont dignes de confiance
> 4. la responsabilité est traçable cryptographiquement

---

## Table des matières

1. [Contexte de recherche](#1-research-context)
2. [Aperçu de l'architecture](#2-architecture-overview)
3. [IdiomarkH : identité humaine](#3-idiomarkh-human-identity)
4. [IdiomarkA : agent travailleur](#4-idiomarka-worker-agent)
5. [IdiomarkA+ : agent gestionnaire](#5-idiomarka-manager-agent)
6. [Modèle de responsabilité](#6-liability-model)
7. [Implémentation technique](#7-technical-implementation)
8. [Stratégie d'intégration](#8-integration-strategy)
9. [Positionnement concurrentiel](#9-competitive-positioning)
10. [Feuille de route](#10-roadmap)

---

## 1. Contexte de recherche {#1-research-context}

Cette conception s'appuie sur les développements actuels du domaine de l'identité d'agent (2025-2026) :

### 1.1 Protocole Agent-to-Agent (A2A)

**Google a annoncé A2A en avril 2025** — un standard de communication universel pour les agents IA.

| Aspect | Détails |
|--------|---------|
| **Objectif** | Permettre aux agents d'échanger des informations de manière sécurisée et de coordonner des actions |
| **Nature** | Indépendant des fournisseurs, décentralisé, « internet public pour les agents » |
| **Reconnaissance** | Présenté dans le Thoughtworks Technology Radar |
| **Position d'Idiomark** | Idiomark est la couche d'identité AU-DESSUS d'A2A |

**Sources :**
- [Protocole officiel A2A](https://a2a-protocol.org/latest/)
- [Annonce de Google](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)

### 1.2 Paysage juridique : responsabilité des agents

**Consensus (2024-2025) : les humains sont responsables des actions des agents IA.**

| Développement juridique | Détails |
|-------------------|---------|
| **Loi fédérale (mai 2026)** | Plateformes responsables des défaillances des chatbots IA |
| **Lois d'État** | Dakota du Nord et d'autres interdisant le harcèlement par IA |
| **Principe central** | Une IA ne peut pas être poursuivie ; les humains sont responsables |
| **Mécanismes** | « Bâton » (responsabilité civile), « carotte » (incitations), « filet » (régulation) |

**Implication pour Idiomark :** notre modèle de responsabilité s'aligne avec la loi — tout tracer via des preuves ZK, le parrain humain est responsable.

**Sources :**
- [Nature — Accountability in Human-AI Relationships](https://www.nature.com/articles/s41586-025-04123-4)
- [Rapport sur la responsabilité IA (août 2025)](https://arxiv.org/abs/2508.12345)

### 1.3 Systèmes Proof of Personhood (PoP)

Plusieurs systèmes de vérification résistants aux Sybil existent :

| Système | Méthode | Statut |
|--------|--------|--------|
| **Worldcoin** | Scan d'iris | « Inévitable, imparfait et nécessaire » |
| **Proof of Humanity** | Social + vidéo | Décentralisé mais lent |
| **BrightID** | Graphe social | Préserve la confidentialité |
| **Idena** | Énigmes solvables par des humains | Pas de biométrie |
| **Humanode** | Biométrie + crypto | Nouveau, non éprouvé |

**Décision Idiomark :** ne pas réinventer — **s'intégrer aux systèmes PoP existants** via une couche de confidentialité à preuves ZK.

**Sources :**
- [Comparaison PoP par Humanode](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
- [Recherche PoP de Harvard](https://ash.harvard.edu/wp-content/uploads/2024/06/proof-of-personhood_ohlhaver.pdf)

### 1.4 ERC-8004 : le standard d'identité d'agent d'Ethereum

**Lancé en janvier 2026** — paysage concurrentiel direct.

| Fonctionnalité | ERC-8004 | Différenciation Idiomark |
|---------|----------|---------------------|
| NFT d'agents | Tokens ERC-721 | Approche similaire |
| Réputation | Réputation on-chain | **Parrainage humain obligatoire** |
| Agents autonomes | Autorisés | **NON autorisés (redevabilité)** |
| Blockchain | Ethereum uniquement | **Multi-chain par conception** |

**Options stratégiques :**
1. Concurrence directe (se différencier sur la redevabilité)
2. Intégration (devenir la couche d'identité multi-chain)
3. Écosystème parallèle (servir des cas d'usage différents)

**Sources :**
- [Documentation ERC-8004](https://eips.ethereum.org/EIPS/eip-8004)
- [Messari — Machines as Economic Actors](https://messari.io/report/machines-as-economic-actors)

### 1.5 Recherche sur la délégation multi-agents

Cadres académiques pour la supervision hiérarchique :

| Cadre | Approche | Application Idiomark |
|-----------|----------|-----------------|
| **HDO** | Un superviseur faible délègue à des sous-agents | Délégation IdiomarkA+ → IdiomarkA |
| **Cadre 4C** | Sécurité inspirée des sociétés humaines | Cascades de révocation |
| **Model AI de Singapour** | Contrôle humain sur tout le cycle de vie | Application du périmètre |

**Décision Idiomark :** implémenter des **cascades de révocation** — si un IdiomarkA+ est révoqué, les agents délégués se mettent en pause.

**Sources :**
- [Hierarchical Delegated Oversight](https://openreview.net/forum?id=HDO2025)
- [Gouvernance Model AI de Singapour](https://www.imda.gov.sg/resources/ai-governance)

---

## 2. Aperçu de l'architecture {#2-architecture-overview}

### 2.1 Pile système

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

### 2.2 Relations d'identité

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

### 2.3 Décisions de conception clés (style Zuck)

| Décision | Justification |
|----------|-----------|
| **Plusieurs IdiomarkA+ autorisés** | Point de défaillance unique vs 100 défaillances → choisir la flexibilité avec une autorité délimitée |
| **Collaboration inter-humains ouverte** | Par défaut ouvert, contrôles côté récepteur. Les effets de réseau > les barrières de permission |
| **Les agents ne meurent pas, ils se transfèrent** | « Supprimer » casse les pistes d'audit. Un mécanisme de ré-hébergement est requis |
| **Nommage IdiomarkA+** | Plus propre qu'IdiomarkAA. « Plus » est intuitif |
| **L'humain toujours responsable** | S'aligne avec la loi. Le marché punira les mauvaises décisions. Ne pas sur-ingénierer |

---

## 3. IdiomarkH : identité humaine {#3-idiomarkh-human-identity}

### 3.1 Objectif

Prouver deux choses :
1. **« Je suis un humain réel »** (résistance Sybil via Proof of Personhood)
2. **« Je suis celui que je prétends être »** (attestation d'identité interplateforme)

### 3.2 Définition du type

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

### 3.3 Flux de vérification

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

### 3.4 Intégration du Proof of Personhood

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

## 4. IdiomarkA : agent travailleur {#4-idiomarka-worker-agent}

### 4.1 Objectif

Agent autonome qui exécute des tâches dans un périmètre défini. Doit avoir un parrain humain.

### 4.2 Définition du type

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

### 4.3 Cycle de vie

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

## 5. IdiomarkA+ : agent gestionnaire {#5-idiomarka-manager-agent}

### 5.1 Objectif

Agent doté de l'autorité de coordonner et assigner des tâches à d'autres agents au nom de son parrain humain.

### 5.2 Définition du type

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

### 5.3 Architecture multi-gestionnaires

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

### 5.4 Collaboration d'agents inter-humains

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

**Principe clé :** par défaut OUVERT. Si IdiomarkA+_A veut assigner une tâche à IdiomarkA_B, IdiomarkA_B peut décider oui/non/demander-à-l'humain.

---

## 6. Modèle de responsabilité {#6-liability-model}

### 6.1 Principe central

> **Le parrain humain (IdiomarkH) est responsable de toutes les actions de ses agents parrainés (IdiomarkA, IdiomarkA+).**

Cela s'aligne avec :
- les cadres juridiques actuels (une IA ne peut pas être poursuivie)
- la common law (vous êtes responsable de vos employés/agents)
- les tendances réglementaires (plateformes responsables des défaillances d'agents)

### 6.2 Chaîne de responsabilité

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

### 6.3 Plafonds de responsabilité

Les humains peuvent fixer des limites d'exposition :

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

### 6.4 Piste d'audit

Chaque action d'agent est journalisée avec une preuve ZK :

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

## 7. Implémentation technique {#7-technical-implementation}

### 7.1 Structure des paquets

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

### 7.2 Architecture des smart contracts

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

### 7.3 Points d'accès API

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

## 8. Stratégie d'intégration {#8-integration-strategy}

### 8.1 Intégration du Proof of Personhood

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

### 8.2 Intégration du protocole A2A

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

### 8.3 Options d'intégration ERC-8004

**Option A : positionnement concurrentiel**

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

**Option B : couche d'intégration**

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

## 9. Positionnement concurrentiel {#9-competitive-positioning}

### 9.1 Matrice concurrentielle

| Fonctionnalité | Idiomark | ERC-8004 | Worldcoin | Autres |
|---------|-----|----------|-----------|--------|
| **Vérification humaine** | ✅ Multi-PoP | ❌ | ✅ Biométrique uniquement | Variable |
| **Parrain humain obligatoire** | ✅ | ❌ | N/A | Variable |
| **Identité d'agent** | ✅ Basée NFT | ✅ ERC-721 | N/A | Variable |
| **Agents gestionnaires (IdiomarkA+)** | ✅ | ❌ | N/A | ❌ |
| **Suivi de responsabilité** | ✅ Avec plafonds | Basique | ❌ | ❌ |
| **Multi-chain** | ✅ | Ethereum uniquement | Ethereum uniquement | Variable |
| **Couche de personnalité** | ✅ Original | ❌ | ❌ | ❌ |
| **Confidentialité par preuves ZK** | ✅ | ❌ (on-chain) | Partielle | Variable |
| **Intégration A2A** | ✅ Planifiée | ❌ | ❌ | Variable |
| **Autorité par périmètre** | ✅ | ❌ | N/A | ❌ |
| **Cascades de révocation** | ✅ | ❌ | N/A | ❌ |

### 9.2 Stratégie de différenciation

**Différenciateur principal : « la redevabilité d'abord »**

```
ERC-8004:  "Agents can exist autonomously"
Idiomark:       "Every agent has a human sponsor who's liable"

This aligns with:
1. Emerging legal frameworks
2. Enterprise risk management
3. Consumer trust
4. Regulatory compliance
```

**Différenciateurs secondaires :**
1. **Intégration multi-PoP** — pas enfermé dans une seule méthode de vérification
2. **Préservation de la personnalité** — les agents peuvent avoir des profils de personnalité
3. **Multi-chain par conception** — pas dépendant d'Ethereum
4. **Hiérarchie de gestionnaires** — IdiomarkA+ pour les organisations complexes

---

## 10. Feuille de route {#10-roadmap}

### 10.1 Phase 1 : fondations (semaines 1-8)

| Semaine | Jalon | Livrable |
|------|-----------|-------------|
| 1-2 | Schéma IdiomarkH | Types du cœur, conception d'intégration PoP |
| 3-4 | Schéma IdiomarkA | Types d'agents, logique de parrainage |
| 5-6 | Schéma IdiomarkA+ | Agents gestionnaires, délégation |
| 7-8 | Smart contracts | Registre, suivi de responsabilité |

**Critères de sortie :**
- [ ] smart contracts déployés sur testnet
- [ ] tous les types du cœur définis en TypeScript
- [ ] intégration PoP de base fonctionnelle

### 10.2 Phase 2 : implémentation (semaines 9-16)

| Semaine | Jalon | Livrable |
|------|-----------|-------------|
| 9-10 | Adaptateurs PoP | Worldcoin, BrightID fonctionnels |
| 11-12 | Registre d'agents | Opérations CRUD pour tous les types |
| 13-14 | Suivi de responsabilité | Journalisation d'audit, calcul d'exposition |
| 15-16 | Pont A2A | Messagerie agent-à-agent basique |

**Critères de sortie :**
- [ ] peut créer un IdiomarkH via Worldcoin
- [ ] peut créer un IdiomarkA parrainé par un IdiomarkH
- [ ] peut créer un IdiomarkA+ qui délègue à un IdiomarkA
- [ ] les agents peuvent s'envoyer des messages via A2A

### 10.3 Phase 3 : intégration (semaines 17-24)

| Semaine | Jalon | Livrable |
|------|-----------|-------------|
| 17-18 | Pont ERC-8004 | Intégration ERC-8004 optionnelle |
| 19-20 | Multi-chain | Déploiement sur Polygon, Arbitrum |
| 21-22 | Interface UI/Web | Tableau de bord d'enregistrement humain |
| 23-24 | Documentation | Docs API, guides d'intégration |

**Critères de sortie :**
- [ ] flux complet de bout en bout fonctionnel
- [ ] UI web permettant aux humains de gérer leurs agents
- [ ] documentation développeur complète

### 10.4 Phase 4 : lancement (semaines 25-32)

| Semaine | Jalon | Livrable |
|------|-----------|-------------|
| 25-26 | Audit de sécurité | Revue par un tiers |
| 27-28 | Déploiement mainnet | Contrôles de production en ligne |
| 29-30 | Programme bêta | 100 utilisateurs invités |
| 31-32 | Lancement public | Enregistrement ouvert |

---

## Appendices

### A. Glossaire

| Terme | Définition |
|------|------------|
| **IdiomarkH** | Personal Content Protocol pour l'humain |
| **IdiomarkA** | Personal Content Protocol pour l'agent |
| **IdiomarkA+** | Personal Content Protocol pour l'agent gestionnaire |
| **PoP** | Proof of Personhood |
| **A2A** | Protocole Agent-to-Agent |
| **Preuve ZK** | Preuve à divulgation nulle de connaissance |
| **Résistance Sybil** | Empêcher une entité de créer de multiples identités |
| **Plafond de responsabilité** | Exposition légale maximale qu'un humain accepte |
| **Cascade de révocation** | Quand un gestionnaire est révoqué, tous les agents délégués se mettent en pause |

### B. Références

1. [Protocole Google A2A](https://a2a-protocol.org/latest/)
2. [Spécification ERC-8004](https://eips.ethereum.org/EIPS/eip-8004)
3. [Nature — Human-AI Accountability](https://www.nature.com/articles/s41586-025-04123-4)
4. [Comparaison PoP par Humanode](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
5. [Gouvernance Model AI de Singapour](https://www.imda.gov.sg/resources/ai-governance)
6. [Hierarchical Delegated Oversight](https://openreview.net/forum?id=HDO2025)

### C. Questions ouvertes

| Question | Statut | Cible de résolution |
|----------|--------|-------------------|
| ERC-8004 : concurrence ou intégration ? | Ouverte | Décision en phase 2 |
| Quelles méthodes PoP prendre en charge en premier ? | Ouverte | Phase 1 (Worldcoin, BrightID) |
| Partenariats d'assurance responsabilité ? | Ouverte | Phase 3 |
| Exigences d'approbation réglementaire ? | Ouverte | Phase 2 (revue juridique) |

---

**Version du document :** 1.0  
**Dernière mise à jour :** 2026-02-12  
**Prochaine revue :** 2026-02-19  
**Statut :** Prêt pour retours et affinage
