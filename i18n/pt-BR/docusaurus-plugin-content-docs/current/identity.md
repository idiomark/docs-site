---
title: Identity
sidebar_label: Identity
description: Verificação de identidade baseada em provas de conhecimento zero com suporte a DID
---

# Identity

O `@idiomark/identity` fornece verificação de identidade com preservação de privacidade usando provas de conhecimento zero, identificadores descentralizados (DID) e um sistema de score de confiança baseado em claims.

## Instalação

```bash
pnpm add @idiomark/identity
```

## Início rápido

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

## Tipos de claims

### Posse de plataforma

Prova a posse de uma conta em uma plataforma:

```typescript
await manager.issuePlatformOwnershipClaim(subject, {
  platform: "twitter" | "github" | "discord" | "reddit" | "linkedin",
  username: "@user",
  userId: "123456",
  profileUrl: "https://...",
});
```

### Plataforma verificada

Prova o status de verificado em uma plataforma:

```typescript
await manager.issuePlatformVerifiedClaim(subject, {
  platform: "twitter",
  badgeType: "blue",
  verifiedAt: new Date(),
});
```

### Autoria de Idiomark

Prova a autoria de um arquivo Idiomark sem revelar o conteúdo:

```typescript
await manager.issueIdiomarkAuthorshipClaim(subject, {
  idiomarkFileId: "file-uuid",
  authorshipSignature: "signature",
  contentHash: "sha256-hash",
  createdAt: new Date(),
});
```

## Provas de conhecimento zero

### Gerar prova

```typescript
import { generateProof } from "@idiomark/identity";

const proof = await generateProof({
  type: "ownership",
  publicInputs: { username: "@user" },
  privateInputs: { privateKey: "..." },
  verifier: "did:idiomark:verifier",
});
```

### Verificar prova

```typescript
import { verifyProof } from "@idiomark/identity";
const valid = await verifyProof(proof);
```

### Verificação em lote

```typescript
import { batchVerifyProofs, verifyProofChain } from "@idiomark/identity";

const results = await batchVerifyProofs(proofs);
const chainValid = await verifyProofChain(proofChain);
```

### Tipos de prova

| Tipo         | Descrição                       |
| ------------ | ----------------------------- |
| `ownership`  | Prova a posse da conta        |
| `timestamp`  | Prova o timestamp do claim    |
| `authorship` | Prova a autoria do conteúdo   |
| `membership` | Prova a participação em grupo |
| `threshold`  | Prova que um valor excede um limite |

## Score de confiança

Os scores de confiança são calculados a partir de componentes ponderados:

| Componente            | Peso   | Origem                        |
| --------------------- | ------ | ----------------------------- |
| Verificação de plataforma | 30% | Contas de plataforma verificadas |
| Idade da identidade   | 20%    | Há quanto tempo a identidade existe |
| Contagem de claims    | 20%    | Número de claims verificados  |
| Força das provas      | 20%    | Qualidade das provas ZK       |
| Verificação por pares | 10%    | Endossos de terceiros         |

### Níveis de confiança

| Score  | Nível      |
| ------ | ---------- |
| 90–100 | `verified` |
| 70–89  | `high`     |
| 40–69  | `medium`   |
| 20–39  | `low`      |
| 0–19   | `none`     |

## Documentos DID

Crie documentos DID compatíveis com o W3C:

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

## Operações criptográficas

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

## Rotas de API

```typescript
import { identityRoutes } from "@idiomark/identity";

// Register with your framework
app.use("/api/v1/identity", identityRoutes);
```

## Relacionados

- [Universal Identity](./universal-identity.md) — orquestração de identidade entre plataformas
- [ZK Proof Engine](./zk-proof-engine.md) — geração de provas ZK-SNARK
- [Access Control](./access-control.md) — controle de acesso empresarial da API
