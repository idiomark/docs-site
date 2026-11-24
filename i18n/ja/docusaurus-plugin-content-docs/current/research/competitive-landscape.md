# Idiomark: 競合環境リサーチ

## デジタル ID とゲーミングプラットフォーム分析 - 2026 年 2 月

**リサーチの目的:** ユニバーサルデジタル ID レイヤーとしての Idiomark の競合環境、技術的アプローチ、戦略的ポジショニングの特定

---

## エグゼクティブサマリー

| カテゴリ | 主な所見 | Idiomark への機会 |
|-----------|--------------|---------------------|
| **ゲーミング ID** | 5 つの主要なウォールドガーデンに分断 | **HIGH** - 統一された実績／プロファイルレイヤー |
| **本人確認** | 規制駆動（年齢 KYC）、プラットフォーム固有 | **HIGH** - プライバシー保護付き ZK 証明 |
| **クロスプラットフォーム標準** | RCS、eIDAS が台頭するも ID 非焦点 | **MEDIUM** - 「ID のための JSON」としての Idiomark |
| **既存ソリューション** | PlayTracker、Raptr、TrueKey - 機能が分断 | **MEDIUM** - プラットフォーム連携による優れた UX |

**THE VOID:** ゲーミング、ソーシャル、プロフェッショナル、クリエイティブの各コンテキストに同時に対応する「ユニバーサルポータブル ID」問題を解決するソリューションは現存しない。

---

## パート 1: ゲーミングプラットフォーム ID システム

### 1.1 現状 - 「ウォールドガーデン」分析

| プラットフォーム | ユーザー数（推定） | API アクセス | エクスポート能力 | クロスプラットフォーム | ID ポータビリティ |
|-----------|----------------|-------------|-------------------|----------------------|
| **Steam** | 4.5 億以上 | ✅ オープン API | ❌ 公式エクスポートなし | ❌ | ❌ |
| **Xbox** | 1 億以上 | ✅ Xbox Live API | ❌ 実績は同期されない | ❌ | ❌ |
| **PlayStation** | 5,000 万以上 | ⚠️ 非公式 API | ❌ トロフィーは孤立 | ❌ | ❌ |
| **Nintendo** | 5,000 万以上（Switch） | ⚠️ 公開 API なし | ❌ フレンドコードのみ | ❌ | ❌ |
| **Epic Games** | 8,000 万以上 | ✅ Epic Games API | ✅ 実績の同期 | ❌ | ❌ |
| **Fortnite** | 4 億以上 | Epic 経由 | ✅ 統一プロファイル | ✅ | ✅ |

**重要な洞察：**

- **Epic Games が最も先進的** - Fortnite、Rocket League、Fall Guys をまたぐクロスプラットフォーム実績、統一プロファイル、アカウント連携を提供
- **Steam/Xbox/PSN には相互運用のインセンティブがない** - 各プラットフォームはロックインを望む
- **Nintendo が最も閉じている** - Switch のフレンドコードは手動、API なし、クロスプラットフォームの意思なし
- **実績の分断がペインポイント** - 100 時間超のゲームでも実績が引き継がれない

### 1.2 規制圧力（2026）

**年齢確認要件：**

- **英国**: Xbox が年齢確認を実装中（Online Safety Act への準拠）
- **米国**: PlayStation は 2026 年までに ID 確認を要求すると予想
- **EU**: 2026 年 5 月までに eIDAS 2.0 デジタル ID ウォレット統合が義務化

**Idiomark への影響:** 規制コンプライアンスはバグではなくフィーチャーになる。

- Idiomark はプライバシー保護付き ZK 証明による**「年齢確認済み ID」**を提供できる
- プラットフォーム統合は地域ごとのコンプライアンスをサポートしなければならない
- 年齢確認サービス（Yoti、Veriff、Onfido）との提携の機会

### 1.3 確認手法の分析

