# Especificación de Idiomark v1.0

**Estado**: Borrador | **Versión**: 1.0.0-draft | **Fecha**: 2026-02-10

---

## Resumen

**Idiomark** define un formato estandarizado para representar la personalidad y el estilo de comunicación humanos para aplicaciones de IA. Esta especificación cubre:

1. Extracción de datos de plataformas sociales
2. Análisis y cuantificación de la personalidad
3. Especificación del formato de archivo (.idiomark)
4. Patrones de integración de inferencia
5. Consideraciones de seguridad y privacidad

---

## Tabla de contenidos

1. [Descripción general](#overview)
2. [Terminología](#terminology)
3. [El formato de archivo Idiomark](#the-idiomark-file-format)
4. [Proceso de extracción](#extraction-process)
5. [Modelo de personalidad](#personality-model)
6. [Integración de inferencia](#inference-integration)
7. [Consideraciones de seguridad](#security-considerations)
8. [Guía de implementación](#implementation-guide)

---

## Descripción general {#overview}

### Principios de diseño {#design-principles}

1. **Agnóstico de modelo**: Idiomark funciona con cualquier modelo de IA (GPT, Claude, Llama, etc.)
2. **Universal de plataforma**: extrae de cualquier plataforma con contenido público/publicado
3. **Privacidad primero**: los datos en bruto nunca salen del control del usuario
4. **Extensible**: se pueden añadir nuevas dimensiones de personalidad sin romper la compatibilidad
5. **Legible por humanos**: los archivos Idiomark son JSON, legibles y depurables

### Arquitectura del sistema {#system-architecture}

```
┌─────────────────────────────────────────────────────────────┐
│                        USER LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Mastodon │ ...     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                     Idiomark EXTRACTOR                           │
├─────────────────────────────────────────────────────────────┤
│  • OAuth authentication                                      │
│  • Data fetching (posts, comments, reactions)                │
│  • Normalization to intermediate format                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   Idiomark ANALYZER                               │
├─────────────────────────────────────────────────────────────┤
│  • NLP processing (sentiment, tone patterns)                │
│  • Statistical analysis (frequencies, distributions)        │
│  • Domain extraction (topics, expertise)                    │
│  • Value inference (beliefs, positions)                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    .Idiomark FILE OUTPUT                          │
├─────────────────────────────────────────────────────────────┤
│  Structured JSON personality blueprint                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   INFERENCE LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Idiomark + User Query → Enhanced System Prompt → AI Response   │
└─────────────────────────────────────────────────────────────┘
```

---

## Terminología {#terminology}

| Término | Definición |
|------|------------|
| **Entidad** | La persona, marca o personaje que se representa |
| **Fuente** | Una plataforma o servicio donde la entidad ha publicado contenido (Twitter, GitHub, etc.) |
| **Extracción** | El proceso de obtener datos de las fuentes |
| **Análisis** | El proceso de convertir datos en bruto en métricas de personalidad |
| **Blueprint** | La salida estructurada de personalidad en formato Idiomark |
| **Inyección** | Aplicar un blueprint Idiomark a una llamada de inferencia de IA |

---

## El formato de archivo Idiomark {#the-idiomark-file-format}

### Estructura del archivo

Un archivo `.idiomark` es un documento JSON con la siguiente estructura:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 1250,
      "timeframe": {
        "from": "2023-01-01T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  },
  "personality": {
    "voice": {},
    "patterns": {},
    "domains": [],
    "values": [],
    "knowledge": {}
  },
  "signature": "<hash>"
}
```

### Objeto Personality

#### Voice

Define cómo se comunica la entidad:

```json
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
```

**Rangos de valores**: de 0.0 a 1.0

**Opciones de tono**: `casual`, `formal`, `professional`, `friendly`, `sarcastic`, `dry`, `enthusiastic`, `technical`, `poetic`, `abrupt`

#### Patterns

Patrones estadísticos en la comunicación:

```json
"patterns": {
  "sentence_length": {
    "mean": 12.4,
    "stddev": 5.2,
    "distribution": "normal"
  },
  "paragraph_length": {
    "mean": 2.1,
    "stddev": 1.3
  },
  "emoji_usage": {
    "frequency": "high",
    "top_emojis": ["🚀", "💻", "🔥", "👀"],
    "position": "end"
  },
  "punctuation": {
    "exclamation_frequency": 0.12,
    "question_frequency": 0.08,
    "ellipsis_usage": "low"
  },
  "capitalization": {
    "all_caps_frequency": 0.02,
    "random_caps": false
  }
}
```

#### Domains

Áreas de conocimiento y expertise:

```json
"domains": [
  {
    "name": "javascript",
    "confidence": 0.92,
    "evidence": ["technical_terms", "code_blocks", "project_mentions"]
  },
  {
    "name": "crypto",
    "confidence": 0.78,
    "evidence": ["terminology", "community_engagement"]
  }
]
```

#### Values

Creencias y posiciones inferidas:

```json
"values": [
  {
    "name": "open_source",
    "sentiment": "positive",
    "confidence": 0.89
  },
  {
    "name": "privacy",
    "sentiment": "positive",
    "confidence": 0.85
  },
  {
    "name": "centralization",
    "sentiment": "negative",
    "confidence": 0.72
  }
]
```

#### Knowledge

Entidades y conceptos específicos referenciados con frecuencia:

```json
"knowledge": {
  "frequent_terms": ["react", "typescript", "web3", "github"],
  "mentions": {
    "people": ["@dan_abramov", "@sebastienlorber"],
    "projects": ["react", "nextjs", "tailwindcss"],
    "organizations": ["vercel", "facebook", "openai"]
  },
  "topics": {
    "primary": ["frontend", "web_development"],
    "secondary": ["ai", "crypto", "gaming"]
  }
}
```

---

## Proceso de extracción {#extraction-process}

### Fuentes soportadas

| Plataforma | Tipos de datos | Autenticación | Estado |
|----------|------------|----------------|--------|
| Twitter | Tweets, respuestas, likes | OAuth 2.0 | ✅ Planificado |
| GitHub | Issues, PRs, comentarios, repos | OAuth/Token | ✅ Planificado |
| Reddit | Posts, comentarios, upvotes | OAuth | ✅ Planificado |
| LinkedIn | Posts, comentarios | OAuth 2.0 | 🔄 Roadmap |
| Mastodon | Posts, boosts | OAuth 2.0 | 🔄 Roadmap |
| YouTube | Comentarios, transcripciones | OAuth 2.0 | 🔄 Roadmap |
| Discord | Mensajes | Token de bot | 🔄 Roadmap |
| Genérico | Feeds RSS, Atom, JSON | N/A | ✅ Planificado |

### Flujo de extracción

```mermaid
sequenceDiagram
    participant User
    participant Idiomark_CLI
    participant Source
    participant Analyzer
    participant Output

    User->>Idiomark_CLI: idiomark extract --twitter --github
    Idiomark_CLI->>Source: OAuth authorization
    Source-->>Idiomark_CLI: Access token
    Idiomark_CLI->>Source: Fetch recent content
    Source-->>Idiomark_CLI: Raw data (posts, comments)
    Idiomark_CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### Requisitos de tamaño de muestra

| Contenido mínimo | Recomendado | Óptimo |
|-----------------|-------------|---------|
| 500 palabras | 2.500 palabras | 10.000+ palabras |
| ~50 posts | ~250 posts | ~1.000+ posts |
| 1 mes | 6 meses | 12+ meses |

---

## Modelo de personalidad {#personality-model}

### Definiciones de dimensiones

#### Formalidad (0.0 - 1.0)
- **0.0**: Muy informal (jerga, abreviaturas, sin puntuación)
- **0.5**: Mixto (profesional pero cercano)
- **1.0**: Muy formal (frases completas, gramática correcta, cortés)

#### Humor (0.0 - 1.0)
- **0.0**: Serio/sin humor
- **0.5**: Chistes ocasionales
- **1.0**: Humor constante, bromas, juegos de palabras

#### Sarcasmo (0.0 - 1.0)
- **0.0**: Literal, sincero
- **0.5**: Algo de sarcasmo
- **1.0**: Sarcasmo intenso, ironía

#### Entusiasmo (0.0 - 1.0)
- **0.0**: Plano, deadpan, contenido
- **0.5**: Energía normal
- **1.0**: Alta energía, signos de exclamación, hype

#### Franqueza (0.0 - 1.0)
- **0.0**: Indirecto, eufemístico, cortés
- **0.5**: Franqueza equilibrada
- **1.0**: Directo, sin filtros

### Algoritmos de análisis

#### Clasificación de tono
- **Método**: Análisis de sentimiento basado en transformers + coincidencia de patrones
- **Entrenamiento**: Corpus de redes sociales con tonos etiquetados
- **Confianza**: Puntuación de certeza del modelo

#### Extracción de patrones
- **Método**: Análisis estadístico de n-gramas, puntuación, uso de emojis
- **Suavizado**: Media móvil en el tiempo para tener en cuenta la evolución

#### Extracción de dominios
- **Método**: TF-IDF + modelado de temas (LDA/BERTopic)
- **Validación**: Referencia cruzada con vocabularios de dominio conocidos

---

## Integración de inferencia {#inference-integration}

### Plantilla de prompt

```python
def generate_idiomark_prompt(user_query: str, idiomark_data: dict) -> str:
    """Generate a system prompt with Idiomark personality injection."""

    voice = idiomark_data['personality']['voice']
    patterns = idiomark_data['personality']['patterns']

    prompt = f"""You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: {voice['tone']['primary']} (confidence: {voice['tone']['confidence']})
- Formality: {voice['formality']} (0.0=casual, 1.0=formal)
- Humor: {voice['humor']} (0.0=serious, 1.0=very humorous)
- Sarcasm: {voice['sarcasm']} (0.0=sincere, 1.0=heavily sarcastic)
- Enthusiasm: {voice['enthusiasm']} (0.0=flat, 1.0=high energy)
- Directness: {voice['directness']} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: {patterns['emoji_usage']['frequency']}
- Typical sentence length: {patterns['sentence_length']['mean']} words
- Exclamation frequency: {patterns['punctuation']['exclamation_frequency']}

DOMAINS: {', '.join([d['name'] for d in idiomark_data['personality']['domains']])}

VALUES: {', '.join([v['name'] for v in idiomark_data['personality']['values']])}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: {user_query}
"""

    return prompt
```

### Compatibilidad de modelos

| Modelo | Método de integración | Probado |
|-------|-------------------|--------|
| GPT-4 | System prompt | ✅ |
| GPT-3.5 | System prompt | ✅ |
| Claude 3 | System prompt | ✅ |
| Llama 2 | Prefijo de prompt | 🔄 |
| Mistral | Prefijo de prompt | 🔄 |

### Métricas de calidad

```python
def evaluate_response_quality(response: str, idiomark_data: dict) -> dict:
    """Evaluate how well a response matches the Idiomark personality."""

    return {
        "tone_match": compare_tone(response, idiomark_data),
        "pattern_match": compare_patterns(response, idiomark_data),
        "vocabulary_match": compare_vocabulary(response, idiomark_data),
        "overall_score": 0.0  # 0.0 to 1.0
    }
```

---

## Consideraciones de seguridad {#security-considerations}

### Requisitos de privacidad

1. **Consentimiento del usuario**: se requiere consentimiento explícito para la extracción
2. **Minimización de datos**: recopilar solo los datos necesarios
3. **Derecho al borrado**: los usuarios pueden eliminar sus archivos Idiomark
4. **Sin almacenamiento en bruto**: los datos en bruto de las plataformas no deben almacenarse permanentemente

### Integridad del archivo

```json
"signature": {
  "algorithm": "sha256",
  "hash": "<hash-of-content>",
  "signed_by": "optional-identity"
}
```

### Scopes de OAuth

| Plataforma | Scopes requeridos |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### Límites de tasa

Toda extracción debe respetar los límites de tasa de las plataformas:

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## Guía de implementación {#implementation-guide}

### Implementación de referencia

La implementación oficial de Idiomark se mantiene en:

```
github.com/idiomark
```

### Crear un extractor de Idiomark

```typescript
import { IdiomarkExtractor, PlatformAdapter } from '@idiomark/sdk'

class TwitterAdapter implements PlatformAdapter {
  async authenticate(credentials: OAuthCredentials): Promise<string> {
    // OAuth flow
  }

  async fetchData(token: string, options: FetchOptions): Promise<RawContent[]> {
    // Fetch tweets, replies
  }

  normalize(raw: RawContent): NormalizedContent {
    // Convert to Idiomark intermediate format
  }
}

const extractor = new IdiomarkExtractor()
extractor.registerAdapter('twitter', new TwitterAdapter())

const idiomarkFile = await extractor.extract({
  sources: ['twitter', 'github'],
  options: { sampleSize: 1000 }
})

await idiomarkFile.save('me.idiomark')
```

### Validar un archivo Idiomark

```bash
idiomark validate me.idiomark
# ✓ Valid Idiomark file v1.0.0
# ✓ All required fields present
# ✓ Signature valid
```

---

## Versionado

Idiomark usa versionado semántico. Las versiones mayores indican cambios rompedores en el formato de archivo.

### Estrategia de migración

```json
{
  "idiomark": "2.0.0",
  "compatibility": {
    "can_read": ["1.0.0"],
    "migration": "automatic"
  }
}
```

---

## Contribuir

Los cambios en la especificación requieren:
1. Propuesta vía RFC
2. Discusión comunitaria
3. Implementación de referencia
4. Suite de tests

Consulta [contributing.md](./contributing.md) para más detalles.

---

## Licencia

La especificación de Idiomark está licenciada bajo MIT. Las implementaciones pueden tener licencias diferentes.

---

**Copyright © 2026 Idiomark contributors**
