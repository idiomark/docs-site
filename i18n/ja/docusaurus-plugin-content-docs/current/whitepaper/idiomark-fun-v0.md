# Idiomark-Fun V0: ホワイトペーパー

**日付:** 2026-02-14  
**バージョン:** 0.1.0  
**ステータス:** 公開済み

---

## エグゼクティブサマリー

Idiomark-Fun V0 は、公開されている GitHub および Twitter のデータからパーソナリティプロファイルを生成する、軽量なステートレス Web アプリケーションです。Idiomark エコシステムへのバイラルな入り口として設計されており、Silly Tavern 互換のキャラクターカードエクスポートによる即時の価値提供と、基盤となる Idiomark インフラの力の披露を両立しています。

**主な特徴：**

- **プラットフォームではなくミントツール** - ユーザーはプロファイルを作って去っていく（アカウント不要、永続化なし）
- **公開データのみ使用** - 公開されているソースからの倫理的な抽出
- **多フォーマットエクスポート** - Silly Tavern カード、Idiomark ファイル、system prompt、markdown サマリー
- **エンタメレイヤー** - 遊び心のある "roast me" 洞察とパーソナリティの豆知識がエンゲージメントを駆動
- **ステートレスアーキテクチャ** - データベースなし、一時的なレート制限、サーバーレスデプロイ

---

## 問題の記述

### 課題

Idiomark は、パーソナリティプロファイルを捕捉・共有するための強力で拡張可能なフォーマットです。しかしながら、主流への普及にはいくつかの障壁が存在します：

1. **複雑さの印象** - 技術的なプロトコルはカジュアルなユーザーには威圧的に感じられる
2. **即時価値の欠如** - 「この CLI ツールをインストールしてください」ではバイラル性が弱い
3. **社会的証明の欠如** - ユーザーは結果を友人に簡単に見せられない
4. **楽しさの欠如** - 真面目なドキュメントは自発的な共有を生まない

### 機会

AI 愛好家や技術者はパーソナリティ分析ツールを楽しみます（例："roast me" ブーム、バイラルな Twitter スレッド）。次のような軽量で楽しい体験は：

- **高速な抽出** - 30 秒以内に完了
- **人間が手書き可能** - 手動編集が可能
- すぐに共有可能な結果を届ける
- 既存の AI ツール（Silly Tavern、Cursor、VS Code）と統合する
- セットアップもアカウント作成も不要である

...より広い Idiomark エコシステムへの理想的な**ゲートウェイドラッグ**として機能します。

---

## 設計思想

### 基本原則

**1. ミントする、蓄えない**

私たちはプラットフォームを作っているのではありません。Idiomark ファイルの**ミントマシン**を作っています。ユーザーは訪れ、プロファイルを生成し、ファイルをダウンロードし、去っていきます。永続化もソーシャル機能もなく、次のプロファイルをミントするために戻ってくる理由以外はありません。

**2. 公開データのみ**

パーソナリティの抽出はすべて、公開されているデータから行われます：

- **GitHub:** 公開リポジトリ、コミット、Issue、プルリクエスト、ディスカッション
- **Twitter:** 公開ツイートとリプライ

非公開データには一切アクセスしません。ユーザーからの API キーも不要です。常に明確な開示を行います。

**3. デフォルトでステートレス**

アプリケーションにはユーザーアカウントの概念がありません：

- プロファイルのデータベースなし
- レート制限を超える認証なし
- セッション管理なし
- 共有 URL は 24 時間で失効（一時的なストレージのみ）

**4. 楽しさが先、技術は後**

「エンタメ」レイヤーは付随的なものではなく、主要なプロダクトです：

- ローストはパターンベースでありながらパーソナライズされた印象を与える
- 豆知識は実際の統計的な逸脱から導かれる
- 「辛さメーター」が即座のパーソナリティ評価を提供する
- ビジュアルは遊び心がある（アニメーション、絵文字、グラデーション）

