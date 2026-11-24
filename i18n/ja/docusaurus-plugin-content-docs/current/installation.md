---
sidebar_position: 3
---

# インストール

Idiomark をマシンにセットアップしましょう。

---

## 前提条件

- **Node.js** 20.0 以上
- **pnpm**、**npm**、または **yarn**

---

## CLI のインストール

### グローバルインストール（推奨）

Idiomark CLI をグローバルにインストールすると、どこでも `idiomark` コマンドを使えます:

```bash npm2yarn
npm install -g @idiomark/cli
```

インストールの確認:

```bash
idiomark --version
```

### プロジェクトへのインストール

プロジェクトの依存関係としてインストールします:

```bash npm2yarn
npm install @idiomark/cli
```

その後、次のように実行します:

```bash
npx idiomark --version
```

---

## コア SDK のインストール

プログラムから利用する場合は、コアパッケージをインストールします:

```bash npm2yarn
npm install @idiomark/core
```

---

## アダプターパッケージ

Idiomark はアダプターを使って各プラットフォームからパーソナリティを抽出します。必要に応じてインストールしてください:

| アダプター | パッケージ | 説明 |
|---------|---------|-------------|
| Twitter | `@idiomark/adapter-twitter` | ツイートから抽出 |
| GitHub | `@idiomark/adapter-github` | Issue、PR、コメントから抽出 |
| Reddit | `@idiomark/adapter-reddit` | 投稿とコメントから抽出 |
| カスタム | [アダプターガイド](adapters-guide.md) を参照 | 独自のアダプターを作る |

```bash npm2yarn
npm install @idiomark/adapter-twitter @idiomark/adapter-github
```

---

## 次のステップ

- [クイックスタートガイド](quickstart.md) - 初めてのパーソナリティ抽出
- [CLI リファレンス](cli.md) - すべての CLI コマンド
- [SDK ガイド](sdk.md) - プログラムからの利用
- [アダプター](adapters-guide.md) - カスタムアダプターの構築

---

## トラブルシューティング {#troubleshooting}

### `idiomark: command not found`

1. グローバルにインストールしたか確認してください: `npm install -g @idiomark/cli`
2. npm のグローバル bin ディレクトリが PATH に含まれているか確認してください
3. `npx @idiomark/cli --version` でインストールなしに動作を試せます

### 権限エラー

Unix 系システムでは、グローバルインストールに `sudo` が必要な場合があります:

```bash
sudo npm install -g @idiomark/cli
```

または `nvm` や `fnm` などの node バージョンマネージャーを使えば sudo を避けられます。
