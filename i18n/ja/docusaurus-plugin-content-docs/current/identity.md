---
title: Identity
sidebar_label: Identity
description: ゼロ知識証明によるプライバシー保護型のアイデンティティ検証（DID 対応）
---

# Identity

`@idiomark/identity` は、ゼロ知識証明、分散型識別子（DID）、クレームベースの信頼スコアリングシステムによる、プライバシーを保護するアイデンティティ検証を提供します。

## インストール

```bash
pnpm add @idiomark/identity
```

## クイックスタート

```typescript
import {
  generateKeyPair,
  generateDID,
  ClaimManager,
  IdentityVerifier,
} from "@idiomark/identity";

// アイデンティティ鍵を生成
const keys = await generateKeyPair({ type: "ed25519" });
const did = generateDID(keys.publicKey);
console.log(did); // did:idiomark:abc123...

// クレームを作成して発行
const manager = new ClaimManager(did, keys.privateKey, keys.publicKey);
const claim = await manager.issuePlatformOwnershipClaim("did:idiomark:user-id", {
  platform: "twitter",
  username: "@user",
  userId: "123456",
  profileUrl: "https://twitter.com/user",
});

// クレームを検証
const verifier = new IdentityVerifier();
const result = await verifier.verifyClaim(claim);
console.log(result.valid); // true
console.log(result.trustLevel); // 'high'

// 信頼スコアを計算
const score = verifier.calculateTrustScore("did:idiomark:user-id", [claim]);
console.log(`Trust: ${score.score}/100 (${score.level})`);
```

## クレームの種類

### プラットフォーム所有権

プラットフォームアカウントの所有を証明します:

```typescript
await manager.issuePlatformOwnershipClaim(subject, {
  platform: "twitter" | "github" | "discord" | "reddit" | "linkedin",
  username: "@user",
  userId: "123456",
  profileUrl: "https://...",
});
```

### プラットフォーム認証済み

プラットフォーム上での認証済みステータスを証明します:

```typescript
await manager.issuePlatformVerifiedClaim(subject, {
  platform: "twitter",
  badgeType: "blue",
  verifiedAt: new Date(),
});
```

### Idiomark の著者性

内容を明かすことなく Idiomark ファイルの著者性を証明します:

```typescript
await manager.issueIdiomarkAuthorshipClaim(subject, {
  idiomarkFileId: "file-uuid",
  authorshipSignature: "signature",
  contentHash: "sha256-hash",
  createdAt: new Date(),
});
```

## ゼロ知識証明

### 証明の生成

```typescript
import { generateProof } from "@idiomark/identity";

const proof = await generateProof({
  type: "ownership",
  publicInputs: { username: "@user" },
  privateInputs: { privateKey: "..." },
  verifier: "did:idiomark:verifier",
});
```

### 証明の検証

```typescript
import { verifyProof } from "@idiomark/identity";
const valid = await verifyProof(proof);
```

### 一括検証

```typescript
import { batchVerifyProofs, verifyProofChain } from "@idiomark/identity";

const results = await batchVerifyProofs(proofs);
const chainValid = await verifyProofChain(proofChain);
```

### 証明の種類

| 種類         | 説明                   |
| ------------ | ----------------------------- |
| `ownership`  | アカウントの所有を証明       |
| `timestamp`  | クレームのタイムスタンプを証明         |
| `authorship` | コンテンツの著者性を証明      |
| `membership` | グループの所属を証明        |
| `threshold`  | 値がしきい値を超えることを証明 |

## 信頼スコアリング

信頼スコアは重み付けされたコンポーネントから計算されます:

| コンポーネント             | 重み | ソース                        |
| --------------------- | ------ | ----------------------------- |
| プラットフォーム認証 | 30%    | 認証済みプラットフォームアカウント    |
| アイデンティティの年数          | 20%    | アイデンティティの存続期間 |
| クレーム数           | 20%    | 検証済みクレームの数     |
| 証明の強度        | 20%    | ZK 証明の品質          |
| ピア検証     | 10%    | 他者からの保証      |

### 信頼レベル

| スコア  | レベル      |
| ------ | ---------- |
| 90–100 | `verified` |
| 70–89  | `high`     |
| 40–69  | `medium`   |
| 20–39  | `low`      |
| 0–19   | `none`     |

## DID ドキュメント

W3C 互換の DID ドキュメントを作成します:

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

## 暗号操作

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

// 鍵の生成
const keys = await generateKeyPair({ type: "ed25519" });

// メッセージの署名と検証
const signature = await sign(message, keys.privateKey);
const valid = await verify(message, signature, keys.publicKey);

// Idiomark ファイルへの署名
const signedFile = await signIdiomarkFile(idiomarkFile, keys.privateKey);
const fileValid = await verifyIdiomarkFile(signedFile, keys.publicKey);
```

## API ルート

```typescript
import { identityRoutes } from "@idiomark/identity";

// お使いのフレームワークに登録
app.use("/api/v1/identity", identityRoutes);
```

## 関連ドキュメント

- [Universal Identity](./universal-identity.md) — クロスプラットフォームのアイデンティティオーケストレーション
- [ZK Proof Engine](./zk-proof-engine.md) — ZK-SNARK 証明の生成
- [アクセス制御](./access-control.md) — エンタープライズ API アクセス制御
