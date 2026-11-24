---
title: Universal Identity
sidebar_label: Universal Identity
description: ZK 証明、アクセス制御、トークンエコノミクスによるクロスプラットフォームアイデンティティオーケストレーション
---

# Universal Identity

`@idiomark/universal-identity` は、アイデンティティのライフサイクル全体 — クレーム、ZK 証明、アクセス制御、プライバシー設定、セッション管理、トークンエコノミクス — を単一のサービスに統合します。

## インストール

```bash
pnpm add @idiomark/universal-identity
```

## クイックスタート

```typescript
import { createService } from "@idiomark/universal-identity";

const identity = createService({
  storageUrl: "https://storage.idiomark.protocol",
  verificationUrl: "https://verify.idiomark.protocol",
  tokenContract: "0x...",
  zkCircuit: "identity-ownership-v1",
});

// クレームを追加
const claimId = await identity.addClaim({
  id: "claim-1",
  subject: "did:idiomark:user-id",
  issuer: "did:idiomark:issuer",
  data: { platform: "twitter", username: "@user" },
});

// プラットフォーム API に対して検証
const verification = await identity.verifyClaim("twitter", "@user");

// ZK 証明を生成
const proof = await identity.generateProof(claim);

// 一時的なアクセスを付与
const session = await identity.grantTemporaryAccess(
  "viewer-id",
  3600,
  "review",
);
```

## アイデンティティクレーム

### クレームの追加と管理

```typescript
// クレームを追加
const id = await identity.addClaim(claim);

// すべてのクレームを取得
const claims = identity.getClaims();

// 特定のプラットフォームのクレームを取得
const twitterClaims = identity.getClaimsByPlatform("twitter");

// フィルターで検索
const results = identity.searchClaims({
  platform: "github",
  verified: true,
  minConfidence: 0.8,
});

// クレームを取り消す
await identity.revokeClaim(claimId);
```

### クレームの検証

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

## ゼロ知識証明

### 証明の生成

```typescript
const proof = await identity.generateProof(claim);
// ZK-SNARK データを含む IdentityProof を返す
```

### 証明の検証

```typescript
const valid = await identity.verifyProof(proof);
```

### 証明回路の取得

```typescript
const circuit = identity.getProvingCircuit("ownership");
// クレームタイプに対応する回路パラメータを返す
```

## アクセス制御

### 一時的アクセス

期限付きのアクセストークンを付与します:

```typescript
const session = await identity.grantTemporaryAccess(
  "viewer-user-id",
  3600, // 秒単位の期間
  "Portfolio review", // 理由
);

// アクセスを取り消す
await identity.revokeTemporaryAccess(session.sessionId);
```

### アクセスポリシー

```typescript
await identity.setAccessControl({
  defaultVisibility: "private",
  allowedViewers: ["did:idiomark:trusted-user"],
  requireProof: true,
});

const policy = identity.getAccessControl();
```

## プライバシー設定

### デフォルトの公開範囲

```typescript
await identity.setDefaultVisibility("gaming", "public");
await identity.setDefaultVisibility("social", "private");

const privacy = identity.getPrivacySettings();
```

## トークンエコノミクス

### ステーキングステータス

```typescript
const staking = await identity.checkStakingStatus("user-id");
// {
//   staking_enabled: true,
//   staked_amount: 1000,
//   voting_power: 150
// }
```

### トークン設定

```typescript
const tokenomics = identity.getTokenEconomics();
```

## 関連

- [アイデンティティ](./identity.md) — 暗号プリミティブとクレームシステム
- [ZK Proof Engine](./zk-proof-engine.md) — 低レベルの ZK-SNARK 証明生成
- [チーム](./teams.md) — チームコラボレーションと RBAC
