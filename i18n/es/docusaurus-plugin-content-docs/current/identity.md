---
title: Identidad
sidebar_label: Identidad
description: Verificación de identidad basada en pruebas de conocimiento cero con soporte DID
---

# Identidad

`@idiomark/identity` proporciona verificación de identidad que preserva la privacidad mediante pruebas de conocimiento cero, identificadores descentralizados (DID) y un sistema de puntuación de confianza basado en claims.

## Instalación

```bash
pnpm add @idiomark/identity
```

## Inicio rápido

```typescript
import {
  generateKeyPair,
  generateDID,
  ClaimManager,
  IdentityVerifier,
} from "@idiomark/identity";

// Generar claves de identidad
const keys = await generateKeyPair({ type: "ed25519" });
const did = generateDID(keys.publicKey);
console.log(did); // did:idiomark:abc123...

// Crear y emitir un claim
const manager = new ClaimManager(did, keys.privateKey, keys.publicKey);
const claim = await manager.issuePlatformOwnershipClaim("did:idiomark:user-id", {
  platform: "twitter",
  username: "@user",
  userId: "123456",
  profileUrl: "https://twitter.com/user",
});

// Verificar el claim
const verifier = new IdentityVerifier();
const result = await verifier.verifyClaim(claim);
console.log(result.valid); // true
console.log(result.trustLevel); // 'high'

// Calcular la puntuación de confianza
const score = verifier.calculateTrustScore("did:idiomark:user-id", [claim]);
console.log(`Trust: ${score.score}/100 (${score.level})`);
```

## Tipos de claim

### Propiedad de plataforma

Demuestra la propiedad de una cuenta de plataforma:

```typescript
await manager.issuePlatformOwnershipClaim(subject, {
  platform: "twitter" | "github" | "discord" | "reddit" | "linkedin",
  username: "@user",
  userId: "123456",
  profileUrl: "https://...",
});
```

### Plataforma verificada

Demuestra el estado verificado en una plataforma:

```typescript
await manager.issuePlatformVerifiedClaim(subject, {
  platform: "twitter",
  badgeType: "blue",
  verifiedAt: new Date(),
});
```

### Autoría de Idiomark

Demuestra la autoría de un archivo Idiomark sin revelar su contenido:

```typescript
await manager.issueIdiomarkAuthorshipClaim(subject, {
  idiomarkFileId: "file-uuid",
  authorshipSignature: "signature",
  contentHash: "sha256-hash",
  createdAt: new Date(),
});
```

## Pruebas de conocimiento cero

### Generar prueba

```typescript
import { generateProof } from "@idiomark/identity";

const proof = await generateProof({
  type: "ownership",
  publicInputs: { username: "@user" },
  privateInputs: { privateKey: "..." },
  verifier: "did:idiomark:verifier",
});
```

### Verificar prueba

```typescript
import { verifyProof } from "@idiomark/identity";
const valid = await verifyProof(proof);
```

### Verificación por lotes

```typescript
import { batchVerifyProofs, verifyProofChain } from "@idiomark/identity";

const results = await batchVerifyProofs(proofs);
const chainValid = await verifyProofChain(proofChain);
```

### Tipos de prueba

| Tipo         | Descripción                                       |
| ------------ | ------------------------------------------------- |
| `ownership`  | Demuestra la propiedad de una cuenta              |
| `timestamp`  | Demuestra la marca de tiempo de un claim          |
| `authorship` | Demuestra la autoría de un contenido              |
| `membership` | Demuestra la pertenencia a un grupo               |
| `threshold`  | Demuestra que un valor supera un umbral           |

## Puntuación de confianza

Las puntuaciones de confianza se calculan a partir de componentes ponderados:

| Componente                     | Peso   | Fuente                                        |
| ------------------------------ | ------ | --------------------------------------------- |
| Verificación de plataforma     | 30%    | Cuentas de plataforma verificadas             |
| Antigüedad de la identidad     | 20%    | Cuánto tiempo lleva existiendo la identidad   |
| Número de claims               | 20%    | Cantidad de claims verificados                |
| Fortaleza de las pruebas       | 20%    | Calidad de las pruebas ZK                     |
| Verificación por pares         | 10%    | Endorsements de otros                         |

### Niveles de confianza

| Puntuación | Nivel       |
| ------ | ---------- |
| 90–100 | `verified` |
| 70–89  | `high`     |
| 40–69  | `medium`   |
| 20–39  | `low`      |
| 0–19   | `none`     |

## Documentos DID

Crea documentos DID compatibles con W3C:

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

## Operaciones criptográficas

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

// Generación de claves
const keys = await generateKeyPair({ type: "ed25519" });

// Firmar y verificar mensajes
const signature = await sign(message, keys.privateKey);
const valid = await verify(message, signature, keys.publicKey);

// Firmar archivos Idiomark
const signedFile = await signIdiomarkFile(idiomarkFile, keys.privateKey);
const fileValid = await verifyIdiomarkFile(signedFile, keys.publicKey);
```

## Rutas de la API

```typescript
import { identityRoutes } from "@idiomark/identity";

// Registrarlas en tu framework
app.use("/api/v1/identity", identityRoutes);
```

## Relacionados

- [Identidad universal](./universal-identity.md) — Orquestación de identidad multiplataforma
- [Motor de pruebas ZK](./zk-proof-engine.md) — Generación de pruebas ZK-SNARK
- [Control de acceso](./access-control.md) — Control de acceso empresarial de la API
