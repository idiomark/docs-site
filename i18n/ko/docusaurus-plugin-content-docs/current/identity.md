---
title: Identity
sidebar_label: Identity
description: DID 지원이 포함된 영지식 증명 기반 신원 검증
---

# Identity

`@idiomark/identity`는 영지식 증명(zero-knowledge proof), 탈중앙화 식별자(DID), 클레임 기반 신뢰 점수 시스템을 사용하는 프라이버시 보호 신원 검증을 제공합니다.

## 설치

```bash
pnpm add @idiomark/identity
```

## 빠른 시작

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

## 클레임 유형

### 플랫폼 소유권

플랫폼 계정의 소유권을 증명합니다:

```typescript
await manager.issuePlatformOwnershipClaim(subject, {
  platform: "twitter" | "github" | "discord" | "reddit" | "linkedin",
  username: "@user",
  userId: "123456",
  profileUrl: "https://...",
});
```

### 플랫폼 인증됨(Verified)

플랫폼에서의 인증 상태를 증명합니다:

```typescript
await manager.issuePlatformVerifiedClaim(subject, {
  platform: "twitter",
  badgeType: "blue",
  verifiedAt: new Date(),
});
```

### Idiomark 저작권

콘텐츠를 노출하지 않고 Idiomark 파일의 저작을 증명합니다:

```typescript
await manager.issueIdiomarkAuthorshipClaim(subject, {
  idiomarkFileId: "file-uuid",
  authorshipSignature: "signature",
  contentHash: "sha256-hash",
  createdAt: new Date(),
});
```

## 영지식 증명

### 증명 생성

```typescript
import { generateProof } from "@idiomark/identity";

const proof = await generateProof({
  type: "ownership",
  publicInputs: { username: "@user" },
  privateInputs: { privateKey: "..." },
  verifier: "did:idiomark:verifier",
});
```

### 증명 검증

```typescript
import { verifyProof } from "@idiomark/identity";
const valid = await verifyProof(proof);
```

### 일괄 검증

```typescript
import { batchVerifyProofs, verifyProofChain } from "@idiomark/identity";

const results = await batchVerifyProofs(proofs);
const chainValid = await verifyProofChain(proofChain);
```

### 증명 유형

| 유형         | 설명                   |
| ------------ | ----------------------------- |
| `ownership`  | 계정 소유권 증명       |
| `timestamp`  | 클레임 타임스탬프 증명         |
| `authorship` | 콘텐츠 저작 증명      |
| `membership` | 그룹 멤버십 증명        |
| `threshold`  | 값이 임계값을 넘음을 증명 |

## 신뢰 점수

신뢰 점수는 가중치가 적용된 구성 요소로 계산됩니다:

| 구성 요소             | 가중치 | 출처                        |
| --------------------- | ------ | ----------------------------- |
| 플랫폼 검증 | 30%    | 검증된 플랫폼 계정    |
| 신원 나이          | 20%    | 신원이 존재한 기간 |
| 클레임 수           | 20%    | 검증된 클레임 수     |
| 증명 강도        | 20%    | ZK 증명의 품질          |
| 피어 검증     | 10%    | 타인의 보증      |

### 신뢰 수준

| 점수  | 수준      |
| ------ | ---------- |
| 90–100 | `verified` |
| 70–89  | `high`     |
| 40–69  | `medium`   |
| 20–39  | `low`      |
| 0–19   | `none`     |

## DID 문서

W3C 호환 DID 문서를 만듭니다:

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

## 암호학적 연산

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

## API 라우트

```typescript
import { identityRoutes } from "@idiomark/identity";

// Register with your framework
app.use("/api/v1/identity", identityRoutes);
```

## 관련 문서

- [Universal Identity](./universal-identity.md) — 크로스 플랫폼 신원 오케스트레이션
- [ZK Proof Engine](./zk-proof-engine.md) — ZK-SNARK 증명 생성
- [Access Control](./access-control.md) — 엔터프라이즈 API 접근 제어
