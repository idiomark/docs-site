# V2-Verwendungshandbuch <VersionBadge status="beta" version="2.0" />

## Was ist V2?

Idiomark V2 ergänzt **experimentelle Persönlichkeitsdimensionen** auf Basis psycholinguistischer Forschung und läuft parallel zum stabilen V1.

### Leitprinzip: Meta-Style-Entwicklung

```
V1 Core (Stable) ←→ Guaranteed compatibility, boring but reliable
                        ↓
V2 Beta (Experimental) ←→ Research-backed, data-driven, may graduate to V1
```

**V2-Felder sind optional** – bestehende Idiomark-Dateien funktionieren unverändert. Neue Dateien können V2-Daten für eine erweiterte Persönlichkeit enthalten.

---

## V2-Persönlichkeitsdimensionen

### 1. Big-Five-Modell (OCEAN)

Das wissenschaftlich am besten validierte Persönlichkeitsmodell:

```typescript
big_five?: {
  openness: number           // 0-1: curiosity, creativity, adventure
  conscientiousness: number  // 0-1: discipline, organization
  extraversion: number        // 0-1: social energy
  agreeableness: number       // 0-1: empathy, cooperation
  neuroticism: number        // 0-1: emotional stability (low=stable)
}
```

**Warum das wichtig ist:**

- Sagt Verhalten besser voraus als einfache „Tone"-Labels
- Standard in der psychologischen Forschung
- Deckt Dimensionen ab, die V1 verpasst (intellektuelle Neugier, Zuverlässigkeit)

**Beispiel-Prompts:**

> **Hohe Openness**: „Interessanter Blickwinkel! Lass mich das erkunden..."
> **Niedrige Openness**: „Hier ist der bewährte Ansatz."
> **Hohe Conscientiousness**: „Lass mich das sauber strukturieren: erst X, dann Y."
> **Niedrige Conscientiousness**: „Egal, finden wir einfach eine Lösung."

### 2. Linguistische Marker

Subtile Sprachmuster aus der psycholinguistischen Forschung:

```typescript
linguistic_markers?: {
  pronouns?: {
    first_person_singular: number   // "I" usage - self-focus
    first_person_plural: number     // "we" usage - group identity
    second_person: number           // "you" usage - audience focus
  },
  hedging?: {
    frequency: 'low' | 'medium' | 'high',
    common_hedges: ["maybe", "perhaps", "might be", "sort of"]
  },
  absolutist_language?: {
    frequency: number,
    common_absolutes: ["always", "never", "every", "impossible"]
  }
}
```

**Warum das wichtig ist:**

- Pronomen-Gebrauch verrät den sozialen Fokus (Selbst vs. Gruppe vs. Publikum)
- Hedging zeigt das Konfidenz-/Gewissheitsniveau
- Absolutistische Sprache verrät den Entscheidungsstil

**Beispiel-Prompts:**

> **Starkes Hedging**: „Ich würde vielleicht vorschlagen, dass wir eventuell erwägen könnten..."
> **Wenig Hedging**: „Das sollten wir tun."
> **Stark absolutistisch**: „Das ist immer der falsche Ansatz."
> **Schwach absolutistisch**: „Das funktioniert oft nicht gut."

### 3. Kommunikationsstil

```typescript
communication_style?: {
  question_frequency: number        // 0-1: how often they ask questions
  self_disclosure: number          // 0-1: how much personal info shared
  task_vs_social: number          // -1 to 1: task-focused vs social-focused
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant' | 'collaborative'
  explanation_style: 'terse' | 'concise' | 'balanced' | 'detailed'
}
```

**Warum das wichtig ist:**

- Zeigt Interaktionspräferenzen, die V1s „Tone" verpasst
- Beeinflusst, wie KI mit Meinungsverschiedenheiten und Erklärungen umgeht

**Beispiel-Prompts:**

