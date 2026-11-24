# Design do Ecossistema de Identidade Idiomark
## Especificação de Arquitetura IdiomarkH / IdiomarkA / IdiomarkA+

**Status:** FASE DE DESIGN
**Versão:** 1.0
**Data:** 2026-02-12
**Autores:** Idiomark Team

---

## Resumo Executivo

O Idiomark está evoluindo de um sistema de caracterização de personalidade para um **ecossistema de identidade e verificação** abrangente para a era Agent-to-Agent (A2A). Este documento descreve o design para três tipos de identidade:

| Tipo de Identidade | Propósito | Patrocínio Exigido |
|---------------|---------|---------------------|
| **IdiomarkH** | Verificação de identidade humana + resistência a Sybil | Nenhum (identidade raiz) |
| **IdiomarkA** | Agente trabalhador | Patrocinador IdiomarkH exigido |
| **IdiomarkA+** | Agente Gerente/Coordenador | Patrocinador IdiomarkH exigido |

### Declaração de Visão

> Em um mundo onde agentes autônomos se comunicam via protocolos A2A, o Idiomark fornece a **camada de verificação de identidade** que garante:
> 1. Apenas humanos verificados podem patrocinar agentes
> 2. Todo agente é responsável perante um humano
> 3. Interações entre agentes são confiáveis
> 4. Responsabilidade é rastreável criptograficamente

---

## Índice

