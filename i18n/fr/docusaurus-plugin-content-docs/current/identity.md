---
title: Identity
sidebar_label: Identity
description: Vérification d'identité par preuves à divulgation nulle avec support DID
---

# Identity

`@idiomark/identity` fournit une vérification d'identité préservant la confidentialité grâce aux preuves à divulgation nulle, aux identifiants décentralisés (DID) et à un système de scoring de confiance basé sur des claims.

## Installation

```bash
pnpm add @idiomark/identity
```

## Démarrage rapide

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

## Types de claims

### Platform Ownership

Prouve la possession d'un compte de plateforme :

```typescript
await manager.issuePlatformOwnershipClaim(subject, {
  platform: "twitter" | "github" | "discord" | "reddit" | "linkedin",
  username: "@user",
  userId: "123456",
  profileUrl: "https://...",
});
```

### Platform Verified

Prouve un statut vérifié sur une plateforme :

```typescript
await manager.issuePlatformVerifiedClaim(subject, {
  platform: "twitter",
  badgeType: "blue",
  verifiedAt: new Date(),
});
```

### Idiomark Authorship

Prouve la paternité d'un fichier Idiomark sans révéler le contenu :

```typescript
await manager.issueIdiomarkAuthorshipClaim(subject, {
  idiomarkFileId: "file-uuid",
  authorshipSignature: "signature",
  contentHash: "sha256-hash",
  createdAt: new Date(),
});
```

## Preuves à divulgation nulle

### Générer une preuve

```typescript
import { generateProof } from "@idiomark/identity";

const proof = await generateProof({
  type: "ownership",
  publicInputs: { username: "@user" },
  privateInputs: { privateKey: "..." },
  verifier: "did:idiomark:verifier",
});
```

### Vérifier une preuve

```typescript
import { verifyProof } from "@idiomark/identity";
const valid = await verifyProof(proof);
```

### Vérification par lots

```typescript
import { batchVerifyProofs, verifyProofChain } from "@idiomark/identity";

const results = await batchVerifyProofs(proofs);
const chainValid = await verifyProofChain(proofChain);
```

### Types de preuves

| Type         | Description                   |
| ------------ | ----------------------------- |
| `ownership`  | Prouver la possession d'un compte |
| `timestamp`  | Prouver l'horodatage d'un claim |
| `authorship` | Prouver la paternité d'un contenu |
| `membership` | Prouver l'appartenance à un groupe |
| `threshold`  | Prouver qu'une valeur dépasse un seuil |

## Scoring de confiance

Les scores de confiance sont calculés à partir de composants pondérés :

| Composant             | Poids | Source                        |
| --------------------- | ------ | ----------------------------- |
| Platform Verification | 30 %    | Comptes de plateforme vérifiés |
| Identity Age | 20 %    | Ancienneté de l'identité |
| Claim Count | 20 %    | Nombre de claims vérifiés |
| Proof Strength | 20 %    | Qualité des preuves ZK |
| Peer Verification | 10 %    | Endossements par des tiers |

### Niveaux de confiance

| Score  | Niveau      |
| ------ | ---------- |
| 90–100 | `verified` |
| 70–89  | `high`     |
| 40–69  | `medium`   |
| 20–39  | `low`      |
| 0–19   | `none`     |

## Documents DID

Créez des documents DID compatibles W3C :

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

## Opérations cryptographiques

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

## Routes API

```typescript
import { identityRoutes } from "@idiomark/identity";

// Register with your framework
app.use("/api/v1/identity", identityRoutes);
```

## En rapport

- [Universal Identity](./universal-identity.md) — Orchestration d'identité multi-plateformes
- [ZK Proof Engine](./zk-proof-engine.md) — Génération de preuves ZK-SNARK
- [Access Control](./access-control.md) — Contrôle d'accès API d'entreprise