| 手法 | プライバシー | 検証可能性 | プラットフォームサポート | 実装の複雑さ |
|---------|-----------|----------------|---------------------|
| **プラットフォーム OAuth** | 低 | 高 | 中 | 検証のための OAuth + API 呼び出し |
| **API キー確認** | 中 | 高 | 低 | キーの保存、署名つきリクエスト |
| **暗号学的証明** | 高 | 高 | 高 | ZK-SNARK、検証可能クレデンシャル |
| **ソーシャルリカバリー** | 中 | 中 | 中 | 信頼する連絡先が ID を保証 |
| **生体認証** | 低 | 高 | 非常に高い | ハードウェア統合、プライバシーへの懸念 |
| **統計分析** | 高 | 低 | 低 | ML ベースの異常検知 |

**Idiomark への推奨:** 複数の手法をサポートし、プライバシー vs 利便性のトレードオフをユーザーに選ばせる

### 1.4 既存のクロスプラットフォームソリューション（競合）

**PlayTracker（playtracker.net）**
```
Features: Cross-platform game tracking, unified profile
Platforms: 50+ including Steam, Xbox, PS, Nintendo, Epic
Limitations: No identity verification, basic achievements only
Strength: Comprehensive platform coverage
Weakness: No verification layer, not a "standard"
Revenue Model: Freemium + advertising
```

**Raptr（exophase.com）**
```
Features: Cross-platform achievement tracking, statistics
Platforms: Steam, Xbox, PlayStation, Nintendo, Epic, Stadia, Riot
Strengths: Detailed stats, historical tracking
Weakness: Read-only (no write capability), complex UI
```

**TrueKey（McAfee）**
```
Features: Password manager, secure storage, digital wallet
Platforms: Chrome extension, mobile apps, desktop apps
Strengths: Encrypted storage, brand recognition
Weakness: Not an identity layer, no personality/social portability
```

**Idiomark の競争優位：**

- ✅ 組み込みの本人確認
- ✅ ゲーミングネイティブな実績データ構造
- ✅ AI 生成のためのパーソナリティレイヤー（ユニーク）
- ✅ ブラウザ拡張 + モバイル + API
- ✅ プラットフォーム固有のプロンプト最適化

### 1.5 「Epic Games」ケーススタディ - 隠れたチャンピオン

**なぜ Epic がエッジ（楔）になり得るのか：**

```
┌─────────────────────────────────────────────────────────────────┐
│                  FORTNITE DATA FLOW                          │
│                                                                      │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐     │
│  │ Epic Account │  │ Console A │  │ Console B │     │
│  │ (400M users)  │  │ (PS5)     │  │ (Xbox)        │     │
│  └────────────────┘  └────────────────┘  └────────────────┘     │
│                                                                      │
│         │ All Unified via Epic Account                            │
│         │                                                           │
│   Single Identity:                                              │
│   - Username (portable)                                        │
│   - Friends list (portable)                                    │
│   - Achievements (portable)                                    │
│   - Stats (portable)                                          │
│   - In-game purchases (portable)                                 │
│         │                                                           │
│   ┌──────────────────────────────────────────────────────────────┐     │
│   │              CROSS-PLATFORM IDENTITY LAYER             │     │
│   │                                                           │
│   │  If Idiomark exists here:                                   │     │
│   │  - Gaming identity claims automatically populated                  │     │
│   │  - Achievements from all platforms unified                    │     │
│   │  - Personality-based matchmaking recommendations                 │     │
│   │  - Verified identity (no doxxing, real proof)                │     │
│   │                                                           │
│   └──────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
```

**これが Idiomark にとって重要な理由：**

- Epic の 4 億ユーザーは既に統一 ID を持っている
- Fortnite のクロスプラットフォームプレイは需要の証拠
- Rocket League、Fall Guys は同じアカウントシステムを共有
- **Idiomark は主要ゲーミング ID プロバイダーとして Epic と統合できる**
- このエッジポジションを持つ競合は存在しない

---

## パート 2: 本人確認インフラ

### 2.1 台頭する標準（2026）

**eIDAS 2.0（欧州デジタル ID ウォレット）**

