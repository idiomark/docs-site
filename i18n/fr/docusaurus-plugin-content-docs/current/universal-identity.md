---
title: Identité universelle
sidebar_label: Identité universelle
description: Orchestration d'identité multi-plateformes avec preuves ZK, contrôle d'accès et économie de tokens
---

# Identité universelle

`@idiomark/universal-identity` orchestre l'intégralité du cycle de vie de l'identité — claims, preuves ZK, contrôle d'accès, paramètres de confidentialité, gestion des sessions et économie de tokens — au sein d'un service unique.

## Installation

```bash
pnpm add @idiomark/universal-identity
```

## Démarrage rapide

```typescript
import { createService } from "@idiomark/universal-identity";

const identity = createService({
  storageUrl: "https://storage.idiomark.protocol",
  verificationUrl: "https://verify.idiomark.protocol",
  tokenContract: "0x...",
  zkCircuit: "identity-ownership-v1",
});

// Add a claim
const claimId = await identity.addClaim({
  id: "claim-1",
  subject: "did:idiomark:user-id",
  issuer: "did:idiomark:issuer",
  data: { platform: "twitter", username: "@user" },
});

// Verify against platform API
const verification = await identity.verifyClaim("twitter", "@user");

// Generate ZK proof
const proof = await identity.generateProof(claim);

// Grant temporary access
const session = await identity.grantTemporaryAccess(
  "viewer-id",
  3600,
  "review",
);
```

## Claims d'identité

### Ajouter et gérer des claims

```typescript
// Add a claim
const id = await identity.addClaim(claim);

// Get all claims
const claims = identity.getClaims();

// Get claims for a platform
const twitterClaims = identity.getClaimsByPlatform("twitter");

// Search with filters
const results = identity.searchClaims({
  platform: "github",
  verified: true,
  minConfidence: 0.8,
});

// Revoke a claim
await identity.revokeClaim(claimId);
```

### Vérifier des claims

```typescript
const verification = await identity.verifyClaim("twitter", "@user");
// {
//   verified: true,
//   method: 'api_check',
//   verified_at: '2024-01-15T...',
//   confidence: 0.95,
//   verifier: 'idiomark-service'
// }
```

## Preuves à divulgaison nulle (Zero-Knowledge)

### Générer une preuve

```typescript
const proof = await identity.generateProof(claim);
// Returns IdentityProof with ZK-SNARK data
```

### Vérifier une preuve

```typescript
const valid = await identity.verifyProof(proof);
```

### Obtenir le circuit de preuve

```typescript
const circuit = identity.getProvingCircuit("ownership");
// Returns circuit parameters for the claim type
```

## Contrôle d'accès

### Accès temporaire

Accorde des tokens d'accès à durée limitée :

```typescript
const session = await identity.grantTemporaryAccess(
  "viewer-user-id",
  3600, // duration in seconds
  "Portfolio review", // reason
);

// Revoke access
await identity.revokeTemporaryAccess(session.sessionId);
```

### Politiques d'accès

```typescript
await identity.setAccessControl({
  defaultVisibility: "private",
  allowedViewers: ["did:idiomark:trusted-user"],
  requireProof: true,
});

const policy = identity.getAccessControl();
```

## Paramètres de confidentialité

### Visibilité par défaut

```typescript
await identity.setDefaultVisibility("gaming", "public");
await identity.setDefaultVisibility("social", "private");

const privacy = identity.getPrivacySettings();
```

## Économie de tokens

### Statut de staking

```typescript
const staking = await identity.checkStakingStatus("user-id");
// {
//   staking_enabled: true,
//   staked_amount: 1000,
//   voting_power: 150
// }
```

### Configuration des tokens

```typescript
const tokenomics = identity.getTokenEconomics();
```

## Voir aussi

- [Identité](./identity.md) — Primitives cryptographiques et système de claims
- [Moteur de preuves ZK](./zk-proof-engine.md) — Génération de preuves ZK-SNARK de bas niveau
- [Équipes](./teams.md) — Collaboration en équipe et RBAC
