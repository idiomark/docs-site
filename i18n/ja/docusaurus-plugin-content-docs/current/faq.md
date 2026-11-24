# Idiomark FAQ

Idiomark に関するよくある質問です。

---

## 目次

1. [一般的な質問](#general-questions)
2. [技術的な質問](#technical-questions)
3. [プライバシー & セキュリティ](#privacy--security)
4. [統合](#integration)
5. [ビジネス](#business)
6. [トラブルシューティング](#troubleshooting)

---

## 一般的な質問 {#general-questions}

### Idiomark とは？

**Idiomark** は、人間のパーソナリティとコミュニケーションスタイルを AI アプリケーション向けに抽出・構造化・標準化するためのオープンスタンダードです。AI システムがあなた固有の声に合ったやり方でコミュニケーションできるようにします。

たとえるなら:

- パーソナリティ認可の **OAuth**
- パーソナリティフィードの **RSS**
- パーソナリティフェデレーションの **ActivityPub**

### なぜ Idiomark が必要なのですか？

現在の AI 推論はコモディティ化しています。OpenRouter を使おうが、Anthropic を使おうが、オープンソースモデルを使おうが、デフォルトでは画一的なコーポレート応答を生成します。

Idiomark は次の方法で **推論後のパーソナリティ問題** を解決します:

1. **声の保存** - AI とのやり取り全体でコミュニケーションスタイルを維持
2. **ブランドの一貫性** - AI エージェントがブランドを正しく代表することを保証
3. **スケールでのパーソナライズ** - 複数の AI サービスに同時にパーソナリティを展開
4. **移植性** - 再トレーニングなしでプロバイダー間を移動

```
Without Idiomark:      You + AI Model -> Generic Corporate Response
With Idiomark:         You + Idiomark + AI Model -> "You-like" Response
```

### Idiomark は安全ですか？

はい。Idiomark はプライバシーファーストの原則で設計されています:

- **ローカルファースト** - データ処理はあなたのマシン上で行われる
- **生データを保存しない** - プラットフォームの生データは永続保存されない
- **ユーザーのコントロール** - `.idiomark` ファイルの所有者と管理者はあなた
- **透明性** - オープンソースプロトコルで、誰でも監査可能
- **削除権** - `.idiomark` ファイルはいつでも削除できる

### Idiomark は誰のためのもの？

- **個人** - AI とのやり取りで自分の声を保つ
- **コンテンツクリエイター** - AI 生成コンテンツ全体でブランドの一貫性を維持
- **開発者** - AI アプリケーションにパーソナリティレイヤーを追加
- **企業** - カスタマーサービス全体で一貫したブランドボイスを展開
- **研究者** - パーソナリティパターンとコミュニケーションスタイルの研究

### Idiomark とプロンプトエンジニアリングの違いは？

| 観点          | プロンプトエンジニアリング  | Idiomark                        |
| --------------- | ------------------- | -------------------------- |
| **手法**      | 手動の指示 | 構造化されたデータ抽出 |
| **一貫性** | モデルによる | モデル非依存             |
| **正確さ**    | 主観的          | 定量可能な指標       |
| **スケーラビリティ** | プロンプトごとに手動   | 1 つのファイルで多くの用途        |
| **移植性** | プロバイダー固有   | ユニバーサルスタンダード         |

---

## 技術的な質問 {#technical-questions}

### 抽出はどのように機能しますか？

抽出プロセスは 3 つのステージで構成されます:

1. **認証** - 認可済みプラットフォームへの OAuth 2.0 フロー
2. **データ収集** - 最近の投稿、コメント、リアクションを取得
3. **分析** - NLP 処理が次を抽出:
   - Voice ディメンション（トーン、フォーマルさ、ユーモア、皮肉）
   - コミュニケーションパターン（文の長さ、絵文字の使用）
   - 知識ドメイン（トピック、専門分野）
   - 価値観と信念（重要な問題への立場）

```bash
# Single command extraction
idiomark extract --twitter --github --output me.idiomark
```

### どのプラットフォームに対応していますか？

| プラットフォーム    | ステータス  | データタイプ                   |
| ----------- | ------- | ---------------------------- |
| Twitter     | Planned | ツイート、リプライ、いいね       |
| GitHub      | Planned | Issue、PR、コメント、リポジトリ |
| Reddit      | Planned | 投稿、コメント、アップボート     |
| LinkedIn    | Roadmap | 投稿、コメント              |
| Mastodon    | Roadmap | 投稿、ブースト                |
| YouTube     | Roadmap | コメント、文字起こし        |
| Discord     | Roadmap | メッセージ                     |
| 汎用/RSS | Planned | フィードベースの任意のコンテンツ       |

プラットフォームを追加したいですか？[アダプターガイド](./adapters-guide.md) を参照してください。

### .idiomark ファイルフォーマットとは？

`.idiomark` ファイルは、構造化されたパーソナリティデータを含む JSON ドキュメントです:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Your Name",
      "type": "human",
      "sources": ["twitter", "github"]
    }
  },
  "personality": {
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.87 },
      "formality": 0.3,
      "humor": 0.8,
      "sarcasm": 0.6
    },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ]
  }
}
```

完全なスキーマのドキュメントは [format.md](./format.md) を参照してください。

### 正確な抽出にはどのくらいのデータが必要ですか？

| 最小   | 推奨 | 最適       |
| --------- | ----------- | ------------- |
| 500 語 | 2,500 語 | 10,000+ 語 |
| 約 50 投稿 | 約 250 投稿  | 約 1,000+ 投稿 |
| 1 か月   | 6 か月    | 12 か月以上    |

データが少ないほど信頼度スコアは下がります。プロトコルにはすべてのパーソナリティディメンションの信頼度メトリクスが含まれています。

### .idiomark ファイルを編集できますか？

はい。`.idiomark` ファイルは人間が読める JSON です。値を手動で調整できます:

```json
{
  "personality": {
    "voice": {
      "humor": 0.9 // Adjusted from 0.7
    }
  }
}
```

編集後は次で検証します:

```bash
idiomark validate my-file.idiomark
```

### Idiomark は異なる言語をどう扱いますか？

現在の仕様（v1.0.0）は主に英語のコンテンツ向けに設計されています。多言語対応は将来のバージョンで計画されています。

英語以外のコンテンツの場合:

- 基本的な抽出は動作するかもしれませんが、信頼度は下がります
- 抽出後に `.idiomark` ファイルを手動で編集することを検討してください
- リポジトリで多言語対応に関する議論に参加してください

### どの AI モデルが Idiomark で動きますか？

Idiomark は設計上 **モデル非依存** です。システムプロンプトやコンテキストを受け付ける任意の AI モデルで動作します:

| モデル        | 統合方法 | テスト済み  |
| ------------ | ------------------ | ------- |
| GPT-4        | System prompt      | Yes     |
| GPT-3.5      | System prompt      | Yes     |
| Claude 3     | System prompt      | Yes     |
| Llama 2      | Prompt prefix      | Planned |
| Mistral      | Prompt prefix      | Planned |
| ローカルモデル | Prompt injection   | Yes     |

---

## プライバシー & セキュリティ {#privacy--security}

### データはどこへ行きますか？

**指定しないどこにも行きません。**

- 抽出はあなたのマシン上で **ローカルに** 行われる
- `.idiomark` ファイルはデフォルトで **ローカルに** 保存される
- パーソナリティファイルをどこで使うかはあなたが選ぶ
- オプションのクラウドサービスは明示的なオプトインが必要

### OAuth は安全ですか？

はい。Idiomark は業界標準の OAuth 2.0 を次のセキュリティ対策とともに使います:

- **最小スコープ** - 公開コンテンツへの読み取りアクセスのみ要求
- **トークン保存** - トークンはローカル保存、第三者には決して送信しない
- **失効可能** - プラットフォームの設定からいつでもアクセスを取り消せる

| プラットフォーム | 必要なスコープ                 |
| -------- | ------------------------------- |
| Twitter  | `tweet.read`, `users.read`      |
| GitHub   | `read:org`, `read:user`, `repo` |
| Reddit   | `history`, `read`, `subscribe`  |

### プロファイルを削除できますか？

はい。Idiomark データを完全に削除するには:

1. `.idiomark` ファイルを削除する
2. プラットフォーム設定で OAuth トークンを取り消す
3. `~/.idiomark/` のキャッシュデータをクリアする

```bash
# Remove all Idiomark data
rm -rf ~/.idiomark/
rm my-profile.idiomark
```

### プライベートメッセージはどうなりますか？

Idiomark は **プライベートメッセージに決してアクセスしません**。公開/公開済みコンテンツのみが分析されます:

- ツイート（公開）
- GitHub の issue/PR（公開）
- Reddit の投稿/コメント（公開）
- ブログ投稿（公開）

非公開の会話（DM、プライベートリポジトリ）は除外されます。

### .idiomark ファイルは暗号化されますか？

デフォルトでは、`.idiomark` ファイルは可読性と移植性のためにプレーンな JSON です。機密性の高いアプリケーションでは:

- お好みの方法で保存時に暗号化する
- API キーには環境変数を使う
- `.idiomark` ファイルを公開リポジトリにコミットしない

将来のバージョンでは組み込みの暗号化サポートが含まれる可能性があります。

### 他人が私の .idiomark ファイルを使えますか？

あなたの `.idiomark` ファイルは公開パーソナリティを表します。共有すれば、他の人があなたの声でコンテンツを生成できてしまいます。

**ベストプラクティス:**

- `.idiomark` ファイルは公開ソーシャルメディアプロフィールと同じように扱う
- メタデータに機密情報を含めない
- 商用利用では透かしや署名検証を検討する

---

## 統合 {#integration}

### AI モデルと一緒に Idiomark を使うには？

#### CLI 方式

```bash
idiomark serve me.idiomark --port 3000

