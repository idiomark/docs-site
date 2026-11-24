---
title: Identidad universal
sidebar_label: Identidad universal
description: Orquestación de identidad multiplataforma con pruebas ZK, control de acceso y economía de tokens
---

# Identidad universal

`@idiomark/universal-identity` orquesta el ciclo de vida completo de la identidad — claims, pruebas ZK, control de acceso, ajustes de privacidad, gestión de sesiones y economía de tokens — en un único servicio.

## Instalación

```bash
pnpm add @idiomark/universal-identity
```

## Inicio rápido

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

## Claims de identidad

### Añadir y gestionar claims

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

### Verificar claims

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

## Pruebas de conocimiento cero

### Generar prueba

```typescript
const proof = await identity.generateProof(claim);
// Returns IdentityProof with ZK-SNARK data
```

### Verificar prueba

```typescript
const valid = await identity.verifyProof(proof);
```

### Obtener el circuito de demostración

```typescript
const circuit = identity.getProvingCircuit("ownership");
// Returns circuit parameters for the claim type
```

## Control de acceso

### Acceso temporal

Concede tokens de acceso con límite de tiempo:

```typescript
const session = await identity.grantTemporaryAccess(
  "viewer-user-id",
  3600, // duration in seconds
  "Portfolio review", // reason
);

// Revoke access
await identity.revokeTemporaryAccess(session.sessionId);
```

### Políticas de acceso

```typescript
await identity.setAccessControl({
  defaultVisibility: "private",
  allowedViewers: ["did:idiomark:trusted-user"],
  requireProof: true,
});

const policy = identity.getAccessControl();
```

## Ajustes de privacidad

### Visibilidad por defecto

```typescript
await identity.setDefaultVisibility("gaming", "public");
await identity.setDefaultVisibility("social", "private");

const privacy = identity.getPrivacySettings();
```

## Economía de tokens

### Estado de staking

```typescript
const staking = await identity.checkStakingStatus("user-id");
// {
//   staking_enabled: true,
//   staked_amount: 1000,
//   voting_power: 150
// }
```

### Configuración del token

```typescript
const tokenomics = identity.getTokenEconomics();
```

## Relacionados

- [Identidad](./identity.md) — Primitivas criptográficas y sistema de claims
- [Motor de pruebas ZK](./zk-proof-engine.md) — Generación de pruebas ZK-SNARK de bajo nivel
- [Equipos](./teams.md) — Colaboración en equipo y RBAC
