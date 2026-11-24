---
title: Idiomark Enhancement Proposals（PEP）
sidebar_label: PEPs Overview
description: コア Idiomark の拡張とバリアント
---

# Idiomark Enhancement Proposals（PEP）

Idiomark Enhancement Proposals（PEP）は、特定のユースケース、ドメイン、コミュニティに向けてコア Idiomark を拡張する設計ドキュメントです。各 PEP はコア仕様との後方互換性を維持しながら、専門的な機能を追加します。

## PEP とは？

**PEP** とは：

- ✅ コア Idiomark の**拡張**である
- ✅ Idiomark v1.0+ と**後方互換性**がある
- ✅ コア仕様とは**独立したバージョニング**を持つ
- ✅ **コミュニティ駆動**であり、提案を受け付けている

PEP は**次のものではない**：

- ❌ コアプロトコルの置き換え
- ❌ Idiomark への破壊的変更
- ❌ プロプライエタリまたはクローズドな仕様

## アクティブな PEP {#active-peps}

### Standards Track

これらの PEP は、プロトコルへの新機能と拡張を定義します：

| PEP                 | タイトル       | ステータス | 説明                                                   |
| ------------------- | ----------- | ------ | ------------------------------------------------------------- |
| [PEP-0](/whitepaper/peps/pep-0000) | **Idiomark-Fun** | Final  | GitHub/Twitter 向けのバイラルなパーソナリティ・ミントツール             |
| [PEP-1](/whitepaper/peps/pep-0001) | **IdiomarkD**    | Active | 開発者向け拡張（コーディングスタイル、ワークフロー、ツール）         |
| [PEP-2](/whitepaper/peps/pep-0002) | **IdiomarkH**    | Draft  | ヘルスケア拡張（患者とのコミュニケーション、ヘルスリテラシー） |
| [PEP-3](/whitepaper/peps/pep-0003) | **IdiomarkA**    | Draft  | アナリティクス拡張（時間軸トラッキング、比較メトリクス）  |

### Informational

これらの PEP は、ガイドラインとベストプラクティスを提供します：

| PEP | タイトル          | ステータス | 説明                           |
| --- | -------------- | ------ | ------------------------------------- |
| TBD | Best Practices | -      | Idiomark 実装のためのガイドライン     |
| TBD | Security Guide | -      | Idiomark ツールのセキュリティに関する考慮事項 |

## PEP ステータスの定義

| ステータス        | 意味                                              |
| ------------- | ---------------------------------------------------- |
| **Draft**     | 作業中、本番環境には未対応           |
| **Review**    | 提案が完成し、コミュニティのフィードバックを募集中         |
| **Final**     | 受理され確定した仕様                 |
| **Active**    | Final + アクティブにメンテナンスされているリファレンス実装 |
| **Withdrawn** | 提案者が提案を取り下げた                         |
| **Rejected**  | コミュニティが提案を拒否した                      |

## PEP の使い方

### ユーザー向け

**ユースケースに応じて PEP を選択：**

- 🎮 **バイラルツールを作りたい？** → PEP-0（Idiomark-Fun）を使う
- 💻 **開発者向けアプリ？** → PEP-1（IdiomarkD）を使う
- 🏥 **ヘルスケアアプリケーション？** → PEP-2（IdiomarkH）を使う [Draft]
- 📊 **アナリティクスプラットフォーム？** → PEP-3（IdiomarkA）を使う [Draft]

**PEP はモジュール式**です - 1 つのプロファイルに複数の PEP を組み合わせられます：

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* development traits */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### 開発者向け

**PEP サポートの実装：**

1. **コア Idiomark から始める** - まず Idiomark v1.0 を実装する
2. **PEP 拡張を追加する** - `extensions.<pep-name>` フィールドをパースする
3. **グレースフルデグレード** - 不明な PEP は無視する
4. **スキーマを検証する** - PEP 固有のバリデーターを使用する

**例：**

```typescript
import { validateIdiomark } from "@idiomark/validator";
import { validateIdiomarkD } from "@idiomark/idiomarkd";

const profile = JSON.parse(idiomarkFile);

// Validate core Idiomark
if (!validateIdiomark(profile)) {
  throw new Error("Invalid Idiomark profile");
}

// Validate IdiomarkD extension (if present)
if (profile.extensions?.idiomarkd) {
  if (!validateIdiomarkD(profile.extensions.idiomarkd)) {
    console.warn("Invalid IdiomarkD extension, ignoring");
    delete profile.extensions.idiomarkd;
  }
}
```

## 新しい PEP の提案

Idiomark 拡張のアイデアをお持ちですか？提案の手順は次のとおりです：

### 1. 既存の PEP を確認する

