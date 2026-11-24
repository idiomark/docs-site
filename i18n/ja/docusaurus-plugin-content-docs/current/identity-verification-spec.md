# Idiomark アイデンティティ検証サービス
## 実装仕様 - プライバシー保護型アイデンティティ検証のための ZK 証明システム

**ステータス:** READY FOR IMPLEMENTATION
**優先度:** P0（クリティカルな基盤）
**想定工数:** 3〜4 週間
**依存関係:** なし（新規パッケージ）

---

## 1. 概要

### 目的

次のようなプライバシー保護型のアイデンティティ検証サービスを構築します:
- アイデンティティクレームのためのゼロ知識証明（ZK-SNARK）を生成する
- プラットフォーム認証（Steam、Xbox、Epic など）を行う
- 検証メタデータを信頼度スコアリング付きで保存する
- 他のサービス向けにクレーム検証 API を提供する

### なぜ重要か

- **信頼レイヤー**: ユーザーは機密データを明かすことなく「これは私の Steam アカウントです」を証明できなければなりません
- **なりすまし防止**: ZK 証明は偽アカウントや bot を防ぎます
- **プライバシーファースト**: 元となる情報を明かさずに命題を証明します
- **プラットフォームパートナーシップ**: ゲームプラットフォームは Idiomark クレームの統合に検証を必要とします

---

## 2. システムアーキテクチャ

### コンポーネント図

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         IDENTITY VERIFICATION SERVICE                 │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  VERIFICATION ENGINE                          │       │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ ZK PROOFS   │  │ OPTIMISTIC    │  │ PROVING      │  │      │
│  │  │ (Privacy)   │  │ (Research)  │  │              │  │      │
│  │  │              │  │              │  │  │              │  │      │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                          │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  PROOF STORAGE                          │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Encrypted at Rest  │  │ In-Memory     │  │      │
│  │  │              │  │              │  │  │              │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  CLAIM VALIDATION                    │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Input      │  │ Storage     │  │              │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  PLATFORM ATTESTATION                │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Steam API  │  │ Xbox API    │  │ Epic API     │  │ Future   │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. コアコンポーネント

### 3.1 ZK 証明エンジン

**目的:** 元となるデータを明かさずにゼロ知識証明を生成する

```typescript
interface ZKProofEngine {
  // Generate ZK-SNARK for identity claim
  generateProof(claim: IdentityClaim): Promise<IdentityProof>

  // Verify proof structure
  verifyProof(proof: IdentityProof): Promise<boolean>

  // Get proving circuit parameters
  getProvingCircuit(claimType: string): CircuitConfig
}

interface CircuitConfig {
  circuitType: 'groth16' | 'plonk' | 'babyjub'
  proverAddress: string
}
```

**主要な決定事項:**
| 決定 | 選択肢 | 理由 |
|-----------|---------|----------|
| **ZK 回路タイプ** | Groth16 | 実証済み、実戦投入済み、効率的な証明 |
| **証明バックエンド** | 当初は分離を維持 | 後で証明サービスを利用可能 |
| **Trusted Setup** | 当初は ceremonies サービスを利用 | 時間をかけて自己証明へ移行 |

### 3.2 クレームストレージ

**目的:** メタデータ付きのアイデンティティクレームを保存・取得する

```typescript
interface ClaimStorage {
  // Store claim with generated ZK proof
  storeClaim(claim: IdentityClaim): Promise<string>

  // Retrieve claims for user/profile
  getClaims(userId: string, filter?: ClaimFilter): Promise<IdentityClaim[]>

  // Revoke claim (emergency)
  revokeClaim(claimId: string): Promise<void>

  // Search claims across users/platforms
  searchClaims(query: string): Promise<IdentityClaim[]>
}
```

**ストレージの選択肢:**
- PostgreSQL（本番環境）— リレーショナルクエリ、ACID トランザクション
- Redis（キャッシュレイヤー）— ホットデータ、セッション状態
- S3（Blob ストレージ）— 大きな証明ファイル

### 3.3 プラットフォーム認証

**目的:** 公式プラットフォーム API に対してアイデンティティクレームを検証する

```typescript
interface PlatformAttestation {
  // Verify Steam ID
  verifySteamClaim(steamId: string): Promise<VerificationMetadata>

  // Verify Xbox gamertag
  verifyXboxClaim(xboxId: string): Promise<VerificationMetadata>

  // Verify PlayStation trophies (unofficial)
  verifyPlayStationClaim(psnId: string): Promise<VerificationMetadata>

  // Verify Epic Games account
  verifyEpicClaim(epicId: string): Promise<VerificationMetadata>
}
```

**実装の優先順位:**
1. **Steam** — OAuth + Web API（最もドキュメントが充実）
2. **Xbox** — OAuth + Xbox Live API
3. **Epic Games** — OAuth（4 億ユーザーの取り込み口！）
4. **PlayStation** — コミュニティ API + トロフィートラッキング

---

## 4. API 仕様

### 4.1 REST エンドポイント

```
POST   /verify
Body: {
  "claim": {
    "type": "gaming",
    "platform": "steam",
    "identifier": "765611980123456"
  }
}
Response: {
  "proof_id": "proof_abc123",
  "verification_metadata": {
    "verified": true,
    "method": "oauth",
    "verified_at": "2026-02-11T12:00:00Z",
    "confidence": 0.95,
    "verifier": "steam-api"
  },
  "proof": {
    "type": "zk_snark",
    "value": "base64encodedproof...",
    "created_at": "2026-02-11T12:00:00Z"
  }
}

POST   /claims/{claimId}/revoke
Response: { success: true }

GET   /claims?userId={userId}&platform={platform}&verified={boolean}
Response: {
  "claims": [...],
  "page": 1,
  "total_pages": 10
}
```

