---
title: ZK Proof Engine
sidebar_label: ZK Proof Engine
description: Geração de provas de conhecimento zero usando ZK-SNARKs Groth16
---

# ZK Proof Engine

O `@idiomark/zk-proof-engine` oferece geração e verificação de provas de conhecimento zero usando ZK-SNARKs Groth16. Prove claims de identidade sem revelar dados privados.

## Instalação

```bash
pnpm add @idiomark/zk-proof-engine
```

## Início rápido

```typescript
import { createProofGenerator } from "@idiomark/zk-proof-engine";

const generator = createProofGenerator();

// Gera uma prova
const result = await generator.generateProof({
  claim: {
    id: "claim-1",
    type: "ownership",
    platform: "twitter",
    subject: "did:idiomark:user",
  },
});

console.log(result.proof.proofId); // proof_abc123...
console.log(result.method); // 'zk_snark'
console.log(result.confidence); // 0.5

// Verifica a prova
const valid = await generator.verifyProof(result.proof);
console.log(valid); // true
```

## Classes principais

### ZKProofGenerator

Classe principal para gerar e verificar provas:

```typescript
import { ZKProofGenerator, MockProofStorage } from "@idiomark/zk-proof-engine";

const storage = new MockProofStorage();
const generator = new ZKProofGenerator(storage);

// Gera prova para uma claim de identidade
const result = await generator.generateProof(proofRequest);
// Retorna: { proof, verified, confidence, method, gasUsed, timestamp }

// Verifica a estrutura da prova
const isValid = await generator.verifyProof(proof);

// Verifica expiração, validade do circuito, etc.

// Obtém os parâmetros do circuito de prova
const circuit = generator.getProvingCircuit("ownership");

// Verifica o status do serviço
const status = await generator.getServiceStatus();
// { available: true, message: 'ZK Proof Engine service is operational' }

// Atesta uma claim via API da plataforma
const attestation = await generator.attestClaim("claim-id", "twitter");
```

### CircuitManager

Gerencia os circuitos de prova Groth16:

```typescript
// Interno ao ZKProofGenerator
// Cuida do deployment e do cache de circuitos por tipo de claim
// Cada tipo de claim recebe seu próprio circuito de prova
```

### MockProofStorage

Armazenamento de provas em memória para desenvolvimento:

```typescript
const storage = new MockProofStorage();

await storage.storeProof(proof);
const retrieved = await storage.getProof(proofId);
const claimProofs = await storage.getProofsByClaim(claimId);
await storage.revokeProof(proofId);
```

## Ciclo de vida da prova

1. **Request** — Envia um `ProofRequest` com a claim de identidade
2. **Circuit** — O motor seleciona/deploya o circuito Groth16 para o tipo de claim
3. **Generate** — A prova ZK-SNARK é criada
4. **Store** — A prova é persistida no armazenamento
5. **Verify** — Os destinatários verificam a estrutura e a expiração da prova
6. **Attest** — Attestation opcional via API da plataforma para maior confiança

## Propriedades da prova

```typescript
interface ZKProof {
  proofId: string; // Identificador único da prova
  circuitType: string; // Tipo do circuito de prova
  proofValue: string; // Dados da prova codificados em Base64
  createdAt: string; // Timestamp ISO
  expiresAt: string; // Expiração (padrão: 30 dias)
  verified: boolean; // Status da verificação
  confidence: number; // Pontuação de confiança 0.0–1.0
}
```

## Utilitários

```typescript
import { hash, randomEntropy } from "@idiomark/zk-proof-engine";

// Hash criptográfico
const h = hash("input-data");

// Entropia aleatória para variação de provas
const entropy = randomEntropy();
```

## Tratamento de erros

O motor usa códigos de erro tipados:

| Código                      | Descrição                            |
| ------------------------- | -------------------------------------- |
| `INVALID_CLAIM`           | A claim de identidade está ausente ou malformada |
| `CIRCUIT_NOT_DEPLOYED`    | Nenhum circuito encontrado para o tipo de claim        |
| `PROOF_GENERATION_FAILED` | Falha na geração da prova                |
| `VERIFICATION_FAILED`     | Falha na verificação da prova              |

```typescript
import { errorCodes, ZKProofError } from "@idiomark/zk-proof-engine";

try {
  await generator.generateProof(request);
} catch (err) {
  if (err instanceof ZKProofError) {
    console.log(err.code); // ex.: errorCodes.INVALID_CLAIM
    console.log(err.message);
  }
}
```

## Relacionados

- [Identity](./identity.md) — Sistema de claims e pontuação de confiança
- [Universal Identity](./universal-identity.md) — Orquestração completa da identidade
