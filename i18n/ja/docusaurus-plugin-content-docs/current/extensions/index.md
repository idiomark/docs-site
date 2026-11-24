---
title: Idiomark 拡張
sidebar_label: 拡張機能の概要
description: 実装済み Idiomark 拡張のユーザーガイド
---

# Idiomark 拡張

拡張機能とは、特定のユースケースに対応するためにコアプロトコルを拡張する **実装済み** の Idiomark 機能強化です。各拡張には独自のユーザーガイド、API リファレンス、サンプルが用意されています。

:::info PEP と拡張の違い

- **PEP** = 拡張を提案したガバナンス文書（[PEP](/whitepaper/peps) を参照）
- **拡張** = 実際に利用できる実装済み機能（このセクション）

:::

## 利用可能な拡張

| 拡張 | PEP | ステータス | 説明 |
|-----------|-----|--------|-------------|
| [**Idiomark-Fun**](/extensions/idiomark-fun) | [PEP-0](/whitepaper/peps/pep-0000) | ✅ Final | GitHub/Twitter 向けのバズり型ペルソナ生成（ミント）ツール |
| [**IdiomarkD**](/idiomarkd) | [PEP-1](/whitepaper/peps/pep-0001) | ✅ Active | コードサンプルからの開発者行動分析 |
| **IdiomarkH** | [PEP-2](/whitepaper/peps/pep-0002) | 📝 Draft | ヘルスケア拡張（患者コミュニケーション） |
| **IdiomarkA** | [PEP-3](/whitepaper/peps/pep-0003) | 📝 Draft | アナリティクス拡張（時系列トラッキング） |

## 拡張の利用

拡張はモジュール化されており、単一の Idiomark プロファイルに組み合わせられます。

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* developer behavioral patterns */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### グレースフルデグラデーション

特定の拡張に対応していないツールは、次のように動作すべきです。

1. コアの Idiomark フィールドを通常どおりパースする
2. 不明な拡張フィールドを無視する
3. 拡張データなしで機能する

## 拡張のライフサイクル

| フェーズ | ステータス | 場所 |
|-------|--------|----------|
| アイデア | Draft PEP | `whitepaper/peps/pep-XXXX.md` |
| 承認済み | Final PEP | `whitepaper/peps/pep-XXXX.md` |
| 実装済み | Active | `extensions/{name}/` または `docs/{name}/` |
| 非推奨 | Withdrawn | PEP インデックスに記載 |

## 拡張の作成

1. **提案** - `whitepaper/peps/` に PEP を作成する
2. **構築** - `packages/` に拡張を実装する
3. **ドキュメント化** - `extensions/{name}/` または `docs/{name}/` にユーザーガイドを追加する
4. **リリース** - サイドバーを更新してリリースする

## 関連情報

- [PEP の概要](/whitepaper/peps) - ガバナンスと仕様
- [サービスカタログ](/service-catalog) - サービスの実行
- [API リファレンス](/api-reference) - コア API ドキュメント
