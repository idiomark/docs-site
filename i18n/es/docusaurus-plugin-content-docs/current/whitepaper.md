# Libro blanco de Idiomark
## Idiomark v1.0

**Estado**: Documento vivo | **Versión**: 1.1.0 | **Fecha**: Febrero de 2026

*Este libro blanco presenta la visión y la especificación técnica de Idiomark. Para el estado actual de la implementación y los hitos detallados, consulta la [hoja de ruta](/roadmap).*

---

## Resumen

La **Interoperabilidad Inteligente** es la capacidad de los sistemas de IA para intercambiar, interpretar y actuar sobre datos de personalidad y comportamiento entre plataformas sin quedar atrapados en una plataforma concreta. Se sitúa entre la identidad (quién eres) y la aplicación (qué haces), y habilita el "efecto Cheers": allá donde vayas, todo te conoce, sin entregar tus datos a jardines cerrados.

El Idiomark es la **implementación de referencia** de la Interoperabilidad Inteligente: un estándar abierto para representar la personalidad y el estilo de comunicación humanos en un formato estructurado legible por máquinas. Idiomark permite perfiles de personalidad duraderos y portables que pueden extraerse de **cualquier** huella digital e inyectarse en **cualquier** sistema de IA.

Nuestra visión es la **captura universal de personalidad**: la capacidad de representar el estilo de comunicación de cualquier persona de forma tan auténtica que las interacciones con la IA sean indistinguibles de hablar con esa persona. Idiomark aborda la desconexión creciente entre las capacidades de la IA y las expectativas de comunicación humana, proporcionando un enfoque estandarizado para capturar, almacenar y consumir características de personalidad a través de **infinitas** plataformas y aplicaciones.

Este documento describe la especificación técnica, la arquitectura, los patrones de implementación y la visión ambiciosa de Idiomark como el estándar emergente para la representación de la personalidad en sistemas de IA, con el objetivo de dar soporte a **todas** las plataformas donde los humanos se expresan.

---

## Tabla de contenidos