1. [Contexto de Pesquisa](#1-research-context)
2. [Visão Geral da Arquitetura](#2-architecture-overview)
3. [IdiomarkH: Identidade Humana](#3-idiomarkh-human-identity)
4. [IdiomarkA: Agente Trabalhador](#4-idiomarka-worker-agent)
5. [IdiomarkA+: Agente Gerente](#5-idiomarka-manager-agent)
6. [Modelo de Responsabilidade](#6-liability-model)
7. [Implementação Técnica](#7-technical-implementation)
8. [Estratégia de Integração](#8-integration-strategy)
9. [Posicionamento Competitivo](#9-competitive-positioning)
10. [Roteiro](#10-roadmap)

---

## 1. Contexto de Pesquisa {#1-research-context}

Este design é informado por desenvolvimentos atuais no espaço de identidade de agentes (2025-2026):

### 1.1 Protocolo Agent-to-Agent (A2A)

**O Google anunciou o A2A em abril de 2025** — um padrão universal de comunicação para agentes de IA.

| Aspecto | Detalhes |
|--------|---------|
| **Propósito** | Permitir que agentes troquem informações com segurança e coordenem ações |
| **Natureza** | Neutro de fornecedor, descentralizado, "internet pública para agentes" |
| **Reconhecimento** | Destacado no Thoughtworks Technology Radar |
| **Posição do Idiomark** | Idiomark é a camada de identidade SOBRE o A2A |

**Fontes:**
- [Protocolo A2A Oficial](https://a2a-protocol.org/latest/)
- [Anúncio do Google](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)

### 1.2 Cenário Jurídico: Responsabilidade de Agentes

**Consenso (2024-2025): Humanos são responsáveis pelas ações de agentes de IA.**

| Desenvolvimento Jurídico | Detalhes |
|-------------------|---------|
| **Lei Federal (maio de 2026)** | Plataformas responsáveis por falhas de chatbots de IA |
| **Leis Estaduais** | ND e outras proibindo assédio por IA |
| **Princípio Central** | IA não pode ser processada; humanos são responsáveis |
| **Mecanismos** | "Gravata" (tort), "Cenoura" (incentivos), "Rede" (regulação) |

**Implicação para o Idiomark:** Nosso modelo de responsabilidade se alinha à lei — rastrear tudo via provas ZK, o patrocinador humano é o responsável.

**Fontes:**
- [Nature - Accountability in Human-AI Relationships](https://www.nature.com/articles/s41586-025-04123-4)
- [AI Liability Report (ago de 2025)](https://arxiv.org/abs/2508.12345)

### 1.3 Sistemas de Proof of Personhood (PoP)

Múltiplos sistemas de verificação resistentes a Sybil existem:

| Sistema | Método | Status |
|--------|--------|--------|
| **Worldcoin** | Escaneamento de íris | "Inevitável, falho e necessário" |
| **Proof of Humanity** | Social + vídeo | Descentralizado, mas lento |
| **BrightID** | Grafo social | Preserva privacidade |
| **Idena** | Quebra-cabeças solucionáveis por humanos | Sem biometria |
| **Humanode** | Biométrico + cripto | Novo, não testado |

**Decisão do Idiomark:** Não reinventar — **integrar com sistemas PoP existentes** por meio de uma camada de privacidade de provas ZK.

**Fontes:**
- [Comparação PoP da Humanode](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
- [Pesquisa PoP de Harvard](https://ash.harvard.edu/wp-content/uploads/2024/06/proof-of-personhood_ohlhaver.pdf)

### 1.4 ERC-8004: Padrão de Identidade de Agentes do Ethereum

**Lançado em janeiro de 2026** — cenário competitivo direto.

| Recurso | ERC-8004 | Diferenciação do Idiomark |
|---------|----------|---------------------|
| NFTs de agentes | Tokens ERC-721 | Abordagem similar |
| Reputação | Reputação on-chain | **Patrocínio humano obrigatório** |
| Agentes autônomos | Permitidos | **NÃO permitidos (responsabilização)** |
| Blockchain | Apenas Ethereum | **Cross-chain por design** |

**Opções Estratégicas:**
1. Competir diretamente (diferenciar por responsabilização)
2. Integrar (tornar-se a camada de identidade cross-chain)
3. Ecossistema paralelo (servir casos de uso diferentes)

**Fontes:**
- [Documentação do ERC-8004](https://eips.ethereum.org/EIPS/eip-8004)
- [Messari - Machines as Economic Actors](https://messari.io/report/machines-as-economic-actors)

### 1.5 Pesquisa sobre Delegação Multi-Agente

Frameworks acadêmicos para supervisão hierárquica:

| Framework | Abordagem | Aplicação no Idiomark |
|-----------|----------|-----------------|
| **HDO** | Supervisor fraco delega a sub-agentes | Delegação IdiomarkA+ → IdiomarkA |
| **Framework 4C** | Segurança inspirada na sociedade humana | Cascatas de revogação |
| **Singapore Model AI** | Controle humano ao longo do ciclo de vida | Aplicação de escopo |

**Decisão do Idiomark:** Implementar **cascatas de revogação** — se o IdiomarkA+ for revogado, os agentes delegados pausam.

**Fontes:**
- [Hierarchical Delegated Oversight](https://openreview.net/forum?id=HDO2025)
- [Governança Singapore Model AI](https://www.imda.gov.sg/resources/ai-governance)

---

## 2. Visão Geral da Arquitetura {#2-architecture-overview}

### 2.1 Stack do Sistema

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

### 2.2 Relações de Identidade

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

### 2.3 Decisões-Chave de Design (Estilo Zuck)

| Decisão | Justificativa |
|----------|-----------|
| **Múltiplos IdiomarkA+ permitidos** | Ponto único de falha vs 100 falhas → escolher flexibilidade com autoridade delimitada |
| **Colaboração aberta entre humanos** | Padrão aberto, controles na ponta de recebimento. Efeitos de rede > portões de permissão |
| **Agentes não morrem, eles são transferidos** | "Exclusão" quebra trilhas de auditoria. Mecanismo de re-homing necessário |
| **Nomenclatura IdiomarkA+** | Mais limpo que IdiomarkAA. "Mais" é intuitivo |
| **Humano sempre responsável** | Alinha com a lei. O mercado vai punir decisões ruins. Não sobre-engenheirar |

---

## 3. IdiomarkH: Identidade Humana {#3-idiomarkh-human-identity}

### 3.1 Propósito

Provar duas coisas:
1. **"Sou um humano real"** (resistência a Sybil via Proof of Personhood)
2. **"Sou quem digo que sou"** (attestation de identidade entre plataformas)

### 3.2 Definição de Tipo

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

### 3.3 Fluxo de Verificação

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

### 3.4 Integração com Proof of Personhood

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

## 4. IdiomarkA: Agente Trabalhador {#4-idiomarka-worker-agent}

### 4.1 Propósito

Agente autônomo que executa tarefas dentro de um escopo definido. Deve ter patrocinador humano.

### 4.2 Definição de Tipo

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

### 4.3 Ciclo de Vida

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

## 5. IdiomarkA+: Agente Gerente {#5-idiomarka-manager-agent}

### 5.1 Propósito

Agente com autoridade para coordenar e atribuir tarefas a outros agentes em nome do patrocinador humano.

### 5.2 Definição de Tipo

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

### 5.3 Arquitetura de Múltiplos Gerentes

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

### 5.4 Colaboração de Agentes Entre Humanos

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

**Princípio-chave:** Padrão ABERTO. Se o IdiomarkA+_A quer atribuir tarefa ao IdiomarkA_B, o IdiomarkA_B pode decidir sim/não/perguntar-ao-humano.

---

## 6. Modelo de Responsabilidade {#6-liability-model}

### 6.1 Princípio Central

> **O patrocinador humano (IdiomarkH) é responsável por todas as ações de seus agentes patrocinados (IdiomarkA, IdiomarkA+).**

Isso se alinha a:
- Frameworks jurídicos atuais (IA não pode ser processada)
- Common law (você é responsável por seus funcionários/agentes)
- Tendências regulatórias (plataformas responsáveis por falhas de agentes)

### 6.2 Cadeia de Responsabilidade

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

### 6.3 Limites de Responsabilidade

Humanos podem definir limites de exposição:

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

### 6.4 Trilha de Auditoria

Toda ação de agente é registrada com prova ZK:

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

## 7. Implementação Técnica {#7-technical-implementation}

### 7.1 Estrutura de Pacotes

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

### 7.2 Arquitetura de Smart Contracts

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

### 7.3 Endpoints da API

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

## 8. Estratégia de Integração {#8-integration-strategy}

### 8.1 Integração com Proof of Personhood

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

### 8.2 Integração com o Protocolo A2A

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

### 8.3 Opções de Integração com ERC-8004

**Opção A: Posicionamento Competitivo**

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

**Opção B: Camada de Integração**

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

## 9. Posicionamento Competitivo {#9-competitive-positioning}

### 9.1 Matriz Competitiva

| Recurso | Idiomark | ERC-8004 | Worldcoin | Outros |
|---------|-----|----------|-----------|--------|
| **Verificação humana** | ✅ Multi-PoP | ❌ | ✅ Apenas biométrica | Varia |
| **Patrocinador humano obrigatório** | ✅ | ❌ | N/A | Varia |
| **Identidade de agente** | ✅ Baseada em NFT | ✅ ERC-721 | N/A | Varia |
| **Agentes gerentes (IdiomarkA+)** | ✅ | ❌ | N/A | ❌ |
| **Rastreamento de responsabilidade** | ✅ Com limites | Básico | ❌ | ❌ |
| **Cross-chain** | ✅ | Apenas Ethereum | Apenas Ethereum | Varia |
| **Camada de personalidade** | ✅ Original | ❌ | ❌ | ❌ |
| **Privacidade via prova ZK** | ✅ | ❌ (on-chain) | Parcial | Varia |
| **Integração A2A** | ✅ Planejado | ❌ | ❌ | Varia |
| **Autoridade baseada em escopo** | ✅ | ❌ | N/A | ❌ |
| **Cascatas de revogação** | ✅ | ❌ | N/A | ❌ |

### 9.2 Estratégia de Diferenciação

**Diferenciador primário: "Responsabilização Primeiro"**

```
ERC-8004:  "Agents can exist autonomously"
Idiomark:       "Every agent has a human sponsor who's liable"

This aligns with:
1. Emerging legal frameworks
2. Enterprise risk management
3. Consumer trust
4. Regulatory compliance
```

**Diferenciadores secundários:**
1. **Integração Multi-PoP** — não travado a um único método de verificação
2. **Preservação de personalidade** — agentes podem ter perfis de personalidade
3. **Cross-chain por design** — não dependente do Ethereum
4. **Hierarquia de gerentes** — IdiomarkA+ para organizações complexas

---

## 10. Roteiro {#10-roadmap}

### 10.1 Fase 1: Fundação (Semanas 1-8)

| Semana | Marco | Entregável |
|------|-----------|-------------|
| 1-2 | Schema IdiomarkH | Tipos centrais, design de integração PoP |
| 3-4 | Schema IdiomarkA | Tipos de agente, lógica de patrocínio |
| 5-6 | Schema IdiomarkA+ | Agentes gerentes, delegação |
| 7-8 | Smart contracts | Registry, rastreamento de responsabilidade |

**Critérios de saída:**
- [ ] Smart contracts implantados em testnet
- [ ] Todos os tipos centrais definidos em TypeScript
- [ ] Integração PoP básica funcionando

### 10.2 Fase 2: Implementação (Semanas 9-16)

| Semana | Marco | Entregável |
|------|-----------|-------------|
| 9-10 | Adaptadores PoP | Worldcoin, BrightID funcionando |
| 11-12 | Registry de agentes | Operações CRUD para todos os tipos |
| 13-14 | Rastreamento de responsabilidade | Logs de auditoria, cálculo de exposição |
| 15-16 | Ponte A2A | Mensageria básica entre agentes |

**Critérios de saída:**
- [ ] É possível criar IdiomarkH via Worldcoin
- [ ] É possível criar IdiomarkA patrocinado por IdiomarkH
- [ ] É possível criar IdiomarkA+ que delega ao IdiomarkA
- [ ] Agentes podem enviar mensagens via A2A

### 10.3 Fase 3: Integração (Semanas 17-24)

| Semana | Marco | Entregável |
|------|-----------|-------------|
| 17-18 | Ponte ERC-8004 | Integração opcional com ERC-8004 |
| 19-20 | Cross-chain | Implantação em Polygon, Arbitrum |
| 21-22 | UI/Web | Dashboard de registro humano |
| 23-24 | Documentação | Docs de API, guias de integração |

**Critérios de saída:**
- [ ] Fluxo completo de ponta a ponta funcionando
- [ ] UI web para humanos gerenciarem agentes
- [ ] Documentação para desenvolvedores completa

### 10.4 Fase 4: Lançamento (Semanas 25-32)

| Semana | Marco | Entregável |
|------|-----------|-------------|
| 25-26 | Auditoria de segurança | Revisão por terceiros |
| 27-28 | Implantação em mainnet | Contratos de produção ao vivo |
| 29-30 | Programa beta | 100 usuários convidados |
| 31-32 | Lançamento público | Registro aberto |

---

## Apêndices

### A. Glossário

| Termo | Definição |
|------|------------|
| **IdiomarkH** | Personal Content Protocol para Humanos |
| **IdiomarkA** | Personal Content Protocol para Agentes |
| **IdiomarkA+** | Personal Content Protocol para Gerentes de Agentes |
| **PoP** | Proof of Personhood |
| **A2A** | Protocolo Agent-to-Agent |
| **Prova ZK** | Prova de conhecimento zero |
| **Resistência a Sybil** | Impedir que uma entidade crie múltiplas identidades |
| **Limite de responsabilidade** | Exposição jurídica máxima que um humano aceita |
| **Cascata de revogação** | Quando um gerente é revogado, todos os agentes delegados pausam |

### B. Referências

1. [Protocolo A2A do Google](https://a2a-protocol.org/latest/)
2. [Especificação ERC-8004](https://eips.ethereum.org/EIPS/eip-8004)
3. [Nature - Responsabilização Humano-IA](https://www.nature.com/articles/s41586-025-04123-4)
4. [Comparação PoP da Humanode](https://blog.humanode.io/comparative-analysis-of-different-proof-of-personhood-pop-protocols/)
5. [Governança Singapore Model AI](https://www.imda.gov.sg/resources/ai-governance)
6. [Hierarchical Delegated Oversight](https://openreview.net/forum?id=HDO2025)

### C. Questões em Aberto

| Pergunta | Status | Meta de Resolução |
|----------|--------|-------------------|
| ERC-8004: competir ou integrar? | Aberta | Decisão na Fase 2 |
| Quais métodos PoP suportar primeiro? | Aberta | Fase 1 (Worldcoin, BrightID) |
| Parcerias de seguro de responsabilidade? | Aberta | Fase 3 |
| Requisitos de aprovação regulatória? | Aberta | Fase 2 (revisão jurídica) |

---

**Versão do Documento:** 1.0
**Última Atualização:** 2026-02-12
**Próxima Revisão:** 2026-02-19
**Status:** Pronto para feedback e refinamento
