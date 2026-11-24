# Idiomark V2 API/SDK 移行ガイド

**バージョン**: 1.0.0 | **最終更新**: 2026-02-11 | **対象読者**: 開発者

---

## エグゼクティブサマリー

Idiomark V2 は新しいパーソナリティディメンションを導入しつつ、V1 との **100% の後方互換性**を維持します。このガイドは、開発者がコードを移行して V2 機能をオプションで利用できるようにするためのものです。

**重要なポイント**: 移行は必須ではありません。V1 は変更なしで動作し続けます。V2 はオプトインです。

---

## クイックスタート

### 既存のコード(変更不要)

```typescript
// これは以前とまったく同じように動作し続ける
import { loadReader, buildResponsePrompt } from "@idiomark/core";

const reader = await loadReader("./profile.idiomark.json");
const prompt = buildResponsePrompt(reader.getPersonality(), userMessage);
```

### 新しい V2 機能(オプトイン)

```typescript
// 新機能: 抽出時に V2 を有効化
import { PersonalityAnalyzer } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  apiKey: process.env.ANTHROPIC_API_KEY,
  enableV2: true, // NEW: 実験的な V2 ディメンションを有効化
});

// 新機能: リーダーから V2 データにアクセス
const reader = await loadReader("./profile.idiomark.json");
const summary = reader.getPersonalitySummary();

if (summary.big_five) {
  console.log("Openness score:", summary.big_five.openness);
}
```

---

## API 変更の概要

| カテゴリ            | V1 API                  | V2 API                                            | 破壊的? |
| ------------------- | ----------------------- | ------------------------------------------------- | --------- |
| **抽出**      | `analyze(textSamples)`  | `analyze(textSamples, { enableV2 })`              | いいえ        |
| **型**           | `Personality`           | `Personality` + `PersonalityV2`                   | いいえ        |
| **リーダー**         | `loadReader(path)`      | `loadReader(path)`(V2 を自動検出)              | いいえ        |
| **プロンプト構築** | `buildResponsePrompt()` | `buildResponsePromptFromIdiomarkFile()`(自動検出) | いいえ        |
| **CLI**             | `idiomark extract`           | `idiomark extract --experimental`                      | いいえ        |

---

## 詳細な移行ガイド

### 1. 型システムの変更

#### V1 の型(変更なし)

```typescript
// @idiomark/core - これらはまったく同じまま
export interface Personality {
  voice: Voice;
  patterns: Patterns;
  domains: Domain[];
  values: Value[];
  knowledge: Knowledge;
}

export interface IdiomarkFile {
  idiomark: string;
  id: string;
  created: string;
  personality: Personality;
}
```

#### V2 の型(新規)

```typescript
// @idiomark/core - 新しい型を追加
export interface PersonalityV2 {
  // すべてのフィールドはオプション
  big_five?: BigFivePersonality;
  linguistic_markers?: LinguisticMarkers;
  communication_style?: CommunicationStyle;
  cognitive_patterns?: CognitivePatterns;
  emotional_patterns?: EmotionalPatterns;
  social_dynamics?: SocialDynamics;
}

// 拡張された Idiomark ファイル(後方互換)
export interface IdiomarkFileV2 extends IdiomarkFile {
  personality_v2?: PersonalityV2; // Optional V2 data
}
```

#### 使用例

```typescript
import type { IdiomarkFile, IdiomarkFileV2, PersonalityV2 } from "@idiomark/core";

// V2 データの有無を確認する型ガード
function hasV2Data(file: IdiomarkFile): file is IdiomarkFileV2 {
  return "personality_v2" in file && file.personality_v2 !== undefined;
}

// 使用例
const idiomarkFile = await loadIdiomarkFile("./profile.json");

if (hasV2Data(idiomarkFile)) {
  // TypeScript は personality_v2 の存在を把握している
  console.log(idiomarkFile.personality_v2.big_five?.openness);
} else {
  // V1 のみのファイル
  console.log(idiomarkFile.personality.voice);
}
```

---

### 2. 抽出 API の変更

#### 変更前(V1 のみ)

```typescript
import { PersonalityAnalyzer } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const result = await analyzer.analyze(textSamples);

// result.personality には V1 データが入る
console.log(result.personality.voice.tone);
```

#### 変更後(V1 + V2)

```typescript
import { PersonalityAnalyzer } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  apiKey: process.env.ANTHROPIC_API_KEY,
  enableV2: true, // NEW: V2 抽出を有効化
});

const result = await analyzer.analyze(textSamples);

// V1 データ(常に存在)
console.log(result.personality.voice.tone);

// V2 データ(enableV2 が true の場合)
if (result.personality_v2) {
  console.log(result.personality_v2.big_five?.openness);
}
```