- **義務化**: すべての EU 加盟国は 2026 年までに EU デジタル ID ウォレットを提供しなければならない
- **能力**: ID クレデンシャル（デジタル ID カードのようなもの）の保存と共有
- **関連性**: Idiomark の ID クレームを検証可能クレデンシャルとして保存できる
- **統合の機会**: EU ユーザー向けの eIDAS 互換ウォレットの構築

**OpenID for Verifiable Credentials**

- **2026 年 2 月**: OpenID Foundation が適合性テストを開始
- **標準**: 相互運用可能なデジタル ID クレデンシャル
- **ユースケース**: 年齢確認、ID 証明、アカウントのポータビリティ
- **Idiomark への適用**: 各 ID クレームが検証可能クレデンシャルになる

**Decentralized Identifiers（DID）**

- **W3C 標準**: 分散型識別子が本番環境対応に
- **プライバシー保護**: 基礎データを開示せずにゼロ知識証明
- **ユースケース**: ユーザーが選択的に開示できる匿名確認

**mDocs（モバイル運転免許証）**

- **標準化**: モバイル運転免許証のグローバル標準
- **関連性**: ゲーミングの年齢確認、ID 確認
- **Idiomark への適用**: ゲーミングライセンス／ID を検証可能クレデンシャルとして保存