# In another terminal
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'
```

#### SDK 方式（JavaScript）

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient({
  apiKey: process.env.OPENAI_API_KEY,
});

const result = await client.generate({
  message: "Explain React to a beginner",
  personality: require("./me.idiomark"),
});

console.log(result.response);
```

#### SDK 方式（Python）

```python
from idiomark_sdk import IdiomarkClient
import json

client = IdiomarkClient(api_key="your-api-key")

with open('me.idiomark') as f:
    personality = json.load(f)

result = client.generate(
    message="Explain React to a beginner",
    personality=personality
)

print(result.response)
```

### Idiomark は API を提供していますか？

はい。Idiomark Inference API は本番利用向けに提供されています:

```bash
curl -X POST https://api.idiomark.org/v1/generate \
  -H "Authorization: Bearer $IDIOMARK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, world!",
    "personality_url": "https://cdn.example.com/me.idiomark"
  }'
```

完全な API ドキュメントは [sdk.md](./sdk.md) を参照してください。

### 既存のプロンプトと一緒に Idiomark を使えますか？

はい。Idiomark は **システムプロンプトのオーバーレイ** として機能します:

```typescript
// Your existing prompt
const systemPrompt = "You are a helpful coding assistant.";

// Idiomark-enhanced
const idiomarkPrompt = generateIdiomarkPrompt(myIdiomarkFile);
const combinedPrompt = `${systemPrompt}\n\n${idiomarkPrompt}`;
```

