# Idiomark V2 API/SDK 迁移指南

**版本**: 1.0.0 | **最后更新**: 2026-02-11 | **读者**: 开发者

---

## 执行摘要 {#executive-summary}

Idiomark V2 引入了新的人格维度，同时保持与 V1 的 **100% 向后兼容**。本指南帮助开发者迁移代码以选择性地使用 V2 功能。

**要点**：你不必迁移。V1 继续原样工作。V2 是可选开启的。

---

## 快速上手 {#quick-start}

### 现有代码（无需任何改动） {#for-existing-code}

```typescript
// This continues to work exactly as before
import { loadReader, buildResponsePrompt } from "@idiomark/core";

const reader = await loadReader("./profile.idiomark.json");
const prompt = buildResponsePrompt(reader.getPersonality(), userMessage);
```

### 新 V2 功能（可选开启） {#for-new-v2-features}

```typescript
// New: Enable V2 when extracting
import { PersonalityAnalyzer } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  apiKey: process.env.ANTHROPIC_API_KEY,
  enableV2: true, // NEW: Enable experimental V2 dimensions
});

// New: Access V2 data from readers
const reader = await loadReader("./profile.idiomark.json");
const summary = reader.getPersonalitySummary();

if (summary.big_five) {
  console.log("Openness score:", summary.big_five.openness);
}
```

---

## API 变更摘要 {#api-changes-summary}

| 类别                | V1 API                  | V2 API                                            | 破坏性？ |
| ------------------- | ----------------------- | ------------------------------------------------- | --------- |
| **提取**            | `analyze(textSamples)`  | `analyze(textSamples, { enableV2 })`              | 否        |
| **类型**            | `Personality`           | `Personality` + `PersonalityV2`                   | 否        |
| **Reader**          | `loadReader(path)`      | `loadReader(path)`（自动检测 V2）                 | 否        |
| **提示词构建**      | `buildResponsePrompt()` | `buildResponsePromptFromIdiomarkFile()`（自动检测）| 否        |
| **CLI**             | `idiomark extract`           | `idiomark extract --experimental`                      | 否        |

---

## 详细迁移指南 {#detailed-migration-guide}

### 1. 类型系统变更 {#1-type-system-changes}

#### V1 类型（不变） {#v1-types-unchanged}

```typescript
// @idiomark/core - These remain exactly the same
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

#### V2 类型（新增） {#v2-types-new}

```typescript
// @idiomark/core - New types added
export interface PersonalityV2 {
  // All fields are optional
  big_five?: BigFivePersonality;
  linguistic_markers?: LinguisticMarkers;
  communication_style?: CommunicationStyle;
  cognitive_patterns?: CognitivePatterns;
  emotional_patterns?: EmotionalPatterns;
  social_dynamics?: SocialDynamics;
}

// Extended Idiomark file (backward compatible)
export interface IdiomarkFileV2 extends IdiomarkFile {
  personality_v2?: PersonalityV2; // Optional V2 data
}
```

#### 用法示例 {#usage-example}

```typescript
import type { IdiomarkFile, IdiomarkFileV2, PersonalityV2 } from "@idiomark/core";

// Type guard to check for V2 data
function hasV2Data(file: IdiomarkFile): file is IdiomarkFileV2 {
  return "personality_v2" in file && file.personality_v2 !== undefined;
}

// Usage
const idiomarkFile = await loadIdiomarkFile("./profile.json");

if (hasV2Data(idiomarkFile)) {
  // TypeScript knows personality_v2 exists
  console.log(idiomarkFile.personality_v2.big_five?.openness);
} else {
  // V1-only file
  console.log(idiomarkFile.personality.voice);
}
```

---

### 2. 提取 API 变更 {#2-extraction-api-changes}

#### 之前（仅 V1） {#before-v1-only}

```typescript
import { PersonalityAnalyzer } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const result = await analyzer.analyze(textSamples);