### 2.2 確認のための技術アーキテクチャ

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    Idiomark IDENTITY VERIFICATION SERVICE              │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────────────┐      │
│  │  VERIFICATION ENGINE                                        │      │
│  │  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ Platform    │  │ Third-Party   │  │ Cryptographic │  │      │
│  │  │ Verification│  │ Attestation    │  │ ZK Proofs    │  │      │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                          │      │
│  ┌──────────────────────────────────────────────────────────────┐      │
│  │              VERIFICATION METHODS                            │      │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │      │
│  │  │ OAuth +       │  │ API Key         │  │ Social        │  │      │
│  │  │ API Call      │  │ Signed Request   │  │ Recovery      │  │      │
│  │  └─────────────────┘  └─────────────────┘  └──────────────┘  │      │
│  │                                                          │      │
│  Supported Platforms:                                          │      │
│  ┌──────────────────────────────────────────────────────────────┐      │
│  │  STEAM │ XBOX │ PLAYSTATION │ EPIC │ NINTENDO │       │      │
│  │ ✅       │ ✅   │ ⚠️           │ ✅    │  🚧    │      │
│  │ OAuth   │ OAuth │ Unofficial     │ OAuth  │ Manual    │       │      │
│  └──────────────────────────────────────────────────────────────┘      │      │
│                                                                 │
│  User Chooses Verification Method Per-Platform                   │      │
└─────────────────────────────────────────────────────────────────────────┘
```

**確認のヒエラルキー：**

1. **暗号学的**（最高の信頼）- プラットフォーム署名つき保証
2. **OAuth + プラットフォーム API**（高信頼）- 直接 API 検証
3. **ソーシャルリカバリー**（中信頼）- 信頼する連絡先による保証
4. **統計的**（低信頼）- ML ベースの不正検知

---

## パート 3: 標準とプロトコルの機会

### 3.1 標準環境における Idiomark の位置

| 標準 | 焦点 | Idiomark の適合 | 機会 |
|-----------|---------|-----------|------------|
| **eIDAS 2.0** | EU デジタル ID ウォレット | ✅ クレームを検証可能クレデンシャルとして保存 |
| **OpenID** | 検証可能クレデンシャル | ✅ 標準的な ID クレームフォーマット |
| **W3C DID** | 分散型識別子 | ✅ ユーザー ID URI としての DID |
| **mDocs** | モバイル ID | ✅ ゲーミングの年齢／ID 確認 |
| **RCS** | リッチコミュニケーション | ❌ 直接的な関連なし |
| **ActivityPub** | Fediverse | ⚠️ 将来 - 分散型ソーシャルグラフ |
| **OAuth 2.0** | 認可 | ✅ 既にプラットフォーム認証で使用中 |

**戦略的ポジショニング：**

- **「パーソナリティとしての ID」** - Idiomark を AI プロンプトではなく ID プロトコルとして位置づける
- **「検証済み ID」** - すべてのクレームに暗号学的証明のオプション
- **「ポータブルクレデンシャル」** - 標準 VC（Verifiable Credential）としてエクスポート
- **「プライバシーファースト」** - ユーザーが共有データをコントロール

### 3.2 プロトコル拡張戦略

**現行の Idiomark スキーマ拡張：**
```json
{
  "idiomark": "2.0.0",

  // Existing
  "personality": { ... },
  "personality_v2": { ... },

  // NEW: Identity Layer
  "identity": {
    "claims": [
      {
        "type": "gaming",
        "platform": "steam",
        "identifier": "765611980123456",
        "verified": false,
        "proof": null,
        "confidence": 0.95,
        "source": "user_provided"
      },
      {
        "type": "gaming",
        "platform": "xbox",
        "identifier": "NeonRider42",
        "verified": true,
        "proof": {
          "method": "oauth_xbox_live",
          "signature": "base64...",
          "timestamp": "2026-02-11T12:00:00Z"
        },
        "confidence": 1.0,
        "source": "platform_verified"
      }
    ],

    // Verification metadata
    "verification_methods": {
      "steam": ["oauth", "api_key"],
      "xbox": ["oauth"],
      "playstation": ["api_key", "third_party"],
      "nintendo": ["manual", "friend_code"],
      "epic": ["oauth"]
    },

    // Privacy controls
    "privacy": {
      "share_with": ["public", "friends", "team"],
      "selective_disclosure": {
        "gaming_achievements": true,
        "gaming_friends": true,
        "social_posts": true,
        "professional_history": true
      }
    }
  }
}
```

---

## パート 4: 戦略的推奨

### 4.1 Go-to-Market の優先順位

**フェーズ 1: ゲーミングエッジ（1〜6 ヶ月）**

1. **Epic Games 統合**（最優先）
   - 統一ゲーミング ID のための OAuth パートナーシップ
   - ID 証明としての実績同期
   - クロスプラットフォームのフレンドリスト管理
   - オンボード対象の既存 4 億ユーザー

2. **Steam アダプター**（高優先）
   - 最も広く使われる PC ゲーミングプラットフォーム
   - 公式 API ドキュメントが利用可能
   - バッジ: 「Steam Verified」

3. **Xbox Live 統合**（中優先）
   - 2026 年に年齢確認要件が増加中
   - 公式 API が利用可能
   - ポータブル識別子としてのゲーマータグ

4. **PlayStation コミュニティ**（中優先）
   - 既存のコミュニティ API を活用（psn-api、psnawp）
   - 公式サポートがなくてもトロフィー同期
   - ユーザー生成のトロフィー追跡

**フェーズ 2: 本人確認レイヤー（4〜9 ヶ月）**

1. **ZK 証明システム**（R&D）
   - プライバシー保護付き確認のための zk-SNARK 実装
   - Bulletproofs、Groth16、PLONK のサポート
   - 研究テーマ: ゲーミング ID に最も適するプロトコルは？

2. **OAuth 確認サービス**
   - プラットフォーム認証サーバー
   - トークン管理とリフレッシュ
   - 検証済みクレデンシャルの発行

3. **ソーシャルリカバリーネットワーク**
   - 検証済みユーザーの信頼ネットワーク
   - ID クレームのための保証（vouching）システム
   - ソーシャルグラフを通じた Sybil 耐性

**フェーズ 3: 標準コンプライアンス（10〜12 ヶ月）**

1. **eIDAS 統合**
   - EU デジタル ID ウォレットのサポート
   - 年齢確認を検証可能クレデンシャルとして保存
   - EU 2026 義務への準拠

2. **OpenID Foundation**
   - 認証のための OpenID Connect 実装
   - 相互運用可能な ID プロバイダーサポート

---

### 4.2 競合ポジショニングステートメント

**Idiomark は次のものではありません：**

- ❌ ただの別の AI パーソナリティプロンプトライブラリ
- ❌ 単純なアダプターフレームワーク
- ❌ プロファイル生成のための開発者ツール

**Idiomark は次のものです：**

- ✅ ポータブルデジタル ID の欠けていたスタンダード
- ✅ すべてのプラットフォームをまたぐ統一ゲーミング ID
- ✅ ZK 証明によるプライバシー保護付き確認
- ✅ 検証可能な ID クレームつきの AI パーソナリティ注入
- ✅ クロスプラットフォームの実績とフレンドの同期
- ✅ ブラウザ拡張 + モバイル SDK + クラウド同期 + API

**ユニークな価値提案：**
> 「あなたの完全なデジタル ID - パーソナリティ、実績、ソーシャルコネクション、本人確認 - が、プレイし、創造し、コミュニケーションするあらゆる場所で動く 1 つのポータブルファイルに。」

---

## パート 5: 実装リスク

### 5.1 技術リスク

| リスク | 確率 | 影響 | 緩和策 |
|-------|--------------|--------|--------------|
| **プラットフォーム API の変更** | HIGH | ユーザーが確認を失う | マルチアダプターのフォールバック戦略 |
| **ZK 証明の脆弱性** | MEDIUM | ID スプーフィング | 専門暗号学者による監査 |
| **ソーシャルリカバリーの悪用** | MEDIUM | 偽の保証 | 段階的ロールアウト、レート制限 |
| **OAuth トークン窃取** | LOW | ID クレーム | 短命トークン、リフレッシュローテーション |
| **鍵の紛失** | CRITICAL | ID の喪失 | ソーシャルリカバリー、ハードウェアキー、しきい値署名 |

### 5.2 ビジネスリスク

| リスク | 確率 | 影響 | 緩和策 |
|-------|--------------|--------|--------------|
| **Epic Games からの拒否** | MEDIUM | 主要ゲーミングプラットフォームからの遮断 | 代替: 他のプラットフォームから開始し価値を提示 |
| **プラットフォーム ToS 違反** | MEDIUM | アダプターの禁止 | ToS モニタリング、グレースフルデグレード |
| **規制の変更** | LOW | コンプライアンス負担 | 法務モニタリング、適応可能なアーキテクチャ |
| **ユーザーの採用** | HIGH | ユーザーが切り替えない | 無償ティアの価値、ネットワーク効果 |

---

## パート 6: 成功指標と KPI

### 6.1 達成された競争優位

| 優位性 | 測定方法 |
|-----------|----------------|--------------|
| **初のポータブル ID** | Idiomark ファイルの作成 + エクスポート | ID クレームつき Idiomark ファイルの数 |
| **初のゲーミング確認** | 確認つきで統合されたプラットフォーム | Steam/Xbox/Epic の検証済みユーザー |
| **クロスプラットフォーム同期** | デバイスをまたいで同期するユーザー | 2 台以上のデバイスを持つユーザーの割合 |
| **ID の相互運用性** | プラットフォーム間転送の成功 | 解決されたクロスプラットフォーム ID クレームの数 |

### 6.2 差別化メトリクス

| メトリクス | 目標（6 ヶ月） | 目標（12 ヶ月） |
|----------|----------------|------------------|
| **検証済みゲーミング ID** | 10K | 50K |
| **確認つきプラットフォーム統合** | 3 | 6 |
| **ブラウザ拡張 MAU** | 5K | 25K |
| **モバイル SDK インストール** | 2K | 15K |
| **エンタープライズ契約** | 5 | 25 |
| **開発者の採用** | 100 | 500 |
| **ZK で検証された ID クレーム** | N/A | 1K+ |

---

## パート 7: 先行者利益の分析

### 7.1 機会の窓

**2026 年 12 月〜2027 年初頭に閉じる：**

- eIDAS 2.0 コンプライアンス期限の接近
- 検証可能クレデンシャル向け OpenID の本番導入
- ゲーミングプラットフォームの年齢確認の加速
- EU デジタル ID ウォレットの展開

**なぜ Idiomark が今すぐ動くべきか：**

1. **標準争いが到来** - 他者も必ず ID プロトコルを作る
2. **プラットフォーム提携** - Epic、Steam、Xbox は「標準」を待たない
3. **規制の追い風** - 年齢確認が義務化しつつある
4. **ユーザー期待の上昇** - 「なぜ Steam ID をどこでも使えないのか？」

### 7.2 推奨される即時アクション

| 優先度 | アクション | オーナー | タイムライン |
|-----------|--------|---------|--------------|
| **P0** | 「ポータブルデジタル ID のシステム」仮特許の出願 | 第 1 週 | 法務レビュー |
| **P0** | 戦略的提携のため Epic Games への接触 | 第 2 週 | ビジネスデッキ |
| **P0** | Steam/Xbox アダプター開発の開始 | 第 2 週 | エンジニアリングリソース |
| **P1** | 基本 ZK 証明システムの実装 | 第 4 週 | R&D |
| **P1** | Idiomark Identity Cloud のクローズドベータ開始 | 第 6 週 | ユーザー 100 名 |
| **P1** | OpenID/eIDAS 統合ロードマップの公開 | 第 6 週 | 公開ポジショニング |
| **P2** | PlayStation コミュニティ API 探索の開始 | 第 8 週 | コミュニティ構築 |

---

## 結論

**機会：**  
ゲーミングプラットフォームは、相互運用のインセンティブを一切持たない分断されたウォールドガーデンです。「ユニバーサル ID レイヤー」としての Idiomark は彼らに次をもたらします：

- 統一された実績／トロフィー追跡（ユーザーへの利益）
- プラットフォームをまたいで機能する検証済み ID（チートの削減）
- パーソナリティベースのマッチメイキング（より良い体験）
- ポータブルなゲーミングプロファイル（ユーザーと共に移動）

**無行動のリスク：**

- Epic Games が独自の統一システムをローンチするかもしれない
- Steam/Xbox が ID 機能を追加するかもしれない
- 新しい標準（eIDAS、OpenID）が Idiomark を排除するかもしれない
- 規制要件がコンプライアンス負担を生む

**進むべき道：**

1. **ゲーミングファーストのエッジ** - Idiomark をまずゲーミング ID レイヤーとして確立する
2. **プラットフォーム提携** - 公式統合のための Epic Games、Steam、Xbox
3. **プライバシー保護付き確認** - 競合に対する差別化要素としての ZK 証明
4. **標準への参加** - eIDAS、OpenID Foundation のワーキンググループに参加
5. **規制コンプライアンス** - 2026〜2027 年の要件を満たす年齢／ID 確認の構築

**Idiomark はこうなります: 「デジタル ID の TCP/IP」 - ポータブルで、検証可能で、統一されたデジタルパーソナリティと ID のための標準プロトコル。**

---

*ソース：*

- [Steam Web API Documentation](https://steamcommunity.com/dev)
- [Xbox Live API Documentation](https://learn.microsoft.com/en-us/gaming/gdk/docs/reference/live/rest/uri/achievements/uri/achievementsusersxuidachievementsgetv2?view=gdk-2510)
- [PlayStation Trophies API (Community)](https://github.com/andshrew/PlayStation-Trophies)
- [Epic Games](https://www.epicgames.com)
- [eIDAS Specification](https://ec.europa.eu/digital-building-blocks/sites/spaces/eudigital-identity-wallet/pages/694487738/eu-digital-identity-wallet-home)
- [OpenID Foundation](https://openid.net/openid-for-verifiable-credential-self-certification-to-launch-feb-2026/)
- [zk-SNARK research](https://medium.com/@rocketmeupcybersecurity/zero-knowledge-proofs-zkps-for-privacy-preserving-digital-identity-in-decentralized-systems-69ab615473f6)