> **Hohe Fragen-Frequenz**: Klärende Fragen stellen, im Austausch bleiben
> **Niedrige Fragen-Frequenz**: Aussagen machen, weniger Fragen
> **Diplomatischer Konfliktstil**: „Ich verstehe deinen Punkt, aber hast du bedacht..."
> **Direkter Konfliktstil**: „Das funktioniert nicht, weil..."

### 4. Kognitive Muster

```typescript
cognitive_patterns?: {
  thinking_style: 'analytical' | 'intuitive' | 'creative' | 'pragmatic'
  decision_making: 'quick' | 'deliberate' | 'collaborative' | 'data_driven'
  information_processing: 'detailed' | 'big_picture' | 'synthesizing'
  learning_preference: 'theoretical' | 'hands_on' | 'observational'
}
```

**Warum das wichtig ist:**

- WIE jemand denkt ist genauso wichtig wie WAS er denkt
- Beeinflusst Erklärstil und Problemlösungsansatz

**Beispiel-Prompts:**

> **Analytisch**: „Lass mich das in Komponenten zerlegen und jede analysieren."
> **Intuitiv**: „Mein Bauchgefühl sagt mir, dass dieser Ansatz richtig ist."
> **Big Picture**: „Die Gesamtstrategie ist wichtiger als die Details."
> **Detailliert**: „Lass mich jeden Aspekt sorgfältig prüfen."

### 5. Emotionale Muster

```typescript
emotional_patterns?: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic' | 'pessimistic'
  expressiveness: number              // 0-1: how freely emotions shown
  emotional_contagion: number        // 0-1: picks up others' emotions
  emotion_word_diversity: 'low' | 'medium' | 'high'
}
```

**Warum das wichtig ist:**

- „Enthusiasmus" allein ist zu grob
- Emotionaler Spielraum macht Antworten menschlicher
- Der Basis-Ton färbt die gesamte Antwort

**Beispiel-Prompts:**

> **Optimistischer Basiston**: Im Allgemeinen positiv, sucht nach Chancen
> **Realistischer Basiston**: Ausgewogen zwischen Optimismus/Pessimismus, erkennt Grenzen an
> **Hohe Expressivität**: Verwendet emotionale Sprache, zeigt Gefühle
> **Niedrige Expressivität**: Zurückhaltender, weniger emotionale Sprache

### 6. Soziale Dynamik

```typescript
social_dynamics?: {
  leadership_style: 'directive' | 'collaborative' | 'supportive' | 'situational'
  status_orientation: number           // 0-1: how much hierarchy matters
  humor_targets?: {
    self_deprecating: boolean
    targets_others: boolean
    targets_situations: boolean
    taboo_topics: string[]
  }
}
```

**Warum das wichtig ist:**

- Zeigt, wie eine Person in Gruppen/Hierarchien navigiert
- Humor-Ziele sind sehr individuenspezifisch

**Beispiel-Prompts:**

> **Direktiver Führungsstil**: „Das müssen wir tun."
> **Kollaborativer Führungsstil**: „Was haltet ihr von diesem Ansatz?"
> **Hohe Statusorientierung**: Verwendet formelle Sprache, verweist auf Autoritäten
> **Selbstironischer Humor**: Macht sich selbst zur Pointe, schafft Nähe

---

## Extraktion mit V2

### Über die CLI

```bash
# Extract with V2 dimensions (experimental)
idiomark extract --twitter --output me.idiomark.json --experimental

# View what V2 fields were extracted
idiomark info me.idiomark.json
```

### Programmatisch

```typescript
import { PersonalityAnalyzer, analyzeText } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  enableV2: true, // Enable experimental dimensions
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const result = await analyzer.analyze(textSamples);

// result.personality will include V2 fields if enabled
console.log(result.personality.big_five); // V2 data
console.log(result.personality.voice); // V1 data (always present)
```

---

## Konsum mit V2

### V2-bewusstes Prompt-Building

