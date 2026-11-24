---
title: プロトコルバージョニングガイド
sidebar_label: Versioning Guide
description: Idiomark がプロトコルのバージョンと拡張をどのように管理するか
---

# プロトコルバージョニングガイド

このドキュメントは、明確さ、安定性、拡張性を確保するために、Idiomark がバージョン、拡張、ドキュメントをどのように管理しているかを説明します。

## 概要

Idiomark は、IETF RFC、Python PEP、Ethereum EIP といった業界標準に着想を得た**デュアルトラックのバージョニングモデル**に従います：

1. **コアプロトコルのバージョン** - 基礎となる Idiomark 仕様（セマンティックバージョニング）
2. **Idiomark Enhancement Proposals（PEP）** - コアプロトコルの拡張とバリアント

## コアプロトコルのバージョニング

### セマンティックバージョニング

コア Idiomark は [Semantic Versioning 2.0.0](https://semver.org/) を使用します：

```
MAJOR.MINOR.PATCH
```

- **MAJOR**（v1.0 → v2.0）: コア仕様への破壊的変更
- **MINOR**（v1.0 → v1.1）: 後方互換性のある機能追加
- **PATCH**（v1.0.0 → v1.0.1）: 後方互換性のあるバグ修正

### バージョンのライフサイクル

各 major/minor バージョンは次のライフサイクルを辿ります：

```
Draft → Review → Stable → Superseded → Deprecated
```

| ステータス         | 説明                        | サポートレベル       |
| -------------- | ---------------------------------- | ------------------- |
| **Draft**      | 活発に開発中           | 実験的な用途のみ   |
| **Review**     | 機能完成、フィードバック募集中 | ベータテスト        |
| **Stable**     | 本番環境対応、推奨      | フルサポート        |
| **Superseded** | より新しいバージョンに置き換え済み          | メンテナンスのみ    |
| **Deprecated** | サポート終了がアナウンス済み              | セキュリティ修正のみ |

### 現在のバージョン

| バージョン  | ステータス     | リリース日   | EOL 日   |
| -------- | ---------- | ---------- | ---------- |
| **v2.0** | Draft      | TBD        | -          |
| **v1.0** | Stable     | 2025-01-15 | TBD        |
| **v0.0** | Superseded | 2024-06-01 | 2026-06-01 |

## Idiomark Enhancement Proposals（PEP）

### PEP とは？

**PEP** は次のような設計ドキュメントです：

- 特定のユースケースに向けてコア Idiomark プロトコルを拡張する
- コア仕様との後方互換性を維持する
- どのコアプロトコルバージョンを必要とするかを宣言する
- 独自のバージョンとライフサイクルを持つ

### PEP の採番

PEP は 0 から順に採番されます：

- **PEP-0**: Idiomark-Fun（バイラル／実験的）
- **PEP-1**: IdiomarkD（開発者向け拡張）
- **PEP-2**: IdiomarkH（ヘルスケア拡張）[Draft]
- **PEP-3**: IdiomarkA（アナリティクス拡張）[Draft]

### PEP の構成

各 PEP は次のテンプレートに従います：

```markdown
---
pep: <number>
title: <descriptive title>
status: Draft | Review | Final | Active | Withdrawn | Rejected
type: Standards Track | Informational | Process
created: <YYYY-MM-DD>
requires: Idiomark v<X.Y>+
replaces: <PEP number(s)> (optional)
superseded-by: <PEP number(s)> (optional)
---

# Abstract

Brief (200-word) summary of the proposal.

# Motivation

Why does this extension exist? What problem does it solve?

# Specification

Technical details of the extension.

# Rationale

Design decisions and alternatives considered.

# Backwards Compatibility

How does this interact with the core protocol?

# Reference Implementation

Link to working code demonstrating the extension.

# Security Considerations

Potential security implications.

# Copyright

License information.
```

### PEP ステータスのワークフロー

```
Draft → Review → Final → Active
  ↓       ↓
Withdrawn  Rejected
```

| ステータス        | 説明                                          |
| ------------- | ---------------------------------------------------- |
| **Draft**     | 作業中、レビューには未対応               |
| **Review**    | 提案が完成し、コミュニティのフィードバックを募集中         |
| **Final**     | 受理され確定した仕様                 |
| **Active**    | Final + アクティブにメンテナンスされているリファレンス実装 |
| **Withdrawn** | 提案者が提案を取り下げた                         |
| **Rejected**  | コミュニティが提案を拒否した                      |

### PEP のタイプ

| タイプ                | 目的                     | 例              |
| ------------------- | --------------------------- | -------------------- |
| **Standards Track** | 新機能／拡張     | IdiomarkD、IdiomarkH           |
| **Informational**   | 設計パターン、ガイドライン | ベストプラクティスガイド |
| **Process**         | Idiomark ガバナンスへの変更   | PEP プロセス自体   |

## バージョン管理戦略

### コアプロトコルの場合

**リポジトリ構成：**

```
docs/whitepaper/
├── v0/                 # Genesis version (historical)
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
├── v1/                 # Current stable version
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
└── v2/                 # Future vision
    ├── index.md
    ├── specification.md
    ├── architecture.md
    └── examples.md
```

**不変性ルール：**

- バージョンが **Stable** とマークされた後、その仕様ファイルは**不変**です
- バグ修正は正誤表（errata）ドキュメントに記載し、元の仕様には手を入れません
- 破壊的変更には新しいメジャーバージョンが必要です

### PEP の場合

**リポジトリ構成：**

```
docs/whitepaper/peps/
├── pep-0000.md         # PEP-0: Idiomark-Fun
├── pep-0001.md         # PEP-1: IdiomarkD
├── pep-0002.md         # PEP-2: IdiomarkH (Draft)
├── pep-0003.md         # PEP-3: IdiomarkA (Draft)
└── template.md         # PEP template for new proposals
```

**バージョニング：**

- 各 PEP は独自のバージョンを持つ（例：IdiomarkD v1.2）
- PEP はコアプロトコルバージョンとの互換性を宣言する
- 例: `requires: Idiomark v1.0+` は「v1.0 以降で動作する」を意味する

## ドキュメントナビゲーション

### Docusaurus のメニュー構成

```
📜 Idiomark Whitepaper
├── 📘 Core Protocol
│   ├── v0.0 (Genesis)
│   ├── v1.0 (Current) ⭐
│   └── v2.0 (Vision)
│
└── 🧩 Extensions (PEPs)
    ├── PEP-0: Idiomark-Fun (Viral)
    ├── PEP-1: IdiomarkD (Development)
    ├── PEP-2: IdiomarkH (Healthcare) [Draft]
    └── PEP-3: IdiomarkA (Analytics) [Draft]
```

### URL 構成

```
/docs/whitepaper/v1/                    # Core protocol v1.0
/docs/whitepaper/v2/                    # Core protocol v2.0
/docs/whitepaper/peps/pep-0000          # PEP-0: Idiomark-Fun
/docs/whitepaper/peps/pep-0001          # PEP-1: IdiomarkD
```

## 新しい拡張を提案する方法 {#how-to-propose-a-new-extension}

### 1. 既存の PEP を確認する

新しい PEP を作る前に、重複を避けるため既存の提案を確認してください。

### 2. PEP をドラフトする

[PEP テンプレート](./peps/template.md)を使って提案を構成してください。

### 3. レビューに提出する

`docs/whitepaper/peps/` に PEP ドラフトを添えてプルリクエストを出してください。

### 4. コミュニティのフィードバック

フィードバックに対応し、提案を反復してください。

### 5. 最終承認

コンセンサスが形成されたら、PEP は **Final** ステータスに移行します。

## 実際の事例

### Ethereum のアプローチ

- **Yellow Paper**: コアプロトコル仕様
- **EIP**: 拡張と改善
  - EIP-20: Token Standard
  - EIP-721: NFT Standard
  - EIP-1559: Fee Market

### Python のアプローチ

- **言語仕様**: コア Python
- **PEP**: 改善提案
  - PEP-8: Style Guide
  - PEP-484: Type Hints
  - PEP-3156: Async/Await

### HTTP/IETF のアプローチ

- **コア RFC**: HTTP/1.1（RFC 2616）、HTTP/2（RFC 7540）
- **拡張 RFC**: WebSockets（RFC 6455）、CORS（RFC 6454）

## このモデルの利点

✅ **正典は 1 つ** - 「どの Idiomark ホワイトペーパーを見ればいいのか」という混乱がない  
✅ **明確な拡張機構** - バリアントとユースケースのための PEP  
✅ **プロフェッショナルなバージョン管理** - 安定性のためのセマンティックバージョニング  
✅ **スケーラビリティ** - コアドキュメントを散らかさずに新しい拡張を追加できる  
✅ **業界との整合** - 主要プロトコルで実証済みのパターンに従う  

## FAQ

### Q: IdiomarkD は別のプロトコルですか？

**A:** いいえ。IdiomarkD はコア Idiomark プロトコルの**拡張**（PEP-1）です。Idiomark v1.0 との完全な互換性を保ちながら、開発固有の機能を追加します。

### Q: Idiomark v1.0 と IdiomarkD は一緒に使えますか？

**A:** はい！IdiomarkD は Idiomark v1.0+ を必要とし、それを拡張します。コア Idiomark の機能と IdiomarkD の機能を併用できます。

### Q: Idiomark v2.0 がリリースされたらどうなりますか？

**A:** Idiomark v1.0 は **Superseded** ステータスに移行しますが、引き続きサポートされます。拡張（PEP）は更新に伴い v2.0 との互換性を宣言していきます。

### Q: どのバージョンを使えばいいかはどう分かりますか？

**A:** コアプロトコルの最新の **Stable** バージョン（現在は v1.0）を使ってください。拡張については、ユースケースに合う PEP を選択してください。

### Q: 自分の PEP を作れますか？

**A:** もちろんです！[PEP 提案プロセス](#how-to-propose-a-new-extension)に従って、拡張をコミュニティレビューに提出してください。

## 関連ドキュメント

- [コアプロトコル仕様](./v1/specification.md)
- [PEP テンプレート](./peps/template.md)
- [貢献ガイド](../contributing.md)
- [ロードマップ](../roadmap.md)

---

**最終更新:** 2026-02-14  
**ステータス:** リビングドキュメント  
**メンテナー:** Idiomark Core Team
