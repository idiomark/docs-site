# IdiomarkD テストガイド

IdiomarkD（Idiomark for Developers）の実装に対する包括的なテストアプローチです。

## テスト戦略

### ユニットテスト

**場所**: `packages/core/src/__tests__/`

| テストスイート | 目的 | ステータス |
|-----------|---------|--------|
| migration-idiomarkd.test.ts | Idiomark → IdiomarkD の後方互換性 | ✅ |
| extraction-idiomarkd.test.ts | コードサンプルからの行動分析 | ✅ |
| integration-idiomarkd.test.ts | プラットフォーム非依存の統合 | ✅ |
| scenarios-idiomarkd.test.ts | 行動シナリオの検証 | ✅ |

### テストの実行

```bash
# Run all tests
npm test

# Run specific test suite
npm test -- packages/core/src/__tests__/scenarios-idiomarkd.test.ts

# Run with coverage
npm run test:coverage
```

## 統合テスト

### HTTP API のテスト

IdiomarkD API サーバーはポート 4000 で動作します。

```bash
# Start the server
cd packages/idiomarkd-api
pnpm dev
```

**ヘルスチェック:**

```bash
curl http://localhost:4000/health
# Expected: {"status":"ok","service":"idiomarkd-api","version":"1.0.0","timestamp":"..."}
```

**Analyze エンドポイント:**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":[{"filePath":"test.ts","content":"const x = 1","language":"typescript"}]}'
```

**期待されるレスポンス:**

- ステータス: 200
- ボディに `behavioral`、`confidence`、`sampleCount`、`meta` が含まれること

**エラーケース:**

```bash
# Missing code_samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{}'
# Expected: {"error":"code_samples array required","statusCode":400}

