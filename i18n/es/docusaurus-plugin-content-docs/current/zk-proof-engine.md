---
title: Motor de pruebas ZK
sidebar_label: Motor de pruebas ZK
description: Generación de pruebas de conocimiento cero usando ZK-SNARKs Groth16
---

# Motor de pruebas ZK

`@idiomark/zk-proof-engine` proporciona generación y verificación de pruebas de conocimiento cero usando ZK-SNARKs Groth16. Demuestra claims de identidad sin revelar datos privados.

## Instalación

```bash
pnpm add @idiomark/zk-proof-engine
```

## Inicio rápido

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

## Clases principales

### ZKProofGenerator

Clase principal para generar y verificar pruebas:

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

Gestiona los circuitos de demostración Groth16:

```typescript
// Internal to ZKProofGenerator
// Handles circuit deployment and caching per claim type
// Each claim type gets its own proving circuit
```

### MockProofStorage

Almacenamiento de pruebas en memoria para desarrollo:

```typescript
const storage = new MockProofStorage();

await storage.storeProof(proof);
const retrieved = await storage.getProof(proofId);
const claimProofs = await storage.getProofsByClaim(claimId);
await storage.revokeProof(proofId);
```

## Ciclo de vida de una prueba

1. **Solicitud** — Se envía un `ProofRequest` con el claim de identidad
2. **Circuito** — El motor selecciona/despliega un circuito Groth16 para el tipo de claim
3. **Generación** — Se crea la prueba ZK-SNARK
4. **Almacenamiento** — La prueba se persiste en el almacenamiento
5. **Verificación** — Los destinatarios verifican la estructura y caducidad de la prueba
6. **Atestación** — Atestación opcional vía API de plataforma para mayor confianza

## Propiedades de una prueba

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

## Utilidades

```typescript
import { hash, randomEntropy } from "@idiomark/zk-proof-engine";

// Cryptographic hash
const h = hash("input-data");

// Random entropy for proof variation
const entropy = randomEntropy();
```

## Gestión de errores

El motor usa códigos de error tipados:

| Código                      | Descripción                            |
| ------------------------- | -------------------------------------- |
| `INVALID_CLAIM`           | El claim de identidad falta o está mal formado |
| `CIRCUIT_NOT_DEPLOYED`    | No hay circuito para el tipo de claim        |
| `PROOF_GENERATION_FAILED` | La generación de la prueba falló                |
| `VERIFICATION_FAILED`     | La verificación de la prueba falló              |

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

## Relacionados

- [Identidad](./identity.md) — Sistema de claims y scoring de confianza
- [Identidad universal](./universal-identity.md) — Orquestación completa de identidad
