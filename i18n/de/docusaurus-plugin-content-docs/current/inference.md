---
title: Inference Engine
sidebar_label: Inference
description: Persönlichkeit auf KI-Antworten anwenden — das Idiomark-Kernprodukt
---

# Inference Engine

`@idiomark/inference` ist das Idiomark-Kernprodukt — es wendet die Persönlichkeitscharakterisierung auf KI-Antworten an. Eine Idiomark-Datei laden, die Engine auf einen Provider richten, und jede Antwort kommt in-Charakter zurück.

## Installation

```bash
pnpm add @idiomark/inference
```

## Schnellstart

```typescript
import { InferenceEngine, createPrompt } from "@idiomark/inference";

// Load a Idiomark personality file
const myIdiomark = JSON.parse(fs.readFileSync("my-personality.idiomark.json"));

// Create the engine
const engine = new InferenceEngine({
  idiomark: myIdiomark,
  provider: "anthropic",
  mode: "balanced",
});

// Get personality-enhanced responses
const response = await engine.respond("How do I center a div?");
console.log(response.content);
// "Sure thing! 🚀 Just use flexbox or grid..."
```

## Antwortmodi

Steuern, wie stark die Persönlichkeit die Ausgabe beeinflusst:

| Modus       | Beschreibung                                                       |
| ---------- | ----------------------------------------------------------------- |
| `strict`   | Folgt der Persönlichkeit exakt — jede Antwort ist vollständig in-Charakter |
| `balanced` | Persönlichkeit + Hilfsbereitschaft (Standard) — natürliche Mischung               |
| `subtle`   | Leichte Persönlichkeitsnote — minimaler Stil-Einfluss             |
| `custom`   | Nutzerdefinierte Mischung — feingranulare Kontrolle                           |

## Prompt-Utilities

Persönlichkeitsbewusste Prompts direkt bauen:

```typescript
import { createPrompt, applyPersonality } from "@idiomark/inference";

// Create a system prompt from Idiomark data
const systemPrompt = createPrompt(idiomarkFile);

// Apply personality to any message
const enhanced = applyPersonality(message, idiomarkFile);
```

## API-Referenz

| Methode                | Beschreibung                       |
| --------------------- | --------------------------------- |
| `respond(message)`    | Persönlichkeitsangereicherte Antwort abrufen |
| `setPersonality(idiomark)` | Aktive Persönlichkeit aktualisieren     |
| `setMode(mode)`       | Antwortmodus ändern              |
| `setContext(context)` | Gesprächsverlauf setzen          |
| `clearContext()`      | Gesprächsverlauf löschen        |

## Exporte

```typescript
// Engine
export { InferenceEngine } from "./inference";

// Types
export type {
  InferenceOptions,
  InferenceResponse,
  ResponseMode,
} from "./types";

// Utilities
export { createPrompt, applyPersonality } from "./prompts";
```

## Verwandt

- [SDK](./sdk.md) — Core-SDK für Idiomark-Dateioperationen
- [CLI](./cli.md) — Idiomark-Dateien über die Kommandozeile verwalten
- [Beispiele](./examples.md) — End-to-End-Verwendungsbeispiele
