---
title: ZK 증명 엔진
sidebar_label: ZK 증명 엔진
description: Groth16 ZK-SNARK를 사용한 영지식 증명 생성
---

# ZK 증명 엔진

`@idiomark/zk-proof-engine`은 Groth16 ZK-SNARK를 사용한 영지식 증명 생성과 검증을 제공합니다. 비공개 데이터를 노출하지 않고 신원 클레임을 증명합니다.

## 설치

```bash
pnpm add @idiomark/zk-proof-engine
```

## 빠른 시작

```typescript
import { createProofGenerator } from "@idiomark/zk-proof-engine";

const generator = createProofGenerator();

// Generate a proof
const result = await generator.generateProof({
  claim: {
    id: "claim-1",
    type: "ownership",
    platform: "twitter",
    subject: "did:idiomark:user",
  },
});

console.log(result.proof.proofId); // proof_abc123...
console.log(result.method); // 'zk_snark'
console.log(result.confidence); // 0.5

// Verify the proof
const valid = await generator.verifyProof(result.proof);
console.log(valid); // true
```

## 핵심 클래스

### ZKProofGenerator

증명을 생성하고 검증하는 메인 클래스입니다:

```typescript
import { ZKProofGenerator, MockProofStorage } from "@idiomark/zk-proof-engine";

const storage = new MockProofStorage();
const generator = new ZKProofGenerator(storage);

// Generate proof for identity claim
const result = await generator.generateProof(proofRequest);
// Returns: { proof, verified, confidence, method, gasUsed, timestamp }

// Verify proof structure
const isValid = await generator.verifyProof(proof);

// Check expiration, circuit validity, etc.

// Get proving circuit parameters
const circuit = generator.getProvingCircuit("ownership");

// Check service status
const status = await generator.getServiceStatus();
// { available: true, message: 'ZK Proof Engine service is operational' }

// Attest a claim with platform API
const attestation = await generator.attestClaim("claim-id", "twitter");
```

### CircuitManager

Groth16 증명 회로를 관리합니다:

```typescript
// Internal to ZKProofGenerator
// Handles circuit deployment and caching per claim type
// Each claim type gets its own proving circuit
```

### MockProofStorage

개발용 인메모리 증명 저장소입니다:

```typescript
const storage = new MockProofStorage();

await storage.storeProof(proof);
const retrieved = await storage.getProof(proofId);
const claimProofs = await storage.getProofsByClaim(claimId);
await storage.revokeProof(proofId);
```

## 증명 생애 주기

1. **요청** — 신원 클레임과 함께 `ProofRequest` 제출
2. **회로** — 엔진이 클레임 유형에 맞는 Groth16 회로 선택/배포
3. **생성** — ZK-SNARK 증명 생성
4. **저장** — 증명이 저장소에 영속화됨
5. **검증** — 수신자가 증명 구조와 만료를 검증
6. **증명서 발급(Attest)** — 더 높은 신뢰도를 위한 선택적 플랫폼 API 검증

## 증명 속성

```typescript
interface ZKProof {
  proofId: string; // Unique proof identifier
  circuitType: string; // Proving circuit type
  proofValue: string; // Base64-encoded proof data
  createdAt: string; // ISO timestamp
  expiresAt: string; // Expiration (default: 30 days)
  verified: boolean; // Verification status
  confidence: number; // 0.0–1.0 confidence score
}
```

## 유틸리티

```typescript
import { hash, randomEntropy } from "@idiomark/zk-proof-engine";

// Cryptographic hash
const h = hash("input-data");

// Random entropy for proof variation
const entropy = randomEntropy();
```

## 오류 처리

엔진은 타입화된 오류 코드를 사용합니다:

| 코드                      | 설명                                    |
| ------------------------- | -------------------------------------- |
| `INVALID_CLAIM`           | 신원 클레임이 누락되었거나 형식이 잘못됨 |
| `CIRCUIT_NOT_DEPLOYED`    | 클레임 유형에 맞는 회로가 없음          |
| `PROOF_GENERATION_FAILED` | 증명 생성 실패                          |
| `VERIFICATION_FAILED`     | 증명 검증 실패                          |

```typescript
import { errorCodes, ZKProofError } from "@idiomark/zk-proof-engine";

try {
  await generator.generateProof(request);
} catch (err) {
  if (err instanceof ZKProofError) {
    console.log(err.code); // e.g., errorCodes.INVALID_CLAIM
    console.log(err.message);
  }
}
```

## 관련 문서

- [신원(Identity)](./identity.md) — 클레임 시스템과 신뢰도 스코어링
- [유니버설 신원](./universal-identity.md) — 전체 신원 오케스트레이션
