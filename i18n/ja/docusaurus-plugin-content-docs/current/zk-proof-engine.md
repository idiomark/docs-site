---
title: ZK Proof Engine
sidebar_label: ZK Proof Engine
description: Groth16 ZK-SNARK によるゼロ知識証明の生成
---

# ZK Proof Engine

`@idiomark/zk-proof-engine` は、Groth16 ZK-SNARK によるゼロ知識証明の生成と検証を提供します。非公開データを明かすことなく、アイデンティティクレームを証明できます。

## インストール

```bash
pnpm add @idiomark/zk-proof-engine
```

## クイックスタート

```typescript
import { createProofGenerator } from "@idiomark/zk-proof-engine";

const generator = createProofGenerator();

// 証明を生成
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

// 証明を検証
const valid = await generator.verifyProof(result.proof);
console.log(valid); // true
```

## コアクラス

### ZKProofGenerator

証明の生成と検証を行うメインクラスです:

```typescript
import { ZKProofGenerator, MockProofStorage } from "@idiomark/zk-proof-engine";

const storage = new MockProofStorage();
const generator = new ZKProofGenerator(storage);

// アイデンティティクレームの証明を生成
const result = await generator.generateProof(proofRequest);
// 返り値: { proof, verified, confidence, method, gasUsed, timestamp }

// 証明の構造を検証
const isValid = await generator.verifyProof(proof);

// 有効期限や回路の妥当性などをチェック

// 証明回路のパラメータを取得
const circuit = generator.getProvingCircuit("ownership");

// サービスのステータスを確認
const status = await generator.getServiceStatus();
// { available: true, message: 'ZK Proof Engine service is operational' }

// プラットフォーム API でクレームを証明(アテスト)
const attestation = await generator.attestClaim("claim-id", "twitter");
```

### CircuitManager

Groth16 証明回路を管理します:

```typescript
// ZKProofGenerator の内部実装
// クレームタイプごとの回路のデプロイとキャッシュを担当
// クレームタイプごとに専用の証明回路を持つ
```

### MockProofStorage

開発用のインメモリ証明ストレージです:

```typescript
const storage = new MockProofStorage();

await storage.storeProof(proof);
const retrieved = await storage.getProof(proofId);
const claimProofs = await storage.getProofsByClaim(claimId);
await storage.revokeProof(proofId);
```

## 証明のライフサイクル

1. **リクエスト** — アイデンティティクレームを含む `ProofRequest` を送信
2. **回路** — エンジンがクレームタイプに対応する Groth16 回路を選択/デプロイ
3. **生成** — ZK-SNARK 証明が作成される
4. **保存** — 証明がストレージに永続化される
5. **検証** — 受け手が証明の構造と有効期限を検証する
6. **アテスト** — より高い信頼度のためのオプションのプラットフォーム API 検証

## 証明のプロパティ

```typescript
interface ZKProof {
  proofId: string; // 一意の証明識別子
  circuitType: string; // 証明回路のタイプ
  proofValue: string; // Base64 エンコードされた証明データ
  createdAt: string; // ISO タイムスタンプ
  expiresAt: string; // 有効期限(デフォルト: 30 日)
  verified: boolean; // 検証ステータス
  confidence: number; // 0.0〜1.0 の信頼度スコア
}
```

## ユーティリティ

```typescript
import { hash, randomEntropy } from "@idiomark/zk-proof-engine";

// 暗号学的ハッシュ
const h = hash("input-data");

// 証明のばらつきのためのランダムエントロピー
const entropy = randomEntropy();
```

## エラーハンドリング

エンジンは型付きのエラーコードを使用します:

| コード                    | 説明                                    |
| ------------------------- | -------------------------------------- |
| `INVALID_CLAIM`           | アイデンティティクレームが欠落または不正 |
| `CIRCUIT_NOT_DEPLOYED`    | クレームタイプに対応する回路が存在しない |
| `PROOF_GENERATION_FAILED` | 証明の生成に失敗した                    |
| `VERIFICATION_FAILED`     | 証明の検証に失敗した                    |

```typescript
import { errorCodes, ZKProofError } from "@idiomark/zk-proof-engine";

try {
  await generator.generateProof(request);
} catch (err) {
  if (err instanceof ZKProofError) {
    console.log(err.code); // 例: errorCodes.INVALID_CLAIM
    console.log(err.message);
  }
}
```

## 関連

- [アイデンティティ](./identity.md) — クレームシステムと信頼スコアリング
- [Universal Identity](./universal-identity.md) — 完全なアイデンティティオーケストレーション
