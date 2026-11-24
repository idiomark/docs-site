---
title: Universal Identity
sidebar_label: Universal Identity
description: Orquestração de identidade multiplataforma com provas ZK, controle de acesso e economia de tokens
---

# Universal Identity

O `@idiomark/universal-identity` orquestra o ciclo de vida completo da identidade — claims, provas ZK, controle de acesso, configurações de privacidade, gerenciamento de sessões e economia de tokens — em um único serviço.

## Instalação

```bash
pnpm add @idiomark/universal-identity
```

## Início rápido

```typescript
import { createService } from "@idiomark/universal-identity";

const identity = createService({
  storageUrl: "https://storage.idiomark.protocol",
  verificationUrl: "https://verify.idiomark.protocol",
  tokenContract: "0x...",
  zkCircuit: "identity-ownership-v1",
});

// Adiciona uma claim
const claimId = await identity.addClaim({
  id: "claim-1",
  subject: "did:idiomark:user-id",
  issuer: "did:idiomark:issuer",
  data: { platform: "twitter", username: "@user" },
});

// Verifica contra a API da plataforma
const verification = await identity.verifyClaim("twitter", "@user");

// Gera uma prova ZK
const proof = await identity.generateProof(claim);

// Concede acesso temporário
const session = await identity.grantTemporaryAccess(
  "viewer-id",
  3600,
  "review",
);
```

## Claims de identidade

### Adicionar e gerenciar claims

```typescript
// Adiciona uma claim
const id = await identity.addClaim(claim);

// Obtém todas as claims
const claims = identity.getClaims();

// Obtém as claims de uma plataforma
const twitterClaims = identity.getClaimsByPlatform("twitter");

// Busca com filtros
const results = identity.searchClaims({
  platform: "github",
  verified: true,
  minConfidence: 0.8,
});

// Revoga uma claim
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

## Provas de conhecimento zero

### Gerar prova

```typescript
const proof = await identity.generateProof(claim);
// Retorna uma IdentityProof com dados ZK-SNARK
```

### Verificar prova

```typescript
const valid = await identity.verifyProof(proof);
```

### Obter circuito de prova

```typescript
const circuit = identity.getProvingCircuit("ownership");
// Retorna os parâmetros do circuito para o tipo de claim
```

## Controle de acesso

### Acesso temporário

Concede tokens de acesso com prazo limitado:

```typescript
const session = await identity.grantTemporaryAccess(
  "viewer-user-id",
  3600, // duração em segundos
  "Portfolio review", // motivo
);

// Revoga o acesso
await identity.revokeTemporaryAccess(session.sessionId);
```

### Políticas de acesso

```typescript
await identity.setAccessControl({
  defaultVisibility: "private",
  allowedViewers: ["did:idiomark:trusted-user"],
  requireProof: true,
});

const policy = identity.getAccessControl();
```

## Configurações de privacidade

### Visibilidade padrão

```typescript
await identity.setDefaultVisibility("gaming", "public");
await identity.setDefaultVisibility("social", "private");

const privacy = identity.getPrivacySettings();
```

## Economia de tokens

### Status de staking

```typescript
const staking = await identity.checkStakingStatus("user-id");
// {
//   staking_enabled: true,
//   staked_amount: 1000,
//   voting_power: 150
// }
```

### Configuração de tokens

```typescript
const tokenomics = identity.getTokenEconomics();
```

## Relacionados

- [Identity](./identity.md) — Primitivas criptográficas e sistema de claims
- [ZK Proof Engine](./zk-proof-engine.md) — Geração de provas ZK-SNARK de baixo nível
- [Teams](./teams.md) — Colaboração em equipe e RBAC
