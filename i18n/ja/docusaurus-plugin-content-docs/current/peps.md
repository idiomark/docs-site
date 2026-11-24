# PEP - Idiomark 拡張プロトコル

PEP は、特定のユースケースに対応するために Idiomark コアを拡張する拡張プロトコルです。

## PEP とは？

PEP(Idiomark Enhancement Proposal)は、次のような特徴を持つ専用モジュールです:
- 特定のドメインやユースケースに合わせて Idiomark を拡張する
- 独自の API サーバーを持つ(分離のため)
- コアの `@idiomark/core` パッケージを利用する
- 独立して有効化/無効化できる

## 現在の PEP

| PEP | ポート | 目的 | ステータス |
|-----|------|---------|--------|
| **Idiomark-Fun** | 3002 | ソーシャルメディアのパーソナリティ ロースト | ✅ 本番稼働中 |
| **IdiomarkD** | 4000 | 開発者コード分析 | ✅ 本番稼働中 |

## Idiomark-Fun

**目的:** ソーシャルメディアのデータから、楽しいパーソナリティ ローストを生成します。

**アクセス:**
- Web: [http://localhost:3000/playground/idiomark-fun](http://localhost:3000/playground/idiomark-fun)
- API: `http://localhost:3002`

**例:**

```bash
curl -X POST http://localhost:3002/api/v1/roast \
  -H "Content-Type: application/json" \
  -d '{
    "handle": "@username",
    "platform": "twitter"
  }'
```

**ドキュメント:** [Idiomark-Fun ホワイトペーパー](/whitepaper/idiomark-fun-v0)

## IdiomarkD

**目的:** コードサンプルから開発者の行動パターンを分析します。

**アクセス:**
- Web: [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)
- API: `http://localhost:4000`

**例:**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a, b) { return a + b }"
      }
    ]
  }'
```

**ドキュメント:** [IdiomarkD ドキュメント](/idiomarkd)

## アーキテクチャ {#architecture}

```
┌─────────────────────────────────────────────────────────────────┐
│                        Idiomark Ecosystem                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐                                            │
│  │     Web UI      │  ← Next.js フロントエンド (localhost:3000) │
│  │  /playground    │                                            │
│  │  /playground/   │                                            │
│  │    idiomark-fun      │                                            │
│  │  /playground/   │                                            │
│  │    idiomarkd         │                                            │
│  └────────┬────────┘                                            │
│           │                                                     │
│           ├──────────────────┬──────────────────┐               │
│           ▼                  ▼                  ▼               │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐    │
│  │    Main API     │ │   Idiomark-Fun API   │ │    IdiomarkD API     │    │
│  │    :3000        │ │    :3002        │ │    :4000        │    │
│  │                 │ │                 │ │                 │    │
│  │ - Auth          │ │ - Roasts        │ │ - Code Analysis │    │
│  │ - Extraction    │ │ - Personality   │ │ - Behavioral    │    │
│  │ - Storage       │ │   Profiles      │ │   Patterns      │    │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘    │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                      @idiomark/core                               ││
│  │  - 型定義                                                   ││
│  │  - バリデーションスキーマ                                   ││
│  │  - 分析エンジン                                             ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## サーバーを分離する理由

| 観点 | 分離のメリット |
|--------|-------------------|
| **障害の分離** | PEP がクラッシュしてもメイン API に影響しない |
| **レート制限** | 外部 API の制限が独立する |
| **ワークロード** | CPU 負荷の高いタスクがメイン API をブロックしない |
| **ロールバック** | ユーザーに影響を与えずに PEP を無効化できる |
| **スケーリング** | PEP を独立してスケールできる |

## すべての PEP を起動する

```bash
# ターミナル 1: メイン Web アプリ
cd web && pnpm dev

# ターミナル 2: メイン API (Web アプリだけなら省略可)
cd packages/api && pnpm dev

# ターミナル 3: Idiomark-Fun
cd packages/api && pnpm dev  # または専用の Idiomark-Fun サーバー

# ターミナル 4: IdiomarkD
cd packages/idiomarkd-api && pnpm dev
```

## 新しい PEP を作成する

1. `packages/your-pep/` にパッケージを作成
2. ルートの `package.json` のワークスペースに追加
3. 共有機能には `@idiomark/core` を使用
4. Hono で API サーバーを作成
5. `web/app/playground/your-pep/` にフロントエンドページを追加
6. `web/components/navigation.tsx` にナビゲーションリンクを追加
7. `docs-site/docs/` にドキュメントを記載

## PEP の仕様

すべての PEP は次の要件を満たす必要があります:

1. 一貫性のため **Hono フレームワークを使用**
2. 監視のため **`/health` エンドポイントを含める**
3. 保護のため **レート制限を実装**
4. Web からのアクセスのため **CORS をサポート**
5. `{ error: string, statusCode: number }` 形式の **JSON エラーを返す**
6. API レスポンスで **セマンティックバージョニングを使用**

PEP サーバーの例:

```typescript
import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use(cors())

app.get('/health', (c) => c.json({ status: 'ok', service: 'my-pep' }))

app.post('/api/v1/process', async (c) => {
  try {
    const data = await c.req.json()
    // データを処理する
    return c.json({ result: '...' })
  } catch (error) {
    return c.json({ error: error.message, statusCode: 500 }, 500)
  }
})

export { app }
```

## 関連

- [サービスカタログ](service-catalog.md)
- [API リファレンス](api-reference.md)
- [エンジニアリング標準](engineering/standards.md)