#### 高度な使い方: 選択的な V2 ディメンション

```typescript
// 将来: 特定のディメンションだけを有効化(計画中の機能)
const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  apiKey: process.env.ANTHROPIC_API_KEY,
  enableV2: {
    dimensions: ["big_five", "linguistic_markers"], // これらだけを抽出
  },
});
```

---

### 3. リーダー API の変更

#### IdiomarkReader(拡張)

```typescript
import { loadReader } from "@idiomark/core";

// 読み込み時に V1/V2 を自動検出
const reader = await loadReader("./profile.idiomark.json");

// NEW: 包括的なサマリーを取得(V2 があれば含まれる)
const summary = reader.getPersonalitySummary();

console.log("V1 - Primary tone:", summary.voice?.primary);
console.log("V2 - Openness:", summary.big_five?.openness);

// NEW: V2 の利用可否を確認
const hasV2 = reader.hasV2Data();
console.log("Has V2 data:", hasV2);

// NEW: 特定の V2 ディメンションを取得
const bigFive = reader.getV2Dimension("big_five");
if (bigFive) {
  console.log("Big Five scores:", bigFive);
}
```

#### リーダーインターフェースの更新

```typescript
export interface IdiomarkReader {
  // V1 メソッド(変更なし)
  getPersonality(): Personality;
  getIdiomarkFile(): IdiomarkFile;

  // NEW: V2 対応メソッド
  getPersonalitySummary(): PersonalitySummary; // Includes V1 + V2
  hasV2Data(): boolean; // Check if V2 present
  getV2Dimension<T>(dimension: string): T | undefined; // Get specific V2 field
  getPersonalityV2(): PersonalityV2 | undefined;
}
```

---

### 4. プロンプトビルダーの変更

#### 変更前(V1)

```typescript
import { buildResponsePrompt } from "@idiomark/core";

const prompt = buildResponsePrompt(reader.getPersonality(), userMessage, {
  userName: "User",
  task: "Answer question",
});
```

#### 変更後(V1 + V2、自動検出)

```typescript
import { buildResponsePromptFromIdiomarkFile } from "@idiomark/core";

// NEW: V2 があれば自動使用、なければ V1 にフォールバック
const prompt = buildResponsePromptFromIdiomarkFile(
  reader.getIdiomarkFile(),
  userMessage,
  { userName: "User", task: "Answer question" },
);

// Idiomark ファイルに personality_v2 があれば → V2 プロンプトを使用
// Idiomark ファイルに personality しかなければ → V1 プロンプトを使用
```

#### 手動でのプロンプト構築

```typescript
import {
  buildResponsePrompt, // V1 プロンプトビルダー
  buildResponsePromptV2, // NEW: V2 プロンプトビルダー
} from "@idiomark/core";

// V1 プロンプトを手動で構築
const v1Prompt = buildResponsePrompt(idiomarkFile.personality, userMessage, options);

// V2 プロンプトを手動で構築(V2 データが必要)
if (idiomarkFile.personality_v2) {
  const v2Prompt = buildResponsePromptV2(
    idiomarkFile.personality_v2,
    userMessage,
    options,
  );
}
```

---

### 5. CLI の変更

#### 新しいフラグ

```bash
# V2 抽出を有効化
idiomark extract --twitter --output profile.idiomark.json --experimental

# V2 情報を表示
idiomark info profile.idiomark.json
# 出力:
# Personality V2:
#   Big Five:
#     Openness: 0.82 (high)
#     Conscientiousness: 0.71 (moderate)
#   Linguistic Markers:
#     Hedging: medium
#     Common hedges: maybe, perhaps, might
```

#### CLI 出力フォーマット

```bash
$ idiomark info profile-v2.idiomark.json

Idiomark Profile: profile-v2
Version: 2.0.0-beta
Created: 2026-02-11T10:30:00Z

Personality (V1):
  Voice: casual, confident
  Formality: 0.3

Personality V2 (Experimental):
  Big Five:
    Openness: 0.82 (very high)
    Conscientiousness: 0.71 (moderate)
    Extraversion: 0.58 (slightly high)
    Agreeableness: 0.64 (moderate)
    Neuroticism: 0.35 (low/stable)

  Linguistic Markers:
    Pronouns:
      I: 12% (self-focused)
      We: 3% (low group identity)
      You: 8% (audience-focused)
    Hedging: medium
      Common: maybe, perhaps, kind of
    Absolutist: 15% (some)
      Common: always, never

  Communication Style:
    Question Frequency: 72% (high)
    Self-Disclosure: 45% (moderate)
    Conflict Approach: diplomatic
    Explanation Style: detailed

Domains:
  - software_development (90%)

Values:
  - open_source (positive, 95%)
```

---

## SDK 固有の移行ガイド

