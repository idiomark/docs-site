# Idiomark v2: el futuro de la captura de personalidad

**Estado**: Visión | **Versión**: 2.0.0 | **Fecha**: febrero de 2026

*Este documento recoge la visión de futuro de Idiomark. Para la especificación estable actual, consulta [v1.0](/whitepaper/v1).*

---

## Resumen

Idiomark v2 extiende el protocolo hacia la **captura universal de personalidad** — ampliando el soporte de plataformas mediante adaptadores impulsados por la comunidad y profundizando el análisis de personalidad a través de frameworks psicológicos consolidados.

Este documento describe la hoja de ruta de la evolución de Idiomark: de más de 60 adaptadores a soporte infinito de plataformas, y de las dimensiones de personalidad núcleo a un modelado psicológico integral.

---

## Índice

1. [Visión universal](#1-universal-vision)
2. [Dimensiones de personalidad extendidas](#2-extended-personality-dimensions)
3. [Framework universal de adaptadores](#3-universal-adapter-framework)
4. [Grafos de conocimiento multiplataforma](#4-cross-platform-knowledge-graphs)
5. [Adaptación cultural](#5-cultural-adaptation)
6. [Evolución temporal de la personalidad](#6-temporal-personality-evolution)
7. [Formato binario](#7-binary-format)
8. [Hoja de ruta](#8-roadmap)

---

## 1. Visión universal {#1-universal-vision}

### 1.1 De muchas a infinitas

Idiomark v2 introduce un **framework de adaptadores comunitario** donde cualquier desarrollador puede construir adaptadores para cualquier plataforma.

Esto permite:
- **Cualquier plataforma** — Los desarrolladores crean adaptadores para plataformas con contenido público
- **A prueba de futuro** — Las nuevas plataformas se soportan a medida que la comunidad construye adaptadores
- **Escala global** — Plataformas locales, redes regionales, comunidades de nicho

### 1.2 Captura universal de personalidad

Más allá de las dimensiones actuales (voz, patrones, dominios, valores, conocimiento), v2 introduce:

| Categoría | Estado |
|----------|--------|
| **Dimensiones núcleo** | ✅ Voz, patrones, dominios, valores, conocimiento |
| **Big Five** | 🔄 Apertura, responsabilidad, extraversión, amabilidad, neuroticismo |
| **Marcadores lingüísticos** | 🔄 Uso de primera/tercera persona, patrones de pronombres, proporciones de artículos |
| **Patrones cognitivos** | 🔄 Pensamiento analítico/concreto, estructura narrativa |
| **Dimensiones culturales** | ⏳ Estilo de comunicación por cultura |
| **Evolución temporal** | ⏳ Cambios de personalidad a lo largo del tiempo |

---

## 2. Dimensiones de personalidad extendidas {#2-extended-personality-dimensions}

### 2.1 Integración de Big Five

```json
{
  "personality_v2": {
    "big_five": {
      "openness": 0.92,
      "conscientiousness": 0.78,
      "extraversion": 0.65,
      "agreeableness": 0.71,
      "neuroticism": 0.34
    }
  }
}
```

### 2.2 Análisis de marcadores lingüísticos

```json
{
  "personality_v2": {
    "linguistic_markers": {
      "first_person_singular": 0.08,
      "first_person_plural": 0.03,
      "second_person": 0.12,
      "third_person": 0.04,
      "articles": 0.15,
      "prepositions": 0.11
    }
  }
}
```

### 2.3 Detección de patrones cognitivos

```json
{
  "personality_v2": {
    "cognitive_patterns": {
      "analytical_thinking": 0.87,
      "concrete_thinking": 0.45,
      "abstract_thinking": 0.82,
      "narrative_structure": "linear_with_examples",
      "reasoning_style": "evidence_based"
    }
  }
}
```

---

## 3. Framework universal de adaptadores {#3-universal-adapter-framework}

### 3.1 Registro comunitario de adaptadores

Cualquier desarrollador puede contribuir adaptadores:

```typescript
import { UniversalAdapter } from '@idiomark/adapters'

export default class MyPlatformAdapter implements UniversalAdapter {
  async register(): Promise<void> {
    // Register with community registry
  }

  async fetchContent(user: string): Promise<UniversalContent[]> {
    // Fetch from your platform
  }

  normalizeContent(raw: any): UniversalNormalizedContent {
    // Normalize to Idiomark intermediate format
  }
}
```

### 3.2 Requisitos de los adaptadores

- **Cumplimiento del esquema** — Debe emitir el formato intermedio de Idiomark
- **Privacidad** — Solo datos públicos, sin contenido privado
- **Límites de tasa** — Respetar los rate limits de la plataforma
- **Testing** — Debe incluir una suite de tests

### 3.3 Categorías de plataformas

| Categoría | Actual | Visión |
|----------|---------|--------|
| Redes sociales | 12+ | ∞ |
| Desarrollo | 7+ | ∞ |
| Foros | 6+ | ∞ |
| Contenido | 12+ | ∞ |
| Profesional | 3+ | ∞ |
| Gaming | 7+ | ∞ |
| Salud | 4+ | ∞ |
| Email | 2+ | ∞ |
| **TOTAL** | 60 | ∞ |

---

## 4. Grafos de conocimiento multiplataforma {#4-cross-platform-knowledge-graphs}

Extraer la especialización que emerge del contenido a través de múltiples plataformas:

```json
{
  "personality_universal": {
    "domains_unlimited": [
      {
        "name": "cross_platform_development",
        "confidence": 0.94,
        "sources": ["github", "stackoverflow", "devto", "reddit"],
        "evidence_count": 847
      }
    ]
  }
}
```

---

## 5. Adaptación cultural {#5-cultural-adaptation}

V2 permite respuestas de IA que se adaptan al contexto cultural:

```typescript
const culturalResponse = await reader.respond(
  "Explain this concept",
  {
    targetCulture: "jp",
    formality: "high",
    indirectness: 0.8
  }
)
```

---

## 6. Evolución temporal de la personalidad {#6-temporal-personality-evolution}

Rastrear cómo evoluciona la personalidad a lo largo del tiempo:

```json
{
  "temporal_evolution": {
    "2024-01": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-06": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-01": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## 7. Formato binario {#7-binary-format}

V2 introduce los archivos binarios `.idiomarkb` para:
- Almacenamiento eficiente y parsing rápido
- Soporte de tipos de datos adicionales
- Permisos a nivel de sección
- Compresión y cifrado

---

## 8. Hoja de ruta {#8-roadmap}

### Fase 1: Fundación ✅
- Formato núcleo de Idiomark
- Más de 60 adaptadores
- CLI, SDK, Web
- Documentación multiidioma

### Fase 2: Dimensiones extendidas 🔄
- Integración de Big Five
- Marcadores lingüísticos
- Patrones cognitivos
- Framework universal de adaptadores

### Fase 3: Plataforma universal ⏳
- Adaptación cultural
- Evolución temporal
- Marketplace comunitario de adaptadores
- Soporte infinito de plataformas
- Formato binario

---

## Conclusión

Idiomark v2 representa el futuro de la captura de personalidad:

- **Soporte infinito de plataformas** — Cualquier plataforma mediante adaptadores comunitarios
- **Dimensiones extendidas** — Big Five, marcadores lingüísticos, patrones cognitivos
- **Adaptación cultural** — La personalidad varía según el contexto cultural
- **Evolución temporal** — Personalidad rastreada a lo largo del tiempo
- **Formato binario** — Eficiente, cifrado, con permisos

Esta visión se construye sobre la base estable de Idiomark v1 para habilitar una IA que se siente auténticamente humana en cada plataforma, cultura y contexto.

---

**Copyright © 2026 Idiomark Contributors**

**Licencia**: MIT
