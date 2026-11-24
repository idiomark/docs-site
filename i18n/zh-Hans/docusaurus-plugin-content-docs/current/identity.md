---
title: 身份验证
sidebar_label: Identity
description: 基于零知识证明的身份验证，支持 DID
---

# 身份验证

`@idiomark/identity` 使用零知识证明、去中心化标识符（DID）以及基于声明的信任评分系统，提供隐私保护的身份验证。

## 安装

```bash
pnpm add @idiomark/identity
```

## 快速入门

```typescript
import {
  generateKeyPair,
  generateDID,
  ClaimManager,
  IdentityVerifier,
} from "@idiomark/identity";

// 生成身份密钥
const keys = await generateKeyPair({ type: "ed25519" });
const did = generateDID(keys.publicKey);
console.log(did); // did:idiomark:abc123...

// 创建并签发声明
const manager = new ClaimManager(did, keys.privateKey, keys.publicKey);
const claim = await manager.issuePlatformOwnershipClaim("did:idiomark:user-id", {
  platform: "twitter",
  username: "@user",
  userId: "123456",
  profileUrl: "https://twitter.com/user",
});

// 验证声明
const verifier = new IdentityVerifier();
const result = await verifier.verifyClaim(claim);
console.log(result.valid); // true
console.log(result.trustLevel); // 'high'

// 计算信任分
const score = verifier.calculateTrustScore("did:idiomark:user-id", [claim]);
console.log(`Trust: ${score.score}/100 (${score.level})`);
```

## 声明类型

### 平台所有权

证明对某个平台账号的所有权：

```typescript
await manager.issuePlatformOwnershipClaim(subject, {
  platform: "twitter" | "github" | "discord" | "reddit" | "linkedin",
  username: "@user",
  userId: "123456",
  profileUrl: "https://...",
});
```

### 平台认证

证明在某平台上的认证状态：

```typescript
await manager.issuePlatformVerifiedClaim(subject, {
  platform: "twitter",
  badgeType: "blue",
  verifiedAt: new Date(),
});
```

### Idiomark 署名

在不透露内容的前提下证明某个 Idiomark 文件的作者身份：

```typescript
await manager.issueIdiomarkAuthorshipClaim(subject, {
  idiomarkFileId: "file-uuid",
  authorshipSignature: "signature",
  contentHash: "sha256-hash",
  createdAt: new Date(),
});
```

## 零知识证明

### 生成证明

```typescript
import { generateProof } from "@idiomark/identity";

const proof = await generateProof({
  type: "ownership",
  publicInputs: { username: "@user" },
  privateInputs: { privateKey: "..." },
  verifier: "did:idiomark:verifier",
});
```

### 验证证明

```typescript
import { verifyProof } from "@idiomark/identity";
const valid = await verifyProof(proof);
```

### 批量验证

```typescript
import { batchVerifyProofs, verifyProofChain } from "@idiomark/identity";

const results = await batchVerifyProofs(proofs);
const chainValid = await verifyProofChain(proofChain);
```

### 证明类型

| 类型         | 说明                     |
| ------------ | ------------------------ |
| `ownership`  | 证明账号所有权           |
| `timestamp`  | 证明声明时间戳           |
| `authorship` | 证明内容作者身份         |
| `membership` | 证明群组成员资格         |
| `threshold`  | 证明数值超过某个阈值     |

## 信任评分

信任分由加权组件计算得出：

| 组件         | 权重 | 来源               |
| ------------ | ---- | ------------------ |
| 平台验证     | 30%  | 已认证的平台账号   |
| 身份年龄     | 20%  | 身份存在时长       |
| 声明数量     | 20%  | 已验证声明的数量   |
| 证明强度     | 20%  | ZK 证明的质量      |
| 同侪验证     | 10%  | 来自他人的背书     |

### 信任级别

| 分数   | 级别       |
| ------ | ---------- |
| 90–100 | `verified` |
| 70–89  | `high`     |
| 40–69  | `medium`   |
| 20–39  | `low`      |
| 0–19   | `none`     |

## DID 文档

创建 W3C 兼容的 DID 文档：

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

## 加密操作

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

// 密钥生成
const keys = await generateKeyPair({ type: "ed25519" });

// 签名并验证消息
const signature = await sign(message, keys.privateKey);
const valid = await verify(message, signature, keys.publicKey);

// 签名 Idiomark 文件
const signedFile = await signIdiomarkFile(idiomarkFile, keys.privateKey);
const fileValid = await verifyIdiomarkFile(signedFile, keys.publicKey);
```

## API 路由

```typescript
import { identityRoutes } from "@idiomark/identity";

// 注册到你的框架
app.use("/api/v1/identity", identityRoutes);
```

## 相关文档

- [通用身份](./universal-identity.md) — 跨平台身份编排
- [ZK 证明引擎](./zk-proof-engine.md) — ZK-SNARK 证明生成
- [访问控制](./access-control.md) — 企业级 API 访问控制
