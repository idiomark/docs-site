# Idiomark V2 実装ロードマップ

**バージョン**: 1.0.0 | **最終更新**: 2026-02-11 | **ステータス**: アクティブな計画

---

## エグゼクティブサマリー

このドキュメントでは、Idiomark V2 実験的機能の具体的な実装ロードマップを示します。高レベルのプロダクトロードマップとは異なり、このドキュメントは V2 パーソナリティディメンションの検証のための**技術的マイルストーン**、**機能提供**、**データ収集**に焦点を当てます。

**基本原則**: V2 機能は安定版 V1 と並行して稼働します。成功はデータによって測られ、提供したことでは測られません。

---

## タイムライン概要

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         V2 実装タイムライン                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Q1 2026                    Q2 2026                    Q3 2026           │
│  │                            │                            │              │
│  ▼                            ▼                            ▼              │
│  ┌─────────┐    ┌─────────────┐    ┌───────────────┐    ┌─────────┐   │
│  │  Phase  │───▶│   Phase 2  │───▶│   Phase 3    │───▶│ Phase 4 │   │
│  │    1    │    │ (Data &    │    │ (Validation & │    │(Graduate│   │
│  │          │    │  Collect)  │    │  Refinement)  │    │   V1.1) │   │
│  └─────────┘    └─────────────┘    └───────────────┘    └─────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## フェーズ 1: 基盤(1〜4 週目)| 2026-02

**目標**: V2 インフラを確立し、並列抽出を可能にする

### 1.1 コア型システム(1 週目)

**担当**: コアチーム | **優先度**: P0

```typescript
// packages/core/src/types-v2.ts
export interface PersonalityV2 {
  big_five?: BigFivePersonality
  linguistic_markers?: LinguisticMarkers
  communication_style?: CommunicationStyle
  cognitive_patterns?: CognitivePatterns
  emotional_patterns?: EmotionalPatterns
  social_dynamics?: SocialDynamics
}

export interface IdiomarkFileV2 extends IdiomarkFile {
  personality_v2?: PersonalityV2
}
```

**成果物**:
- [ ] すべての V2 インターフェースを含む `types-v2.ts`
- [ ] TypeScript strict モードとの互換性
- [ ] すべてのフィールドの JSDoc ドキュメント
- [ ] 型検証のユニットテスト

**成功基準**:
- 型定義がエラーなくコンパイルできる
- すべての V2 フィールドに適切なドキュメントがある
- V1 IdiomarkFile との後方互換性

---

### 1.2 抽出パイプライン V2(2〜3 週目)

**担当**: コアチーム | **優先度**: P0

**アーキテクチャ**:

```
                          ┌──────────────────────┐
                          │   PersonalityAnalyzer  │
                          │   (V1 + V2 Mode)     │
                          └──────────┬───────────┘
                                     │
                    ┌────────────────┴────────────────┐
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Analyzer     │             │  V2 Analyzer    │
           │  (Stable)        │             │  (Experimental) │
           └────────┬─────────┘             └────────┬────────┘
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Prompt       │             │  V2 Prompt      │
           │  Builder         │             │  Builder         │
           └──────────────────┘             └─────────────────┘
```

**成果物**:
- [ ] オプションで有効化できる V2 アナライザークラス
- [ ] `analyzeText()` が `enableV2: boolean` フラグをサポート
- [ ] V2 プロンプトビルダー (`buildResponsePromptV2`)
- [ ] 自動フォールバックロジック(V2 → V1)
- [ ] フォールバックシナリオの統合テスト

**コード例**:

```typescript
// packages/core/src/analyzer.ts
export class PersonalityAnalyzer {
  constructor(options: {
    provider: LLMProvider
    apiKey: string
    enableV2?: boolean  // NEW: V2 opt-in
  }) {
    this.enableV2 = options.enableV2 ?? false
  }

  async analyze(textSamples: string[]): Promise<AnalysisResult> {
    const v1Result = await this.analyzeV1(textSamples)

    if (!this.enableV2) {
      return v1Result
    }

    // V2 解析を並列に実行
    const v2Result = await this.analyzeV2(textSamples)

    return {
      ...v1Result,
      personality_v2: v2Result.personality
    }
  }
}
```

