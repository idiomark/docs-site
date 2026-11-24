# Idiomark V2 API/SDK 마이그레이션 가이드

**버전**: 1.0.0 | **마지막 업데이트**: 2026-02-11 | **대상**: 개발자

---

## 요약

Idiomark V2는 **100% 하위 호환성**을 유지하면서 새로운 성격 차원을 도입합니다. 이 가이드는 개발자가 코드를 마이그레이션하여 선택적으로 V2 기능을 사용하도록 돕습니다.

**핵심 포인트**: 마이그레이션할 필요가 없습니다. V1은 변경 없이 계속 동작합니다. V2는 옵트인입니다.

---

## 퀵 스타트

### 기존 코드용 (변경 불필요)

```typescript
// This continues to work exactly as before
import { loadReader, buildResponsePrompt } from "@idiomark/core";

const reader = await loadReader("./profile.idiomark.json");
const prompt = buildResponsePrompt(reader.getPersonality(), userMessage);
```

### 새 V2 기능용 (옵트인)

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

## API 변경 요약

| 카테고리            | V1 API                  | V2 API                                            | 브레이킹? |
| ------------------- | ----------------------- | ------------------------------------------------- | --------- |
| **추출**      | `analyze(textSamples)`  | `analyze(textSamples, { enableV2 })`              | 아니오        |
| **타입**           | `Personality`           | `Personality` + `PersonalityV2`                   | 아니오        |
| **리더**         | `loadReader(path)`      | `loadReader(path)` (V2 자동 감지)              | 아니오        |
| **프롬프트 빌딩** | `buildResponsePrompt()` | `buildResponsePromptFromIdiomarkFile()` (자동 감지) | 아니오        |
| **CLI**             | `idiomark extract`           | `idiomark extract --experimental`                      | 아니오        |

---

## 상세 마이그레이션 가이드

### 1. 타입 시스템 변경

#### V1 타입 (변경 없음)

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

#### V2 타입 (신규)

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

#### 사용 예제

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

### 2. 추출 API 변경

#### 이전 (V1 전용)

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

#### 이후 (V1 + V2)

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

#### 고급: 선택적 V2 차원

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

### 3. 리더 API 변경

#### IdiomarkReader (강화됨)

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

#### 리더 인터페이스 업데이트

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

### 4. 프롬프트 빌더 변경

#### 이전 (V1)

```typescript
import { buildResponsePrompt } from "@idiomark/core";

const prompt = buildResponsePrompt(reader.getPersonality(), userMessage, {
  userName: "User",
  task: "Answer question",
});
```

#### 이후 (V1 + V2, 자동 감지)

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

#### 수동 프롬프트 빌딩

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

### 5. CLI 변경

#### 새 플래그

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

#### CLI 출력 형식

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

## SDK별 마이그레이션 가이드

### TypeScript/JavaScript SDK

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

### Python SDK (미래)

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

### Go SDK (미래)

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

## 마이그레이션 체크리스트

### 라이브러리 작성자용

`@idiomark/core`을 사용하는 라이브러리를 유지보수한다면:

- [ ] V1 호환성을 위해 **조치 불필요**
- [ ] V2 Idiomark 파일로 테스트하여 호환성 확인
- [ ] API에서 V2 데이터 노출 검토 (선택)
- [ ] V2 기능을 추가하면 문서 업데이트

### 애플리케이션 개발자용

애플리케이션에서 Idiomark를 사용한다면:

- [ ] 기존 기능을 위해 **조치 불필요**
- [ ] V2 Idiomark 파일로 테스트
- [ ] 새 프로필에 V2 추출 활성화 검토
- [ ] V2 데이터 표시를 위한 UI 업데이트 (선택)
- [ ] `buildResponsePromptFromIdiomarkFile()` 사용으로 프롬프트 업데이트

### 어댑터 개발자용

플랫폼 어댑터를 만든다면:

- [ ] 어댑터 인터페이스 **변경 불필요**
- [ ] 어댑터는 계속 원시 텍스트 데이터 제공
- [ ] V2 추출은 어댑터가 아닌 코어에서 발생
- [ ] V2 애널라이저로 어댑터 출력 테스트

---

## 코드 예제

### 예제 1: 임의의 Idiomark 파일 읽기 (V1 또는 V2)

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

### 예제 2: 조건부 V2 사용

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

### 예제 3: V2로 추출하기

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

### 예제 4: V2를 사용하는 웹 애플리케이션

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

## 일반적인 마이그레이션 패턴

### 패턴 1: 우아한 성능 저하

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

### 패턴 2: 점진적 향상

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

### 패턴 3: 기능 감지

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

## 브레이킹 체인지

V2에는 **브레이킹 체인지가 없습니다**.

모든 V1 API는 이전과 정확히 동일하게 동작합니다. V2 기능은:

- `enableV2: true`를 통한 옵트인
- 새 API를 통해 접근 가능
- 헬퍼 함수가 자동으로 처리

---

## FAQ

**Q: 코드를 업데이트해야 하나요?**
A: 아니요. V1 코드는 V1과 V2 Idiomark 파일 모두에서 변경 없이 동작합니다.

**Q: 언제 V2를 활성화해야 하나요?**
A: 향상된 성격 차원이 필요할 때. 기본적인 용도에는 V1로 충분합니다.

**Q: V2 추출은 더 느린가요?**
A: 네, V2는 약 100-200ms를 추가합니다. 필요하면 비활성화할 수 있습니다.

**Q: V1과 V2 데이터를 섞을 수 있나요?**
A: 네. Idiomark 파일에는 항상 V1 데이터가 있고, V2 데이터는 선택적 덧붙임입니다.

**Q: Idiomark 파일에 V2 데이터가 있는지 어떻게 알 수 있나요?**
A: `reader.hasV2Data()`를 사용하거나 `personality_v2` 필드를 확인하세요.

---

**문서 소유자**: Idiomark 개발자 경험 팀
**마지막 업데이트**: 2026-02-11
**피드백**: [GitHub Issues](https://github.com/idiomark/issues)
