---
title: Inference Engine
sidebar_label: Inference
description: Appliquez la personnalité aux réponses de l'IA — le produit cœur d'Idiomark
---

# Inference Engine

`@idiomark/inference` est le produit cœur d'Idiomark — il applique la caractérisation de personnalité aux réponses de l'IA. Chargez un fichier Idiomark, pointez le moteur vers un fournisseur, et chaque réponse revient dans le personnage.

## Installation

```bash
pnpm add @idiomark/inference
```

## Démarrage rapide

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

## Modes de réponse

Contrôlez la force d'influence de la personnalité sur la sortie :

| Mode       | Description                                                       |
| ---------- | ----------------------------------------------------------------- |
| `strict`   | Suit exactement la personnalité — chaque réponse est entièrement dans le personnage |
| `balanced` | Personnalité + utilité (défaut) — mélange naturel               |
| `subtle`   | Touche de personnalité légère — influence stylistique minimale             |
| `custom`   | Mixage défini par l'utilisateur — contrôle fin |

## Utilitaires de prompt

Construisez des prompts sensibles à la personnalité directement :

```typescript
import { createPrompt, applyPersonality } from "@idiomark/inference";

// Create a system prompt from Idiomark data
const systemPrompt = createPrompt(idiomarkFile);

// Apply personality to any message
const enhanced = applyPersonality(message, idiomarkFile);
```

## Référence API

| Méthode                | Description                       |
| --------------------- | --------------------------------- |
| `respond(message)`    | Obtenir une réponse enrichie par la personnalité |
| `setPersonality(idiomark)` | Mettre à jour la personnalité active     |
| `setMode(mode)`       | Changer le mode de réponse              |
| `setContext(context)` | Définir l'historique de conversation          |
| `clearContext()`      | Effacer l'historique de conversation        |

## Exports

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

## En rapport

- [SDK](./sdk.md) — SDK cœur pour les opérations sur les fichiers Idiomark
- [CLI](./cli.md) — Gérer les fichiers Idiomark en ligne de commande
- [Exemples](./examples.md) — Exemples d'usage de bout en bout