**成功基準**:
- V1 と V2 を独立して実行できる
- V2 解析が有効な `PersonalityV2` 出力を生成する
- V2 が失敗したときの V1 へのフォールバックが動作する
- 解析ごとのパフォーマンスオーバーヘッド < 200ms

---

### 1.3 CLI V2 対応(4 週目)

**担当**: CLI チーム | **優先度**: P1

**成果物**:
- [ ] `idiomark extract` 用の `--experimental` フラグ
- [ ] `idiomark info` が V2 データを表示
- [ ] `idiomark chat` が V2 プロンプトを自動使用
- [ ] `idiomark validate` が V2 スキーマをチェック

**使用例**:

```bash
# V2 ディメンション付きで抽出
idiomark extract --twitter --output me.idiomark.json --experimental

# V2 データを表示
idiomark info me.idiomark.json
# → V1 と V2 の両方のパーソナリティセクションを表示

# V2 パーソナリティでチャット
idiomark chat me.idiomark.json
# → V2 があれば自動検出して使用
```

**成功基準**:
- すべての CLI コマンドが V2 データを穏やかに処理する
- `--experimental` フラグが明確にドキュメント化されている
- V2 抽出が失敗したとき、エラーメッセージがユーザーを案内する

---

## フェーズ 2: データ収集と検証(5〜12 週目)| 2026-03 - 2026-04

**目標**: 使用データを収集し、V2 ディメンションを検証する

### 2.1 Big Five の実装(5〜6 週目)

**担当**: コアチーム | **優先度**: P0

