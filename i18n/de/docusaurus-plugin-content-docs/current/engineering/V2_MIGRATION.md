# Idiomark V2 API/SDK-Migrationsleitfaden

**Version**: 1.0.0 | **Last Updated**: 2026-02-11 | **Audience**: Entwickler

---

## Kurzfassung

Idiomark V2 führt neue Persönlichkeitsdimensionen ein und wahrt dabei **100 % Abwärtskompatibilität** mit V1. Dieser Leitfaden hilft Entwicklern, ihren Code zu migrieren, um optional V2-Features zu nutzen.

**Kernpunkt**: Sie müssen nicht migrieren. V1 funktioniert unverändert weiter. V2 ist Opt-in.

---

## Schnellstart

### Für bestehenden Code (keine Änderungen erforderlich)

```typescript
// This continues to work exactly as before
import { loadReader, buildResponsePrompt } from "@idiomark/core";

const reader = await loadReader("./profile.idiomark.json");
const prompt = buildResponsePrompt(reader.getPersonality(), userMessage);
```

### Für neue V2-Features (Opt-in)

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

## API-Änderungen – Zusammenfassung

| Kategorie            | V1-API                  | V2-API                                            | Breaking? |
| ------------------- | ----------------------- | ------------------------------------------------- | --------- |
| **Extraction**      | `analyze(textSamples)`  | `analyze(textSamples, { enableV2 })`              | Nein        |
| **Types**           | `Personality`           | `Personality` + `PersonalityV2`                   | Nein        |
| **Readers**         | `loadReader(path)`      | `loadReader(path)` (erkennt V2 automatisch)              | Nein        |
| **Prompt Building** | `buildResponsePrompt()` | `buildResponsePromptFromIdiomarkFile()` (Auto-Erkennung) | Nein        |
| **CLI**             | `idiomark extract`           | `idiomark extract --experimental`                      | Nein        |

---

## Detaillierter Migrationsleitfaden

### 1. Änderungen am Typsystem

#### V1-Typen (unverändert)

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

#### V2-Typen (neu)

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

#### Nutzungsbeispiel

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

### 2. Änderungen an der Extraktions-API

#### Vorher (nur V1)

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

#### Nachher (V1 + V2)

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

#### Fortgeschritten: Selektive V2-Dimensionen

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

### 3. Änderungen an der Reader-API

#### IdiomarkReader (erweitert)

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

#### Aktualisierungen des Reader-Interfaces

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

### 4. Änderungen am Prompt-Builder

#### Vorher (V1)

```typescript
import { buildResponsePrompt } from "@idiomark/core";

const prompt = buildResponsePrompt(reader.getPersonality(), userMessage, {
  userName: "User",
  task: "Answer question",
});
```

#### Nachher (V1 + V2, Auto-Erkennung)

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

#### Manueller Prompt-Aufbau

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

### 5. CLI-Änderungen

#### Neue Flags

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

#### CLI-Ausgabeformat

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

## SDK-spezifische Migrationsleitfäden

### TypeScript/JavaScript-SDK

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

### Python-SDK (Zukunft)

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

### Go-SDK (Zukunft)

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

## Migrations-Checkliste

### Für Bibliotheksautoren

Wenn Sie eine Bibliothek pflegen, die `@idiomark/core` verwendet:

- [ ] **Keine Aktion erforderlich** für V1-Kompatibilität
- [ ] Mit V2-Idiomark-Dateien testen, um Kompatibilität sicherzustellen
- [ ] Erwägen, V2-Daten in Ihrer API offenzulegen (optional)
- [ ] Dokumentation aktualisieren, falls Sie V2-Features ergänzen

### Für Anwendungsentwickler

Wenn Sie Idiomark in Ihrer Anwendung verwenden:

- [ ] **Keine Aktion erforderlich** für bestehende Funktionalität
- [ ] Mit V2-Idiomark-Dateien testen
- [ ] V2-Extraktion für neue Profile erwägen
- [ ] UI aktualisieren, um V2-Daten anzuzeigen (optional)
- [ ] Prompts auf `buildResponsePromptFromIdiomarkFile()` umstellen

### Für Adapter-Entwickler

Wenn Sie Plattform-Adapter bauen:

- [ ] **Keine Änderungen erforderlich** am Adapter-Interface
- [ ] Adapter liefern weiterhin rohe Textdaten
- [ ] V2-Extraktion passiert im Core, nicht in den Adaptern
- [ ] Adapterausgabe mit dem V2-Analyzer testen

---

## Codebeispiele

### Beispiel 1: Eine beliebige Idiomark-Datei lesen (V1 oder V2)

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

### Beispiel 2: Bedingte V2-Nutzung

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

### Beispiel 3: Extrahieren mit V2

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

### Beispiel 4: Webanwendung mit V2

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

## Häufige Migrationsmuster

### Muster 1: Graceful Degradation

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

### Muster 2: Progressive Enhancement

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

### Muster 3: Feature Detection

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

## Breaking Changes

**Es gibt KEINE Breaking Changes** in V2.

Alle V1-APIs funktionieren genau wie bisher weiter. V2-Features sind:

- Opt-in über `enableV2: true`
- Zugänglich über neue APIs
- Automatisch von Hilfsfunktionen behandelt

---

## FAQ

**F: Muss ich meinen Code aktualisieren?**
A: Nein. V1-Code funktioniert unverändert mit sowohl V1- als auch V2-Idiomark-Dateien.

**F: Wann sollte ich V2 aktivieren?**
A: Wenn Sie erweiterte Persönlichkeitsdimensionen wollen. V1 reicht für die Grundnutzung aus.

**F: Wird die V2-Extraktion langsamer sein?**
A: Ja, V2 fügt ~100–200 ms hinzu. Sie können es bei Bedarf deaktivieren.

**F: Kann ich V1- und V2-Daten mischen?**
A: Ja. Idiomark-Dateien haben immer V1-Daten; V2-Daten sind optional additiv.

**F: Woher weiß ich, ob eine Idiomark-Datei V2-Daten hat?**
A: Verwenden Sie `reader.hasV2Data()` oder prüfen Sie das Feld `personality_v2`.

---

**Dokumentverantwortlicher**: Idiomark Developer Experience Team
**Last Updated**: 2026-02-11
**Feedback**: [GitHub Issues](https://github.com/idiomark/issues)
