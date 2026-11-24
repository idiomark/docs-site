---
title: ZK Proof Engine
sidebar_label: ZK Proof Engine
description: Zero-Knowledge-Beweisgenerierung mit Groth16 ZK-SNARKs
---

# ZK Proof Engine

`@idiomark/zk-proof-engine` ermöglicht die Generierung und Verifizierung von Zero-Knowledge-Beweisen mit Groth16 ZK-SNARKs. Weise Identitäts-Claims nach, ohne private Daten preiszugeben.

## Installation

```bash
pnpm add @idiomark/zk-proof-engine
```

## Schnellstart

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

## Kernklassen

### ZKProofGenerator

Hauptklasse zum Generieren und Verifizieren von Beweisen:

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

Verwaltet Groth16-Beweis-Schaltkreise:

```typescript
// Internal to ZKProofGenerator
// Handles circuit deployment and caching per claim type
// Each claim type gets its own proving circuit
```

### MockProofStorage

Speicher im Arbeitsspeicher für Beweise, gedacht für die Entwicklung:

```typescript
const storage = new MockProofStorage();

await storage.storeProof(proof);
const retrieved = await storage.getProof(proofId);
const claimProofs = await storage.getProofsByClaim(claimId);
await storage.revokeProof(proofId);
```

## Beweis-Lebenszyklus

1. **Request** — Einen `ProofRequest` mit Identitäts-Claim einreichen
2. **Circuit** — Die Engine wählt Groth16-Schaltkreis für den Claim-Typ aus bzw. setzt ihn ein
3. **Generate** — Der ZK-SNARK-Beweis wird erstellt
4. **Store** — Der Beweis wird im Storage persistiert
5. **Verify** — Empfänger prüfen Beweisstruktur und Ablaufdatum
6. **Attest** — Optionale Attestierung über die Plattform-API für höhere Konfidenz

## Beweis-Eigenschaften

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

## Hilfsfunktionen

```typescript
import { hash, randomEntropy } from "@idiomark/zk-proof-engine";

// Cryptographic hash
const h = hash("input-data");

// Random entropy for proof variation
const entropy = randomEntropy();
```

## Fehlerbehandlung

Die Engine verwendet typisierte Fehlercodes:

| Code                      | Beschreibung                            |
| ------------------------- | -------------------------------------- |
| `INVALID_CLAIM`           | Identitäts-Claim fehlt oder ist fehlerhaft |
| `CIRCUIT_NOT_DEPLOYED`    | Kein Schaltkreis für den Claim-Typ gefunden        |
| `PROOF_GENERATION_FAILED` | Beweisgenerierung fehlgeschlagen                |
| `VERIFICATION_FAILED`     | Beweisverifizierung fehlgeschlagen              |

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

## Verwandtes

- [Identity](./identity.md) — Claims-System und Trust-Scoring
- [Universal Identity](./universal-identity.md) — Vollständige Identitäts-Orchestrierung
