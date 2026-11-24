# Idiomark v1.0

## El estándar abierto para contexto IA-humano

**Estado**: Estable | **Versión**: 1.1.0 | **Fecha**: febrero de 2026

*Esta es la **especificación estable** de Idiomark — lo que está implementado y funcionando hoy.*

---

## Resumen

Idiomark es el estándar abierto para capturar, almacenar y transmitir la personalidad humana a sistemas de IA.

Idiomark permite perfiles de personalidad duraderos y portables que pueden extraerse de cualquier huella digital e inyectarse en cualquier sistema de IA. Con más de 60 adaptadores de plataforma, documentación multiidioma y un ecosistema en crecimiento, Idiomark es la base para interacciones de IA que se sienten auténticamente humanas.

---

## Índice

1. [Introducción](#1-introduction)
2. [El estándar Idiomark](#2-the-idiomark-standard)
3. [Especificación técnica](#3-technical-specification)
4. [Modelo de personalidad](#4-personality-model)
5. [Arquitectura del sistema](#5-system-architecture)
6. [Patrones de implementación](#6-implementation-patterns)
7. [Seguridad y privacidad](#7-security-and-privacy)
8. [Casos de uso](#8-use-cases)
9. [Inicio rápido](#9-quick-start)

---

## 1. Introducción {#1-introduction}

### 1.1 Qué es Idiomark

Idiomark es el estándar abierto para la representación de personalidad en sistemas de IA.

Igual que OAuth estandarizó la autenticación y JSON estandarizó el intercambio de datos, Idiomark estandariza cómo se capturan, almacenan y transmiten a la IA la personalidad humana y el estilo de comunicación.

### 1.2 Por qué importa la personalidad

Los sistemas de IA están en todas partes:
- **Atención al cliente** — Consistencia de marca en el soporte automatizado
- **Creación de contenido** — Voz auténtica en materiales generados
- **Asistentes personales** — Interacciones familiares y confiables
- **Plataformas sociales** — Experiencias atractivas y personalizadas
- **Videojuegos y mundos virtuales** — NPCs con personalidades diferenciadas
- **Equipos de agentes** — Trabajadores de IA coordinados con comunicación consistente

En todos estos contextos, la capacidad de representar e inyectar personalidad es un **requisito fundamental**, no una característica.

### 1.3 Visión de Idiomark

> **"OAuth para la personalidad"** — un estándar universal que permite a cualquier sistema de IA comunicarse con una voz auténtica y personalizada.

Idiomark es el estándar de facto para la inyección de personalidad en:
- Proveedores de modelos de IA (OpenAI, Anthropic, Google, Meta)
- Plataformas de aplicación (atención al cliente, herramientas de contenido, apps sociales)
- Frameworks de desarrollo (SDKs, APIs, middleware)

---

## 2. El estándar Idiomark {#2-the-idiomark-standard}

### 2.1 Principios de diseño

| Principio | Descripción |
|-----------|-------------|
| **Agnóstico del modelo** | Funciona con cualquier proveedor de IA |
| **Universal de plataforma** | Extrae de cualquier plataforma con contenido público |
| **Privacidad primero** | Los archivos son controlados por el usuario; los datos brutos nunca se almacenan |
| **Extensible** | Las nuevas dimensiones se añaden sin romper la compatibilidad |
| **Legible por humanos** | Formato JSON; depurable e inspeccionable |
| **Código abierto** | Licencia MIT; libre para cualquier uso |

### 2.2 Arquitectura de alto nivel

```
┌─────────────────────────────────────────────────────────┐
│                   SOURCES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark EXTRACTOR                      │
│  • OAuth authentication                               │
│  • Content fetching                                  │
│  • Normalization to intermediate format         │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark ANALYZER                         │
│  • NLP processing (sentiment, tone)             │
│  • Statistical analysis (frequencies, patterns)    │
│  • Domain extraction (topics, expertise)           │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  .Idiomark FILE                      │
│ {                                                  │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                           │
│ }                                                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                INFERENCE INJECTION                     │
│  Idiomark + User Query → Enhanced System Prompt → AI    │
└─────────────────────────────────────────────────────┘
```

### 2.3 Portabilidad de la personalidad

Extrae una vez, usa en todas partes:

```typescript
// Extract once
const idiomark = await IdiomarkExtractor.extract({
  sources: ['twitter', 'github'],
  user: '@developer'
})

// Consume anywhere
await openai.generate('Write a blog post', { personality: idiomark })
await anthropic.generate('Review this PR', { personality: idiomark })
await llama.generate('Explain this concept', { personality: idiomark })
```

---

## 3. Especificación técnica {#3-technical-specification}

### 3.1 Formato de archivo

Un archivo `.idiomark` es un documento JSON:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-01-15T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-10-15T00:00:00Z",
        "to": "2025-01-15T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

### 3.2 Dimensiones de personalidad

#### Voz

Cómo se comunica una entidad:

```json
{
  "voice": {
    "tone": {
      "primary": "casual",
      "secondary": "humorous",
      "confidence": 0.87
    },
    "formality": 0.3,
    "humor": 0.8,
    "sarcasm": 0.6,
    "enthusiasm": 0.7,
    "directness": 0.5
  }
}
```

#### Patrones

Patrones estadísticos de comunicación:

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "emoji_usage": {
      "frequency": "high",
      "top_emojis": ["🚀", "💻", "🔥"],
      "position": "end"
    },
    "punctuation": {
      "exclamation_frequency": 0.12,
      "question_frequency": 0.08
    }
  }
}
```

#### Dominios

Áreas de especialización:

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    }
  ]
}
```

#### Valores

Creencias y posiciones inferidas:

```json
{
  "values": [
    {
      "name": "open_source",
      "sentiment": "positive",
      "confidence": 0.89
    }
  ]
}
```

#### Conocimiento

Entidades y conceptos específicos:

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 3.3 Versionado

| Versión | Estado | Características |
|---------|--------|-----------|
| `1.x.x` | **Estable** | Dimensiones de personalidad núcleo |
| `2.x.x-beta` | **Beta** | Dimensiones extendidas (Big Five, marcadores lingüísticos) |

**Principio**: Nunca romper la compatibilidad. Las nuevas características son extensiones opcionales.

---

## 4. Modelo de personalidad {#4-personality-model}

### 4.1 Fundamentos teóricos

El modelo de personalidad de Idiomark se apoya en frameworks psicológicos consolidados:

| Framework | Integración |
|-----------|-------------|
| **Big Five (OCEAN)** | Dimensión opcional de v2 |
| **Categorías LIWC** | Análisis de marcadores lingüísticos |
| **Teoría de la comunicación** | Tono, formalidad, franqueza |
| **Especialización por dominio** | TF-IDF + modelado de temas |

### 4.2 Rangos de las dimensiones

Todas las dimensiones numéricas usan el rango **0.0 a 1.0**:

| Dimensión | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **Formalidad** | Muy casual | Mixto | Muy formal |
| **Humor** | Serio | Chistes ocasionales | Humor constante |
| **Sarcasmo** | Literal | Algo de sarcasmo | Sarcasmo intenso |
| **Entusiasmo** | Plano | Energía normal | Energía alta |
| **Franqueza** | Eufemística | Equilibrada | Directa al grano |

---

## 5. Arquitectura del sistema {#5-system-architecture}

### 5.1 Visión general de componentes

```
Idiomark (Monorepo)
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations
├── @idiomark/cli            # Command-line interface
├── @idiomark/web            # Web application
├── @idiomark/mobile-sdk-*   # Native mobile SDKs
```

### 5.2 Plataformas soportadas

**Más de 60 adaptadores** en 10 categorías:

| Categoría | Cantidad | Ejemplos |
|----------|-------|----------|
| Redes sociales | 12+ | Twitter, Reddit, Mastodon, Bluesky |
| Desarrollo | 7+ | GitHub, GitLab, DEV.to, LeetCode |
| Foros | 6+ | Stack Exchange, Hacker News, Quora |
| Chat | 5+ | Discord, Slack, Telegram |
| Contenido | 12+ | YouTube, Medium, Twitch, Spotify |
| Profesional | 3+ | LinkedIn, Behance |
| Gaming | 7+ | Steam, Xbox, PlayStation |
| Salud | 4+ | Strava, Oura, Fitbit |
| Email | 2+ | Gmail, Outlook |
| Productividad | 1+ | Notion |

---

## 6. Patrones de implementación {#6-implementation-patterns}

### 6.1 Inyección de personalidad

Convertir los datos de Idiomark en system prompts enriquecidos:

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality}
- Humor: ${voice.humor}
- Sarcasm: ${voice.sarcasm}
- Enthusiasm: ${voice.enthusiasm}
- Directness: ${voice.directness}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond following these personality characteristics. Stay in character.`
}
```

### 6.2 Compatibilidad de modelos

| Modelo | Integración | Estado |
|-------|-------------|--------|
| GPT-4/GPT-4o | System prompt | ✅ |
| Claude 3/3.5/3.6 | System prompt | ✅ |
| Llama 2/3 | Prefijo del prompt | ✅ |
| Mistral | Prefijo del prompt | ✅ |
| Gemini | Instrucciones de sistema | ✅ |

---

## 7. Seguridad y privacidad {#7-security-and-privacy}

### 7.1 Privacidad por diseño

| Requisito | Implementación |
|-------------|----------------|
| **Consentimiento del usuario** | Se requiere consentimiento explícito para la extracción |
| **Minimización de datos** | Solo se recogen los datos necesarios |
| **Derecho a la eliminación** | Los usuarios pueden borrar sus archivos Idiomark en cualquier momento |
| **Sin almacenamiento bruto** | Los datos brutos de la plataforma no se almacenan permanentemente |
| **Control del usuario** | Los archivos son portables y propiedad del usuario |

### 7.2 Ámbitos de OAuth

| Plataforma | Ámbitos requeridos |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read` |

---

## 8. Casos de uso {#8-use-cases}

### 8.1 Atención al cliente
Extrae la personalidad de la marca del contenido existente; inyéctala en los agentes de soporte con IA. Resultado: voz de marca consistente en todas las interacciones automatizadas.

### 8.2 Creación de contenido
Los autores extraen su personalidad; la usan para generar borradores iniciales con su voz. Resultado: menos tiempo de edición; marca personal consistente.

### 8.3 Gestión de redes sociales
Un único archivo Idiomark inyectado en la generación de contenido para todas las plataformas. Resultado: presencia coherente en todas partes.

### 8.4 Legado digital
Los archivos Idiomark preservan el estilo de comunicación para las generaciones futuras. Resultado: representación auténtica de las voces para los descendientes.

### 8.5 Videojuegos y mundos virtuales
Los archivos Idiomark definen personalidades diferenciadas para cada personaje. Resultado: interacciones de NPC ricas y variadas.

### 8.6 Equipos de agentes
Múltiples trabajadores de IA con comunicación coordinada y consistente. Resultado: experiencias de equipo fluidas.

---

## 9. Inicio rápido {#9-quick-start}

### Instalación

```bash
npm install -g @idiomark/cli
```

### Extraer la personalidad

```bash
# Extract from Twitter and GitHub
idiomark extract --twitter --github -o my-personality.idiomark.json

# Validate
idiomark validate my-personality.idiomark.json
```

### Chatear con personalidad

```bash
idiomark chat my-personality.idiomark.json
```

### Uso programático

```typescript
import { IdiomarkReader, loadIdiomarkFile } from '@idiomark/core'

const reader = await IdiomarkReader.fromFile('./profile.idiomark.json', {
  provider: 'anthropic',
  apiKey: process.env.ANTHROPIC_API_KEY
})

const response = await reader.respond("What's your opinion on React?")
console.log(response.content)
```

---

## Conclusión

Idiomark es el estándar abierto para contexto IA-humano:

- **Especificación abierta** — Licencia MIT, libre para cualquier uso
- **Agnóstico del modelo** — Funciona con cualquier sistema de IA
- **Privacidad primero** — Los archivos son controlados por el usuario
- **Extensible** — Las nuevas dimensiones se añaden sin romper la compatibilidad
- **Listo para producción** — Más de 60 adaptadores, API estable, ecosistema en crecimiento

**Únete al ecosistema:**

| Rol | Contribución |
|-------|-------------|
| **Desarrolladores** | Construir adaptadores, SDKs, integraciones |
| **Investigadores** | Validar modelos de personalidad, publicar hallazgos |
| **Organizaciones** | Adoptar Idiomark para IA orientada al cliente |
| **Individuos** | Crear y compartir tus archivos Idiomark |

---

**Copyright © 2026 Idiomark Contributors**

**Licencia**: MIT