重複を避けるため、[アクティブな PEP](#active-peps) を確認してください。

### 2. テンプレートを使う

[PEP テンプレート](https://github.com/idiomark/idiomarkengine/blob/main/docs-site/docs/whitepaper/peps/template.md)から提案の構成を始めてください。

### 3. PEP をドラフトする

以下を含めてください：

- **概要** - これはどんな問題を解決するのか？
- **仕様** - 技術的な詳細とスキーマ
- **根拠** - なぜこのアプローチなのか？
- **後方互換性** - コア Idiomark とどう相互作用するのか？
- **リファレンス実装** - 拡張を実証する動作するコード

### 4. レビューに提出する

[Idiomark リポジトリ](https://github.com/idiomark/idiomarkengine)に PEP ドラフトのプルリクエストを出してください。

### 5. コミュニティのフィードバック

フィードバックに対応し、提案を反復し、懸念に対処してください。

### 6. 最終承認

コンセンサスが形成されたら、PEP は **Final** ステータスに移行します。

## PEP ガバナンス

### 誰が PEP を提案できるのか？

**誰でも！** PEP はコミュニティ駆動です。コアプロトコルが対応していないユースケースがあれば、拡張を提案してください。

### 誰が PEP を承認するのか？

**Idiomark コアチーム**がコミュニティの意見を踏まえて提案をレビューします。承認基準：

- ✅ 実際の問題を解決する
- ✅ 後方互換性を維持する
- ✅ リファレンス実装がある（またはその明確な道筋がある）
- ✅ 既存の PEP と重複しない
- ✅ Idiomark の設計原則に従う

### PEP は拒否され得るのか？

はい。一般的な拒否理由：

- ❌ 後方互換性を壊す
- ❌ 狭すぎる／特殊すぎる（ツールとして実装すべきで PEP であるべきでない）
- ❌ 既存の機能と重複している
- ❌ コミュニティのサポートが欠けている
- ❌ セキュリティ／プライバシーへの懸念

## PEP の設計原則

すべての PEP は次の原則に従うべきです：

### 1. 後方互換

PEP は既存の Idiomark 実装を壊しては**なりません（MUST NOT）**。PEP をサポートしないツールは次のことができるべきです：

- コア Idiomark フィールドをパースできる
- PEP 拡張を問題なく無視できる
- PEP データなしで機能できる

### 2. 名前空間化

PEP は一意の名前空間で `extensions` フィールド内に存在します：

```json
{
  "extensions": {
    "idiomarkd": {
      /* PEP-1 data */
    },
    "idiomarkh": {
      /* PEP-2 data */
    }
  }
}
```

### 3. 独立したバージョニング

各 PEP はコア Idiomark とは独立した独自のバージョンを持ちます：

```json
{
  "idiomark": "1.0.0",
  "extensions": {
    "idiomarkd": {
      "version": "1.2.0" // ← PEP-specific version
    }
  }
}
```

### 4. 要件の宣言

PEP は、どのコア Idiomark バージョンを必要とするかを宣言しなければなりません：

```yaml
---
pep: 1
requires: Idiomark v1.0+
---
```

### 5. プライバシーへの配慮

PEP は次のことをすべきです（SHOULD）：

- 機密データの収集を最小化する
- オプトイン／オプトアウトをサポートする
- データポータビリティを可能にする
- プライバシーへの影響を文書化する

## よくある質問

### Q: 複数の PEP を一緒に使えますか？

**A:** はい！PEP はコンポーザブルになるよう設計されています。1 つのプロファイルに複数の拡張を含められます。

### Q: 2 つの PEP が競合したらどうなりますか？

**A:** PEP は競合を避けるよう設計されるべきです。競合が生じた場合は、PEP ガバナンスプロセスが解決します。

### Q: 自社用のプライベートな PEP を作れますか？

**A:** はい、ただしそれは「公式」の PEP にはなりません。`extensions` フィールドを独自の名前空間（例：`extensions.acme-corp`）で使用できます。

### Q: どのツールがどの PEP に対応しているかはどう分かりますか？

**A:** ツールは PEP サポートを文書化すべきです。次のようなバッジを探してください：

- ✅ Idiomark v1.0 対応
- ✅ PEP-1（IdiomarkD）対応
- ⚠️ PEP-3（IdiomarkA）部分対応

### Q: PEP はコアプロトコルの一部になれますか？

**A:** はい！PEP が広く採用されれば、将来のメジャーバージョン（例：Idiomark v2.0）でコア仕様に昇格する可能性があります。

## 関連ドキュメント

- [コアプロトコル仕様](/whitepaper/v1/specification) - 基本の Idiomark 仕様
- [貢献ガイド](/contributing) - Idiomark への貢献方法

## 参加する

- 💬 **PEP について議論する** - [Idiomark Discord](https://discord.gg/idiomark) に参加する
- 📝 **PEP を提案する** - 提案を添えて PR を出す
- 🐛 **Issue を報告する** - 既存の PEP のバグを報告する
- ⭐ **GitHub でスターをつける** - サポートを表明する

---

**最終更新:** 2026-02-14  
**メンテナー:** Idiomark Core Team