これがバイラル性を駆動し、技術的な実装が Idiomark の能力を実証します。

**5. エクスポートのポータビリティ**

ユーザーを私たちのフォーマットに閉じ込めるべきではありません。すべてのエクスポートフォーマットは他の場所で動作するよう設計されています：

- **Silly Tavern カード** - `extensions.idiomark` 名前空間による V2/V3 スペックへの完全準拠
- **System prompt** - Cursor、VS Code、任意の LLM インターフェースに貼り付け可能
- **Idiomark ファイル** - 将来のツールのための標準プロトコルフォーマット
- **Markdown** - GitHub README 互換、どこでも共有可能

---

## 技術アーキテクチャ

### システム概要

```
┌─────────────────────────────────────────────────────────────────┐
│                     User Browser                          │
├─────────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────┐  POST /api/mint              │
│  │                   │                              │
│  │         ┌────────┴──────────────────┐       │
│  └────┬─────┤ Serverless Edge Function      │
│                 │                                    │
│                 │  ┌──────────────────────────┐      │
│                 │         │                   │      │
│                 │    ┌────────────────┐   │      │
│                 │    │ Idiomark Core &        │      │
│                 │    │ Adapters           │      │
│                 │    └──────────────────┘      │
│                 │                             │      │
│                 └─────────────┬──────────────┘   │
│                                            │      │
└───────────────────────┬────────────────┴──────┘
                    │
                    ▼
           ┌─────────────────────────────────┐
           │  Idiomark File + Exports │
           └─────────────────────────────────┘
                    │
    ┌──────────────┬───────────┐
    │ Silly Tavern │ AI Tools │ Social |
    └──────────────┬───────────┘
```

### コンポーネントアーキテクチャ

#### フロントエンド（`@idiomark/fun-web`）

**フレームワーク:** Next.js 14（App Router）  
**スタイリング:** Tailwind CSS + shadcn/ui コンポーネント  
**アニメーション:** Framer Motion  
**デプロイ:** Vercel Edge（iad1 リージョン）

**コンポーネント：**

- `MintForm` - ソース選択（GitHub/Twitter）+ クエリ入力
- `LoadingState` - 回転するメッセージつきのアニメーションスピナー
- `ResultDisplay` - ロースト、豆知識、ダウンロードつきのタブ式エクスポートインターフェース
- `PersonalityRadar` - Canvas ベースのレーダーチャート可視化

**データフロー：**

1. ユーザーがフォーム送信 → `/api/mint` へ POST
2. API がパーソナリティデータを返す → `localStorage` に保存
3. `/result/[id]` へリダイレクト → localStorage から取得
4. エクスポートオプションつきで結果を表示

サーバー側のセッションストレージはありません。結果はブラウザのメモリ内にのみ存在します。

#### バックエンド（`@idiomark/fun-api`）

**フレームワーク:** Next.js Route Handlers  
**ランタイム:** Vercel Edge Functions  
**レート制限:** インメモリ Map（開発環境）、Upstash Redis（本番環境）  
**LLM プロバイダー:** Mock（開発環境）、Anthropic/OpenAI（本番環境）

**API エンドポイント:** `POST /api/mint`

**リクエストスキーマ：**

```typescript
{
  source: "github" | "twitter",
  query: string,
  options?: {
    limit?: number,        // Default: 100
    includeReplies?: boolean
  }
}
```

**レスポンススキーマ：**

```typescript
{
  success: boolean,
  data?: {
    personality: IdiomarkFile,           // Full Idiomark personality object
    metadata: {
      samples_analyzed: number,
      sources: string[],
      generated_at: ISO8601,
      confidence: number
    },
    fun: {
      roast: string,                // Playful insult
      facts: string[],             // Fun insights
      spiciness: number            // 0-100 scale
    },
    exports: {
      tavern_card: TavernCardV2,    // Primary format
      idiomark_file: IdiomarkFile,           // Protocol format
      system_prompt: string,          // For Cursor/etc.
      markdown: string                // README format
    }
  },
  error?: {
    code: "RATE_LIMITED" | "INVALID_REQUEST" | "EXTRACTION_FAILED",
    message: string,
    retry_after?: number            // Seconds until retry
  }
}
```