// result.personality contains V1 data
console.log(result.personality.voice.tone);
```

#### 之后（V1 + V2） {#after-v1-v2}

```typescript
import { PersonalityAnalyzer } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  apiKey: process.env.ANTHROPIC_API_KEY,
  enableV2: true, // NEW: Enable V2 extraction
});

const result = await analyzer.analyze(textSamples);

// V1 data (always present)
console.log(result.personality.voice.tone);

// V2 data (if enableV2 was true)
if (result.personality_v2) {
  console.log(result.personality_v2.big_five?.openness);
}
```

#### 进阶：选择性启用 V2 维度 {#advanced-selective-v2-dimensions}

```typescript
// Future: Enable only specific dimensions (planned feature)
const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  apiKey: process.env.ANTHROPIC_API_KEY,
  enableV2: {
    dimensions: ["big_five", "linguistic_markers"], // Only extract these
  },
});
```

---

### 3. Reader API 变更 {#3-reader-api-changes}

#### IdiomarkReader（增强版） {#idiomarkreader-enhanced}

```typescript
import { loadReader } from "@idiomark/core";

// Load automatically detects V1 or V2
const reader = await loadReader("./profile.idiomark.json");

// NEW: Get comprehensive summary (includes V2 if present)
const summary = reader.getPersonalitySummary();

console.log("V1 - Primary tone:", summary.voice?.primary);
console.log("V2 - Openness:", summary.big_five?.openness);

// NEW: Check V2 availability
const hasV2 = reader.hasV2Data();
console.log("Has V2 data:", hasV2);

// NEW: Get specific V2 dimension
const bigFive = reader.getV2Dimension("big_five");
if (bigFive) {
  console.log("Big Five scores:", bigFive);
}
```

#### Reader 接口更新 {#reader-interface-updates}

```typescript
export interface IdiomarkReader {
  // V1 methods (unchanged)
  getPersonality(): Personality;
  getIdiomarkFile(): IdiomarkFile;

  // NEW: V2-aware methods
  getPersonalitySummary(): PersonalitySummary; // Includes V1 + V2
  hasV2Data(): boolean; // Check if V2 present
  getV2Dimension<T>(dimension: string): T | undefined; // Get specific V2 field
  getPersonalityV2(): PersonalityV2 | undefined;
}
```

---

### 4. 提示词构建器变更 {#4-prompt-builder-changes}

#### 之前（V1） {#before-v1}

```typescript
import { buildResponsePrompt } from "@idiomark/core";

const prompt = buildResponsePrompt(reader.getPersonality(), userMessage, {
  userName: "User",
  task: "Answer question",
});
```

#### 之后（V1 + V2，自动检测） {#after-v1-v2-auto-detect}

```typescript
import { buildResponsePromptFromIdiomarkFile } from "@idiomark/core";

// NEW: Automatically uses V2 if available, falls back to V1
const prompt = buildResponsePromptFromIdiomarkFile(
  reader.getIdiomarkFile(),
  userMessage,
  { userName: "User", task: "Answer question" },
);

// If Idiomark file has personality_v2 → uses V2 prompt
// If Idiomark file has only personality → uses V1 prompt
```

#### 手动构建提示词 {#manual-prompt-building}

```typescript
import {
  buildResponsePrompt, // V1 prompt builder
  buildResponsePromptV2, // NEW: V2 prompt builder
} from "@idiomark/core";

// Build V1 prompt manually
const v1Prompt = buildResponsePrompt(idiomarkFile.personality, userMessage, options);

// Build V2 prompt manually (requires V2 data)
if (idiomarkFile.personality_v2) {
  const v2Prompt = buildResponsePromptV2(
    idiomarkFile.personality_v2,
    userMessage,
    options,
  );
}
```

---

### 5. CLI 变更 {#5-cli-changes}

#### 新标志 {#new-flags}

```bash
# Enable V2 extraction
idiomark extract --twitter --output profile.idiomark.json --experimental

