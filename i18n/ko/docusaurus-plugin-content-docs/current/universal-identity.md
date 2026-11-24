---
title: 유니버설 신원
sidebar_label: 유니버설 신원
description: ZK 증명, 접근 제어, 토큰 이코노미를 갖춘 크로스 플랫폼 신원 오케스트레이션
---

# 유니버설 신원(Universal Identity)

`@idiomark/universal-identity`는 전체 신원 생애 주기(클레임, ZK 증명, 접근 제어, 프라이버시 설정, 세션 관리, 토큰 이코노미)를 하나의 서비스로 오케스트레이션합니다.

## 설치

```bash
pnpm add @idiomark/universal-identity
```

## 빠른 시작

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

## 신원 클레임

### 클레임 추가와 관리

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

### 클레임 검증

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

## 영지식 증명

### 증명 생성

```typescript
const proof = await identity.generateProof(claim);
// Returns IdentityProof with ZK-SNARK data
```

### 증명 검증

```typescript
const valid = await identity.verifyProof(proof);
```

### 증명 회로 가져오기

```typescript
const circuit = identity.getProvingCircuit("ownership");
// Returns circuit parameters for the claim type
```

## 접근 제어

### 임시 접근

기간이 제한된 접근 토큰을 부여합니다:

```typescript
const session = await identity.grantTemporaryAccess(
  "viewer-user-id",
  3600, // duration in seconds
  "Portfolio review", // reason
);

// Revoke access
await identity.revokeTemporaryAccess(session.sessionId);
```

### 접근 정책

```typescript
await identity.setAccessControl({
  defaultVisibility: "private",
  allowedViewers: ["did:idiomark:trusted-user"],
  requireProof: true,
});

const policy = identity.getAccessControl();
```

## 프라이버시 설정

### 기본 가시성

```typescript
await identity.setDefaultVisibility("gaming", "public");
await identity.setDefaultVisibility("social", "private");

const privacy = identity.getPrivacySettings();
```

## 토큰 이코노미

### 스테이킹 상태

```typescript
const staking = await identity.checkStakingStatus("user-id");
// {
//   staking_enabled: true,
//   staked_amount: 1000,
//   voting_power: 150
// }
```

### 토큰 설정

```typescript
const tokenomics = identity.getTokenEconomics();
```

## 관련 문서

- [신원(Identity)](./identity.md) — 암호학적 프리미티브와 클레임 시스템
- [ZK 증명 엔진](./zk-proof-engine.md) — 저수준 ZK-SNARK 증명 생성
- [팀](./teams.md) — 팀 협업과 RBAC