**研究基盤**: [Big Five personality traits](https://en.wikipedia.org/wiki/Big_Five_personality_traits)

**実装**:

```typescript
// packages/core/src/prompts.ts
const BIG_FIVE_EXTRACTION_PROMPT = `
Analyze the following text and extract Big Five personality traits (OCEAN):

For each trait, provide:
1. Score (0.0 - 1.0)
2. Confidence (0.0 - 1.0)
3. Evidence (2-3 quotes supporting score)

Traits:
- Openness: Curiosity, creativity, preference for variety
- Conscientiousness: Organization, discipline, reliability
- Extraversion: Social energy, assertiveness, enthusiasm
- Agreeableness: Empathy, cooperation, trust in others
- Neuroticism: Emotional stability (LOW score = stable)

Text to analyze:
{text_samples}

Output JSON:
{
  "big_five": {
    "openness": {"score": 0.75, "confidence": 0.85, "evidence": ["..."]},
    "conscientiousness": {...},
    "extraversion": {...},
    "agreeableness": {...},
    "neuroticism": {...}
  }
}
`
```

**成果物**:
- [ ] Big Five 抽出プロンプト
- [ ] LLM プロバイダー統合
- [ ] サンプルパーソナリティによるユニットテスト
- [ ] 既知のパーソナリティに対する検証

**成功基準**:
- 抽出が有効な OCEAN スコアを生成する
- 信頼度スコアがテキスト品質と相関する
- 既知のパーソナリティタイプを区別できる

---

### 2.2 言語マーカー(7〜8 週目)

**担当**: コアチーム | **優先度**: P1

**研究基盤**: [Linguistic Inquiry and Word Count (LIWC)](https://liwc.wpengine.com/)

**実装アプローチ**:

```typescript
// packages/core/src/analyzers/linguistic-markers.ts
export class LinguisticMarkerAnalyzer {
  private pronounPatterns = {
    firstPersonSingular: /\b(I|me|my|mine|myself)\b/gi,
    firstPersonPlural: /\b(we|us|our|ours|ourselves)\b/gi,
    secondPerson: /\b(you|your|yours|yourself|yourselves)\b/gi
  }

  private hedgeWords = [
    'maybe', 'perhaps', 'possibly', 'might', 'could',
    'sort of', 'kind of', 'somewhat', 'rather'
  ]

  private absolutistWords = [
    'always', 'never', 'every', 'all', 'none', 'impossible',
    'absolutely', 'completely', 'totally', 'entirely'
  ]

  analyze(text: string): LinguisticMarkers {
    const wordCount = text.split(/\s+/).length

    // 代名詞を数える
    const firstSingular = (text.match(this.pronounPatterns.firstPersonSingular) || []).length
    const firstPlural = (text.match(this.pronounPatterns.firstPersonPlural) || []).length
    const second = (text.match(this.pronounPatterns.secondPerson) || []).length

    // ヘッジングを数える
    const hedgeCount = this.hedgeWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    // 絶対表現を数える
    const absolutistCount = this.absolutistWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    return {
      pronouns: {
        first_person_singular: firstSingular / wordCount,
        first_person_plural: firstPlural / wordCount,
        second_person: second / wordCount
      },
      hedging: {
        frequency: this.classifyFrequency(hedgeCount / wordCount),
        common_hedges: this.extractCommonHedges(text)
      },
      absolutist_language: {
        frequency: absolutistCount / wordCount,
        common_absolutes: this.extractCommonAbsolutes(text)
      }
    }
  }

  private classifyFrequency(ratio: number): 'low' | 'medium' | 'high' {
    if (ratio < 0.02) return 'low'
    if (ratio < 0.05) return 'medium'
    return 'high'
  }
}
```

**成果物**:
- [ ] LinguisticMarkerAnalyzer クラス
- [ ] パターンマッチングのユニットテスト
- [ ] LIWC の研究に対する検証
- [ ] パフォーマンスベンチマーク(目標: 1000 語で < 50ms)

**成功基準**:
- 正確な代名詞カウント
- ヘッジ/絶対表現検出の精度 > 90%
- パフォーマンス目標の達成
- 研究データセットに対する検証済み

---

### 2.3 コミュニケーションスタイル(9〜10 週目)

**担当**: コアチーム | **優先度**: P1

**実装**:

```typescript
// packages/core/src/analyzers/communication-style.ts
const COMMUNICATION_STYLE_PROMPT = `
Analyze communication style from the following text:

Metrics to extract:
1. Question Frequency: % of sentences that are questions
2. Self-Disclosure: Amount of personal information shared (0-1)
3. Task vs Social: -1 (purely task-focused) to 1 (purely social)
4. Conflict Approach: direct | diplomatic | avoidant | collaborative
5. Explanation Style: terse | concise | balanced | detailed

Text:
{text_samples}

Output JSON:
{
  "communication_style": {
    "question_frequency": 0.25,
    "self_disclosure": 0.4,
    "task_vs_social": -0.2,
    "conflict_approach": "diplomatic",
    "explanation_style": "detailed",
    "confidence": 0.78
  }
}
`
```

**成果物**:
- [ ] コミュニケーションスタイル抽出プロンプト
- [ ] LLM 統合
- [ ] 分類ロジック
- [ ] 異なるスタイルのテストケース

---

### 2.4 認知・感情パターン(11〜12 週目)

**担当**: コアチーム | **優先度**: P2

**成果物**:
- [ ] 認知パターンアナライザー
- [ ] 感情パターンアナライザー
- [ ] 統合抽出パイプライン
- [ ] 検証フレームワーク

---

## フェーズ 3: 検証と改良(13〜20 週目)| 2026-05 - 2026-06

**目標**: 品質を測定し、データに基づいてイテレーションする

### 3.1 A/B テストフレームワーク(13〜14 週目)

**担当**: データチーム | **優先度**: P0

**アーキテクチャ**:

```typescript
// packages/core/src/testing/ab-test.ts
export interface ABTestConfig {
  name: string
  description: string
  variants: {
    control: { prompt: string }  // V1 prompt
    treatment: { prompt: string }  // V2 prompt
  }
  metrics: ['preference' | 'quality' | 'accuracy']
}

export class ABTestRunner {
  async runTest(
    personality: PersonalityV2,
    testCases: TestCase[]
  ): Promise<ABTestResults> {
    // V1 と V2 の両方のプロンプトで応答を生成
    // 人間による評価を収集
    // 統計的有意性を計算
  }
}
```

**成果物**:
- [ ] A/B テストフレームワーク
- [ ] 評価基準
- [ ] 統計的有意性計算ツール
- [ ] 結果ダッシュボード

**成功基準**:
- 1 日あたり 100 件以上のテストケースを実行できる
- 有意な差に対する統計的信頼度 > 95%
- 結果の明確な可視化

---

### 3.2 品質指標ダッシュボード(15〜16 週目)

**担当**: データチーム | **優先度**: P1

**追跡すべき指標**:

| 指標 | 説明 | 目標 |
|--------|-------------|--------|
| **抽出成功率** | 完了した抽出の割合 | > 98% |
| **V2 データカバレッジ** | V2 データ付き抽出の割合 | > 80% |
| **ユーザーの選好** | ブラインドテストでの V2 対 V1 の選好 | > 60% |
| **応答品質** | 人間が評価した応答品質 | > 4/5 |
| **信頼度の校正** | 信頼度対実際の精度 | ± 10% |
| **パフォーマンスオーバーヘッド** | V2 解析の追加時間 | < 200ms |

**成果物**:
- [ ] 指標収集パイプライン
- [ ] ダッシュボード UI(Web)
- [ ] 自動レポート
- [ ] 異常検知のアラートシステム

---

### 3.3 イテレーションサイクル(17〜20 週目)

**担当**: コアチーム | **優先度**: P0

**サイクルプロセス**:

```
┌─────────────────────────────────────────────────────────────┐
│                    検証サイクル                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. COLLECT     →  A/B テストデータを収集                    │
│  2. ANALYZE     →  パフォーマンスが低いディメンションを特定       │
│  3. REFACTOR    →  プロンプト/アルゴリズムを改善               │
│  4. RETEST      →  改善を検証                    │
│  5. DECIDE      →  昇格、イテレーション、または非推奨化         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**成果物**:
- [ ] 週次解析レポート
- [ ] データに基づくプロンプト改善
- [ ] アルゴリズムの改良
- [ ] 昇格の推奨

---

## フェーズ 4: V1 への昇格(21〜24 週目)| 2026-07

**目標**: 検証済みの V2 機能を安定版 V1 に昇格させる

### 4.1 昇格基準チェックリスト

各 V2 ディメンションについて、昇格前に完了させること:

| 基準 | しきい値 | ステータス |
|-----------|-----------|--------|
| **抽出品質** | > 80% の人間評価精度 | ⬜ |
| **ユーザーの選好** | > 60% が V2 出力を選好 | ⬜ |
| **使用実績** | 30 日で > 1,000 抽出 | ⬜ |
| **パフォーマンス** | < 200ms オーバーヘッド | ⬜ |
| **ドキュメント** | 完全なガイドと例 | ⬜ |
| **テスト** | > 90% のコードカバレッジ | ⬜ |
| **安定性** | < 1% の失敗率 | ⬜ |

---

### 4.2 V1.1.0 リリース計画

**担当**: リリースマネージャー | **優先度**: P0

**ファイルフォーマットの変更**:

```typescript
// Idiomark 1.1.0 - V1 core + graduated V2 features
export interface IdiomarkFileV1_1 extends IdiomarkFile {
  idiomark: "1.1.0"

  // V1 core (unchanged)
  personality: Personality

  // Graduated V2 features now in core
  personality_extended?: {
    // Dimensions that graduated from V2
    big_five?: BigFivePersonality  // Likely first graduate
    linguistic_markers?: LinguisticMarkers  // Likely second
  }
}
```

**移行ガイド**:

```typescript
// 既存ファイルの自動移行
export function migrateV2ToV1_1(idiomarkV2: IdiomarkFileV2): IdiomarkFileV1_1 {
  return {
    ...idiomarkV2,
    idiomark: "1.1.0",
    personality_extended: {
      big_five: idiomarkV2.personality_v2?.big_five,
      linguistic_markers: idiomarkV2.personality_v2?.linguistic_markers
    }
  }
}
```

**成果物**:
- [ ] 移行ツール
- [ ] 後方互換シム
- [ ] ドキュメントの更新
- [ ] リリースノート
- [ ] 変更履歴

**成功基準**:
- すべての既存 Idiomark ファイルを読み取れる
- 移行がデータ損失なしで完了する
- ユーザーにとって明確なアップグレードパス

---

## リスク管理

### 技術リスク

| リスク | 影響 | 軽減策 | 担当 |
|------|--------|------------|--------|
| **V2 抽出の失敗** | 高 | V1 への穏やかなフォールバック | コア |
| **V2 品質の低さ** | 高 | リリース前の A/B テスト | データ |
| **パフォーマンス劣化** | 中 | キャッシュ、遅延読み込み | コア |
| **型の混同** | 中 | 厳密な TypeScript、ランタイム検証 | コア |

### 運用リスク

| リスク | 影響 | 軽減策 | 担当 |
|------|--------|------------|--------|
| **採用の低さ** | 中 | 明確なドキュメント、例 | ドキュメント |
| **サポート負担** | 中 | セルフサービス診断 | コア |
| **誤解を招くデータ** | 高 | 信頼度スコア、免責事項 | データ |

---

## リソース要件

### エンジニアリング工数

| フェーズ | 期間 | エンジニア数 | 合計週 |
|-------|----------|------------|-------------|
| フェーズ 1 | 4 週間 | 2 | 8 |
| フェーズ 2 | 8 週間 | 2 | 16 |
| フェーズ 3 | 8 週間 | 1 | 8 |
| フェーズ 4 | 4 週間 | 2 | 8 |
| **合計** | **24 週間** | **約 2 FTE** | **40 週** |

### インフラ

- [ ] A/B テストストレージ(PostgreSQL)
- [ ] 指標データベース(TimescaleDB)
- [ ] 結果ダッシュボード(Next.js)
- [ ] 評価パイプライン(Python スクリプト)

---

## マイルストーンと依存関係

```
┌───────────────────────────────────────────────────────────────────────────┐
│                      マイルストーンタイムライン                                │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  WK 4                   WK 12                   WK 24                 │
│  │                         │                       │                    │
│  ▼                         ▼                       ▼                    │
│  ┌──────────┐        ┌──────────┐         ┌──────────┐             │
│  │V1+V2 CLI │        │All V2    │         │V1.1      │             │
│  │Working   │────────▶│Dimensions │────────▶│Release   │             │
│  │          │        │Extracting │         │          │             │
│  └──────────┘        └──────────┘         └──────────┘             │
│                                                                       │
└───────────────────────────────────────────────────────────────────────────┘
```

**クリティカルパス**:
1. 型 → 抽出パイプライン → CLI(フェーズ 1)
2. Big Five → 言語マーカー → コミュニケーション(フェーズ 2)
3. A/B フレームワーク → データ収集 → 解析(フェーズ 3)
4. 昇格 → 移行 → V1.1 リリース(フェーズ 4)

---

## 成功指標

### フェーズ 1 の成功
- [ ] 100% の CLI コマンドが V2 データを処理
- [ ] V2 抽出が有効な結果を生成
- [ ] 100% の失敗ケースで V1 へのフォールバックが動作

### フェーズ 2 の成功
- [ ] 全 6 V2 ディメンションの実装
- [ ] > 500 件のテスト抽出が完了
- [ ] > 70% の抽出成功率

### フェーズ 3 の成功
- [ ] > 1,000 件の A/B テスト評価
- [ ] > 2 ディメンションで統計的有意性を達成
- [ ] 明確な昇格推奨

### フェーズ 4 の成功
- [ ] ≥ 2 の V2 ディメンションが V1 へ昇格
- [ ] 後方互換性を持つ V1.1.0 リリース
- [ ] > 90% のユーザーが正常に移行

---

## 次のステップ

1. **即時(今週)**:
   - [ ] このロードマップのレビューと承認
   - [ ] フェーズ 1 のチケット割り当て
   - [ ] プロジェクトトラッキングのセットアップ

2. **短期(今後 2 週間)**:
   - [ ] types-v2.ts の完成
   - [ ] 抽出パイプラインの実装
   - [ ] CLI --experimental フラグの追加

3. **中期(今後 8 週間)**:
   - [ ] すべての V2 ディメンションの完成
   - [ ] A/B テストフレームワークの開始
   - [ ] データ収集の開始

---

**ドキュメントオーナー**: Idiomark コアチーム
**レビュー頻度**: フェーズ 1〜2 は週次、フェーズ 3〜4 は隔週
**最終更新**: 2026-02-11
**次回レビュー**: 2026-02-18