Idiomark のパーソナリティは、指示を置き換えるのではなく補強します。

### アプリケーションに Idiomark を統合するには？

1. **CLI** - ローカル開発には `idiomark serve` コマンドを使う
2. **SDK** - `@idiomark/sdk`（JavaScript）または `idiomark-sdk`（Python）をインストール
3. **API** - 本番にはホスト型の Inference API を使う
4. **カスタム** - プロトコルを直接実装する（[spec.md](spec.md) 参照）

### Idiomark はエージェントで動きますか？

はい。Idiomark はエージェントシステムに理想的です:

```typescript
// AutoGPT example
const agent = new AutoGPT({
  personality: loadIdiomarkFile("./brand-voice.idiomark"),
  // Agent will communicate in brand voice
});
```

### 複数のパーソナリティを組み合わせられますか？

はい。複数の `.idiomark` ファイルをブレンドできます:

```typescript
const blended = blendPersonalities(
  [loadIdiomarkFile("./primary.idiomark"), loadIdiomarkFile("./secondary.idiomark")],
  {
    weights: [0.7, 0.3], // 70% primary, 30% secondary
  },
);
```

---

## ビジネス {#business}

### Idiomark は無料ですか？

**プロトコル** は無料でオープンソースです（MIT ライセンス）。

| コンポーネント           | 料金                       |
| ------------------- | ----------------------------- |
| CLI ツール            | 無料                          |
| プロトコル仕様       | 無料                          |
| SDK                 | 無料                          |
| Inference API       | フリーミアム（寛大な無料枠） |
| レジストリ            | フリーミアム                      |
| エンタープライズ機能 | 有料                          |