### TypeScript/JavaScript SDK

```typescript
// package.json - バージョン変更は不要
// @idiomark/core は同じパッケージで V1 と V2 をサポート

import {
  // V1 のエクスポート(変更なし)
  PersonalityAnalyzer,
  loadReader,
  buildResponsePrompt,

  // NEW: V2 のエクスポート
  buildResponsePromptV2,
  type PersonalityV2,
  type BigFivePersonality,
  type LinguisticMarkers,
} from "@idiomark/core";
```

### Python SDK(将来)

```python
# 既存のコードに変更は不要

from idiomark import load_reader, PersonalityAnalyzer

# 既存のコードはそのまま動作する
reader = load_reader('profile.json')
personality = reader.get_personality()

# NEW: V2 を有効化
analyzer = PersonalityAnalyzer(
    provider='anthropic',
    api_key=os.getenv('ANTHROPIC_API_KEY'),
    enable_v2=True  # V2 抽出を有効化
)

result = analyzer.analyze(text_samples)

# V2 データへのアクセス
if result.personality_v2:
    print(f"Openness: {result.personality_v2.big_five.openness}")
```

### Go SDK(将来)

```go
// 既存のコードに変更は不要

import "github.com/idiomark/sdk-go"

reader, _ := idiomark.LoadReader("profile.json")
personality := reader.GetPersonality()

// NEW: V2 を有効化
analyzer := idiomark.NewPersonalityAnalyzer(idiomark.Options{
    Provider: "anthropic",
    APIKey: os.Getenv("ANTHROPIC_API_KEY"),
    EnableV2: true,  // V2 抽出を有効化
})

result, _ := analyzer.Analyze(textSamples)

// V2 データへのアクセス
if result.PersonalityV2 != nil {
    fmt.Println("Openness:", result.PersonalityV2.BigFive.Openness)
}
```

---

## 移行チェックリスト

### ライブラリ作者向け

`@idiomark/core` を使うライブラリを管理している場合:

- [ ] V1 互換性のために**必要なアクションなし**
- [ ] V2 の Idiomark ファイルでテストして互換性を確認
- [ ] API で V2 データを公開することを検討(任意)
- [ ] V2 機能を追加したらドキュメントを更新

### アプリケーション開発者向け

アプリケーションで Idiomark を使用している場合:

- [ ] 既存機能のために**必要なアクションなし**
- [ ] V2 の Idiomark ファイルでテスト
- [ ] 新しいプロフィールで V2 抽出を有効化することを検討
- [ ] V2 データを表示するよう UI を更新(任意)
- [ ] プロンプトを `buildResponsePromptFromIdiomarkFile()` を使うよう更新

### アダプター開発者向け

プラットフォームアダプターを開発している場合:

- [ ] アダプターインターフェースに**変更は不要**
- [ ] アダプターは引き続き生のテキストデータを提供する
- [ ] V2 抽出はアダプターではなくコアで行われる
- [ ] アダプター出力を V2 アナライザーでテスト

---

## コード例

### 例 1: 任意の Idiomark ファイル(V1 または V2)の読み取り

```typescript
import { loadReader } from "@idiomark/core";

async function printPersonalitySummary(filePath: string) {
  const reader = await loadReader(filePath);

  // V1 と V2 の両方を含むサマリーを取得
  const summary = reader.getPersonalitySummary();

  console.log("Voice Tone:", summary.voice?.primary);

  // V2 データ(あれば)
  if (summary.big_five) {
    console.log("Openness:", summary.big_five.openness);
  }

  if (summary.linguistic_markers) {
    console.log("Hedging:", summary.linguistic_markers.hedging?.frequency);
  }
}
```

### 例 2: 条件付きの V2 利用

```typescript
import { loadReader, buildResponsePromptFromIdiomarkFile } from "@idiomark/core";

async function generateResponse(idiomarkPath: string, userMessage: string) {
  const reader = await loadReader(idiomarkPath);

  // V2 があれば自動的に使用
  const prompt = buildResponsePromptFromIdiomarkFile(
    reader.getIdiomarkFile(),
    userMessage,
    { userName: "User" },
  );

  // LLM に送信...
  const response = await callLLM(prompt);

  // 何を使ったかをログに記録
  if (reader.hasV2Data()) {
    console.log("Generated response using V2 personality");
  } else {
    console.log("Generated response using V1 personality");
  }

  return response;
}
```

### 例 3: V2 での抽出