#### エンタメレイヤージェネレーター

**ロースト生成**（`lib/roasts.ts`）

パーソナリティ特性へのパターンベースのマッチング：

- **低フォーマル（&lt;0.3）** → カジュアル／短文ジョーク
- **高フォーマル（&gt;0.7）** → フォーマル／堅苦しいジョーク
- **絵文字多用** → "Is this a commit or a rave?"
- **高皮肉（&gt;0.7）** → "Your commits have negative sincerity"
- **過度な大文字** → "YOUR CODE IS SO LOUD!!!"

辛さ（スパイス）の計算：

```typescript
score = 50  // Base
+20 if casual          -10 if formal
+15 if humorous        +25 if sarcastic
+20 if emoji-heavy    +10 if exclamations
+15 if all-caps
→ Clamped to 0-100
```

**豆知識の生成**（`lib/fun-facts.ts`）

統計的な逸脱の検知：

```typescript
// Friday obsession
if (fridayCommits > avgCommits * 1.3)
  → "Commits 40% more on Fridays (TGIF?)"

// Efficiency legend?
if (shortestCommit < 15 chars)
  → "Shortest commit: 8 chars. Legend or lazy?"

// Emoji addiction
if (topEmojiCount > totalCommits * 0.5)
  → "Uses 🔥 52 times. It's fine. Everything's fine."

// Polyglot cred
if (languages.length > 5)
  → "Fluent in 9 languages. Jack of all trades, master of none?"
```

#### エクスポートフォーマッター

**Silly Tavern カード**（`lib/exporters/tavern-card.ts`）

```typescript
{
  spec: "chara_card_v2",
  spec_version: "2.0",
  data: {
    name: "username",
    description: "Uses 🔥 way too much • Idiomark profile",
    personality: "casual coder",
    first_mes: "Hey! I'm username, ready to pair program.",
    extensions: {
      idiomark: {                          // ← Idiomark namespace
        idiomark: "1.0.0",
        personality: { /* Full Idiomark object */ },
        metadata: {
          generated_at: "2026-02-14T...",
          source: "github",
          fun_version: "0.1.0"
        }
      }
    }
  }
}
```

**重要な設計判断：** `extensions` フィールドは V2/V3 スペックにおいて必須であり、アプリ固有のデータのために明示的に設計されたものです。`idiomark` 配下の名前空間にすることで、カードとともに完全な Idiomark データが確実に運ばれる一方で、競合を防ぎます。

**System Prompt**（`lib/exporters/system-prompt.ts`）

LLM 向けに整形されたパーソナリティ注入：

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0 (casual)
- Humor: 0.6/1.0 (humorous)
- Sarcasm: 0.3/1.0
- Enthusiasm: 0.7/1.0
- Directness: 0.5/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high
- Punctuation: 0.4 exclamations per sentence

[... domains, values, knowledge base ...]

When generating code:
1. Match tone and personality described above
2. Use similar sentence structures and emoji usage
3. Reflect values and communication style
4. Draw from domains and knowledge areas listed
```

これにより、ユーザーは Cursor、VS Code 拡張、または任意の LLM インターフェースに貼り付けるだけで、「自分自身を AI ペアプログラマーとして」得られます。

---

## データフローとプライバシー

### 抽出パイプライン

```
Public Data Source
     │
     ▼
┌─────────────────┐
│  Platform Adapter  │ (GitHubAdapter / TwitterAdapter)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  PersonalityAnalyzer │ (Idiomark Core)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Raw Content       │ [{ id, text, timestamp, platform }]
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Fun Layer        │ Roast + Facts + Spiciness
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Export Formatters │ (4 formats)
└────────┬─────────┘
     │
     ▼
  [ Browser Download ]
