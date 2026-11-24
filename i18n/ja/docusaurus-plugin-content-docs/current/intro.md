---
title: Idiomark | AI のためのパーソナリティ特性化
description: 人間のパーソナリティ特性を AI 生成のために取得・保存・活用するための標準化フォーマット。一貫性のある、持ち運べる AI パーソナリティを作れます。
keywords: [idiomark, personality, ai, protocol, characterization, ai personality, digital twin, portable personality]
sidebar_position: 1
slug: /intro
---

# Idiomark — AI のためのパーソナリティ特性化

<div style={{display: 'flex', gap: '0.5rem', marginBottom: '1rem'}}>
  <span style={{
    background: 'rgba(201, 168, 108, 0.15)',
    color: '#C9A86C',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  }}>v1.0 Stable</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>MIT License</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>TypeScript</span>
</div>

**AI パーソナリティに欠けていた標準。** どんなプラットフォームからでもあなたの声を抽出し、単一の `.idiomark` ファイルを生成して、任意の AI システムで使えます。

---

## Idiomark とは？

**Idiomark** は、人の次の性質を記述する JSON ベースのファイルフォーマットです:

- 🗣️ **声 & トーン** - その人がどうコミュニケーションするか
- 📝 **文章パターン** - 文の構造、絵文字の使い方、句読点
- 🧠 **ドメイン知識** - 専門分野と技術的な深さ
- 💭 **価値観 & 信念** - 何を大切にしているか
- 🧠 **認知スタイル** - どう考え、どう問題を解くか
- 🎭 **コミュニケーションスタイル** - 社会的ダイナミクスとインタラクションのパターン
- 🌊 **Big Five 特性** - 開放性、誠実性、外向性、協調性、神経症的傾向

### なぜ Idiomark なのか？

AI モデルはデフォルトでは画一的な応答を生成します。Idiomark ファイルは、AI に**耐久性があり移植可能なパーソナリティプロファイル**を与えます:

- ✅ 一貫性があり、見分けのつく応答を生成できる
- ✅ 細かなパーソナリティのニュアンス（遠回しな表現、絶対的な言い回し、社会的ダイナミクス）を捉えられる
- ✅ 異なる AI システム間でパーソナリティを移植できる
- ✅ 互換性を壊さずにバージョン管理や実験ができる

---

## クイックスタート

:::tip はじめての方へ
[クイックスタートガイド](quickstart.md) から始めれば、5 分以内に最初のパーソナリティプロファイルを作成できます。事前知識は不要です！
:::

### インストール

```bash
# CLI をインストール
npm install -g @idiomark/cli

# またはプロジェクトで使う
npm install @idiomark/core
```

### 基本的な使い方

```bash
# 1. テキストからパーソナリティを抽出
idiomark extract --twitter --github -o my-personality.idiomark.json

# 2. パーソナリティプロファイルを表示
idiomark info my-personality.idiomark.json

# 3. パーソナリティとチャット
idiomark chat my-personality.idiomark.json

# 4. 推論サーバーを起動
idiomark serve my-personality.idiomark.json -p 3000
```

---

## ドキュメント

| ドキュメント                      | 説明                          |
| ----------------------------- | ------------------------------------ |
| [クイックスタート](quickstart.md)  | 5 分でセットアップ      |
| [仕様](spec.md)      | Idiomark ファイルフォーマットの完全な仕様   |
| [CLI リファレンス](cli.md)       | コマンドラインインターフェースのドキュメント |
| [SDK ガイド](sdk.md)           | プログラムからの利用                   |
| [アダプター](adapters/index.md) | カスタムプラットフォームアダプターの構築    |

---

## Idiomark ファイルの構造

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-01-15T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-10-15T00:00:00Z",
        "to": "2025-01-15T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

---

## バージョニング戦略: V1 コア + V2 ベータ

:::info 並行開発モデル
Idiomark は **Meta 流の並行開発** を採用しています — 安定版コアと実験的機能を同時に運用します。つまり、安定した V1 機能に依存しながら、最先端の V2 機能を任意で試すことができます。
:::

| バージョン      | ステータス        | 機能                                                                             |
| ------------ | ------------- | ------------------------------------------------------------------------------------ |
| `1.x.x`      | **Stable**    | V1 コアのパーソナリティ次元（voice、patterns、domains、values、knowledge）         |
| `2.x.x-beta` | **Beta**      | V1 コア + 実験的次元（Big Five、言語マーカー、認知パターン） |
| `1.1.x`      | **Graduated** | 実証済みの V2 機能がコアへ昇格                                                  |

**重要な原則:** 互換性は決して壊しません。V2 機能は **オプション** で **後方互換** です。

実験的機能の完全なドキュメントは [V2 利用ガイド](v2-usage.md) を参照してください。

---

## リンク

- **npm**: [@idiomark/cli](https://www.npmjs.com/package/@idiomark/cli)
- **GitHub**: [idiomark](https://github.com/idiomark/idiomarkengine)
- **Discord**: [コミュニティに参加](https://discord.gg/idiomark)

---

<div align="center">

**AI はあなたらしく話すべきだ、と考える人々が 🤍 を込めて作りました**

</div>