```typescript
import { PersonalityAnalyzer } from "@idiomark/core";

async function extractPersonalityWithV2(textSamples: string[]) {
  const analyzer = new PersonalityAnalyzer({
    provider: "anthropic",
    apiKey: process.env.ANTHROPIC_API_KEY,
    enableV2: true,
  });

  const result = await analyzer.analyze(textSamples);

  // V1 データ(常に存在)
  console.log("V1 Voice:", result.personality.voice);

  // V2 データ(抽出が成功した場合)
  if (result.personality_v2) {
    console.log("V2 Big Five:", result.personality_v2.big_five);
    console.log(
      "V2 Linguistic Markers:",
      result.personality_v2.linguistic_markers,
    );
  }

  return result;
}
```

### 例 4: V2 を使う Web アプリケーション

```typescript
// web/lib/idiomark.ts
import { loadReader, buildResponsePromptFromIdiomarkFile } from '@idiomark/core'

export async function chatWithPersonality(
  idiomarkFile: IdiomarkFile,
  userMessage: string
): Promise<string> {
  // V1/V2 を自動検出
  const prompt = buildResponsePromptFromIdiomarkFile(
    idiomarkFile,
    userMessage,
    { userName: 'User', task: 'Chat' }
  )

  const response = await fetch('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ prompt })
  })

  return response.json()
}

// web/app/profile/[id]/page.tsx
export default function ProfilePage({ params }) {
  const [profile, setProfile] = useState<IdiomarkFile | null>(null)

  useEffect(() => {
    loadReader(`/profiles/${params.id}.idiomark.json`)
      .then(reader => setProfile(reader.getIdiomarkFile()))
  }, [params.id])

  return (
    <div>
      <h1>Personality Profile</h1>

      {/* V1 データ(常に存在) */}
      <section>
        <h2>Voice</h2>
        <p>Tone: {profile?.personality.voice.primary}</p>
      </section>

      {/* V2 データ(任意) */}
      {profile?.personality_v2?.big_five && (
        <section>
          <h2>Big Five Traits</h2>
          <p>Openness: {(profile.personality_v2.big_five.openness * 100).toFixed(0)}%</p>
        </section>
      )}
    </div>
  )
}
```

---

## よくある移行パターン

### パターン 1: グレースフルデグレデーション

```typescript
function displayPersonality(idiomarkFile: IdiomarkFile) {
  // 常に V1 データを表示
  displayVoice(idiomarkFile.personality.voice);

  // V2 データはあれば表示
  if (idiomarkFile.personality_v2) {
    displayBigFive(idiomarkFile.personality_v2.big_five);
  }
}
```

### パターン 2: プログレッシブエンハンスメント

```typescript
function buildPersonalityPrompt(idiomarkFile: IdiomarkFile, message: string) {
  const basePrompt = buildResponsePrompt(idiomarkFile.personality, message);

  if (idiomarkFile.personality_v2?.big_five) {
    const bf = idiomarkFile.personality_v2.big_five;
    basePrompt += `\n\nAdditional personality insights:\n`;
    basePrompt += `- Very curious and creative (openness: ${bf.openness})\n`;
  }

  return basePrompt;
}
```

### パターン 3: 機能検出

```typescript
function supportsV2(idiomarkFile: IdiomarkFile): idiomarkFile is IdiomarkFileV2 {
  return "personality_v2" in idiomarkFile && !!idiomarkFile.personality_v2;
}

function processProfile(idiomarkFile: IdiomarkFile) {
  if (supportsV2(idiomarkFile)) {
    // TypeScript は V2 が利用可能だと把握している
    processV2Data(idiomarkFile.personality_v2);
  }

  // 常に V1 を処理
  processV1Data(idiomarkFile.personality);
}
```

---

## 破壊的変更

**V2 には破壊的変更はありません。**

すべての V1 API は以前とまったく同じように動作し続けます。V2 機能は:

- `enableV2: true` によるオプトイン
- 新しい API 経由でアクセス可能
- ヘルパー関数によって自動処理

---

## FAQ

**Q: コードを更新する必要はありますか?**
A: いいえ。V1 のコードは V1 と V2 の両方の Idiomark ファイルに対して変更なしで動作します。

**Q: いつ V2 を有効にすべきですか?**
A: 強化されたパーソナリティディメンションが必要なときです。基本的な用途には V1 で十分です。

**Q: V2 抽出は遅くなりますか?**
A: はい。V2 は約 100〜200ms 追加されます。必要なら無効化できます。

**Q: V1 と V2 のデータを混在できますか?**
A: はい。Idiomark ファイルには常に V1 データがあり、V2 データは任意の追加データです。

**Q: Idiomark ファイルに V2 データがあるかどうかはどうやってわかりますか?**
A: `reader.hasV2Data()` を使うか、`personality_v2` フィールドを確認してください。

---

**ドキュメントオーナー**: Idiomark 開発者エクスペリエンスチーム
**最終更新**: 2026-02-11
**フィードバック**: [GitHub Issues](https://github.com/idiomark/issues)
