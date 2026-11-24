# Idiomark ブラウザ拡張

パーソナリティプロファイルを ChatGPT、Claude、その他の AI アシスタントに直接注入します。

## 概要 {#overview}

Idiomark ブラウザ拡張は、お気に入りの AI チャットプラットフォームにパーソナリティ注入をもたらします。ワンクリックで、画一的な AI の応答をあなたの声やブランドに合ったパーソナライズされた会話に変換できます。

## 機能

| 機能 | 説明 |
|----------|-------------|
| **マルチプラットフォーム対応** | ChatGPT（chat.openai.com、chatgpt.com）、Claude（claude.ai）、Perplexity（perplexity.ai）で動作 |
| **パーソナリティ注入** | システムプロンプトと API インターセプト経由で Idiomark プロファイルを注入 |
| **プロファイル管理** | 複数のパーソナリティプロファイルをインポート、保存、切り替え |
| **ビジュアルインジケーター** | ページ上でどのパーソナリティがアクティブかを確認 |
| **ワンクリック有効化** | プロファイルをクリックするだけで会話に注入 |
| **プロファイルエディター UI** | リアルタイムスライダーとコントロールでカスタムパーソナリティを作成 |
| **絵文字ピッカー** | 10 カテゴリ 80 以上の絵文字からパーソナリティのアバターを選択 |
| **知識ドメイン** | 70 以上のドメインから専門分野を選択 |
| **価値観エディター** | センチメントの重み付け付きでパーソナリティの価値観を設定 |
| **ライブプレビュー** | 生成されたシステムプロンプトをリアルタイムで確認 |

## インストール

### Chrome / Edge / Brave

1. 拡張機能をビルド:
```bash
cd packages/browser-extension
pnpm install
pnpm run build
```

2. 拡張機能を読み込む:
   - `chrome://extensions/` に移動
   - **Developer mode** を有効化（右上のトグル）
   - **Load unpacked** をクリック
   - `packages/browser-extension/dist` フォルダを選択

### Firefox

1. 拡張機能をビルド（上記と同じ）
2. 拡張機能を読み込む:
   - `about:debugging#/runtime/this-firefox` に移動
   - **Load Temporary Add-on** をクリック
   - `packages/browser-extension/dist/manifest.json` を選択

## 使い方

### 基本的な使い方