### Idiomark を商用利用できますか？

はい。プロトコルは MIT でライセンスされており、商用利用を許可しています:

- Idiomark の上にプロダクトを作る
- Idiomark を活用したサービスを再販する
- 独自の拡張を作る
- クレジット表記は不要（ただし歓迎されます）

### もう一つの Idiomark については？

はい、もう一つのことは知っています。頭字語はこちらが獲得します。

6 か月後に「Idiomark protocol」を検索してみてください。何が 1 番に来るか、当ててみてください。

### ビジネスモデルは？

「Red Hat + Docker」のプレイブックに従います:

1. **オープンプロトコル** - コミュニティの採用、エコシステムの成長
2. **独自インフラ** - 企業がお金を払うマネージドサービス
3. **スタンダードが堀になる** - パーソナリティレイヤーにおける先発者の優位性

**収益源:**

- マネージド抽出（ワンクリック GUI）
- パーソナリティレジストリ（暗号化ストレージ）
- Inference API（収益シェア）
- アナリティクスダッシュボード（ブランドモニタリング）
- エンタープライズ展開（ホワイトラベル）

### コントリビュートできますか？

はい。ガイドラインは [contributing.md](./contributing.md) を参照してください。

貢献が必要な領域:

- プラットフォームアダプター
- 言語サポート
- SDK 実装
- ドキュメントの改善

---

## トラブルシューティング {#troubleshooting}

### 「idiomark: command not found」

**原因:** CLI がインストールされていない、または PATH にない

**解決策:**

```bash
# Reinstall globally
npm install -g @idiomark/cli

# Or use npx (no install needed)
npx @idiomark/cli extract --twitter

# Verify installation
which idiomark  # Unix/Linux/Mac
where idiomark  # Windows
```

### 「Cannot find module '@idiomark/core'」

**原因:** モノレポ内のワークスペースリンクの問題

**解決策:**

```bash
# From project root
pnpm install

# Rebuild all packages
pnpm build

# Verify links
pnpm --filter @idiomark/cli exec idiomark --version
```

### 「OAuth authorization failed」

**原因:** OAuth トークンの期限切れまたは取り消し

**解決策:**

```bash
# Clear cached tokens
rm -rf ~/.idiomark/tokens/

# Re-authenticate
idiomark extract --twitter --github
```

### 「Validation failed: confidence out of range」

**原因:** 手動編集による不正な値の混入

**解決策:**

- すべての 0-1 スコアは 0.0〜1.0 の範囲内であること
- 信頼度スコアは 0.0〜1.0 であること
- 詳細なエラーには `idiomark validate --strict` を実行する

### 「Rate limit exceeded」

**原因:** プラットフォームのレートリミットに到達

**解決策:**

```bash
# Wait for rate limit to reset
# Twitter: 3 hours, GitHub: 1 hour, Reddit: 1 minute

# Reduce sample size
idiomark extract --twitter --sample-size 500

# Extract from fewer sources
idiomark extract --github  # instead of --twitter --github --reddit
```

### 「Personality output doesn't match my voice」

**原因:** データ不足または分析の限界

**解決策:**

```bash
# Increase sample size
idiomark extract --sample-size 5000

# Extract from more platforms
idiomark extract --twitter --github --reddit

# Manually adjust the .idiomark file
# Edit the personality.voice section and re-validate
```

### 「Server won't start on port 3000」

**原因:** ポートが既に使用中

**解決策:**

```bash
# Use different port
idiomark serve me.idiomark --port 3001

# Or kill existing process
lsof -ti:3000 | xargs kill -9  # Unix/Linux/Mac
netstat -ano | findstr :3000   # Windows
```

### さらにヘルプを得るには

- [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues) を確認する
- Discord に参加する（近日公開）
- [完全な仕様](./spec.md) を読む
- [CLI リファレンス](./cli.md) と [SDK ガイド](./sdk.md) を確認する

---

まだ質問がありますか？[Issue を開く](https://github.com/idiomark/idiomarkengine/issues/new) か、ディスカッションを始めてください。