### 4.2 データモデル

```typescript
// Extended Idiomark File with identity layer
interface ExtendedIdiomarkFile {
  // ...existing fields...

  // Identity Layer
  identity_claims: IdentityClaim[]

  // Verification metadata
  verification?: {
    self_verified: boolean
    platform_verified: Record<string, VerificationMetadata>
    proof_cache: Map<string, IdentityProof>
  }
}

// New claim structure
interface IdentityClaim {
  id: string                    // Unique claim ID
  type: ClaimType            // gaming | social | professional | creative
  platform: string              // steam | xbox | playstation | etc.
  identifier: string            // Platform-specific ID
  verified?: boolean           // Has this been verified?
  proof?: IdentityProof         // Cryptographic proof
  created_at: string           // ISO timestamp
  confidence: number            // 0.0 - 1.0
  metadata?: VerificationMetadata  // Verification details
}
```

---

## 5. 実装ロードマップ

### 週 1〜2: 基盤

| タスク | ステータス | 成果物 |
|-------|--------|------------|
| **ZK 証明エンジン** | ⏳ TODO | 証明生成回路、Groth16 統合 |
| **クレームストレージ API** | ⏳ TODO | CRUD 操作、キャッシュレイヤー |
| **プラットフォーム認証** | ⏳ TODO | Steam OAuth クライアント、Xbox クライアント |
| **コア型パッケージ** | ⏳ TODO | すべてのインターフェースを定義 |

**週 3〜4: MVP サービス**

| タスク | ステータス | 成果物 |
|-------|--------|------------|
| **ZK 証明サービス** | 🔨 IN PROGRESS | 基本的な証明生成、ストレージバックエンド |
| **クレームストレージ API** | 🚧 TODO | PostgreSQL を使った REST エンドポイント |
| **Steam 認証** | 🚧 TODO | OAuth フロー、プロファイルインポート |
| **API サーバーフレームワーク** | 🚧 TODO | Express セットアップ、ミドルウェア |

**週 5〜6: 統合**

| タスク | ステータス | 成果物 |
|-------|--------|------------|
| **Xbox 認証** | 🚧 TODO | OAuth クライアント |
| **Epic Games 認証** | 🚧 TODO | OAuth クライアント |
| **PlayStation 対応** | 🚧 TODO | コミュニティ API 統合 |

**週 7〜8: テストとローンチ**

| タスク | ステータス | 成果物 |
|-------|--------|------------|
| **セキュリティ監査** | ⏳ TODO | サードパーティレビュー |
| **プライベートベータ** | 🚧 TODO | 100 ユーザー、インフラ準備 |
| **ドキュメント** | ⏳ TODO | API ドキュメント、統合ガイド |

---

## 6. 技術要件

### 6.1 ZK 証明の要件

| 要件 | 仕様 |
|-------------|--------------|
| **プライバシー** | ゼロ知識証明 — 元となるデータについては何も明かさない |
| **健全性** | 証明は暗号学的に安全で偽造不可能であること |
| **効率性** | 証明生成はクレームあたり 2 秒未満 |
| **再帰性** | 証明の検証と更新をサポート |

### 6.2 API パフォーマンス

| 指標 | 目標 |
|---------|--------|
| **レイテンシ** | 100ms 未満（p95） |
| **スループット** | 1000 以上の検証/秒 |
| **稼働率** | 99.9% |
| **エラー率** | 0.1% 未満 |

---

## 7. セキュリティ上の考慮事項

### 7.1 脅威モデル

| 脅威 | 対策 |
|---------|--------------|
| **証明の偽造** | ZK パラメータによる改ざん防止 |
| **クレームスタッフィング** | ユーザー/プラットフォームごとのレートリミット |
| **リプレイ攻撃** | 証明へのノンス + タイムスタンプ |
| **ソーシャルエンジニアリング** | 段階的な信頼度スコアリング、裏付け証拠の要求 |

### 7.2 コンプライアンス

| 要件 | 実装 |
|-------------|--------------|
| **GDPR** | ユーザーの同意、削除権、データエクスポート |
| **KYC** | プラットフォーム認証前の年齢確認 |
| **SOC 2** | 年次セキュリティ監査、ペネトレーションテスト |

---

## 8. 成功基準

### 8.1 機能面

- [ ] テストクレームに対して有効な ZK-SNARK 証明を生成できる
- [ ] 検証メタデータ付きでクレームを保存できる
- [ ] API 経由で Steam のアイデンティティを検証できる
- [ ] API 経由で Xbox のアイデンティティを検証できる
- [ ] 証明検証を 2 秒以内に完了できる

### 8.2 品質面

- [ ] すべての証明が暗号学的検証を通過する
- [ ] 検証の信頼度スコアが正確である（±5%）
- [ ] プラットフォーム認証が期待どおりの結果と一致する
- [ ] 誤検出率ゼロを 0.01% 未満に維持する

---

**次のステップ:**
1. ZK 証明エンジンを実装する（snarkjs などを使用）
2. PostgreSQL でクレームストレージ API を構築する
3. Steam 認証クライアントを作成する
4. ミドルウェア付きの Express サーバーをセットアップする

**想定完了時期:** 週 6〜7

---

*作成者: Claude (Anthropic)*
*対象: Idiomark Universal Identity 実装*
*ステータス: READY FOR DEVELOPMENT*
