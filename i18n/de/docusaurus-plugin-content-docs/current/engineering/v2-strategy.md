# Idiomark V2-Strategie: Meta-artige Parallelentwicklung

## Philosophie

Statt „Breaking Changes" oder großem Versionschurn verfolgen wir einen **Meta/Facebook-artigen Ansatz**:

- **V1 Core (stabil)** – Praxiserprobt, abwärtskompatibel, unspektakulär aber zuverlässig
- **V2 Beta (experimentell)** – Forschungsbasierte Dimensionen laufen parallel
- **Datengesteuerter Abschluss** – Nutzung/Feedback bestimmt, was von V2 → V1 übergeht

So shipped man: **stabiles Produkt + Beta-Experimente gleichzeitig**.

---

## Architektur

### Idiomark-Dateistruktur

```typescript
interface IdiomarkFile {
  idiomark: string              // "1.0.0" or "2.0.0-beta"
  personality: Personality  // V1 core (always present)
  personality_v2?: PersonalityV2  // V2 experimental (optional)
}
```

### Persönlichkeitsversionen

| Version | Status | Felder | Wann verwenden |
|----------|----------|---------|-------------|
| **V1** | Stabil | `voice`, `patterns`, `domains`, `values`, `knowledge` | Produktion, garantierte Kompatibilität |
| **V2** | Beta | `big_five`, `linguistic_markers`, `communication_style`, `cognitive_patterns`, `emotional_patterns`, `social_dynamics` | Experimente, Forschungsvalidierung |

### Fallback-Verhalten

```typescript
// Readers/generators automatically use V2 if available, fall back to V1
export function buildResponsePromptFromIdiomarkFile(idiomarkFile, message, options) {
  const personality = idiomarkFile.personality_v2 || idiomarkFile.personality
  return idiomarkFile.personality_v2
    ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
    : buildResponsePrompt(idiomarkFile.personality, message, options)
}
```

---

## V2-Experimentdimensionen

### 1. Big-Five-Modell (OCEAN)

Forschungsbasierter Standard der Persönlichkeitspsychologie:

```typescript
big_five: {
  openness: number           // curiosity, creativity, adventure
  conscientiousness: number  // discipline, organization
  extraversion: number        // social energy
  agreeableness: number       // empathy, cooperation
  neuroticism: number        // emotional stability (low = stable)
}
```

**Warum**: Das am meisten erforschte Persönlichkeitsmodell der Psychologie. Besser als eigene Tonalitätsattribute.

**Erfolgsmetrik**: LLM-Ausgaben, die in der Persönlichkeit „kohärenter" wirken

---

### 2. Linguistische Marker

Subtile Sprachmuster aus der Psycholinguistik-Forschung:

```typescript
linguistic_markers: {
  pronouns: {
    first_person_singular: number  // "I" = self-focus
    first_person_plural: number    // "we" = group identity
  },
  hedging: {
    frequency: 'low' | 'medium' | 'high'
    common_hedges: ["maybe", "perhaps", "might be"]
  },
  absolutist_language: {
    frequency: number
    common_absolutes: ["always", "never", "every"]
  }
}
```

**Warum**: Forschung zeigt, dass Pronomen-/Abschwächungsmuster die Persönlichkeit stark vorhersagen.

**Erfolgsmetrik**: Generierte Antworten entsprechen den Abschwächungs-/Absolutismusmustern

---

### 3. Kommunikationsstil

```typescript
communication_style: {
  question_frequency: number
  self_disclosure: number
  task_vs_social: number           // -1 (task) to 1 (social)
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant'
}
```

**Warum**: Erfasst den Interaktionsstil, den einfache „Tonalität" verpasst.

**Erfolgsmetrik**: Chat wirkt natürlicher/konsistenter

---

### 4. Kognitive Muster

```typescript
cognitive_patterns: {
  thinking_style: 'analytical' | 'intuitive' | 'creative'
  decision_making: 'quick' | 'deliberate' | 'data_driven'
  information_processing: 'detailed' | 'big_picture'
}
```

**Warum**: WIE jemand denkt, ist genauso wichtig wie WAS jemand denkt.