# Show V2 info
idiomark info profile.idiomark.json
# Output:
# Personality V2:
#   Big Five:
#     Openness: 0.82 (high)
#     Conscientiousness: 0.71 (moderate)
#   Linguistic Markers:
#     Hedging: medium
#     Common hedges: maybe, perhaps, might
```

#### CLI 输出格式 {#cli-output-format}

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

## 各 SDK 迁移指南 {#sdk-specific-migration-guides}

### TypeScript/JavaScript SDK {#typescript-javascript-sdk}

```typescript
// package.json - No version change needed
// @idiomark/core supports V1 and V2 in same package

import {
  // V1 exports (unchanged)
  PersonalityAnalyzer,
  loadReader,
  buildResponsePrompt,

  // NEW: V2 exports
  buildResponsePromptV2,
  type PersonalityV2,
  type BigFivePersonality,
  type LinguisticMarkers,
} from "@idiomark/core";
```

### Python SDK（未来） {#python-sdk-future}

```python
# No changes required for existing code

from idiomark import load_reader, PersonalityAnalyzer

# Existing code works as-is
reader = load_reader('profile.json')
personality = reader.get_personality()

# NEW: Enable V2
analyzer = PersonalityAnalyzer(
    provider='anthropic',
    api_key=os.getenv('ANTHROPIC_API_KEY'),
    enable_v2=True  # Enable V2 extraction
)

result = analyzer.analyze(text_samples)

# Access V2 data
if result.personality_v2:
    print(f"Openness: {result.personality_v2.big_five.openness}")
```

### Go SDK（未来） {#go-sdk-future}

```go
// No changes required for existing code

import "github.com/idiomark/sdk-go"

reader, _ := idiomark.LoadReader("profile.json")
personality := reader.GetPersonality()

// NEW: Enable V2
analyzer := idiomark.NewPersonalityAnalyzer(idiomark.Options{
    Provider: "anthropic",
    APIKey: os.Getenv("ANTHROPIC_API_KEY"),
    EnableV2: true,  // Enable V2 extraction
})

result, _ := analyzer.Analyze(textSamples)

// Access V2 data
if result.PersonalityV2 != nil {
    fmt.Println("Openness:", result.PersonalityV2.BigFive.Openness)
}
```

---

## 迁移检查清单 {#migration-checklist}

### 面向库作者 {#for-library-authors}

如果你维护一个使用 `@idiomark/core` 的库：

- [ ] V1 兼容性**无需任何操作**
- [ ] 用 V2 Idiomark 文件测试以确保兼容
- [ ] 考虑在 API 中暴露 V2 数据（可选）
- [ ] 如新增 V2 功能，更新文档

### 面向应用开发者 {#for-application-developers}

如果你在应用中使用 Idiomark：

- [ ] 现有功能**无需任何操作**
- [ ] 用 V2 Idiomark 文件测试
- [ ] 考虑为新档案启用 V2 提取
- [ ] 更新 UI 以展示 V2 数据（可选）
- [ ] 更新提示词，改用 `buildResponsePromptFromIdiomarkFile()`

### 面向适配器开发者 {#for-adapter-developers}

如果你构建平台适配器：

- [ ] 适配器接口**无需任何改动**
- [ ] 适配器继续提供原始文本数据
- [ ] V2 提取发生在 core 中，而非适配器
- [ ] 用 V2 分析器测试适配器输出

---

## 代码示例 {#code-examples}

### 示例 1：读取任意 Idiomark 文件（V1 或 V2） {#example-1}

```typescript
import { loadReader } from "@idiomark/core";

async function printPersonalitySummary(filePath: string) {
  const reader = await loadReader(filePath);

  // Get summary that includes both V1 and V2
  const summary = reader.getPersonalitySummary();

  console.log("Voice Tone:", summary.voice?.primary);

  // V2 data (if available)
  if (summary.big_five) {
    console.log("Openness:", summary.big_five.openness);
  }

  if (summary.linguistic_markers) {
    console.log("Hedging:", summary.linguistic_markers.hedging?.frequency);
  }
}
```

### 示例 2：条件使用 V2 {#example-2}

```typescript
import { loadReader, buildResponsePromptFromIdiomarkFile } from "@idiomark/core";