# Too many samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":['$(seq 1 101 | xargs -I{} echo '{"filePath":"test{}.ts","content":"x"}' | tr '\n' ',')']}'
# Expected: {"error":"max 100 samples per request","statusCode":400}
```

### Web プレイグラウンドのテスト

1. すべてのサービスを起動します。
   ```bash
   # Terminal 1: Web app
   cd web && pnpm dev

   # Terminal 2: IdiomarkD API
   cd packages/idiomarkd-api && pnpm dev
   ```

2. [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd) にアクセスします。

3. テストケース:
   - [ ] 空の入力で検証エラーが表示される
   - [ ] 単一ファイルが正しく分析される
   - [ ] 複数ファイルが動作する
   - [ ] すべてのタブで結果が表示される
   - [ ] エクスポートボタンが動作する
   - [ ] ローディング状態が正しく表示される

### 手動テストチェックリスト

#### 1. コードサンプルの抽出

- [ ] 公開リポジトリからの抽出
- [ ] 非公開リポジトリからの抽出
- [ ] カスタムサンプルサイズでの抽出
- [ ] 特定の拡張子を指定した抽出
- [ ] テストファイルを除外した抽出
- [ ] リポジトリが存在しない場合のエラーハンドリングを確認

#### 2. 行動分析

- [ ] 認知スタイルの検出を確認
- [ ] コード構造の計算を確認
- [ ] 命名規則の抽出を検証
- [ ] エラーハンドリングパターンを確認
- [ ] テストへのアプローチを分析
- [ ] コードレビュースタイルを確認

#### 3. プロファイルの検証

- [ ] IdiomarkD スキーマに対する検証
- [ ] 必須フィールドの存在を確認
- [ ] 信頼度スコアが 0-1 の範囲内であることを確認
- [ ] enum 値が有効であることを確認
- [ ] behavioral レイヤーの完全性を検証

#### 4. エディタ統合

- [ ] **VS Code**: プロファイルの読み込み、ステータスバーの確認、変換の適用
- [ ] **Cursor**: プロファイルの読み込み、プロンプト注入の確認
- [ ] **Copilot**: 設定の注入を確認（API は制限付き）

## シナリオテスト

### 認知スタイル

| スタイル | 期待されるコード | テストケース |
|--------|--------------|----------|
| iterative_refinement | 段階的に洗練されるループ | ✅ |
| divide_conquer | モジュール化された関数 | ✅ |
| mvp_first | まずシンプルな実装 | ✅ |
| spike_first | 実験的なプロトタイプ | ⏳ |

### コード構造

| 志向 | 期待されるパターン | テストケース |
|-----------|----------------|----------|
| 関数型が高め（0.7 以上） | `.map()`、`.filter()` | ✅ |
| 関数型が低め（0.3 以下） | for ループ | ✅ |
| 短い関数（`<20`） | 単一目的の関数 | ✅ |

### 命名規則

| 規則 | 変数 | 型 | 定数 |
|-----------|----------|-------|----------|
| camelCase | `userName` | `UserService` | `MAX_RETRIES` | ✅ |
| PascalCase | `UserName` | `UserService` | `MaxRetries` | ⏳ |
| UPPER_SNAKE | `USER_NAME` | `USER_SERVICE` | `MAX_RETRIES` | ⏳ |

### エラーハンドリング

| 哲学 | パターン | テストケース |
|-----------|---------|----------|
| graceful_degradation | 戻り値付きの try-catch | ✅ |
| fail_fast | 早期検証によるスロー | ✅ |
| defensive | 至る所に null チェック | ⏳ |

### テストへのアプローチ

| 気質 | 期待されるパターン | テストケース |
|------------|----------------|----------|
| pragmatic_not_zealous | 主要パスのテスト | ✅ |
| tdd_zealot | モックを含む完全カバレッジ | ✅ |
| exploratory | 開発中のテスト | ⏳ |

## 検証基準

### テスト成功

- ✅ すべてのテストに合格
- ✅ 信頼度スコアが妥当（0.5 より大きい）
- ✅ 行動ディメンションが手動確認と一致
- ✅ プロファイルがエラーなしで検証を通過

### 要調査

- ⚠️ 信頼度が低い（`< 0.5`）
- ⚠️ サンプル間でパターンに一貫性がない
- ⚠️ 有効なプロファイルでテストが失敗する

## 実開発者による検証

### 準備

1. **テスト計画の作成**
   - テストシナリオを定義する
   - テスト用リポジトリを用意する
   - 成功基準を設定する

2. **テスターの募集**
   - 3〜5 人の開発者を対象にする
   - 経験レベルを多様にする
   - 異なる専門分野を含める

3. **初期プロファイルの生成**
   - 公開コードから抽出する
   - IdiomarkD ファイルを作成する
   - 信頼度レベルを記録する

4. **調査の実施**
   - 2 週間のテスト期間
   - 毎日のフィードバック手段
   - 週次チェックイン

5. **結果の分析**
   - 生成結果と期待値を比較する
   - 定性的なフィードバックを収集する
   - 差異を記録する

### 成功指標

- ✅ 生成コードが「自分のものに感じられる」割合が 80% 超え
- ✅ 行動設定の正確さが 70% 超え
- ✅ 本番で使いたいと回答する割合が 60% 超え
- ✅ 全体満足度が 3.5/5 超え

## Issue トラッキング

テスト中に発見された問題を記録します。

| Issue | 深刻度 | 説明 | 解決策 |
|-------|----------|-------------|----------|
| 信頼度が低い | 高 | サンプル数が少なすぎる | サンプルサイズを増やす |
| パターンの誤検出 | 中 | 分析エラー | アルゴリズムを確認する |
| 検証エラー | 低 | スキーマ不一致 | バリデータを更新する |
| パフォーマンス | 高 | 抽出が遅い | AST を最適化する |

## テストデータ

### サンプルリポジトリ

テストに使用します。

**公開リポジトリ**:
- https://github.com/torvalds/linux - C 言語、中規模
- https://github.com/torvalds/typescript - TypeScript、大規模
- https://github.com/vitejs/vite - モダンなパターン
- https://github.com/facebook/react - 人気フレームワーク

**テストアカウント**:
- テスト専用の GitHub アカウントを作成する
- 競合を避けるためテスト用リポジトリを使用する

## 継続的インテグレーション

CI/CD パイプラインに追加します。

```yaml
# .github/workflows/test-idiomarkd.yml
name: Test IdiomarkD
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install
      - run: npm test
```