1. [chat.openai.com](https://chat.openai.com) または [claude.ai](https://claude.ai) に移動
2. ブラウザツールバーの Idiomark 拡張アイコンをクリック
3. リストからパーソナリティプロファイルを選択
4. アクティブなパーソナリティを示すカラーバッジが右上隅に表示される
5. チャット開始 — AI が注入されたパーソナリティで応答します！

### プロファイルのインポート

任意の `.idiomark` ファイルをインポートできます:

1. 拡張アイコンをクリックしてポップアップを開く
2. 下部の **Import .idiomark File** をクリック
3. コンピュータから `.idiomark` または `.idiomark.json` ファイルを選択
4. プロファイルがリストに表示され、すぐに使えます

### サンプルプロファイル

拡張機能には 2 つのデモパーソナリティが同梱されています:

1. **Sarcastic Developer（皮肉屋の開発者）**
   - 高い皮肉（90%）、低いフォーマルさ
   - プログラミングユーモアと軽いシニカルさを使用
   - 最適な用途: 技術的な議論、コードレビュー

2. **Enthusiastic Mentor（熱血メンター）**
   - 高い熱意（95%）、非常に励まし型
   - 多くの絵文字とポジティブな強化を使用
   - 最適な用途: 学習、モチベーション、教育

## 仕組み

### 注入方法

拡張機能はプラットフォームに応じて異なる注入戦略を使います:

#### ChatGPT（システムプロンプト注入）

```
User Message → [Extension Intercepts] → Add System Message → Send to API
                                           ↓
                                    [Idiomark Personality Context]
```

1. 拡張機能は OpenAI の API への `fetch()` 呼び出しをインターセプトする
2. パーソナリティの完全なコンテキストを含むシステムメッセージを注入する
3. AI はパーソナリティを適用して自然に応答する

#### Claude（メッセージインターセプト）

```
User Message → [Extension Modifies] → Prepend Personality → Send to API
                        ↓
              [Idiomark Context + Original Message]
```

1. 拡張機能は送信メッセージを変更する
2. 各メッセージの先頭にパーソナリティコンテキストを付加する
3. AI はパーソナリティを認識した上で応答する

### パーソナリティコンテキスト

注入されるコンテキストには次が含まれます:

- **Voice & Tone**: 主なトーン、フォーマルさ、ユーモア、皮肉のレベル
- **コミュニケーションパターン**: 文の長さ、絵文字の使用、句読点
- **専門分野**: このパーソナリティが詳しいトピック
- **核心的な価値観**: このパーソナリティが大切にしているもの
- **知識ベース**: 頻出用語、トピック、専門知識

## 開発

### プロジェクト構造

```
packages/browser-extension/
├── src/
│   ├── manifest.json          # Extension manifest (Manifest V3)
│   ├── background.ts          # Service worker (state management)
│   ├── popup.ts/html/css      # Extension popup UI
│   ├── injected.ts            # Page context script (fetch override)
│   ├── content-scripts/
│   │   ├── chatgpt.ts        # ChatGPT-specific logic
│   │   ├── claude.ts         # Claude-specific logic
│   │   └── perplexity.ts     # Perplexity-specific logic
│   ├── components/
│   │   ├── TraitSlider.ts     # Range slider for personality traits
│   │   ├── EmojiPicker.ts     # Emoji selection component
│   │   ├── LivePreview.ts      # Real-time prompt preview
│   │   ├── KnowledgeDomainEditor.ts  # Expertise domain selector
│   │   ├── ValuesEditor.ts    # Values with sentiment weighting
│   │   ├── ProfileEditor.ts   # Main profile editor (integrates all)
│   │   └── index.ts          # Component exports
│   ├── types/
│   │   └── extension.ts       # TypeScript types
│   └── services/
│       ├── prompt-builder.ts  # Generates personality prompts
│       └── cloud-api.ts       # Idiomark.cloud API client
├── scripts/
│   └── copy-assets.js       # Post-build asset copying
├── docs/
│   └── PROFILE_EDITOR.md    # Component documentation
├── icons/                   # Extension icons (needs to be created)
├── test/
│   └── load-components.html # Component testing page
├── vite.config.ts            # Build config (Vite without CRXJS)
└── package.json
```

### ビルド

```bash
# 開発ビルド（ウォッチモード）
pnpm run dev

# 本番ビルド
pnpm run build
```

ビルドプロセス:
1. Vite がすべての TypeScript ファイルをバンドル
2. `src/manifest.json` を `dist/` にコピー
3. `dist/src/popup.html` を `dist/popup.html` に移動
4. CSS などのアセットを正しい場所にコピー

### ビルド

```bash
# 開発ビルド（ウォッチモード）
pnpm run dev

# 本番ビルド
pnpm run build
```

### テスト

1. 拡張機能をビルド: `pnpm run build`
2. ブラウザに読み込む（上記のインストール参照）
3. 対応プラットフォーム（ChatGPT または Claude）に移動
4. ブラウザコンソール（F12）を開き、`[Idiomark]` プレフィックスのデバッグログを確認
5. 異なるプロファイルを注入して応答を観察する

## トラブルシューティング {#troubleshooting}

### 拡張機能が読み込まれない
- 先に `pnpm run build` を実行したか確認
- `dist` フォルダが存在し、すべてのファイルが含まれているか確認
- 正しいフォルダを読み込んでいるか確認

### 注入が機能しない
- プロファイル選択後にページを更新する
- ブラウザコンソールでエラーを確認（F12）
- 対応ドメインにいるか確認:
  - `chat.openai.com` / `chatgpt.com`
  - `claude.ai`

### プロファイルインジケーターが表示されない
- コンテンツスクリプトが読み込まれていない可能性がある
- ページを更新してみる
- 拡張機能にそのサイトの権限があるか確認

### パーソナリティが応答に反映されない
- API が変更された可能性がある（拡張機能は API 呼び出しのインターセプトで動作）
- 新しい会話を開始してみる
- 正常に注入されたことを示す `[Idiomark]` ログがコンソールにあるか確認

## プライバシーとセキュリティ {#privacy--security}

- **ローカルファースト**: すべてのプロファイルはブラウザのストレージにローカル保存される
- **テレメトリなし**: 拡張機能は外部サーバーにデータを送信しない
- **権限の範囲**: AI プラットフォームの URL に対してのみ権限を要求する
- **オープンソース**: コードは [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine) で完全に監査可能

## プロファイルエディター

ブラウザ拡張には、カスタムパーソナリティを作成するためのフル機能のプロファイルエディターが含まれています:

### プロファイルの作成

1. 拡張アイコンをクリック
2. 「Select Personality」の横の「+」ボタンをクリック
3. タブ付きインターフェースのプロファイルエディターモーダルが開く

### Voice タブ
- **Primary Tone**: プロフェッショナル vs カジュアルのスライダー
- **Formality**: フォーマル/丁寧さの程度（0〜100%）
- **Humor**: ユーモアの量（0〜100%）
- **Sarcasm**: 皮肉のレベル（0〜100%）
- **Enthusiasm**: エネルギーレベル（0〜100%）
- **Directness**: 直接的 vs 間接的の程度（0〜100%）

### Patterns タブ
- **Emoji Frequency**: 絵文字の使用頻度（0〜100%）
- **Sentence Length**: 短い文 vs 長い文（0〜100%）
- **Punctuation**: 最小限 vs 豊富な句読点（0〜100%）

### Knowledge タブ
カテゴリ別の 70 以上の選択肢から専門ドメインを選択:
- テクノロジー（software-dev、web-dev、devops、cybersecurity など）
- ビジネス（management、marketing、sales、finance など）
- クリエイティブ（design、photography、music-production など）
- さらに 9 カテゴリ

### Values タブ
センチメントの重み付け付きでパーソナリティの価値観を設定:
- 価値観を選択（growth、honesty、creativity など）
- センチメントを選択: ネガティブ（-1）、ニュートラル（0）、ポジティブ（+1）
- 例:
  - 「Honesty」（+1）: 真実と透明性を重視
  - 「Privacy」（+1）: 個人情報を保護
  - 「Growth」（0）: 自己改善に対して中立の立場

### Preview タブ
- 生成されたシステムプロンプトをリアルタイムで確認
- ChatGPT、Claude、Perplexity のフォーマットを切り替え
- スライダーを調整して即座に更新を確認

## ロードマップ {#roadmap}

- [ ] さらなる AI プラットフォームへの対応（Copilot、Gemini など）
- [ ] プロファイルの共有と .idiomark ファイルへのエクスポート
- [ ] Idiomark.cloud からのプロファイルインポート
- [ ] 利用分析ダッシュボード
- [ ] プロファイルごとのカスタムインストラクション
- [ ] 拡張機能アイコン（src/icons/*.png の作成）

## コントリビュート

コントリビューションを歓迎します！次を参照してください:
- [CONTRIBUTING.md](/contributing) - 一般的なコントリビューションガイドライン
- [Browser Extension README](https://github.com/idiomark/idiomarkengine/tree/main/packages/browser-extension) - 技術的な詳細

## ライセンス

BUSL 1.1 © 2025 Idiomark Contributors
