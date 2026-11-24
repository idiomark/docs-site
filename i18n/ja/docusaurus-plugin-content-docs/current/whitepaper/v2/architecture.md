# Idiomark v2.0 アーキテクチャ

**ステータス**: Vision | **バージョン**: 2.0.0 | **日付**: 2026 年 2 月

---

## ユニバーサルコンポーネントの概要

Idiomark v2.0 のビジョンは、無限のプラットフォームサポートのための**ユニバーサルパッケージ**で現在のアーキテクチャを拡張します：

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Universal)                 │
│  • Extended extraction, validation, generation   │
│  • V1 Core + V2 Experimental dimensions        │
│  • Universal adapter framework for community      │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/adapters (∞)              │
│  • 60+ stable adapters (current)            │
│  • Community framework for infinite expansion      │
│  • Any platform with API or public content       │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/cli (Universal)            │
│  • Cross-platform extraction                  │
│  • Universal personality capture             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Universal)           │
│  • Demo and universal results page                 │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/storage (New)               │
│  • Multi-provider cloud storage                     │
│  • Encrypted Idiomark vault                             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                @idiomark/sync (New)                  │
│  • Real-time synchronization across devices        │
└─────────────────────────────────────────────────────┘
```

---

## 拡張データフロー

```
User → CLI → Universal Adapters → Raw Content → Universal Analyzer → Idiomark File v2.0
```

### ユニバーサルアダプターカテゴリ（ビジョン）

| カテゴリ              | 現状 | ビジョン（v2.0）                              |
| --------------------- | ------- | ------------------------------------------ |
| **ソーシャルメディア**      | 12+     | ∞（すべてのプラットフォーム、現在 + 将来）        |
| **開発**       | 7+      | ∞（すべての開発プラットフォーム）              |
| **フォーラム**            | 6+      | ∞（すべてのフォーラムとコミュニティ）             |
| **チャット＆メッセージング**  | 5+      | ∞（すべてのコミュニケーションプラットフォーム）            |
| **コンテンツプラットフォーム** | 12+     | ∞（すべてのコンテンツ制作プラットフォーム）         |
| **プロフェッショナル**      | 3+      | ∞（すべてのプロフェッショナルネットワーク）              |
| **ゲーミング**            | 7+      | ∞（すべてのゲーミングプラットフォーム）                   |
| **ヘルス＆フィットネス**  | 4+      | ∞（すべてのヘルスプラットフォーム）                   |
| **メール**             | 2+      | ∞（すべてのメールプロバイダー）                    |
| **任意のプラットフォーム**      | —       | 無限の拡張のためのユニバーサルフレームワーク |

---

## ユニバーサルコアの責務

| コンポーネント         | V1.0（現行）                                              | V2.0（ビジョン）                                                         |
| ----------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| **@idiomark/core**     | V1 ディメンション（voice、patterns、domains、values、knowledge） | V1 + V2 ディメンション（Big Five、言語マーカー、認知パターン） |
| **@idiomark/adapters** | 60 のプラットフォームアダプター                                        | ユニバーサルフレームワーク + コミュニティ駆動の無限アダプター              |
| **@idiomark/cli**      | V1 の抽出と検証                                | ユニバーサル抽出 + v2 ディメンション分析                          |
| **@idiomark/web**      | V1 デモインターフェース                                           | すべてのディメンションをサポートするユニバーサルインターフェース                         |

---

## コミュニティアダプターフレームワーク

v2.0 のビジョンには、**コミュニティ駆動のアダプターレジストリ**が含まれます：

```typescript
// Universal Adapter Interface
interface UniversalAdapter {
  register(): Promise<void>;
  fetchContent(user: string): Promise<UniversalContent[]>;
  normalizeContent(raw: any): UniversalNormalizedContent;
}

// Community contributions
interface AdapterRegistry {
  list(): Promise<AdapterMetadata[]>;
  verify(adapter: UniversalAdapter): Promise<boolean>;
  submit(adapter: UniversalAdapter): Promise<void>;
}
```

**→ あらゆる開発者が、任意のプラットフォーム向けのアダプターを構築し提出できます。**

---

## システムの制限（現行 → ビジョン）

| 領域                       | 現行（V1.0）         | ビジョン（V2.0）                                                       |
| -------------------------- | ---------------------- | ------------------------------------------------------------------- |
| **プラットフォームカバレッジ**      | 60 アダプター            | コミュニティフレームワーク経由で ∞ アダプター                                  |
| **パーソナリティディメンション** | V1 コア（5 ディメンション） | V1 + V2 拡張（Big Five、言語マーカー、認知パターン） |
| **言語サポート**       | 8 言語            | ユニバーサル（全言語）                                           |
| **認証**         | 手動 API キー        | ユニバーサル OAuth フロー                                                |
| **ストレージ**                | ローカルファイル            | 暗号化クラウドストレージ + 同步                                      |

---

## コミュニティ貢献アーキテクチャ

```
┌───────────────────────────────────────────────────┐
│              Community Contributors                │
│  • Adapter developers                          │
│  • Platform maintainers                     │
│  • Test suite contributors                  │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│         Adapter Registry & Verification          │
│  • Automated testing                       │
│  • Schema validation                      │
│  • Quality metrics                          │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│            Universal Adapter Repository         │
│  • All verified adapters                    │
│  • Community ratings                        │
│  • Usage statistics                         │
└───────────────────────────────────────────────────┘
```

---

## データプライバシーアーキテクチャ

### プライバシー原則（v2.0）

| 原則                  | 実装                                |
| -------------------------- | --------------------------------------------- |
| **ユーザーの同意**           | プラットフォームごとの明示的なオプトイン             |
| **データ最小化**      | 必要なパーソナリティデータのみ収集       |
| **削除の権利**      | ユーザーはクラウドストレージから Idiomark ファイルを削除できる |
| **生データ非保存**         | 生のプラットフォームデータは永続保存しない    |
| **クライアントサイド暗号化** | クラウドアップロード前の AES-256-GCM               |

### 暗号化ストレージフロー

```
Local Idiomark File
       ↓
Client-Side Encryption (AES-256-GCM)
       ↓
Encrypted Upload to @idiomark/storage
       ↓
Decryption on Device
       ↓
Universal Usage
```

---

## 次世代 AI 統合

あらゆる AI システム向けのユニバーサルパーソナリティ注入：

```typescript
// Works with any AI provider
const providers = ["openai", "anthropic", "google", "meta", "cohere", "xai"];

for (const provider of providers) {
  const response = await provider.generate({
    prompt: userQuery,
    personality: universalIdiomark, // Same Idiomark file works everywhere
    dimensions: ["v1", "v2"], // Include all personality dimensions
    model: "latest",
  });

  console.log(`${provider}:`, response.content);
}
```

---

## パフォーマンス目標（v2.0 ビジョン）

| メトリクス               | V1.0         | V2.0 目標                   |
| -------------------- | ------------ | ----------------------------- |
| **抽出時間**  | 30 秒未満       | 60 秒未満（v2 ディメンション込み）   |
| **ファイルサイズ**        | 約 50KB      | 約 100KB（v2 ディメンション込み） |
| **アダプターカバレッジ** | 60 プラットフォーム | コミュニティ経由で ∞ プラットフォーム |
| **言語サポート** | 8 言語  | ユニバーサル（全言語）     |

---

**Copyright © 2026 Idiomark Contributors**

**ライセンス**: MIT
