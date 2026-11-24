---
title: 推論エンジン
sidebar_label: 推論
description: AI の応答にパーソナリティを適用する — Idiomark のコアプロダクト
---

# 推論エンジン

`@idiomark/inference` は Idiomark のコアプロダクトです — AI の応答にパーソナリティの特性を適用します。Idiomark ファイルを読み込み、エンジンをプロバイダーに向ければ、すべての応答がキャラクター通りのものになります。

## インストール

```bash
pnpm add @idiomark/inference
```

## クイックスタート

```typescript
import { InferenceEngine, createPrompt } from "@idiomark/inference";

// パーソナリティの Idiomark ファイルを読み込む
const myIdiomark = JSON.parse(fs.readFileSync("my-personality.idiomark.json"));

// エンジンを作成する
const engine = new InferenceEngine({
  idiomark: myIdiomark,
  provider: "anthropic",
  mode: "balanced",
});

// パーソナリティを反映した応答を取得する
const response = await engine.respond("How do I center a div?");
console.log(response.content);
// "Sure thing! 🚀 Just use flexbox or grid..."
```

## 応答モード

パーソナリティが出力に与える影響の強さを制御できます:

| モード     | 説明                                                       |
| ---------- | ----------------------------------------------------------------- |
| `strict`   | パーソナリティに完全に従う — すべての応答がキャラクター通り |
| `balanced` | パーソナリティ + 役に立つこと（デフォルト）— 自然なブレンド               |
| `subtle`   | 軽いパーソナリティのタッチ — スタイルへの影響は最小限             |
| `custom`   | ユーザー定義のミックス — 細かい制御が可能                           |

## プロンプトユーティリティ

パーソナリティを考慮したプロンプトを直接構築できます:

```typescript
import { createPrompt, applyPersonality } from "@idiomark/inference";

// Idiomark データからシステムプロンプトを作成する
const systemPrompt = createPrompt(idiomarkFile);

// 任意のメッセージにパーソナリティを適用する
const enhanced = applyPersonality(message, idiomarkFile);
```

## API リファレンス

| メソッド                | 説明                       |
| --------------------- | --------------------------------- |
| `respond(message)`    | パーソナリティを反映した応答を取得 |
| `setPersonality(idiomark)` | アクティブなパーソナリティを更新     |
| `setMode(mode)`       | 応答モードを変更              |
| `setContext(context)` | 会話履歴を設定          |
| `clearContext()`      | 会話履歴をクリア        |

## エクスポート

```typescript
// エンジン
export { InferenceEngine } from "./inference";

// 型
export type {
  InferenceOptions,
  InferenceResponse,
  ResponseMode,
} from "./types";

// ユーティリティ
export { createPrompt, applyPersonality } from "./prompts";
```

## 関連ドキュメント

- [SDK](./sdk.md) — Idiomark ファイル操作のためのコア SDK
- [CLI](./cli.md) — コマンドラインから Idiomark ファイルを管理
- [例](./examples.md) — エンドツーエンドの使用例