async function generateResponse(idiomarkPath: string, userMessage: string) {
  const reader = await loadReader(idiomarkPath);

  // Automatically uses V2 if available
  const prompt = buildResponsePromptFromIdiomarkFile(
    reader.getIdiomarkFile(),
    userMessage,
    { userName: "User" },
  );

  // Send to LLM...
  const response = await callLLM(prompt);

  // Log what was used
  if (reader.hasV2Data()) {
    console.log("Generated response using V2 personality");
  } else {
    console.log("Generated response using V1 personality");
  }

  return response;
}
```

### 示例 3：使用 V2 提取 {#example-3}

```typescript
import { PersonalityAnalyzer } from "@idiomark/core";

async function extractPersonalityWithV2(textSamples: string[]) {
  const analyzer = new PersonalityAnalyzer({
    provider: "anthropic",
    apiKey: process.env.ANTHROPIC_API_KEY,
    enableV2: true,
  });

  const result = await analyzer.analyze(textSamples);

  // V1 data (always present)
  console.log("V1 Voice:", result.personality.voice);

  // V2 data (if extraction succeeded)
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

### 示例 4：使用 V2 的 Web 应用 {#example-4}

```typescript
// web/lib/idiomark.ts
import { loadReader, buildResponsePromptFromIdiomarkFile } from '@idiomark/core'

export async function chatWithPersonality(
  idiomarkFile: IdiomarkFile,
  userMessage: string
): Promise<string> {
  // Auto-detects V1 or V2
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

      {/* V1 data (always present) */}
      <section>
        <h2>Voice</h2>
        <p>Tone: {profile?.personality.voice.primary}</p>
      </section>

      {/* V2 data (optional) */}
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

## 常见迁移模式 {#common-migration-patterns}

### 模式 1：优雅降级 {#pattern-1-graceful-degradation}

```typescript
function displayPersonality(idiomarkFile: IdiomarkFile) {
  // Always show V1 data
  displayVoice(idiomarkFile.personality.voice);

  // Optionally show V2 data
  if (idiomarkFile.personality_v2) {
    displayBigFive(idiomarkFile.personality_v2.big_five);
  }
}
```

### 模式 2：渐进增强 {#pattern-2-progressive-enhancement}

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

### 模式 3：功能检测 {#pattern-3-feature-detection}

```typescript
function supportsV2(idiomarkFile: IdiomarkFile): idiomarkFile is IdiomarkFileV2 {
  return "personality_v2" in idiomarkFile && !!idiomarkFile.personality_v2;
}

function processProfile(idiomarkFile: IdiomarkFile) {
  if (supportsV2(idiomarkFile)) {
    // TypeScript knows V2 is available
    processV2Data(idiomarkFile.personality_v2);
  }

  // Always process V1
  processV1Data(idiomarkFile.personality);
}
```

---

## 破坏性变更 {#breaking-changes}

**V2 没有任何破坏性变更。**

所有 V1 API 继续原样工作。V2 功能：

- 通过 `enableV2: true` 选择性开启
- 通过新 API 访问
- 由辅助函数自动处理

---

## FAQ {#faq}

**问：我需要更新代码吗？**
答：不需要。V1 代码无需改动即可处理 V1 与 V2 的 Idiomark 文件。

**问：什么时候应该启用 V2？**
答：当你需要增强的人格维度时。基础用途用 V1 就够了。

**问：V2 提取会更慢吗？**
答：是的，V2 增加约 100-200ms。如有需要可以关闭。

**问：可以混用 V1 与 V2 数据吗？**
答：可以。Idiomark 文件始终包含 V1 数据；V2 数据是可选的增量内容。

**问：如何知道 Idiomark 文件是否包含 V2 数据？**
答：使用 `reader.hasV2Data()`，或检查 `personality_v2` 字段。

---

**文档负责人**：Idiomark 开发者体验团队
**最后更新**：2026-02-11
**反馈**：[GitHub Issues](https://github.com/idiomark/issues)
