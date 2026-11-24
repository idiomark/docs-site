# Especificación técnica de Idiomark v2.0

**Estado**: Visión | **Versión**: 2.0.0 | **Fecha**: febrero de 2026

---

## Formato de archivo extendido

Un archivo `.idiomark` v2.0 extiende v1.0 con dimensiones v2 opcionales:

```json
{
  "idiomark": "2.0.0",
  "id": "idiomark_universal_abc123",
  "created": "2026-02-13T00:00:00Z",
  "updated": "2026-02-13T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github", "reddit", "linkedin"]
    },
    "extraction": {
      "date": "2026-02-13T00:00:00Z",
      "sample_size": 10000,
      "timeframe": {
        "from": "2025-01-01T00:00:00Z",
        "to": "2026-02-13T00:00:00Z"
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
  "personality_v2": {
    "big_five": { ... },
    "linguistic_markers": { ... },
    "cognitive_patterns": { ... },
    "cultural_dimensions": { ... },
    "temporal_evolution": { ... }
  }
}
```

---

## Dimensiones de personalidad v2

### Big Five (OCEAN)

Framework psicológico estándar:

| Campo | Tipo | Rango | Descripción |
|-------|------|-------|-------------|
| openness | number | 0.0-1.0 | Apertura a la experiencia |
| conscientiousness | number | 0.0-1.0 | Organización, fiabilidad |
| extraversion | number | 0.0-1.0 | Sociabilidad, asertividad |
| agreeableness | number | 0.0-1.0 | Cooperación, compasión |
| neuroticism | number | 0.0-1.0 | Estabilidad emocional |

### Marcadores lingüísticos

Patrones estadísticos del lenguaje:

| Campo | Tipo | Rango | Descripción |
|-------|------|-------|-------------|
| first_person_singular | number | 0.0-1.0 | Frecuencia de "yo", "mí", "mi" |
| first_person_plural | number | 0.0-1.0 | Frecuencia de "nosotros", "nos", "nuestro" |
| second_person | number | 0.0-1.0 | Frecuencia de "tú", "tu" |
| third_person | number | 0.0-1.0 | Frecuencia de "él", "ella", "ellos" |
| impersonal_pronouns | number | 0.0-1.0 | Frecuencia de "uno", "la gente", "eso" |
| articles | number | 0.0-1.0 | Frecuencia de "un", "una", "el", "la" |
| prepositions | number | 0.0-1.0 | Frecuencia de "en", "sobre", "a" |
| conjunctions | number | 0.0-1.0 | Frecuencia de "y", "pero", "o" |

### Patrones cognitivos

Patrones de pensamiento y razonamiento:

| Campo | Tipo | Valores | Descripción |
|-------|------|--------|-------------|
| analytical_thinking | number | 0.0-1.0 | Razonamiento lógico y sistemático |
| concrete_thinking | number | 0.0-1.0 | Enfoque práctico y específico |
| abstract_thinking | number | 0.0-1.0 | Enfoque conceptual y teórico |
| narrative_structure | string | linear, circular, examples | Estilo narrativo |
| reasoning_style | string | evidence_based, intuitive, emotional | Base de las decisiones |

### Dimensiones culturales

Comunicación específica por cultura:

| Campo | Tipo | Valores | Descripción |
|-------|------|--------|-------------|
| target_culture | string | en, jp, de, fr, etc. | Código de cultura principal |
| formality_level | string | casual, neutral, formal, high | Registro de formalidad |
| context_style | string | low, high | Directo frente a indirecto |
| individualism | number | 0.0-1.0 | Enfoque individual frente a colectivo |

### Evolución temporal

Personalidad a lo largo del tiempo:

```json
{
  "temporal_evolution": {
    "2024-Q1": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-Q2": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-Q1": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## Especificación del adaptador universal

### Interfaz del adaptador

```typescript
interface UniversalAdapter {
  register(): Promise<void>
  fetchContent(user: string): Promise<UniversalContent[]>
  normalizeContent(raw: any): UniversalNormalizedContent
}
```

### Formato intermedio

Todos los adaptadores emiten el formato intermedio de Idiomark:

```json
{
  "platform": "platform_name",
  "user": "username_or_id",
  "content": [
    {
      "id": "content_id",
      "text": "Content text",
      "timestamp": "2026-02-13T00:00:00Z",
      "metadata": { ... }
    }
  ]
}
```

### Métricas de calidad

| Métrica | Umbral | Descripción |
|--------|-----------|-------------|
| extraction_rate | > 90% | Contenido obtenido con éxito |
| parsing_accuracy | > 95% | Parseado correctamente |
| privacy_compliance | 100% | Solo datos públicos |

---

## Compatibilidad hacia atrás

Los archivos v2.0 DEBEN ser compatibles con v1.0:

| Requisito | Especificación |
|------------|---------------|
| Campos v1 | Todos los campos v1.0 requeridos |
| Campos v2 | Opcionales, solo extensiones |
| Validación | Debe pasar la validación del esquema v1.0 |
| Migración | Los lectores v1.0 ignoran los campos v2.0 |

---

## Migración de versiones

### Script de migración v1.0 → v2.0

```javascript
function migrateToV2(v1File) {
  return {
    idiomark: "2.0.0",
    id: v1File.id,
    created: v1File.created,
    updated: new Date().toISOString(),
    metadata: v1File.metadata,
    personality: v1File.personality,
    personality_v2: {
      big_five: extractBigFive(v1File),
      linguistc_markers: extractLinguisticMarkers(v1File),
      cognitive_patterns: extractCognitivePatterns(v1File),
      cultural_dimensions: extractCulturalDimensions(v1File),
      temporal_evolution: initializeTemporalTracking()
    }
  };
}
```

---

## Reglas de validación

### Campos v1 obligatorios

Todos los archivos v2.0 DEBEN contener campos v1.0 válidos:
- La cadena de versión `idiomark`
- El identificador único `id`
- La marca de tiempo ISO 8601 `created`
- El objeto `personality.voice` con al menos `tone.primary`

### Campos v2 opcionales

Las dimensiones v2.0 son OPCIONALES:
- `personality_v2.big_five`
- `personality_v2.linguistic_markers`
- `personality_v2.cognitive_patterns`
- `personality_v2.cultural_dimensions`
- `personality_v2.temporal_evolution`

### Marcado de campos experimentales

Las dimensiones v2.0 sin confianza suficiente deben marcarse:

```json
{
  "personality_v2": {
    "big_five": {
      "_experimental": true,
      "_confidence": 0.42
    }
  }
}
```

---

**Copyright © 2026 Idiomark Contributors**

**Licencia**: MIT
