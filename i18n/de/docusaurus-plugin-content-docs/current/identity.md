---
title: Identity
sidebar_label: Identity
description: Zero-Knowledge-Proof-basierte Identitätsverifizierung mit DID-Unterstützung
---

# Identity

`@idiomark/identity` bietet datenschutzwahrende Identitätsverifizierung mittels Zero-Knowledge-Proofs, dezentraler Identifikatoren (DID) und einem claims-basierten Trust-Scoring-System.

## Installation

```bash
pnpm add @idiomark/identity
```

## Schnellstart

```typescript
import {
  generateKeyPair,
  generateDID,
  ClaimManager,
  IdentityVerifier,
} from "@idiomark/identity";

// Generate identity keys
const keys = await generateKeyPair({ type: "ed25519" });
const did = generateDID(keys.publicKey);
console.log(did); // did:idiomark:abc123...

// Create and issue a claim
const manager = new ClaimManager(did, keys.privateKey, keys.publicKey);
const claim = await manager.issuePlatformOwnershipClaim("did:idiomark:user-id", {
  platform: "twitter",
  username: "@user",
  userId: "123456",
  profileUrl: "https://twitter.com/user",
});

// Verify the claim
const verifier = new IdentityVerifier();
const result = await verifier.verifyClaim(claim);
console.log(result.valid); // true
console.log(result.trustLevel); // 'high'

// Calculate trust score
const score = verifier.calculateTrustScore("did:idiomark:user-id", [claim]);
console.log(`Trust: ${score.score}/100 (${score.level})`);
```

## Claim-Typen

### Plattform-Besitz

Weist den Besitz eines Plattformkontos nach:

```typescript
await manager.issuePlatformOwnershipClaim(subject, {
  platform: "twitter" | "github" | "discord" | "reddit" | "linkedin",
  username: "@user",
  userId: "123456",
  profileUrl: "https://...",
});
```

### Plattform-verifiziert

Weist einen verifizierten Status auf einer Plattform nach:

```typescript
await manager.issuePlatformVerifiedClaim(subject, {
  platform: "twitter",
  badgeType: "blue",
  verifiedAt: new Date(),
});
```

### Idiomark-Autorschaft

Weist die Autorschaft einer Idiomark-Datei nach, ohne den Inhalt offenzulegen:

```typescript
await manager.issueIdiomarkAuthorshipClaim(subject, {
  idiomarkFileId: "file-uuid",
  authorshipSignature: "signature",
  contentHash: "sha256-hash",
  createdAt: new Date(),
});
```

## Zero-Knowledge-Proofs

### Proof generieren

```typescript
import { generateProof } from "@idiomark/identity";

const proof = await generateProof({
  type: "ownership",
  publicInputs: { username: "@user" },
  privateInputs: { privateKey: "..." },
  verifier: "did:idiomark:verifier",
});
```

### Proof verifizieren

```typescript
import { verifyProof } from "@idiomark/identity";
const valid = await verifyProof(proof);
```

### Batch-Verifizierung

```typescript
import { batchVerifyProofs, verifyProofChain } from "@idiomark/identity";

const results = await batchVerifyProofs(proofs);
const chainValid = await verifyProofChain(proofChain);
```

### Proof-Typen

| Typ         | Beschreibung                   |
| ------------ | ----------------------------- |
| `ownership`  | Kontobesitz nachweisen       |
| `timestamp`  | Claim-Zeitstempel nachweisen         |
| `authorship` | Inhaltsautorschaft nachweisen      |
| `membership` | Gruppenmitgliedschaft nachweisen        |
| `threshold`  | Nachweisen, dass ein Wert einen Schwellwert überschreitet |

## Trust Scoring

Trust-Scores werden aus gewichteten Komponenten berechnet:

| Komponente             | Gewicht | Quelle                        |
| --------------------- | ------ | ----------------------------- |
| Plattform-Verifizierung | 30 %    | Verifizierte Plattformkonten    |
| Identitätsalter          | 20 %    | Wie lange die Identität existiert |
| Claim-Anzahl           | 20 %    | Anzahl verifizierter Claims     |
| Proof-Stärke        | 20 %    | Qualität der ZK-Proofs          |
| Peer-Verifizierung     | 10 %    | Empfehlungen von anderen      |

### Trust-Level

| Score  | Level      |
| ------ | ---------- |
| 90–100 | `verified` |
| 70–89  | `high`     |
| 40–69  | `medium`   |
| 20–39  | `low`      |
| 0–19   | `none`     |

## DID-Dokumente

W3C-kompatible DID-Dokumente erstellen:

```typescript
import { createDIDDocument } from "@idiomark/identity";

const didDocument = createDIDDocument(keyPair);
// {
//   id: 'did:idiomark:abc123...',
//   verificationMethod: [...],
//   authentication: ['did:idiomark:abc123...#keys-abc'],
//   assertionMethod: ['did:idiomark:abc123...#keys-abc'],
//   service: [{
//     type: 'IdiomarkIdentityService',
//     serviceEndpoint: 'https://api.idiomark.org/identity/abc'
//   }]
// }
```

## Kryptografische Operationen

```typescript
import {
  generateKeyPair,
  sign,
  verify,
  signIdiomarkFile,
  verifyIdiomarkFile,
  hashMessage,
  generateNonce,
  deriveSharedSecret,
} from "@idiomark/identity";

// Key generation
const keys = await generateKeyPair({ type: "ed25519" });

// Sign and verify messages
const signature = await sign(message, keys.privateKey);
const valid = await verify(message, signature, keys.publicKey);

// Sign Idiomark files
const signedFile = await signIdiomarkFile(idiomarkFile, keys.privateKey);
const fileValid = await verifyIdiomarkFile(signedFile, keys.publicKey);
```

## API-Routen

```typescript
import { identityRoutes } from "@idiomark/identity";

// Register with your framework
app.use("/api/v1/identity", identityRoutes);
```

## Verwandt

- [Universal Identity](./universal-identity.md) — Plattformübergreifende Identitätsorchestrierung
- [ZK Proof Engine](./zk-proof-engine.md) — ZK-SNARK-Proof-Generierung
- [Access Control](./access-control.md) — Enterprise-API-Zugriffskontrolle
