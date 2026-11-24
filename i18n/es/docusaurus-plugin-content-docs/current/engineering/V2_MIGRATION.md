# Guía de migración de API/SDK de Idiomark V2

**Versión**: 1.0.0 | **Última actualización**: 2026-02-11 | **Audiencia**: Desarrolladores

---

## Resumen ejecutivo

Idiomark V2 introduce nuevas dimensiones de personalidad manteniendo **compatibilidad hacia atrás del 100%** con V1. Esta guía ayuda a los desarrolladores a migrar su código para usar opcionalmente las funcionalidades de V2.

**Punto clave**: no tienes que migrar. V1 sigue funcionando sin cambios. V2 es opcional (opt-in).

---

## Inicio rápido

### Para código existente (sin cambios requeridos)

```typescript
// This continues to work exactly as before
import { loadReader, buildResponsePrompt } from "@idiomark/core";

const reader = await loadReader("./profile.idiomark.json");
const prompt = buildResponsePrompt(reader.getPersonality(), userMessage);
```

### Para las nuevas funcionalidades de V2 (opt-in)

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

## Resumen de cambios de la API

| Categoría           | API de V1               | API de V2                                          | ¿Con ruptura? |
| ------------------- | ----------------------- | ------------------------------------------------- | --------- |
| **Extracción**      | `analyze(textSamples)`  | `analyze(textSamples, { enableV2 })`              | No        |
| **Tipos**           | `Personality`           | `Personality` + `PersonalityV2`                   | No        |
| **Readers**         | `loadReader(path)`      | `loadReader(path)` (detecta V2 automáticamente)   | No        |
| **Construcción de prompts** | `buildResponsePrompt()` | `buildResponsePromptFromIdiomarkFile()` (autodetección) | No |
| **CLI**             | `idiomark extract`           | `idiomark extract --experimental`                      | No        |

---

## Guía de migración detallada

### 1. Cambios en el sistema de tipos

#### Tipos de V1 (sin cambios)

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

#### Tipos de V2 (nuevos)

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

#### Ejemplo de uso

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

### 2. Cambios en la API de extracción

#### Antes (solo V1)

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

#### Después (V1 + V2)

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

#### Avanzado: dimensiones de V2 selectivas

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

### 3. Cambios en la API de readers

#### IdiomarkReader (mejorado)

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

#### Actualizaciones de la interfaz del reader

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

### 4. Cambios en el constructor de prompts

#### Antes (V1)

```typescript
import { buildResponsePrompt } from "@idiomark/core";

const prompt = buildResponsePrompt(reader.getPersonality(), userMessage, {
  userName: "User",
  task: "Answer question",
});
```

#### Después (V1 + V2, autodetección)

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

#### Construcción manual de prompts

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

### 5. Cambios en el CLI

#### Flags nuevos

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

#### Formato de salida del CLI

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

## Guías de migración específicas del SDK

### SDK de TypeScript/JavaScript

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

### SDK de Python (futuro)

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

### SDK de Go (futuro)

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

## Checklist de migración

### Para autores de librerías

Si mantienes una librería que usa `@idiomark/core`:

- [ ] **No se requiere ninguna acción** para la compatibilidad con V1
- [ ] Prueba con archivos Idiomark de V2 para asegurar la compatibilidad
- [ ] Considera exponer los datos de V2 en tu API (opcional)
- [ ] Actualiza la documentación si añades funcionalidades de V2

### Para desarrolladores de aplicaciones

Si usas Idiomark en tu aplicación:

- [ ] **No se requiere ninguna acción** para la funcionalidad existente
- [ ] Prueba con archivos Idiomark de V2
- [ ] Considera activar la extracción de V2 para perfiles nuevos
- [ ] Actualiza la UI para mostrar datos de V2 (opcional)
- [ ] Actualiza los prompts para usar `buildResponsePromptFromIdiomarkFile()`

### Para desarrolladores de adaptadores

Si construyes adaptadores de plataforma:

- [ ] **No se requieren cambios** en la interfaz del adaptador
- [ ] Los adaptadores siguen proporcionando datos de texto sin procesar
- [ ] La extracción de V2 ocurre en el core, no en los adaptadores
- [ ] Prueba la salida del adaptador con el analizador de V2

---

## Ejemplos de código

### Ejemplo 1: leer cualquier archivo Idiomark (V1 o V2)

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

### Ejemplo 2: uso condicional de V2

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

### Ejemplo 3: extraer con V2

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

### Ejemplo 4: aplicación web con V2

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

## Patrones de migración habituales

### Patrón 1: degradación elegante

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

### Patrón 2: mejora progresiva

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

### Patrón 3: detección de funcionalidades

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

## Cambios con ruptura

**NO hay cambios con ruptura** en V2.

Todas las APIs de V1 siguen funcionando exactamente como antes. Las funcionalidades de V2 son:

- Opcionales vía `enableV2: true`
- Accesibles vía APIs nuevas
- Gestionadas automáticamente por funciones auxiliares

---

## FAQ

**P: ¿Necesito actualizar mi código?**
R: No. El código de V1 funciona sin cambios tanto con archivos Idiomark de V1 como de V2.

**P: ¿Cuándo debería activar V2?**
R: Cuando quieras dimensiones de personalidad mejoradas. V1 es suficiente para el uso básico.

**P: ¿La extracción de V2 será más lenta?**
R: Sí, V2 añade ~100-200ms. Puedes desactivarla si es necesario.

**P: ¿Puedo mezclar datos de V1 y V2?**
R: Sí. Los archivos Idiomark siempre tienen datos de V1; los de V2 son adicionales y opcionales.

**P: ¿Cómo sé si un archivo Idiomark tiene datos de V2?**
R: Usa `reader.hasV2Data()` o comprueba el campo `personality_v2`.

---

**Propietario del documento**: Equipo de Developer Experience de Idiomark
**Última actualización**: 2026-02-11
**Feedback**: [GitHub Issues](https://github.com/idiomark/issues)