1. [Introducción](#1-introduction)
2. [Planteamiento del problema](#2-problem-statement)
3. [Descripción de la solución](#3-solution-overview)
4. [Especificación técnica](#4-technical-specification)
5. [Arquitectura del sistema](#5-system-architecture)
6. [Modelo de personalidad](#6-personality-model)
7. [Patrones de implementación](#7-implementation-patterns)
8. [Seguridad y privacidad](#8-security-and-privacy)
9. [Casos de uso](#9-use-cases)
10. [Hoja de ruta](#10-roadmap-toward-universal-personality-capture)
11. [Conclusión](#11-conclusion)

---

## 1. Introducción {#1-introduction}

### 1.1 El estándar que falta

El panorama de la IA tiene estándares establecidos para muchos aspectos de la interacción humano-computadora:

| Dominio | Estándar | Propósito |
|---------|-----------|---------|
| Autenticación | OAuth 2.0, OpenID Connect | Verificación de identidad |
| Intercambio de datos | JSON:API, GraphQL | Transferencia de datos estructurados |
| Mensajería | ActivityPub, Matrix | Comunicación federada |
| Pagos | ISO 8583, EMV | Transacciones financieras |

**La representación de la personalidad no tiene un estándar equivalente.**

### 1.2 Por qué importa la personalidad

A medida que los sistemas de IA se integran en:
- **Atención al cliente**: consistencia de marca en el soporte automatizado
- **Creación de contenido**: voz auténtica en los materiales generados
- **Asistentes personales**: interacciones familiares y de confianza
- **Plataformas sociales**: experiencias atractivas y personalizadas

La capacidad de representar e inyectar personalidad se convierte en un requisito fundamental, no en una funcionalidad.

### 1.3 Visión de Idiomark

> **"La implementación de referencia de la Interoperabilidad Inteligente"**: un estándar universal que permite a cualquier sistema de IA comunicarse con una voz auténtica y personalizada.

La pila de protocolos para la identidad de IA:

| Capa | Protocolo | Propósito |
|-------|----------|---------|
| **Quién eres** | OAuth | Verificación de identidad |
| **Qué puedes hacer** | MCP | Acceso a herramientas/acciones |
| **Quién eres como persona** | Idiomark | Datos de personalidad/comportamiento |

Idiomark aspira a convertirse en el estándar de facto para la inyección de personalidad en:
- Proveedores de modelos de IA (OpenAI, Anthropic, Meta, etc.)
- Plataformas de aplicaciones (atención al cliente, herramientas de contenido, apps sociales)
- Frameworks de desarrolladores (SDKs, APIs, middleware)

---

## 2. Planteamiento del problema {#2-problem-statement}

### 2.1 El problema de la IA genérica

Los sistemas de IA actuales recurren por defecto a una persona genérica y corporativa caracterizada por:
- Cortesía y evasivas excesivas
- Falta de opinión o postura
- Respuestas inconsistentes entre sesiones
- Sin reconocimiento de las preferencias o el contexto del usuario

**Resultado**: interacciones que se sienten transaccionales, impersonales y mecánicas.

### 2.2 Limitaciones de las soluciones existentes

| Enfoque | Limitaciones |
|-----------|-------------|
| **Prompting manual** | No escalable, inconsistente, requiere expertise |
| **Fine-tuning** | Caro, específico de plataforma, lento de iterar |
| **Sistemas propietarios** | Vendor lock-in, sin portabilidad, ecosistemas cerrados |
| **Librerías de plantillas** | Estáticas, rígidas, no capturan la personalidad auténtica |

### 2.3 Hueco de mercado

**No existe un formato estandarizado y portable para:**
1. Extraer la personalidad del contenido digital existente
2. Almacenar perfiles de personalidad en un formato estructurado
3. Inyectar la personalidad en cualquier sistema de IA
4. Mantener la consistencia de personalidad entre plataformas

Idiomark llena ese hueco con un protocolo abierto y extensible.

---

## 3. Descripción de la solución {#3-solution-overview}

### 3.1 Principios de diseño de Idiomark

| Principio | Descripción |
|-----------|-------------|
| **Agnóstico de modelo** | Funciona con cualquier proveedor de IA (OpenAI, Anthropic, open source) |
| **Universal de plataforma** | Extrae de cualquier plataforma con contenido público/publicado |
| **Privacidad primero** | Los datos en bruto nunca salen del control del usuario; los archivos Idiomark los controla su dueño |
| **Extensible** | Las nuevas dimensiones de personalidad se añaden sin romper la compatibilidad |
| **Legible por humanos** | Formato JSON; depurable e inspeccionable |

### 3.2 Arquitectura de alto nivel

```
┌─────────────────────────────────────────────────────────────┐
│                   SOURCES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  Idiomark EXTRACTOR                        │
│  • OAuth authentication                                │
│  • Content fetching                                   │
│  • Normalization to intermediate format                 │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                   Idiomark ANALYZER                         │
│  • NLP processing (sentiment, tone)                   │
│  • Statistical analysis (frequencies, patterns)          │
│  • Domain extraction (topics, expertise)                 │
│  • Value inference (beliefs, positions)                │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  .Idiomark FILE OUTPUT                      │
│  {                                                 │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                             │
│  }                                                  │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                INFERENCE INJECTION                     │
│  Idiomark + User Query → Enhanced System Prompt → AI        │
└─────────────────────────────────────────────────────────────┘
```

### 3.3 Innovación clave: personalidad portable

Idiomark habilita la **portabilidad de la personalidad**:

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

## 4. Especificación técnica {#4-technical-specification}

### 4.1 Formato de archivo

Un archivo `.idiomark` es un documento JSON con la siguiente estructura:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-02-12T00:00:00Z",
  "updated": "2025-02-12T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-02-12T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-11-12T00:00:00Z",
        "to": "2025-02-12T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  },
  "signature": "sha256:..."
}
```

### 4.2 Dimensiones de personalidad

#### Voice
Define *cómo* se comunica una entidad:

```json
{
  "voice": {
    "tone": {
      "primary": "casual",
      "secondary": "humorous",
      "confidence": 0.87
    },
    "formality": 0.3,      // 0.0 = casual, 1.0 = formal
    "humor": 0.8,         // 0.0 = serious, 1.0 = very humorous
    "sarcasm": 0.6,        // 0.0 = sincere, 1.0 = heavily sarcastic
    "enthusiasm": 0.7,     // 0.0 = flat, 1.0 = high energy
    "directness": 0.5       // 0.0 = euphemistic, 1.0 = blunt
  }
}
```

#### Patterns
Patrones de comunicación estadísticos:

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
      "question_frequency": 0.08,
      "ellipsis_usage": "low"
    }
  }
}
```

#### Domains
Áreas de expertise:

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    },
    {
      "name": "web3",
      "confidence": 0.78
    }
  ]
}
```

#### Values
Creencias y posiciones inferidas:

```json
{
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
    }
  ]
}
```

#### Knowledge
Entidades y conceptos específicos:

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov", "@sebastienlorber"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel", "facebook"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 4.3 Estrategia de versionado

Idiomark sigue el **desarrollo en paralelo meta-estilo**:

| Versión | Estado | Funcionalidades |
|----------|----------|-----------|
| `1.x.x` | Estable | Dimensiones de personalidad centrales (voz, patrones, dominios, valores, conocimiento) |
| `2.x.x-beta` | Beta | Dimensiones experimentales (Big Five, marcadores lingüísticos, patrones cognitivos) |
| `1.1.x` | Graduadas | Funcionalidades V2 probadas promovidas a estables |

**Principio clave**: nunca romper la compatibilidad. Las nuevas funcionalidades son extensiones opcionales.

---

## 5. Arquitectura del sistema {#5-system-architecture}

### 5.1 Vista general de componentes

```
Idiomark (Monorepo)
│
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations (Twitter, GitHub, etc.)
├── @idiomark/storage        # Multi-provider cloud storage
├── @idiomark/sync          # Real-time WebSocket synchronization
├── @idiomark/identity       # Privacy-preserving identity verification
├── @idiomark/teams         # Team collaboration with RBAC
├── @idiomark/cli            # Command-line interface
├── @idiomark/mobile-sdk-ios # Native iOS SDK
├── @idiomark/mobile-sdk-android # Native Android SDK
└── @idiomark/web           # Web application
```

### 5.2 Pipeline de extracción

```mermaid
sequenceDiagram
    participant User
    participant CLI
    participant Adapter
    participant Analyzer
    participant Output

    User->>CLI: idiomark extract --twitter --github
    CLI->>Adapter: OAuth authorization
    Adapter-->>CLI: Access token
    CLI->>Adapter: Fetch recent content
    Adapter-->>CLI: Raw data (posts, comments)
    CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### 5.3 Cobertura universal de plataformas

**Nuestra visión**: dar soporte a **todas las plataformas donde los humanos se expresan**.

Idiomark está diseñado con una arquitectura de adaptadores enchufables que permite una cobertura ilimitada de plataformas. Nuestro objetivo no es soportar un conjunto fijo de plataformas, sino proporcionar un framework donde cualquier plataforma con contenido generado por usuarios pueda tener un adaptador de Idiomark.

#### Cobertura actual

A fecha de febrero de 2026, Idiomark soporta **más de 60 adaptadores** en 10 categorías:

| Categoría | Adaptadores | Ejemplos |
|----------|----------|----------|
| **Redes sociales** | 12+ | Twitter, Reddit, Mastodon, Bluesky, Threads, TikTok, Snapchat, Facebook |
| **Desarrollo** | 7+ | GitHub, GitLab, Bitbucket, Codeberg, Stack Overflow, DEV.to |
| **Chat y mensajería** | 5+ | Discord, Slack, Telegram, WhatsApp, Signal |
| **Plataformas de contenido** | 12+ | YouTube, Twitch, Spotify, Medium, WordPress, Substack |
| **Profesional** | 3+ | LinkedIn, Behance, Yelp |
| **Gaming** | 7+ | Steam, Xbox, PlayStation, Roblox, Minecraft, VRChat |
| **Salud y fitness** | 4+ | Strava, Oura, Whoop, Fitbit |
| **Correo electrónico** | 2+ | Gmail, Outlook |
| **Foros** | 6+ | Hacker News, Discourse, phpBB, XenForo, Quora |
| **Productividad** | 1+ | Notion |

#### El framework de adaptadores

Cualquier desarrollador puede construir un adaptador de Idiomark para cualquier plataforma:

```typescript
// @idiomark/adapter-yourplatform
import { PlatformAdapter } from '@idiomark/adapters'

export default class YourPlatformAdapter extends PlatformAdapter {
  async fetchContent(user: string): Promise<Content[]> {
    // Fetch from any API, scrape any site, parse any export
  }

  normalizeContent(raw: any): NormalizedContent {
    // Convert to Idiomark intermediate format
  }
}
```

**→ El acceso universal significa captura universal de personalidad.**

---

## 6. Modelo de personalidad {#6-personality-model}

### 6.1 Fundamentos teóricos

El modelo de personalidad de Idiomark se basa en frameworks psicológicos establecidos:

| Framework | Integración |
|-----------|-------------|
| **Big Five (OCEAN)** | Dimensión V2 opcional |
| **Categorías LIWC** | Análisis de marcadores lingüísticos |
| **Teoría de la comunicación** | Tono, formalidad, franqueza |
| **Expertise de dominio** | TF-IDF + modelado de temas |

### 6.2 Rangos de dimensiones

Todas las dimensiones numéricas usan el rango de **0.0 a 1.0**:

| Dimensión | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **Formalidad** | Muy informal (jerga, sin puntuación) | Mixto (profesional pero cercano) | Muy formal (frases completas, gramática correcta) |
| **Humor** | Serio/sin humor | Chistes ocasionales | Humor constante, bromas, juegos de palabras |
| **Sarcasmo** | Literal, sincero | Algo de sarcasmo | Sarcasmo intenso, ironía |
| **Entusiasmo** | Plano, deadpan | Energía normal | Alta energía, signos de exclamación |
| **Franqueza** | Indirecto, eufemístico | Equilibrado | Directo, sin filtros |

### 6.3 Algoritmos de análisis

| Componente | Método | Validación |
|-----------|---------|-------------|
| **Clasificación de tono** | Sentimiento basado en transformers + coincidencia de patrones | Corpus de redes sociales con tonos etiquetados |
| **Extracción de patrones** | Análisis estadístico de n-gramas, puntuación, emojis | Media móvil en el tiempo |
| **Extracción de dominios** | TF-IDF + modelado de temas (LDA/BERTopic) | Referencia cruzada con vocabularios conocidos |

---

## 7. Patrones de implementación {#7-implementation-patterns}

### 7.1 Inyección de personalidad

La innovación central es convertir los datos de Idiomark en system prompts enriquecidos:

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality} (0.0=casual, 1.0=formal)
- Humor: ${voice.humor} (0.0=serious, 1.0=very humorous)
- Directness: ${voice.directness} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: ${patterns.emoji_usage.frequency}
- Sentence length: ~${patterns.sentence_length.mean} words
- Exclamation frequency: ${patterns.punctuation.exclamation_frequency}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: ${userQuery}`
}
```

### 7.2 Compatibilidad de modelos

| Modelo | Método de integración | Estado |
|-------|-------------------|--------|
| GPT-4/GPT-4o | System prompt | ✅ Soportado |
| GPT-3.5 | System prompt | ✅ Soportado |
| Claude 3/3.5/3.6 | System prompt | ✅ Soportado |
| Llama 2/3 | Prefijo de prompt | ✅ Soportado |
| Mistral | Prefijo de prompt | ✅ Soportado |
| Gemini | Instrucciones del sistema | ✅ Soportado |

### 7.3 Métricas de calidad

```typescript
interface QualityMetrics {
  tone_match: number          // 0.0 - 1.0
  pattern_match: number       // 0.0 - 1.0
  vocabulary_match: number    // 0.0 - 1.0
  overall_score: number       // 0.0 - 1.0
}
```

---

## 8. Seguridad y privacidad {#8-security-and-privacy}

### 8.1 Requisitos de privacidad

| Requisito | Implementación |
|-------------|----------------|
| **Consentimiento del usuario** | Consentimiento explícito requerido para la extracción |
| **Minimización de datos** | Recopilar solo los datos necesarios |
| **Derecho al borrado** | Los usuarios pueden eliminar sus archivos Idiomark |
| **Sin almacenamiento en bruto** | Los datos en bruto de las plataformas no se almacenan permanentemente |
| **Cifrado del lado del cliente** | AES-256-GCM antes de la subida |

### 8.2 Integridad del archivo

Los archivos Idiomark soportan firmas criptográficas opcionales:

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

### 8.3 Scopes de OAuth

| Plataforma | Scopes requeridos |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### 8.4 Límites de tasa

Toda extracción respeta los límites de tasa de las plataformas:

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## 9. Casos de uso {#9-use-cases}

### 9.1 Atención al cliente

**Problema**: las respuestas de soporte genéricas dañan la percepción de la marca.

**Solución**: extraer la personalidad de la marca del contenido existente; inyectarla en los agentes de soporte de IA.

**Resultado**: una voz de marca consistente en todas las interacciones automatizadas.

### 9.2 Creación de contenido

**Problema**: el contenido generado por IA carece de voz auténtica.

**Solución**: los autores extraen su personalidad; la usan para generar primeros borradores con su voz.

**Resultado**: menos tiempo de edición; marca personal consistente.

### 9.3 Gestión de redes sociales

**Problema**: mantener una voz consistente entre plataformas a escala.

**Solución**: un único archivo Idiomark inyectado en la generación de contenido para todas las plataformas.

**Resultado**: una presencia personal/de marca coherente en todas partes.

### 9.4 Legado digital

**Problema**: la pérdida de la voz personal cuando los creadores fallecen.

**Solución**: los archivos Idiomark preservan el estilo de comunicación para las generaciones futuras.

**Resultado**: representación auténtica de las voces perdidas.

### 9.5 Gaming y mundos virtuales

**Problema**: los diálogos genéricos de NPC rompen la inmersión.

**Solución**: los archivos Idiomark definen personalidades distintas para cada personaje.

**Resultado**: interacciones ricas y variadas en los mundos del juego.

---

## 10. Hoja de ruta: hacia la captura universal de personalidad {#10-roadmap-toward-universal-personality-capture}

**Nota**: para hitos detallados y actualizados y seguimiento del progreso, consulta el [documento principal de la hoja de ruta](/roadmap).

### 10.1 La visión asintótica

El objetivo final de Idiomark es la **captura universal de personalidad**: la capacidad de extraer la personalidad de cualquier fuente de comunicación humana.

```
                    Platform Coverage
                            │
                            │
              ┌─────────────┴─────────────┐
              │                           │
         Current                  Our Vision
         (60+ adapters)          (∞ adapters)
              │                           │
              ▼                           ▼
    ┌─────────────────┐         ┌─────────────────┐
    │  Major Platforms │  →  │  Every Platform  │
    │  Social, Dev,   │         │  with Human     │
    │  Content, Chat  │         │  Expression     │
    └─────────────────┘         └─────────────────┘
```

### 10.2 Estrategia de versiones

| Versión | Foco | Objetivo |
|---------|-------|--------|
| **1.0** | Fundamentos | Protocolo, CLI, adaptadores iniciales ✅ |
| **1.1** | Expansión | OAuth, SDKs adicionales, alojamiento |
| **1.2** | Inteligencia | Análisis avanzado, seguimiento temporal |
| **2.0** | Ecosistema | Registro, marketplace, enterprise |
| **3.0** | Estandarización | RFC, ISO, adopción universal |

### 10.3 Adaptabilidad infinita

El framework de adaptadores está diseñado para la **expansión infinita impulsada por la comunidad**:

```bash
# Anyone can build an adapter
idiomark adapter create my-platform

# Contribute to the registry
# Automatic discovery and usage
```

**Objetivo**: cada plataforma con una API pública o formato de exportación debería tener un adaptador de Idiomark.

### 10.4 Métricas de éxito

Nuestro progreso hacia la captura universal de personalidad:

| Métrica | v1.0 | v1.1 | v2.0 | Largo plazo |
|--------|------|------|------|-----------|
| Adaptadores de plataforma | 60 | 100+ | 500+ | ∞ |
| SDKs por lenguaje | 1 | 5 | 15+ | Todos los principales |
| Soporte de modelos de IA | 5+ | Todos los principales | Universal | Nativo |
| Usuarios mensuales | - | 1K+ | 100K+ | Millones |

**El techo no existe.**

---

## 11. Conclusión {#11-conclusion}

### 11.1 Resumen

Idiomark aborda un hueco fundamental en el panorama de la IA: la falta de un formato estandarizado para la representación de la personalidad. Al proporcionar:

1. **Especificación abierta**: libre de implementar para cualquiera
2. **Agnóstico de modelo**: funciona con cualquier sistema de IA
3. **Preserva la privacidad**: datos controlados por el usuario
4. **Extensible**: crece con las necesidades de la comunidad

Idiomark habilita un futuro donde las interacciones con la IA se sienten auténticas, personalizadas y humanas.

### 11.2 Llamada a la acción

Invitamos a participar en la construcción del futuro de la personalidad de la IA:

| Rol | Contribución |
|-------|-------------|
| **Desarrolladores** | Construir adaptadores, SDKs, integraciones |
| **Investigadores** | Validar modelos de personalidad, publicar hallazgos |
| **Organizaciones** | Adoptar Idiomark para IA orientada al cliente |
| **Individuos** | Crear y compartir tus archivos Idiomark |

### 11.3 Métricas de éxito: el camino hacia el infinito

| Métrica | v1.0 (actual) | v1.1 | v2.0 | Largo plazo |
|--------|----------------|------|------|-----------|
| Adaptadores de plataforma | 60 | 100+ | 500+ | **∞** |
| SDKs por lenguaje | 1 | 5 | 15+ | Todos los principales |
| Usuarios activos mensuales | - | 1K+ | 100K+ | Millones |
| Integraciones de modelos | 5+ | Todos los principales | Universal | Estándar nativo |
| Lenguajes de la documentación | 8 | 15+ | 30+ | Universal |

**El objetivo no es un número: es la ubicuidad.** Cada plataforma, cada lenguaje, cada sistema de IA.

---

## Referencias

- **Repositorio de GitHub**: [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)
- **Paquete npm**: [@idiomark/core](https://www.npmjs.com/package/@idiomark/core)
- **Documentación**: [docs.idiomark.org](https://docs.idiomark.org)

---

## Apéndice A: Inicio rápido

### Instalación

```bash
npm install -g @idiomark/cli
```

### Extraer la personalidad

```bash
idiomark extract --twitter --github -o my-personality.idiomark.json
```

### Validar

```bash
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

**Copyright © 2025 Idiomark Contributors**

**Licencia**: MIT
