# IdiomarkD v2 - 進化パターン（将来作業）

**ステータス:** 計画中 - 未実装

このドキュメントは、git 履歴を通じてコードの **進化** を時系列で分析する計画中の v2 機能を概説したものです。

---

## v1 と v2 の比較

| 機能 | v1（現行） | v2（計画） |
|---------|--------------|-------------|
| **入力** | 静的なコードファイル | git 履歴、コミット、PR |
| **分析** | コードの書き方 | コードの変え方 |
| **指標** | 関数の長さ、命名 | チャーン、PR サイズ、応答時間 |
| **ユースケース** | 行動プロファイル | 進化パターン |

---

## 計画中の機能

### 1. コミットパターンの検出

開発者が時間の経過とともにコミットをどう構成するかです。

**指標:**
- **反復型 vs ビッグバン型** - 小さな増分コミット vs 巨大な一括コミット
- **コミット頻度** - 1 日/週あたりのコミット数
- **時間帯パターン** - いつコミットするか？
- **メッセージスタイル** - 説明的 vs 簡潔なコミットメッセージ

**パターンの例:**
```typescript
{
  "commit_style": {
    "approach": "iterative_refinement",  // or "big_bang", "mixed"
    "avg_commits_per_pr": 8,
    "avg_files_per_commit": 2.3,
    "message_length": "brief",  // or "descriptive", "verbose"
  }
}
```

### 2. チャーン分析

開発者がどの程度の頻度でファイルを変更するかです。

**指標:**
- **コミットごとの変更ファイル数** - 集中的 vs 散発的
- **リバート頻度** - どのくらいの頻度でリバートするか
- **同日の再編集** - 「後で直す」パターン
- **ファイルホットスポット** - どのファイルが最も触られているか

**パターンの例:**
```typescript
{
  "churn_analysis": {
    "avg_files_changed": 2.3,
    "focus_score": 0.75,  // 1 = always same files, 0 = random
    "revert_frequency": "low",  // or "medium", "high"
    "hotspot_files": ["README.md", "config.ts"]
  }
}
```

### 3. PR/issue でのコラボレーションスタイル

開発者がコードレビューや issue トラッキングでどう関わるかです。

**指標:**
- **PR サイズ** - PR あたりの変更行数
- **レビュー対応速度** - コメントへの応答時間
- **セルフレビュー比率** - 自分の PR を自分でレビューする頻度
- **ドラフト PR の頻度** - 公開しながら進める vs ドラフト先行

**パターンの例:**
```typescript
{
  "collaboration_style": {
    "avg_pr_size_kb": 45,
    "review_responsiveness": "fast",  // or "moderate", "slow"
    "self_review_ratio": 0.3,
    "draft_frequency": "occasional"  // or "never", "often"
  }
}
```

### 4. 修正の所要時間

開発者が issue やバグにどれだけ速く対応するかです。

**指標:**
- **初回応答までの時間** - 認知の速さ
- **解決までの時間** - 完全な修正の速さ
- **バグ再オープン率** - 修正の質
- **優先度のドリフト** - 高い影響度の issue に先に取り組むか？

**パターンの例:**
```typescript
{
  "fix_patterns": {
    "avg_first_response_hours": 2.3,
    "avg_resolution_hours": 18,
    "reopen_rate": 0.08,
    "priority_correlation": 0.65  // 1 = always tackles high priority first
  }
}
```

### 5. コードレビューの進化

レビュースタイルが時間とともにどう変化するかです。

**指標:**
- **レビューの網羅性** - 時間の経過に伴うレビューあたりのコメント数
- **トーンの変化** - 厳しくなっているか、緩くなっているか？
- **細かい指摘** - よく指摘される問題
- **パターン認識** - 繰り返される問題を検出できているか？

**パターンの例:**
```typescript
{
  "review_evolution": {
    "thoroughness_trend": "increasing",  // or "decreasing", "stable"
    "tone_shift": "becoming_stricter",  // or "more_lenient", "stable"
    "common_nits": ["no_tests", "magic_numbers", "inconsistency"],
    "pattern_detection_rate": 0.72
  }
}
```

---

## 技術的な実装

### 必要な依存関係

```json
{
  "dependencies": {
    "isomorphic-git": "^0.25.0",
    "simple-git": "^1.150.0"
  }
}
```

### 新しいパッケージ: `@idiomark/idiomarkd-evolution`

```bash
packages/
├── idiomarkd-api/           # v1 (static analysis)
└── idiomarkd-evolution/     # v2 (evolution patterns)
```

### API エンドポイント

```typescript
// POST /api/v2/analyze-evolution
{
  "repository_url": "https://github.com/user/repo",
  "timeframe_days": 90,
  "include_branches": ["main", "develop"],
  "include_prs": true
}
```

---

## データソース

| ソース | アクセス方法 | 提供されるもの |
|--------|---------------|------------------|
| **Git Log** | `git log --pretty=format:` | コミット履歴、タイムスタンプ |
| **Git Diff** | `git show` | コミットごとのファイル変更 |
| **GitHub API** | `/repos/{owner}/{repo}/pulls` | PR メタデータ、レビュー |
| **GitHub Issues** | `/repos/{owner}/{repo}/issues` | issue のアクティビティ |

---

## プライバシーと権限

**スコープ:** 公開リポジトリの **公開** アクティビティのみを分析します。

**分析しないもの:**
- 非公開リポジトリ（認証なしではアクセス不可）
- 削除されたブランチ/PR（歴史的な制約）
- 非公開コントリビューターのコミット内容
- コミットメッセージ内の機微データ（メール、トークン）

**オプトアウト:** ユーザーは特定のリポジトリや期間を除外できます。

---

## v1 からの移行パス

```typescript
// v1: Static analysis only
const v1Result = await analyzeDeveloperBehavior(codeSamples)

// v2: Static + evolution
const v2Result = {
  behavioral: await analyzeDeveloperBehavior(codeSamples),
  evolution: await analyzeEvolutionPatterns(gitHistory)
}
```

---

## タイムライン

**目標:** v1 が出荷され検証された後（2026 年 Q2）

**前提条件:**
1. v1 API が安定し本番稼働していること
2. v1 の行動分析の正確さに関するユーザーフィードバックがあること
3. GitHub API のレート制限戦略が検証済みであること
4. git 履歴キャッシュのストレージ判断がなされていること

---

## 関連情報

- [v1 ドキュメント](./) - 現在の静的解析機能
- [API リファレンス](/packages/idiomarkd/API_REFERENCE)
- リサーチプラン（作成中）