```typescript
import { buildResponsePromptFromIdiomarkFile } from "@idiomark/core";

// Automatically uses V2 if available, falls back to V1
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage);

// If idiomarkFile.personality_v2 exists:
// → Uses enhanced V2 prompt with all experimental dimensions
// If only idiomarkFile.personality exists:
// → Uses V1 prompt (backward compatible)
```

### V2-Persönlichkeits-Prompt-Abschnitte

Wenn V2-Daten vorhanden sind, enthält der System-Prompt:

```markdown
## Big Five Personality Traits (OCEAN)

**Openness:** high (75%) - curiosity/adventure
**Conscientiousness:** moderate (50%) - organization/discipline
...

## Linguistic Markers

**Pronoun Usage:**

- First person singular ("I"): 65%
- First person plural ("we"): 12%
  ...

## Communication Style

**Question Frequency:** high
**Self-Disclosure:** moderate
**Conflict Approach:** diplomatic
...
```

---

## Migrationspfad

### Phase 1: Jetzt (parallel)

- ✅ V2-Daten optional in Idiomark-Dateien
- ✅ V1 und V2 koexistieren
- ✅ Auto-Erkennung in Konsumenten

### Phase 2: Datensammlung

- 📊 Erfassen, welche V2-Dimensionen verwendet werden
- 📊 Nutzerzufriedenheit messen
- 📊 Qualität der LLM-Ausgaben überwachen

### Phase 3: Graduierung

Dimensionen, die sich bewähren, wandern in den V1-Kern:

| V2-Dimension        | Erfolgsmetrik                         | Graduierungskriterium       |
| ------------------- | -------------------------------------- | ------------------------- |
| Big Five            | >80 % positives Feedback                 | Standard in V1.1.0   |
| Linguistic Markers  | Klare Korrelation mit Nutzerwahrnehmung | In V1 voice aufnehmen           |
| Communication Style | >10k Nutzung                             | In den Kern übernehmen            |
| Cognitive Patterns  | Hohe Anforderungsrate                      | Aus experimentell hochstufen |

### Phase 4: V1.1.0-Release

V2-Features, die graduieren, werden Teil des stabilen V1:

```json
{
  "idiomark": "1.1.0",
  "personality": {
    // V1 core + graduated V2 features
    "voice": {
      /* original */
    },
    "big_five": {
      /* was V2, now V1 */
    },
    "linguistic_markers": {
      /* was V2, now V1 */
    }
  }
}
```

---

## Beispiele

### Vollständige V2-Idiomark-Datei

```json
{
  "idiomark": "2.0.0-beta",
  "id": "idiomark_v2_example",
  "personality": {
    // V1 core (always present)
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.85 },
      "formality": 0.3,
      "humor": 0.7
    },
    "patterns": {
      "sentence_length": { "mean": 14.2, "stddev": 4.5 },
      "emoji_usage": { "frequency": "high", "top_emojis": ["🚀", "💻", "🔥"] }
    },
    "domains": [{ "name": "software_development", "confidence": 0.9 }],
    "values": [
      { "name": "open_source", "sentiment": "positive", "confidence": 0.95 }
    ],
    "knowledge": {
      "frequent_terms": ["component", "hook", "state", "interface"],
      "topics": { "primary": ["web_development", "react"] }
    },

    // V2 experimental (optional)
    "big_five": {
      "openness": 0.82,
      "conscientiousness": 0.71,
      "extraversion": 0.58,
      "agreeableness": 0.64,
      "neuroticism": 0.35,
      "confidence": 0.87
    },

    "linguistic_markers": {
      "hedging": {
        "frequency": "medium",
        "common_hedges": ["maybe", "kind of", "I think"]
      },
      "absolutist_language": {
        "frequency": 0.15,
        "common_absolutes": ["always", "never"]
      }
    },

    "communication_style": {
      "question_frequency": 0.72,
      "self_disclosure": 0.45,
      "conflict_approach": "diplomatic",
      "explanation_style": "detailed"
    },

    "cognitive_patterns": {
      "thinking_style": "analytical",
      "decision_making": "data_driven",
      "information_processing": "detailed",
      "learning_preference": "hands_on"
    },

    "emotional_patterns": {
      "baseline_tone": "optimistic",
      "expressiveness": 0.68,
      "emotional_contagion": 0.72
    },

    "social_dynamics": {
      "leadership_style": "collaborative",
      "status_orientation": 0.32,
      "humor_targets": {
        "self_deprecating": true,
        "targets_others": false
      }
    }
  }
}
```

