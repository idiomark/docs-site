---
title: Moteur de preuves ZK
sidebar_label: Moteur de preuves ZK
description: Génération de preuves à divulgaison nulle à l'aide de ZK-SNARKs Groth16
---

# Moteur de preuves ZK

`@idiomark/zk-proof-engine` fournit la génération et la vérification de preuves à divulgaison nulle à l'aide de ZK-SNARKs Groth16. Prouvez des claims d'identité sans révéler de données privées.

## Installation

```bash
pnpm add @idiomark/zk-proof-engine
```

## Démarrage rapide

```typescript
import { createProofGenerator } from "@idiomark/zk-proof-engine";

const generator = createProofGenerator();

// Generate a proof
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

// Verify the proof
const valid = await generator.verifyProof(result.proof);
console.log(valid); // true
```

## Classes principales

### ZKProofGenerator

Classe principale pour générer et vérifier des preuves :

```typescript
import { ZKProofGenerator, MockProofStorage } from "@idiomark/zk-proof-engine";

const storage = new MockProofStorage();
const generator = new ZKProofGenerator(storage);

// Generate proof for identity claim
const result = await generator.generateProof(proofRequest);
// Returns: { proof, verified, confidence, method, gasUsed, timestamp }

// Verify proof structure
const isValid = await generator.verifyProof(proof);

// Check expiration, circuit validity, etc.

// Get proving circuit parameters
const circuit = generator.getProvingCircuit("ownership");

// Check service status
const status = await generator.getServiceStatus();
// { available: true, message: 'ZK Proof Engine service is operational' }

// Attest a claim with platform API
const attestation = await generator.attestClaim("claim-id", "twitter");
```

### CircuitManager

Gère les circuits de preuve Groth16 :

```typescript
// Internal to ZKProofGenerator
// Handles circuit deployment and caching per claim type
// Each claim type gets its own proving circuit
```

### MockProofStorage

Stockage de preuves en mémoire pour le développement :

```typescript
const storage = new MockProofStorage();

await storage.storeProof(proof);
const retrieved = await storage.getProof(proofId);
const claimProofs = await storage.getProofsByClaim(claimId);
await storage.revokeProof(proofId);
```

## Cycle de vie d'une preuve

1. **Requête** — Soumettre une `ProofRequest` avec le claim d'identité
2. **Circuit** — Le moteur sélectionne/déploie un circuit Groth16 pour le type de claim
3. **Génération** — La preuve ZK-SNARK est créée
4. **Stockage** — La preuve est persistée dans le stockage
5. **Vérification** — Les destinataires vérifient la structure et l'expiration de la preuve
6. **Attestation** — Attestation facultative via l'API de la plateforme pour une confiance accrue

## Propriétés d'une preuve

```typescript
interface ZKProof {
  proofId: string; // Unique proof identifier
  circuitType: string; // Proving circuit type
  proofValue: string; // Base64-encoded proof data
  createdAt: string; // ISO timestamp
  expiresAt: string; // Expiration (default: 30 days)
  verified: boolean; // Verification status
  confidence: number; // 0.0–1.0 confidence score
}
```

## Utilitaires

```typescript
import { hash, randomEntropy } from "@idiomark/zk-proof-engine";

// Cryptographic hash
const h = hash("input-data");

// Random entropy for proof variation
const entropy = randomEntropy();
```

## Gestion des erreurs

Le moteur utilise des codes d'erreur typés :

| Code                      | Description                            |
| ------------------------- | -------------------------------------- |
| `INVALID_CLAIM`           | Le claim d'identité est manquant ou mal formé |
| `CIRCUIT_NOT_DEPLOYED`    | Aucun circuit trouvé pour ce type de claim        |
| `PROOF_GENERATION_FAILED` | Échec de la génération de la preuve                |
| `VERIFICATION_FAILED`     | Échec de la vérification de la preuve              |

```typescript
import { errorCodes, ZKProofError } from "@idiomark/zk-proof-engine";

try {
  await generator.generateProof(request);
} catch (err) {
  if (err instanceof ZKProofError) {
    console.log(err.code); // e.g., errorCodes.INVALID_CLAIM
    console.log(err.message);
  }
}
```

## Voir aussi

- [Identité](./identity.md) — Système de claims et score de confiance
- [Identité universelle](./universal-identity.md) — Orchestration complète de l'identité