```

### レート制限戦略

**インメモリストア**（開発環境）：

```typescript
class MemoryRateLimitStore {
  private store = Map<string, { count; resetTime }>;

  async increment(key: string) {
    const entry = this.store.get(key) || { count: 0, resetTime: now + 60000 };
    entry.count++;
    this.store.set(key, entry);
    return entry.count;
  }
}
```

**本番環境の推奨:** IP アドレスごとに 5 分 TTL の Upstash Redis。

**制限値：**

- IP あたり毎分 10 リクエスト
- レート制限エラーには `retry_after` 秒が含まれる
- バースト許容なし（乱用防止）

### プライバシー保証

**私たちは保存しません：**

- ❌ 生成されたパーソナリティプロファイル
- ❌ ユーザーのクエリ（どのユーザー名が検索されたか）
- ❌ レート制限ウィンドウ（5 分 TTL）を超えた IP アドレス
- ❌ リクエスト間の任意の相関情報

**私たちが保存するもの：**

- ✅ レート制限カウンタ（一時的、IP ベースのみ）
- ✅ 共有 URL ペイロード（暗号化、24 時間で失効）

**公開データの開示：**  
ホームページでの明確なメッセージ：

- 「アカウント不要」バッジ
- 「トラッキングなし」バッジ
- 「公開データのみ使用」バッジ
- データソースを説明する FAQ セクション

---

## 統合ポイント

### Silly Tavern

**フォーマット:** `extensions.idiomark` 経由の Character Card V2/V3  
**互換性:** 100% - すべてのモダンな Tavern クライアントで動作  
**ユーザーフロー:** カードをダウンロード → カードをインポート → extensions フィールド内に完全な Idiomark データ  
**名前空間:** `extensions.idiomark.*` が競合を防止

### Cursor / VS Code 拡張

**フォーマット:** プレーンテキストの system prompt  
**互換性:** カスタム指示を受け付ける任意の LLM インターフェース  
**ユーザーフロー:** プロンプトをコピー → 設定に貼り付け → AI がパーソナリティをモデル化  
**利点:** ファイルのインポートなしで即座に有用

### 将来の Idiomark ツール

**フォーマット:** 標準の Idiomark 1.0.0 JSON ファイル  
**互換性:** Idiomark スペックを実装する任意の将来ツール  
**ユーザーフロー:** Idiomark ファイルをダウンロード → 将来のツールにインポート  
**拡張性:** メタデータつきの完全なパーソナリティオブジェクト

### ソーシャル共有

**フォーマット:** 絵文字スタイルのセクションつき markdown サマリー  
**互換性:** GitHub README、ソーシャルメディア、フォーラム  
**ユーザーフロー:** markdown をコピー → どこにでも貼り付け → ビジュアルプロファイル  
**バイラル性:** "roast me" エンゲージメント用のスクリーンショット／テキスト共有が容易

---

## 実装ステータス

### 完了（V0）

✅ **インフラ**

- モノレポ構成（`@idiomark/fun-web`、`@idiomark/fun-api`）
- App Router つき Next.js 14
- shadcn/ui コンポーネントライブラリ
- Framer Motion アニメーション
- Vercel デプロイ設定

✅ **API**

- レート制限つき `/api/mint` エンドポイント
- GitHub アダプター統合
- モックプロバイダーつき PersonalityAnalyzer
- エンタメレイヤージェネレーター（ローストパターン 6 種、豆知識ジェネレーター 5 種）
- エクスポートフォーマッター 4 種（Tavern、Idiomark、system prompt、markdown）

✅ **フロントエンド**

- ミントフォーム（GitHub/Twitter ソース選択）
- 回転メッセージつきローディングアニメーション
- タブ式エクスポートつき結果表示
- パーソナリティレーダーチャート可視化
- Framer Motion エントランスアニメーション

✅ **テスト**

- API、ジェネレーター、フォーマッター横断の 75 以上のテスト
- レートリミッターのテストカバレッジ
- すべてのパーソナリティタイプに対するローストパターンカバレッジ

### 先送り（V1+）

❌ **Twitter アダプター** - OAuth 実装が必要  
❌ **比較機能** - 並べて比較するパーソナリティ比較  
❌ **リーダーボード** - 特性ごとの極端なパーソナリティ  
❌ **永続プロファイル** - ユーザーアカウントと履歴  
❌ **実際の LLM 統合** - 現状はモックプロバイダー  
❌ **PNG メタデータ** - ダウンロードに埋め込まれるキャラクターデータ  
❌ **Reddit ソース** - 公開投稿／コメントの抽出  
❌ **"Roast my code" コミュニティ** - エンタメレイヤーを巡るソーシャル機能  

---

## 成功指標

### V0 の目標

| 指標           | 目標         | 測定方法                           |
| ---------------- | -------------- | -------------------------------------------- |
| 完了率  | `>80%`         | （成功した生成数 / 全 API コール数）   |
| 共有率       | `>30%`         | （ダウンロードを伴うエクスポート数 / 全生成数） |
| Tavern ダウンロード | `>50%`         | （Tavern カード形式 / 全ダウンロード数）         |
| ミント所要時間     | 45 秒未満 | （平均抽出時間）                    |
| 再訪問率    | 10% 超        | （「もう一度作る」クリック数 / 全訪問数）     |

### バイラル指標

- ソーシャルメディアでの共有（Twitter、Reddit、Discord）
- Idiomark-Fun に言及する "roast me" スレッド
- Silly Tavern コミュニティでの採用
- リポジトリの GitHub スター

---

## 将来のロードマップ

### V0.X（反復的な改善）

**短期**（リリース後）：

- 品質のためのローストメッセージの A/B テスト
- ローストパターンの追加（現状: 6 種）
- 実際の LLM 呼び出しの実装（モックの置き換え）
- ユーザーから報告されたビジュアルバグの修正
- メタデータ埋め込みつき PNG エクスポートの追加
- モバイル体験の最適化

### V1（プラットフォーム機能）

**中期**（V0 が価値を証明した後）：

- プロファイル履歴つきユーザーアカウント
- 比較ツール（「自分のパーソナリティ vs あなたのパーソナリティ」）
- リーダーボード（最も皮肉屋、最もフォーマル、など）
- Twitter ソース統合
- Reddit ソース統合
- リアルタイム抽出プログレス

### V2（エコシステムの拡大）

**長期**（エコシステムが成熟したとき）：

- ネイティブモバイルアプリ（iOS/Android）
- デスクトップアプリ（Electron/Tauri）
- ブラウザ拡張（GitHub プロファイルからワンクリックでパーソナリティ）
- VS Code 拡張（パーソナライズされたコードレビュー）
- Cursor 統合（ネイティブ、コピペではない）
- Idiomark プロトコルの強化（利用から学ぶ）

---

## 結論

Idiomark-Fun V0 は、次の手段によって Idiomark の採用障壁に対処するよう設計された**最小実行可能プロダクト**です：

1. **摩擦の低減** - 30 秒の体験、アカウント不要
2. **価値の創出** - 即座に有用な複数のエクスポートフォーマット
3. **エンゲージメントの駆動** - エンタメレイヤーがオーガニックな共有を促す
4. **技術の披露** - Silly Tavern 統合が Idiomark の力を実証する

**サービスではなくファイルを優先する**ことで、Idiomark ファイルがツール間で自由に行き交う未来に向けて構築を進め、V0 はその親しみやすくアクセスしやすい入り口として機能します。

**プロダクトは Idiomark ファイルです。私たちはただのミント（鋳造所）にすぎません。**

---

**ドキュメントバージョン:** 0.1.0  
**最終更新:** 2026-02-14  
**著者:** Idiomark Contributors  
**ライセンス:** BUSL 1.1
