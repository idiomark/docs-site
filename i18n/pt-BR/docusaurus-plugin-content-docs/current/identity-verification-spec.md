# Serviço de Verificação de Identidade do Idiomark
## Especificação de Implementação — Sistema de Provas ZK para Verificação de Identidade com Preservação de Privacidade

**Status:** READY FOR IMPLEMENTATION
**Prioridade:** P0 (Fundação crítica)
**Esforço estimado:** 3-4 semanas
**Dependências:** nenhuma (pacote novo)

---

## 1. Visão geral

### Propósito

Construir um serviço de verificação de identidade com preservação de privacidade que:
- Gera provas de conhecimento zero (ZK-SNARKs) para claims de identidade
- Executa atestação de plataformas (Steam, Xbox, Epic, etc.)
- Armazena metadados de verificação com score de confiança
- Fornece uma API de validação de claims para outros serviços

### Por que isso importa

- **Camada de confiança**: os usuários precisam provar "Esta é a minha conta Steam" sem revelar dados sensíveis
- **Antifalsificação de identidade**: provas ZK previnem contas falsas e bots
- **Privacidade primeiro**: prove afirmações sem revelar as informações subjacentes
- **Parcerias com plataformas**: plataformas de gaming precisam de verificação para integrar claims do Idiomark

---

## 2. Arquitetura do sistema

### Diagrama de componentes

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

## 3. Componentes principais

### 3.1 Motor de provas ZK

**Propósito:** gerar provas de conhecimento zero sem revelar os dados subjacentes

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

**Decisões-chave:**
| Decisão | Opção | Justificativa |
|-----------|---------|----------|
| **Tipo de circuito ZK** | Groth16 | Comprovado, battle-tested, geração de provas eficiente |
| **Backend de provas** | Manter separado inicialmente | Pode usar um serviço de provas depois |
| **Trusted setup** | Usar serviço de ceremony inicialmente | Migrar para self-proving ao longo do tempo |

### 3.2 Armazenamento de claims

**Propósito:** armazenar e recuperar claims de identidade com metadados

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

**Opções de armazenamento:**
- PostgreSQL (produção) — consultas relacionais, transações ACID
- Redis (camada de cache) — dados quentes, estado de sessão
- S3 (blob storage) — arquivos de provas grandes

### 3.3 Attestation de plataformas

**Propósito:** verificar claims de identidade contra as APIs oficiais das plataformas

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

**Prioridade de implementação:**
1. **Steam** — OAuth + Web API (a mais bem documentada)
2. **Xbox** — OAuth + Xbox Live API
3. **Epic Games** — OAuth (400 milhões de usuários como alavanca!)
4. **PlayStation** — APIs da comunidade + rastreamento de troféus

---

## 4. Especificação da API

### 4.1 Endpoints REST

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

### 4.2 Modelos de dados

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

## 5. Roadmap de implementação

### Semanas 1-2: Fundação

| Tarefa | Status | Entregável |
|-------|--------|------------|
| **Motor de provas ZK** | ⏳ TODO | Circuitos de geração de provas, integração Groth16 |
| **API de armazenamento de claims** | ⏳ TODO | Operações CRUD, camada de cache |
| **Attestation de plataformas** | ⏳ TODO | Cliente OAuth da Steam, cliente Xbox |
| **Pacote de tipos core** | ⏳ TODO | Definir todas as interfaces |

**Semanas 3-4: Serviço MVP**

| Tarefa | Status | Entregável |
|-------|--------|------------|
| **Serviço de provas ZK** | 🔨 IN PROGRESS | Geração básica de provas, backend de armazenamento |
| **API de armazenamento de claims** | 🚧 TODO | Endpoints REST com PostgreSQL |
| **Attestation da Steam** | 🚧 TODO | Fluxo OAuth, importação de perfil |
| **Framework do servidor de API** | 🚧 TODO | Setup do Express, middleware |

**Semanas 5-6: Integração**

| Tarefa | Status | Entregável |
|-------|--------|------------|
| **Attestation do Xbox** | 🚧 TODO | Cliente OAuth |
| **Attestation da Epic Games** | 🚧 TODO | Cliente OAuth |
| **Suporte a PlayStation** | 🚧 TODO | Integração com APIs da comunidade |

**Semanas 7-8: Testes e lançamento**

| Tarefa | Status | Entregável |
|-------|--------|------------|
| **Auditoria de segurança** | ⏳ TODO | Revisão de terceiros |
| **Beta privado** | 🚧 TODO | 100 usuários, infraestrutura pronta |
| **Documentação** | ⏳ TODO | Docs da API, guias de integração |

---

## 6. Requisitos técnicos

### 6.1 Requisitos das provas ZK

| Requisito | Especificação |
|-------------|--------------|
| **Privacidade** | Provas de conhecimento zero — não revelam NADA sobre os dados subjacentes |
| **Solidez** | A prova deve ser criptograficamente segura e infalsificável |
| **Eficiência** | Geração da prova < 2 segundos por claim |
| **Recursão** | Suporte a verificação e atualização de provas |

### 6.2 Desempenho da API

| Métrica | Meta |
|---------|--------|
| **Latência** | < 100ms (p95) |
| **Vazão** | 1000+ verificações/segundo |
| **Uptime** | 99,9% |
| **Taxa de erro** | < 0,1% |

---

## 7. Considerações de segurança

### 7.1 Modelo de ameaças

| Ameaça | Mitigação |
|---------|--------------|
| **Falsificação de provas** | Parâmetros ZK previnem adulteração |
| **Claim stuffing** | Rate limits por usuário/plataforma |
| **Ataques de replay** | Nonce + timestamps nas provas |
| **Engenharia social** | Score de confiança gradual, exigência de evidências de suporte |

### 7.2 Conformidade

| Requisito | Implementação |
|-------------|--------------|
| **GDPR** | Consentimento do usuário, direito à exclusão, exportação de dados |
| **KYC** | Verificação de idade antes da attestation de plataforma |
| **SOC 2** | Auditoria de segurança anual, testes de penetração |

---

## 8. Critérios de sucesso

### 8.1 Funcionais

- [ ] Gerar prova ZK-SNARK válida para um claim de teste
- [ ] Armazenar claim com metadados de verificação
- [ ] Verificar identidade Steam via API
- [ ] Verificar identidade Xbox via API
- [ ] Concluir verificação da prova em até 2 segundos

### 8.2 Qualidade

- [ ] Todas as provas passam na validação criptográfica
- [ ] Scores de confiança de verificação são precisos (±5%)
- [ ] Attestations de plataforma correspondem aos resultados esperados
- [ ] Taxa de falsos positivos < 0,01%

---

**Próximos passos:**
1. Implementar o motor de provas ZK (usar snarkjs ou similar)
2. Construir a API de armazenamento de claims com PostgreSQL
3. Criar o cliente de attestation da Steam
4. Configurar o servidor Express com middleware

**Conclusão estimada:** semanas 6-7

---

*Preparado por: Claude (Anthropic)*
*Para: Idiomark Universal Identity Implementation*
*Status: READY FOR DEVELOPMENT*
