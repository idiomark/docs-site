---
title: Universal Identity
sidebar_label: Universal Identity
description: Plattformübergreifende Identitäts-Orchestrierung mit ZK-Beweisen, Zugriffskontrolle und Token-Ökonomie
---

# Universal Identity

`@idiomark/universal-identity` orchestriert den gesamten Identitätslebenszyklus — Claims, ZK-Beweise, Zugriffskontrolle, Privatsphäre-Einstellungen, Session-Management und Token-Ökonomie — in einem einzigen Dienst.

## Installation

```bash
pnpm add @idiomark/universal-identity
```

## Schnellstart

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

## Identitäts-Claims

### Claims hinzufügen und verwalten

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

### Claims verifizieren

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

## Zero-Knowledge-Beweise

### Beweis generieren

```typescript
const proof = await identity.generateProof(claim);
// Returns IdentityProof with ZK-SNARK data
```

### Beweis verifizieren

```typescript
const valid = await identity.verifyProof(proof);
```

### Beweis-Schaltkreis abrufen

```typescript
const circuit = identity.getProvingCircuit("ownership");
// Returns circuit parameters for the claim type
```

## Zugriffskontrolle

### Temporärer Zugriff

Zeitlich begrenzte Zugriffstoken gewähren:

```typescript
const session = await identity.grantTemporaryAccess(
  "viewer-user-id",
  3600, // duration in seconds
  "Portfolio review", // reason
);

// Revoke access
await identity.revokeTemporaryAccess(session.sessionId);
```

### Zugriffsrichtlinien

```typescript
await identity.setAccessControl({
  defaultVisibility: "private",
  allowedViewers: ["did:idiomark:trusted-user"],
  requireProof: true,
});

const policy = identity.getAccessControl();
```

## Privatsphäre-Einstellungen

### Standardsichtbarkeit

```typescript
await identity.setDefaultVisibility("gaming", "public");
await identity.setDefaultVisibility("social", "private");

const privacy = identity.getPrivacySettings();
```

## Token-Ökonomie

### Staking-Status

```typescript
const staking = await identity.checkStakingStatus("user-id");
// {
//   staking_enabled: true,
//   staked_amount: 1000,
//   voting_power: 150
// }
```

### Token-Konfiguration

```typescript
const tokenomics = identity.getTokenEconomics();
```

## Verwandtes

- [Identity](./identity.md) — Kryptografische Primitive und Claim-System
- [ZK Proof Engine](./zk-proof-engine.md) — ZK-SNARK-Beweisgenerierung auf niedriger Ebene
- [Teams](./teams.md) — Team-Kollaboration und RBAC
