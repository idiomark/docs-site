---
title: Idiomark-Fun
sidebar_label: Idiomark-Fun
description: GitHub と Twitter 向けのバズり型ペルソナ生成（ミント）ツール
---

# Idiomark-Fun

Idiomark-Fun は、公開されている GitHub と Twitter のデータからペルソナプロファイルを生成する軽量なステートレス Web アプリケーションです。Idiomark エコシステムへの **バズり型の入り口（バイラルオンランプ）** として設計されています。

:::info 設計と利用の違い

- **設計ドキュメント:** [Idiomark-Fun ホワイトペーパー](/whitepaper/idiomark-fun-v0) でアーキテクチャと設計判断を解説しています
- **ガバナンス:** [PEP-0](/whitepaper/peps/pep-0000) が元の提案です
- **このガイド:** Idiomark-Fun の使い方です

:::

## クイックスタート

### Web インターフェース

[fun.idiomark.org](https://fun.idiomark.org) にアクセスしてください（ローカルでは `http://localhost:3000/playground/idiomark-fun`）。

1. ソースを選択: **GitHub** または **Twitter**
2. ユーザー名/ハンドルを入力
3. **Mint Profile** をクリック
4. 好みのフォーマットでダウンロード

### API

**エンドポイント:** `POST /api/mint`

```bash
curl -X POST https://fun.idiomark.org/api/mint \
  -H "Content-Type: application/json" \
  -d '{
    "source": "github",
    "query": "torvalds",
    "options": {
      "limit": 100
    }
  }'
```

**レスポンス:**

```json
{
  "success": true,
  "data": {
    "personality": { /* Idiomark personality object */ },
    "metadata": {
      "samples_analyzed": 150,
      "sources": ["github"],
      "generated_at": "2026-02-14T12:00:00Z",
      "confidence": 0.85
    },
    "fun": {
      "roast": "Your commits have more exclamation points than a teenager's texts!!!",
      "facts": [
        "Uses 🔥 52 times. It's fine. Everything's fine.",
        "Commits 40% more on Fridays (TGIF?)"
      ],
      "spiciness": 72
    },
    "exports": {
      "tavern_card": { /* Silly Tavern V2 card */ },
      "idiomark_file": { /* Standard Idiomark file */ },
      "system_prompt": "You are an AI coding assistant...",
      "markdown": "# Personality Profile..."
    }
  }
}
```

## エクスポート形式

### 1. Silly Tavern カード

`extensions.idiomark` に Idiomark データを含む、V2/V3 仕様への完全準拠です。

```json
{
  "spec": "chara_card_v2",
  "spec_version": "2.0",
  "data": {
    "name": "username",
    "description": "Uses 🔥 way too much • Idiomark profile",
    "extensions": {
      "idiomark": {
        "idiomark": "1.0.0",
        "personality": { /* Full Idiomark object */ }
      }
    }
  }
}
```

### 2. システムプロンプト

Cursor、VS Code、その他の LLM インターフェースに直接貼り付けられます。

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0
- Humor: 0.6/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high

When generating code:
1. Match tone and personality
2. Use similar sentence structures
3. Reflect values and communication style
```

### 3. Idiomark ファイル

将来のツール向けの標準 Idiomark 1.0.0 フォーマットです。

```json
{
  "idiomark": "1.0.0",
  "personality": {
    "voice": { /* ... */ },
    "domains": [ /* ... */ ],
    "values": [ /* ... */ ]
  },
  "metadata": {
    "source": "github",
    "generated_at": "2026-02-14T12:00:00Z"
  }
}
```

### 4. Markdown

絵文字スタイルのセクションを含む、GitHub README 互換のサマリーです。

## Fun レイヤー

Fun レイヤーは次の要素でエンゲージメントを促進します。

### ロースト（毒舌ジョーク）

ペルソナの特性に基づくパターン由来の遊び心のある毒舌です。

| 特性 | ローストパターン |
|-------|---------------|
| フォーマリティが低い（`<0.3`） | カジュアル/ラフなジョーク |
| フォーマリティが高い（`>0.7`） | フォーマル/堅いジョーク |
| 絵文字の使用が多い | 「Is this a commit or a rave?」 |
| 皮肉が強い（`>0.7`） | 「Your commits have negative sincerity」 |

### Fun Facts

統計的な変化（アノマリー）の検出です。

- **金曜日への執着**: 「Commits 40% more on Fridays (TGIF?)」
- **絵文字中毒**: 「Uses 🔥 52 times. It's fine.」
- **多言語クレデンシャル**: 「Fluent in 9 languages. Jack of all trades?」

### Spiciness メーター

ペルソナ特性に基づく 0-100 のスケールです。

```
score = 50  // Base
+20 if casual    -10 if formal
+15 if humorous  +25 if sarcastic
+20 if emoji-heavy
```

## プライバシー

**保存しません:**
- ❌ 生成されたペルソナプロファイル
- ❌ ユーザーのクエリ（どのユーザー名が検索されたか）
- ❌ レート制限ウィンドウを超えた IP アドレス

**保存します:**
- ✅ レート制限カウンター（一時的、TTL 5 分）
- ✅ シェア URL ペイロード（暗号化、24 時間で失効）

## レート制限

- IP ごとに毎分 10 リクエスト
- レート制限エラーには `retry_after` 秒が含まれます

## ローカル開発

```bash
# Terminal 1: Web app
cd web && pnpm dev

# Terminal 2: Idiomark-Fun API (if not using main API)
cd packages/fun-api && pnpm dev
```

**ポート:**
- Web: `3000`
- Idiomark-Fun API: `3002`

## 関連情報

- [Idiomark-Fun ホワイトペーパー](/whitepaper/idiomark-fun-v0) - アーキテクチャと設計
- [PEP-0](/whitepaper/peps/pep-0000) - 元の提案
- [Silly Tavern](https://docs.sillytavern.app/) - キャラクターカードフォーマット