---

## CLI-Verwendung

```bash
# Chat with V2-enhanced personality
idiomark chat profile-v2.idiomark.json

# The CLI automatically detects and uses V2 data if available

# Generate single response
idiomark respond profile-v2.idiomark.json "What's your take on this?"

# Start server with V2 personality
idiomark serve profile-v2.idiomark.json -p 3000
```

---

## Programmatische Verwendung

```typescript
import {
  IdiomarkReader,
  loadReader,
  buildResponsePromptFromIdiomarkFile,
} from "@idiomark/core";

// Load Idiomark file - automatically detects V2
const reader = await loadReader("./profile.idiomark.json");

// Check if V2 data is present
const hasV2 = reader.getPersonalitySummary().big_five !== undefined;

// Generate response - uses V2 or V1 automatically
const response = await reader.respond(
  "Tell me about your decision-making process",
);

// V2-aware prompt building
const prompt = buildResponsePromptFromIdiomarkFile(
  reader["idiomarkFile"], // Access internal IdiomarkFile
  "What's your approach to problem-solving?",
);
```

---

## Fallback-Verhalten

Das System ist **abwärts- und aufwärtskompatibel**:

1. **Alte Idiomark-Datei (nur V1)**: Verwendet den V1-Prompt-Builder
2. **Neue Idiomark-Datei (V1 + V2)**: Verwendet den erweiterten V2-Prompt-Builder
3. **V2-only-Datei** (Zukunft): Verwendet nur V2-Dimensionen

```typescript
// Automatic fallback in buildResponsePromptFromIdiomarkFile
const personality = idiomarkFile.personality_v2 || idiomarkFile.personality;

return personality.big_five
  ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
  : buildResponsePrompt(idiomarkFile.personality, message, options);
```

---

## V2 testen

```bash
# Create a test Idiomark file with V2 data
cp examples/demo.idiomark.json test-v2.idiomark.json

# Edit to add V2 dimensions
# (Add big_five, linguistic_markers, etc.)

# Test with chat command
idiomark chat test-v2.idiomark.json

# Verify V2 is being used
# System prompt should include V2 sections
```

---

## FAQ

**F: Bricht V2 meine bestehenden Idiomark-Dateien?**
A: Nein. V2 ist vollständig optional und abwärtskompatibel. Bestehende Dateien funktionieren unverändert.

**F: Sollte ich immer V2 verwenden?**
A: Verwende V2, wenn du die erweiterten Persönlichkeitsdimensionen brauchst. Für die Grundpersönlichkeit reicht V1.

**F: Woher weiß ich, ob V2 funktioniert?**
A: Prüfe den System-Prompt in den Logs des Inference-Servers oder aktiviere den Verbose-Modus. Die V2-Abschnitte erscheinen dann.

**F: Kann ich V1- und V2-Daten mischen?**
A: Ja. Du kannst den V1-Kern + einige V2-Dimensionen haben. Das System verwendet, was vorhanden ist.

**F: Wie graduieren V2-Features zu V1?**
A: Erfolgsmetriken verfolgen (Nutzerfeedback, Ausgabequalität). Wenn sich eine Dimension bewährt, wird sie in der nächsten Minor-Version hochgestuft.

---

## Siehe auch

- [V2-Strategie](./engineering/v2-strategy.md) – Meta-Style-Entwicklungsstrategie
- `types-v2.ts` – V2-Typdefinitionen
- `personality-prompt.ts` – V2-Prompt-Builder

---

**Status**: Experimentell – kann sich je nach Daten und Feedback ändern.
