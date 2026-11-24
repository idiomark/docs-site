---
title: Idiomark-Fun
sidebar_label: Idiomark-Fun
description: Herramienta viral de acuñación de personalidad para GitHub y Twitter
---

# Idiomark-Fun

Idiomark-Fun es una aplicación web ligera y sin estado que genera perfiles de personalidad a partir de datos públicos de GitHub y Twitter. Está diseñada como una **puerta de entrada viral** al ecosistema Idiomark.

:::info Diseño vs. Uso

- **Documentos de diseño:** [Whitepaper de Idiomark-Fun](/whitepaper/idiomark-fun-v0) explica la arquitectura y las decisiones de diseño
- **Gobernanza:** [PEP-0](/whitepaper/peps/pep-0000) es la propuesta original
- **Esta guía:** Cómo usar Idiomark-Fun

:::

## Inicio rápido

### Interfaz web

Visita [fun.idiomark.org](https://fun.idiomark.org) (o `http://localhost:3000/playground/idiomark-fun` en local):

1. Selecciona la fuente: **GitHub** o **Twitter**
2. Introduce el nombre de usuario/handle
3. Haz clic en **Mint Profile**
4. Descarga en tu formato preferido

### API

**Endpoint:** `POST /api/mint`

```bash
curl -X POST https://fun.idiomark.org/api/mint \
  -H "Content-Type: application/json" \
  -d '{
    "source": "github",
    "query": "torvalds",
    "options": {
      "limit": 100
    }
  }'
```

**Respuesta:**

```json
{
  "success": true,
  "data": {
    "personality": { /* Idiomark personality object */ },
    "metadata": {
      "samples_analyzed": 150,
      "sources": ["github"],
      "generated_at": "2026-02-14T12:00:00Z",
      "confidence": 0.85
    },
    "fun": {
      "roast": "Your commits have more exclamation points than a teenager's texts!!!",
      "facts": [
        "Uses 🔥 52 times. It's fine. Everything's fine.",
        "Commits 40% more on Fridays (TGIF?)"
      ],
      "spiciness": 72
    },
    "exports": {
      "tavern_card": { /* Silly Tavern V2 card */ },
      "idiomark_file": { /* Standard Idiomark file */ },
      "system_prompt": "You are an AI coding assistant...",
      "markdown": "# Personality Profile..."
    }
  }
}
```

## Formatos de exportación

### 1. Tarjeta de Silly Tavern

Cumplimiento total de la especificación V2/V3 con los datos de Idiomark en `extensions.idiomark`:

```json
{
  "spec": "chara_card_v2",
  "spec_version": "2.0",
  "data": {
    "name": "username",
    "description": "Uses 🔥 way too much • Idiomark profile",
    "extensions": {
      "idiomark": {
        "idiomark": "1.0.0",
        "personality": { /* Full Idiomark object */ }
      }
    }
  }
}
```

### 2. System Prompt

Pégalo directamente en Cursor, VS Code o cualquier interfaz de LLM:

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0
- Humor: 0.6/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high

When generating code:
1. Match tone and personality
2. Use similar sentence structures
3. Reflect values and communication style
```

### 3. Archivo Idiomark

Formato estándar de Idiomark 1.0.0 para herramientas futuras:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    "voice": { /* ... */ },
    "domains": [ /* ... */ ],
    "values": [ /* ... */ ]
  },
  "metadata": {
    "source": "github",
    "generated_at": "2026-02-14T12:00:00Z"
  }
}
```

### 4. Markdown

Resumen compatible con el README de GitHub con secciones estilo emoji.

## Capa divertida

La capa divertida impulsa la participación a través de:

### Roasts

Insultos juguetones basados en patrones, derivados de los rasgos de personalidad:

| Rasgo | Patrón de roast |
|-------|---------------|
| Formalidad baja (`<0.3`) | Bromas casual/shorts |
| Formalidad alta (`>0.7`) | Bromas formales/rígidas |
| Uso alto de emojis | "Is this a commit or a rave?" |
| Sarcasmo alto (`>0.7`) | "Your commits have negative sincerity" |

### Datos curiosos

Detección de anomalías estadísticas:

- **Obsesión por los viernes**: "Commits 40% more on Fridays (TGIF?)"
- **Adicción a los emojis**: "Uses 🔥 52 times. It's fine."
- **Cred de políglota**: "Fluent in 9 languages. Jack of all trades?"

### Medidor de picante

Escala de 0-100 basada en los rasgos de personalidad:

```
score = 50  // Base
+20 if casual    -10 if formal
+15 if humorous  +25 if sarcastic
+20 if emoji-heavy
```

## Privacidad

**NO almacenamos:**
- ❌ Perfiles de personalidad generados
- ❌ Consultas de usuario (qué nombres de usuario se buscaron)
- ❌ Direcciones IP más allá de la ventana de límite de tasa

**SÍ almacenamos:**
- ✅ Contadores de límite de tasa (efímeros, TTL de 5 min)
- ✅ Cargas de URL para compartir (encriptadas, caducan en 24 horas)

## Límites de tasa

- 10 solicitudes por minuto por IP
- Los errores de límite de tasa incluyen los segundos de `retry_after`

## Desarrollo local

```bash
# Terminal 1: Web app
cd web && pnpm dev

# Terminal 2: Idiomark-Fun API (if not using main API)
cd packages/fun-api && pnpm dev
```

**Puertos:**
- Web: `3000`
- API de Idiomark-Fun: `3002`

## Relacionado

- [Whitepaper de Idiomark-Fun](/whitepaper/idiomark-fun-v0) - Arquitectura y diseño
- [PEP-0](/whitepaper/peps/pep-0000) - Propuesta original
- [Silly Tavern](https://docs.sillytavern.app/) - Formato de tarjeta de personaje
