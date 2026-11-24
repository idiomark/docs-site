---
title: Motor de inferencia
sidebar_label: Inferencia
description: Aplica personalidad a las respuestas de IA — el producto central de Idiomark
---

# Motor de inferencia

`@idiomark/inference` es el producto central de Idiomark — aplica la caracterización de personalidad a las respuestas de la IA. Carga un archivo Idiomark, apunta el motor a un proveedor y cada respuesta llega en su personaje.

## Instalación

```bash
pnpm add @idiomark/inference
```

## Inicio rápido

```typescript
import { InferenceEngine, createPrompt } from "@idiomark/inference";

// Cargar un archivo de personalidad Idiomark
const myIdiomark = JSON.parse(fs.readFileSync("my-personality.idiomark.json"));

// Crear el motor
const engine = new InferenceEngine({
  idiomark: myIdiomark,
  provider: "anthropic",
  mode: "balanced",
});

// Obtener respuestas mejoradas con personalidad
const response = await engine.respond("How do I center a div?");
console.log(response.content);
// "Sure thing! 🚀 Just use flexbox or grid..."
```

## Modos de respuesta

Controla la fuerza con la que la personalidad influye en la salida:

| Modo       | Descripción                                                       |
| ---------- | ----------------------------------------------------------------- |
| `strict`   | Sigue la personalidad exactamente — cada respuesta está totalmente en su personaje |
| `balanced` | Personalidad + utilidad (por defecto) — mezcla natural            |
| `subtle`   | Toque ligero de personalidad — influencia estilística mínima      |
| `custom`   | Mezcla definida por el usuario — control fino                     |

## Utilidades de prompts

Construye prompts conscientes de la personalidad directamente:

```typescript
import { createPrompt, applyPersonality } from "@idiomark/inference";

// Crea un system prompt a partir de los datos Idiomark
const systemPrompt = createPrompt(idiomarkFile);

// Aplica la personalidad a cualquier mensaje
const enhanced = applyPersonality(message, idiomarkFile);
```

## Referencia de la API

| Método                | Descripción                       |
| --------------------- | --------------------------------- |
| `respond(message)`    | Obtiene una respuesta mejorada con personalidad |
| `setPersonality(idiomark)` | Actualiza la personalidad activa |
| `setMode(mode)`       | Cambia el modo de respuesta       |
| `setContext(context)` | Establece el historial de conversación |
| `clearContext()`      | Limpia el historial de conversación |

## Exportaciones

```typescript
// Motor
export { InferenceEngine } from "./inference";

// Tipos
export type {
  InferenceOptions,
  InferenceResponse,
  ResponseMode,
} from "./types";

// Utilidades
export { createPrompt, applyPersonality } from "./prompts";
```

## Relacionados

- [SDK](./sdk.md) — SDK core para operaciones con archivos Idiomark
- [CLI](./cli.md) — Gestiona archivos Idiomark desde la línea de comandos
- [Ejemplos](./examples.md) — Ejemplos de uso de extremo a extremo
