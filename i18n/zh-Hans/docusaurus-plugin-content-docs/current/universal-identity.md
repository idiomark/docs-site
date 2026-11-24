---
title: 统一身份
sidebar_label: Universal Identity
description: 结合 ZK 证明、访问控制与代币经济的跨平台身份编排
---

# 统一身份

`@idiomark/universal-identity` 将完整的身份生命周期 —— 声明（claim）、ZK 证明、访问控制、隐私设置、会话管理和代币经济 —— 编排为单一服务。

## 安装

```bash
pnpm add @idiomark/universal-identity
```

## 快速上手

```typescript
import { createService } from "@idiomark/universal-identity";

const identity = createService({
  storageUrl: "https://storage.idiomark.protocol",
  verificationUrl: "https://verify.idiomark.protocol",
  tokenContract: "0x...",
  zkCircuit: "identity-ownership-v1",
});

// 添加声明
const claimId = await identity.addClaim({
  id: "claim-1",
  subject: "did:idiomark:user-id",
  issuer: "did:idiomark:issuer",
  data: { platform: "twitter", username: "@user" },
});

// 对接平台 API 进行验证
const verification = await identity.verifyClaim("twitter", "@user");

// 生成 ZK 证明
const proof = await identity.generateProof(claim);

// 授予临时访问权限
const session = await identity.grantTemporaryAccess(
  "viewer-id",
  3600,
  "review",
);
```

## 身份声明

### 添加与管理声明

```typescript
// 添加声明
const id = await identity.addClaim(claim);

// 获取全部声明
const claims = identity.getClaims();

// 获取某个平台的声明
const twitterClaims = identity.getClaimsByPlatform("twitter");

// 按条件搜索
const results = identity.searchClaims({
  platform: "github",
  verified: true,
  minConfidence: 0.8,
});

// 吊销声明
await identity.revokeClaim(claimId);
```

### 验证声明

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

## 零知识证明

### 生成证明

```typescript
const proof = await identity.generateProof(claim);
// 返回携带 ZK-SNARK 数据的 IdentityProof
```

### 验证证明

```typescript
const valid = await identity.verifyProof(proof);
```

### 获取证明电路

```typescript
const circuit = identity.getProvingCircuit("ownership");
// 返回该声明类型对应的电路参数
```

## 访问控制

### 临时访问

授予限时访问令牌：

```typescript
const session = await identity.grantTemporaryAccess(
  "viewer-user-id",
  3600, // 时长（秒）
  "Portfolio review", // 原因
);

// 吊销访问权限
await identity.revokeTemporaryAccess(session.sessionId);
```

### 访问策略

```typescript
await identity.setAccessControl({
  defaultVisibility: "private",
  allowedViewers: ["did:idiomark:trusted-user"],
  requireProof: true,
});

const policy = identity.getAccessControl();
```

## 隐私设置

### 默认可见性

```typescript
await identity.setDefaultVisibility("gaming", "public");
await identity.setDefaultVisibility("social", "private");

const privacy = identity.getPrivacySettings();
```

## 代币经济

### 质押状态

```typescript
const staking = await identity.checkStakingStatus("user-id");
// {
//   staking_enabled: true,
//   staked_amount: 1000,
//   voting_power: 150
// }
```

### 代币配置

```typescript
const tokenomics = identity.getTokenEconomics();
```

## 相关链接

- [身份](./identity.md) —— 密码学原语与声明系统
- [ZK 证明引擎](./zk-proof-engine.md) —— 底层 ZK-SNARK 证明生成
- [团队](./teams.md) —— 团队协作与 RBAC
