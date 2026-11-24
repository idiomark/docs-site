# Guide de migration API/SDK V2 d'Idiomark

**Version** : 1.0.0 | **Dernière mise à jour** : 11/02/2026 | **Public** : Développeurs

---

## Résumé exécutif

Idiomark V2 introduit de nouvelles dimensions de personnalité tout en maintenant une **compatibilité ascendante à 100 %** avec V1. Ce guide aide les développeurs à migrer leur code pour utiliser optionnellement les fonctionnalités V2.

**Point clé** : vous n'avez pas à migrer. V1 continue de fonctionner à l'identique. V2 est optionnel (opt-in).

---

## Démarrage rapide

### Pour le code existant (aucune modification requise)

```typescript
// This continues to work exactly as before
import { loadReader, buildResponsePrompt } from "@idiomark/core";

const reader = await loadReader("./profile.idiomark.json");
const prompt = buildResponsePrompt(reader.getPersonality(), userMessage);
```

### Pour les nouvelles fonctionnalités V2 (opt-in)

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

## Résumé des changements d'API

| Catégorie            | API V1                  | API V2                                            | Breaking ? |
| ------------------- | ----------------------- | ------------------------------------------------- | --------- |
| **Extraction**      | `analyze(textSamples)`  | `analyze(textSamples, { enableV2 })`              | Non        |
| **Types**           | `Personality`           | `Personality` + `PersonalityV2`                   | Non        |
| **Readers**         | `loadReader(path)`      | `loadReader(path)` (détecte V2 automatiquement)              | Non        |
| **Construction de prompts** | `buildResponsePrompt()` | `buildResponsePromptFromIdiomarkFile()` (détection automatique) | Non        |
| **CLI**             | `idiomark extract`           | `idiomark extract --experimental`                      | Non        |

---

## Guide de migration détaillé

### 1. Changements du système de types

#### Types V1 (inchangés)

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

#### Types V2 (nouveaux)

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

#### Exemple d'usage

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

### 2. Changements de l'API d'extraction

#### Avant (V1 uniquement)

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

#### Après (V1 + V2)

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

#### Avancé : dimensions V2 sélectives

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

### 3. Changements de l'API Reader

#### IdiomarkReader (enrichi)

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

#### Mises à jour de l'interface Reader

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

### 4. Changements du constructeur de prompts

#### Avant (V1)

```typescript
import { buildResponsePrompt } from "@idiomark/core";

const prompt = buildResponsePrompt(reader.getPersonality(), userMessage, {
  userName: "User",
  task: "Answer question",
});
```

#### Après (V1 + V2, détection automatique)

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

#### Construction manuelle de prompts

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

### 5. Changements du CLI

#### Nouveaux flags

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

#### Format de sortie du CLI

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

## Guides de migration spécifiques aux SDK

### SDK TypeScript/JavaScript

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

### SDK Python (futur)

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

### SDK Go (futur)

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

## Liste de vérification de migration

### Pour les auteurs de bibliothèques

Si vous maintenez une bibliothèque qui utilise `@idiomark/core` :

- [ ] **Aucune action requise** pour la compatibilité V1
- [ ] Tester avec des fichiers Idiomark V2 pour garantir la compatibilité
- [ ] Envisager d'exposer les données V2 dans votre API (optionnel)
- [ ] Mettre à jour la documentation si vous ajoutez des fonctionnalités V2

### Pour les développeurs d'applications

Si vous utilisez Idiomark dans votre application :

- [ ] **Aucune action requise** pour les fonctionnalités existantes
- [ ] Tester avec des fichiers Idiomark V2
- [ ] Envisager d'activer l'extraction V2 pour les nouveaux profils
- [ ] Mettre à jour l'UI pour afficher les données V2 (optionnel)
- [ ] Mettre à jour les prompts pour utiliser `buildResponsePromptFromIdiomarkFile()`

### Pour les développeurs d'adapters

Si vous construisez des adapters de plateforme :

- [ ] **Aucune modification requise** de l'interface d'adapter
- [ ] Les adapters continuent de fournir des données texte brutes
- [ ] L'extraction V2 se produit dans le core, pas dans les adapters
- [ ] Tester la sortie de l'adapter avec l'analyseur V2

---

## Exemples de code

### Exemple 1 : lire n'importe quel fichier Idiomark (V1 ou V2)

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

### Exemple 2 : usage conditionnel de V2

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

### Exemple 3 : extraire avec V2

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

### Exemple 4 : application web avec V2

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

## Patterns de migration courants

### Pattern 1 : dégradation gracieuse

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

### Pattern 2 : amélioration progressive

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

### Pattern 3 : détection de fonctionnalités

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

## Breaking changes

**Il n'y a AUCUN breaking change** dans V2.

Toutes les API V1 continuent de fonctionner exactement comme avant. Les fonctionnalités V2 sont :

- Optionnelles via `enableV2: true`
- Accessibles via de nouvelles API
- Gérées automatiquement par les fonctions utilitaires

---

## FAQ

**Q : Dois-je mettre à jour mon code ?**
R : Non. Le code V1 fonctionne à l'identique avec les fichiers Idiomark V1 et V2.

**Q : Quand activer V2 ?**
R : Lorsque vous souhaitez des dimensions de personnalité enrichies. V1 suffit pour un usage basique.

**Q : L'extraction V2 sera-t-elle plus lente ?**
R : Oui, V2 ajoute ~100-200 ms. Vous pouvez la désactiver si nécessaire.

**Q : Puis-je mélanger les données V1 et V2 ?**
R : Oui. Les fichiers Idiomark ont toujours des données V1 ; les données V2 sont optionnelles et additives.

**Q : Comment savoir si un fichier Idiomark contient des données V2 ?**
R : Utilisez `reader.hasV2Data()` ou vérifiez le champ `personality_v2`.

---

**Propriétaire du document** : Idiomark Developer Experience Team
**Dernière mise à jour** : 11/02/2026
**Retours** : [GitHub Issues](https://github.com/idiomark/issues)
