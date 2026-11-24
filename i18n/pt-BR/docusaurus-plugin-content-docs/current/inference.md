---
title: Inference Engine
sidebar_label: Inferência
description: Aplique personalidade às respostas de IA — o produto principal do Idiomark
---

# Inference Engine

O `@idiomark/inference` é o produto principal do Idiomark — ele aplica a caracterização de personalidade às respostas de IA. Carregue um arquivo Idiomark, aponte o engine para um provedor e toda resposta sai no personagem.

## Instalação

```bash
pnpm add @idiomark/inference
```

## Início rápido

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

## Modos de resposta

Controle a intensidade com que a personalidade influencia a saída:

| Modo       | Descrição                                                         |
| ---------- | ----------------------------------------------------------------- |
| `strict`   | Segue a personalidade exatamente — toda resposta totalmente no personagem |
| `balanced` | Personalidade + utilidade (padrão) — mistura natural              |
| `subtle`   | Toque leve de personalidade — influência estilística mínima       |
| `custom`   | Mistura definida pelo usuário — controle fino                     |

## Utilitários de prompt

Construa prompts com consciência de personalidade diretamente:

```typescript
import { createPrompt, applyPersonality } from "@idiomark/inference";

// Create a system prompt from Idiomark data
const systemPrompt = createPrompt(idiomarkFile);

// Apply personality to any message
const enhanced = applyPersonality(message, idiomarkFile);
```

## Referência da API

| Método                | Descrição                          |
| --------------------- | --------------------------------- |
| `respond(message)`    | Obtém resposta com personalidade aplicada |
| `setPersonality(idiomark)` | Atualiza a personalidade ativa   |
| `setMode(mode)`       | Altera o modo de resposta         |
| `setContext(context)` | Define o histórico da conversa    |
| `clearContext()`      | Limpa o histórico da conversa     |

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

## Relacionados

- [SDK](./sdk.md) — SDK principal para operações com arquivos Idiomark
- [CLI](./cli.md) — gerencie arquivos Idiomark pela linha de comando
- [Exemplos](./examples.md) — exemplos de uso de ponta a ponta
