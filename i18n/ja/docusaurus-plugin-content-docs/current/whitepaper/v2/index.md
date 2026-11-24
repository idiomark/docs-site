# Idiomark v2: パーソナリティキャプチャの未来

**ステータス**: Vision | **バージョン**: 2.0.0 | **日付**: 2026 年 2 月

*このドキュメントは Idiomark の将来ビジョンを記録したものです。現在の安定版仕様については [v1.0](/whitepaper/v1) を参照してください。*

---

## 概要

Idiomark v2 は、プロトコルを**ユニバーサルなパーソナリティキャプチャ**へと拡張します — コミュニティ駆動のアダプターによるプラットフォームサポートの拡大と、確立された心理学的フレームワークによるパーソナリティ分析の深化です。

このドキュメントは Idiomark の進化のロードマップを記述します：60 以上のアダプターから無限のプラットフォームサポートへ、そしてコアのパーソナリティディメンションから包括的な心理学的モデリングへ。

---

## 目次

1. [ユニバーサルビジョン](#1-universal-vision)
2. [拡張パーソナリティディメンション](#2-extended-personality-dimensions)
3. [ユニバーサルアダプターフレームワーク](#3-universal-adapter-framework)
4. [クロスプラットフォームナレッジグラフ](#4-cross-platform-knowledge-graphs)
5. [文化的適応](#5-cultural-adaptation)
6. [時間軸のパーソナリティ進化](#6-temporal-personality-evolution)
7. [バイナリフォーマット](#7-binary-format)
8. [ロードマップ](#8-roadmap)

---

## 1. ユニバーサルビジョン {#1-universal-vision}

### 1.1 多から無限へ

Idiomark v2 は、あらゆる開発者が任意のプラットフォーム向けアダプターを構築できる**コミュニティアダプターフレームワーク**を導入します。

これにより次が可能になります：

- **あらゆるプラットフォーム** — 開発者が公開コンテンツを持つプラットフォーム向けアダプターを作成する
- **将来性** — コミュニティがアダプターを作ることで新しいプラットフォームがサポートされる
- **グローバルスケール** — ローカルプラットフォーム、地域ネットワーク、ニッチなコミュニティ

### 1.2 ユニバーサルパーソナリティキャプチャ

現在のディメンション（voice、patterns、domains、values、knowledge）を超えて、v2 は次を導入します：

| カテゴリ | ステータス |
|----------|--------|
| **コアディメンション** | ✅ Voice、patterns、domains、values、knowledge |
| **Big Five** | 🔄 Openness、conscientiousness、extraversion、agreeableness、neuroticism |
| **言語マーカー** | 🔄 一人称／三人称の使用、代名詞パターン、冠詞の比率 |
| **認知パターン** | 🔄 分析的／具体的思考、物語構造 |
| **文化的ディメンション** | ⏳ 文化ごとのコミュニケーションスタイル |
| **時間軸の進化** | ⏳ 時間経過に伴うパーソナリティの変化 |

---

## 2. 拡張パーソナリティディメンション {#2-extended-personality-dimensions}

### 2.1 Big Five の統合

```json
{
  "personality_v2": {
    "big_five": {
      "openness": 0.92,
      "conscientiousness": 0.78,
      "extraversion": 0.65,
      "agreeableness": 0.71,
      "neuroticism": 0.34
    }
  }
}
```

### 2.2 言語マーカー分析

```json
{
  "personality_v2": {
    "linguistic_markers": {
      "first_person_singular": 0.08,
      "first_person_plural": 0.03,
      "second_person": 0.12,
      "third_person": 0.04,
      "articles": 0.15,
      "prepositions": 0.11
    }
  }
}
```

### 2.3 認知パターンの検知

```json
{
  "personality_v2": {
    "cognitive_patterns": {
      "analytical_thinking": 0.87,
      "concrete_thinking": 0.45,
      "abstract_thinking": 0.82,
      "narrative_structure": "linear_with_examples",
      "reasoning_style": "evidence_based"
    }
  }
}
```

---

## 3. ユニバーサルアダプターフレームワーク {#3-universal-adapter-framework}

### 3.1 コミュニティアダプターレジストリ

あらゆる開発者がアダプターを貢献できます：

```typescript
import { UniversalAdapter } from '@idiomark/adapters'

export default class MyPlatformAdapter implements UniversalAdapter {
  async register(): Promise<void> {
    // Register with community registry
  }

  async fetchContent(user: string): Promise<UniversalContent[]> {
    // Fetch from your platform
  }

  normalizeContent(raw: any): UniversalNormalizedContent {
    // Normalize to Idiomark intermediate format
  }
}
```

### 3.2 アダプターの要件

- **スキーマ準拠** — Idiomark 中間フォーマットを出力しなければならない
- **プライバシー** — 公開データのみ、非公開コンテンツは扱わない
- **レート制限** — プラットフォームのレート制限を尊重する
- **テスト** — テストスイートを含めなければならない

### 3.3 プラットフォームカテゴリ

| カテゴリ | 現状 | ビジョン |
|----------|---------|--------|
| ソーシャルメディア | 12+ | ∞ |
| 開発 | 7+ | ∞ |
| フォーラム | 6+ | ∞ |
| コンテンツ | 12+ | ∞ |
| プロフェッショナル | 3+ | ∞ |
| ゲーミング | 7+ | ∞ |
| ヘルス | 4+ | ∞ |
| メール | 2+ | ∞ |
| **合計** | 60 | ∞ |

---

## 4. クロスプラットフォームナレッジグラフ {#4-cross-platform-knowledge-graphs}

複数のプラットフォームにまたがるコンテンツから生まれる専門性を抽出します：

```json
{
  "personality_universal": {
    "domains_unlimited": [
      {
        "name": "cross_platform_development",
        "confidence": 0.94,
        "sources": ["github", "stackoverflow", "devto", "reddit"],
        "evidence_count": 847
      }
    ]
  }
}
```

---

## 5. 文化的適応 {#5-cultural-adaptation}

V2 は、文化的コンテキストに適応する AI 応答を可能にします：

```typescript
const culturalResponse = await reader.respond(
  "Explain this concept",
  {
    targetCulture: "jp",
    formality: "high",
    indirectness: 0.8
  }
)
```

---

## 6. 時間軸のパーソナリティ進化 {#6-temporal-personality-evolution}

パーソナリティが時間とともにどう進化するかを追跡します：

```json
{
  "temporal_evolution": {
    "2024-01": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-06": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-01": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## 7. バイナリフォーマット {#7-binary-format}

V2 は次の目的で `.idiomarkb` バイナリファイルを導入します：

- 効率的な保存と高速なパース
- 追加データ型のサポート
- セクション単位の権限
- 圧縮と暗号化

---

## 8. ロードマップ {#8-roadmap}

### フェーズ 1: 基盤 ✅

- コア Idiomark フォーマット
- 60 以上のアダプター
- CLI、SDK、Web
- 多言語ドキュメント

### フェーズ 2: 拡張ディメンション 🔄

- Big Five の統合
- 言語マーカー
- 認知パターン
- ユニバーサルアダプターフレームワーク

### フェーズ 3: ユニバーサルプラットフォーム ⏳

- 文化的適応
- 時間軸の進化
- コミュニティアダプターマーケットプレイス
- 無限のプラットフォームサポート
- バイナリフォーマット

---

## 結論

Idiomark v2 はパーソナリティキャプチャの未来を表します：

- **無限のプラットフォームサポート** — コミュニティアダプターによるあらゆるプラットフォーム対応
- **拡張ディメンション** — Big Five、言語マーカー、認知パターン
- **文化的適応** — パーソナリティは文化的コンテキストによって異なる
- **時間軸の進化** — 時間経過に伴うパーソナリティの追跡
- **バイナリフォーマット** — 効率的、暗号化、権限つき

このビジョンは Idiomark v1 の安定した基盤の上に築かれ、あらゆるプラットフォーム、文化、コンテキストにおいて本物の人間らしさを感じさせる AI を実現します。

---

**Copyright © 2026 Idiomark Contributors**

**ライセンス**: MIT
