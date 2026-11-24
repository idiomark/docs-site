---
title: ZK 证明引擎
sidebar_label: ZK Proof Engine
description: 使用 Groth16 ZK-SNARK 生成零知识证明
---

# ZK 证明引擎

`@idiomark/zk-proof-engine` 基于 Groth16 ZK-SNARK 提供零知识证明的生成与验证。无需透露私密数据即可证明身份声明。

## 安装

```bash
pnpm add @idiomark/zk-proof-engine
```

## 快速上手

```typescript
import { createProofGenerator } from "@idiomark/zk-proof-engine";

const generator = createProofGenerator();

// 生成证明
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

// 验证证明
const valid = await generator.verifyProof(result.proof);
console.log(valid); // true
```

## 核心类

### ZKProofGenerator

生成与验证证明的主类：

```typescript
import { ZKProofGenerator, MockProofStorage } from "@idiomark/zk-proof-engine";

const storage = new MockProofStorage();
const generator = new ZKProofGenerator(storage);

// 为身份声明生成证明
const result = await generator.generateProof(proofRequest);
// 返回：{ proof, verified, confidence, method, gasUsed, timestamp }

// 校验证明结构
const isValid = await generator.verifyProof(proof);

// 检查过期时间、电路有效性等

// 获取证明电路参数
const circuit = generator.getProvingCircuit("ownership");

// 检查服务状态
const status = await generator.getServiceStatus();
// { available: true, message: 'ZK Proof Engine service is operational' }

// 通过平台 API 为声明背书
const attestation = await generator.attestClaim("claim-id", "twitter");
```

### CircuitManager

管理 Groth16 证明电路：

```typescript
// ZKProofGenerator 内部组件
// 负责按声明类型部署和缓存电路
// 每种声明类型都有各自的证明电路
```

### MockProofStorage

开发用的内存证明存储：

```typescript
const storage = new MockProofStorage();

await storage.storeProof(proof);
const retrieved = await storage.getProof(proofId);
const claimProofs = await storage.getProofsByClaim(claimId);
await storage.revokeProof(proofId);
```

## 证明生命周期

1. **请求** —— 提交携带身份声明的 `ProofRequest`
2. **电路** —— 引擎为该声明类型选择/部署 Groth16 电路
3. **生成** —— 生成 ZK-SNARK 证明
4. **存储** —— 证明持久化到存储
5. **验证** —— 接收方校验证明结构与有效期
6. **背书** —— 可选的平台 API 背书，可获得更高置信度

## 证明属性

```typescript
interface ZKProof {
  proofId: string; // 唯一证明标识符
  circuitType: string; // 证明电路类型
  proofValue: string; // Base64 编码的证明数据
  createdAt: string; // ISO 时间戳
  expiresAt: string; // 过期时间（默认：30 天）
  verified: boolean; // 验证状态
  confidence: number; // 0.0–1.0 置信度评分
}
```

## 工具函数

```typescript
import { hash, randomEntropy } from "@idiomark/zk-proof-engine";

// 密码学哈希
const h = hash("input-data");

// 用于证明变化的随机熵
const entropy = randomEntropy();
```

## 错误处理

引擎使用类型化错误码：

| 错误码                    | 描述                                   |
| ------------------------- | -------------------------------------- |
| `INVALID_CLAIM`           | 身份声明缺失或格式错误                 |
| `CIRCUIT_NOT_DEPLOYED`    | 未找到该声明类型对应的电路             |
| `PROOF_GENERATION_FAILED` | 证明生成失败                           |
| `VERIFICATION_FAILED`     | 证明验证失败                           |

```typescript
import { errorCodes, ZKProofError } from "@idiomark/zk-proof-engine";

try {
  await generator.generateProof(request);
} catch (err) {
  if (err instanceof ZKProofError) {
    console.log(err.code); // 例如 errorCodes.INVALID_CLAIM
    console.log(err.message);
  }
}
```

## 相关链接

- [身份](./identity.md) —— 声明系统与信任评分
- [统一身份](./universal-identity.md) —— 完整身份编排