**Erfolgsmetrik**: Antworten zeigen konsistente Denkmuster

---

### 5. Emotionale Muster

```typescript
emotional_patterns: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic'
  expressiveness: number
  emotional_contagion: number       // picks up others' emotions
}
```

**Warum**: „Enthusiasmus" allein ist zu grob.

**Erfolgsmetrik**: Die emotionale Bandbreite wirkt menschlicher

---

### 6. Soziale Dynamik

```typescript
social_dynamics: {
  leadership_style: 'directive' | 'collaborative' | 'supportive'
  status_orientation: number
  humor_targets: {
    self_deprecating: boolean
    targets_others: boolean
  }
}
```

**Warum**: Wie Menschen Hierarchien/Gruppen navigieren.

**Erfolgsmetrik**: Soziale Interaktionen wirken authentisch

---

## Abschlusskriterien

Jede V2-Dimension hat klare **Erfolgsmetriken**. Wenn die Daten zeigen:

| Metrikschwelle | Aktion |
|-----------------|--------|
| &gt;80 % positives Feedback | Übergang in den V1-Kernel erwägen |
| &gt;10k Nutzung mit &lt;10 % Fallback | In V1 zum Standard machen |
| Klare Korrelation mit Benutzerzufriedenheit | In die nächste Minor-Version einbauen |

So **iteriert man ohne etwas zu brechen**.

---

## Nutzung

### Für Benutzer

```typescript
import { IdiomarkReader, loadReader } from '@idiomark/core'

// Load a Idiomark file - automatically uses V2 if available
const reader = await loadReader('./my-personality.idiomark.json')

// Check if V2 data is present
const summary = reader.getPersonalitySummary()
// summary will include V2 fields if personality_v2 exists

// Generate response - automatically uses best available personality data
const response = await reader.respond("What's your opinion?")
```

### Für Entwickler

```typescript
import { buildResponsePromptFromIdiomarkFile } from '@idiomark/core'

// Automatically uses V2 or falls back to V1
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage, {
  userName: 'User',
  task: 'Answer the question'
})

// Send to LLM...
```

---

## Versionierungsstrategie

### Idiomark-Versionsstrings

- `1.0.0` – Nur V1-Kernel (stabil)
- `1.1.0` – V1-Kernel + einige abgeschlossene V2-Features
- `2.0.0-beta` – V2-Experimente aktiv
- `2.0.0` – V2 wird stabil (Zukunft)

### Migrationspfad

1. **Phase 1** (jetzt): V2-Daten optional, parallele Extraktion
2. **Phase 2**: Metriken zu V2-Dimensionen verfolgen
3. **Phase 3**: Erfolgreiche V2-Features nach V1 überführen
4. **Phase 4**: V1.1.0 mit bewährten V2-Features als Kern

---

## Forschungsquellen

- [LMLPA: Language Model Linguistic Personality Assessment](https://direct.mit.edu/coli/article/51/2/599/127544/LMLPA-Language-Model-Linguistic-Personality) – MIT
- [Extracting Personality Traits from Online Texts (IJIRSET, 2026)](https://www.ijirset.com/upload/2026/january/62_Extracting%20Personality%20Traits%20from%20Online%20Traits.pdf)
- [Big Five personality model](https://en.wikipedia.org/wiki/Big_Five_personality_traits) – OCEAN
- [Psycholinguistic markers research](https://www.researchgate.net/publication/397105791_Linguistic_feature_selection_for_personality_trait_identification_from_textual_data) – Feature-Selektion zur Persönlichkeitsidentifikation

---

## Zusammenfassung

- ✅ V1 bleibt stabil, bricht nie
- ✅ V2-Experimente laufen parallel
- ✅ Abwärtskompatibel – alte Dateien funktionieren weiterhin
- ✅ Aufwärtskompatibel – neuer Code erkennt und nutzt V2
- ✅ Datengesteuert – Metriken leiten, was abgeschlossen wird
- ✅ Forschungsbasiert – Dimensionen aus echter Psycholinguistik

**So shipped man Persönlichkeit.**
