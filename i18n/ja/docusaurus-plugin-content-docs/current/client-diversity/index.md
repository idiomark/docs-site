---
sidebar_position: 1
title: クライアントの多様性
description: あらゆるプログラミング言語で Idiomark クライアントを構築する
---

# クライアントの多様性

Idiomark は、多言語・多実装での採用を想定して設計されています。このセクションでは、あらゆるプログラミング言語で準拠したクライアントを構築するために必要なすべてを扱います。

## なぜクライアントの多様性なのか？

クライアントの多様性は、健全なプロトコルエコシステムにとって重要です。

- **分散化**: 複数の独立した実装が単一障害点を防ぐ
- **耐障害性**: あるクライアントのバグがすべてのユーザーに影響しない
- **イノベーション**: 異なるチームが異なるアプローチを試せる
- **信頼**: ユーザーは自分の価値観や要件に合ったクライアントを選べる

## クイックスタート

### 1. スキーマを入手する

権威ある JSON Schema 定義は `spec/` ディレクトリにあります。

```
spec/
├── v1/
│   └── idiomark.schema.json      # Stable V1 schema
├── v2/
│   └── idiomark-v2.schema.json   # Experimental V2 schema
└── README.md
```

### 2. ファイルを検証する

```javascript
import Ajv from 'ajv';
import schema from './spec/v1/idiomark.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(schema);

if (validate(idiomarkFile)) {
  console.log('Valid Idiomark file');
} else {
  console.log('Errors:', validate.errors);
}
```

### 3. 適合性テストを実行する

```bash
cd conformance/runners/typescript
pnpm install
pnpm test
```

## ドキュメントセクション

### [プロトコル仕様](/format)

Idiomark ファイル形式のフィールド単位の詳細ドキュメントです。内容は以下を含みます。
- 型定義
- 必須フィールドと任意フィールド
- 検証ルール
- 複数言語の例

### 適合性テスト

公式テストスイートに対して実装を検証する方法です。
- テストベクトルの形式
- 適合性スイートの実行
- 独自のテストランナーの作成

### 認証プログラム

実装を公式に認証してもらえます。
- 認証レベル（Bronze、Silver、Gold）
- 申請プロセス
- 認証済みクライアントのレジストリ

### 実装ガイド

Idiomark クライアント構築のステップバイステップガイドです。
- 言語別の例
- ベストプラクティス
- よくある落とし穴

## 現在の認証済みクライアント

| 実装 | 言語 | レベル | リポジトリ |
|---------------|----------|-------|------------|
| @idiomark/core | TypeScript | Official | [GitHub](https://github.com/idiomark/idiomarkengine) |

認証済み実装の完全なレジストリは近日公開予定です。

## はじめに

1. [仕様](/format) を読む
2. 実装ガイドに従う
3. 適合性スイートを実行する
4. 認証を取得する
