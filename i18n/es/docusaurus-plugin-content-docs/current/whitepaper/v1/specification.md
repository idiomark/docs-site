# Especificación técnica de Idiomark v1.0

**Actual**: Producción | **Versión**: 1.0.0 | **Estado**: Estable

---

## Formato de archivo

Un archivo `.idiomark` sigue esta estructura:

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

---

## Dimensiones de personalidad

### Voz

Define cómo se comunica una entidad:

| Campo | Tipo | Rango | Descripción |
|-------|------|-------|-------------|
| tone.primary | string | - | Descriptor del tono primario |
| tone.secondary | string | - | Descriptor del tono secundario |
| tone.confidence | number | 0.0-1.0 | Confianza en la clasificación del tono |
| formality | number | 0.0-1.0 | 0.0=casual, 1.0=formal |
| humor | number | 0.0-1.0 | 0.0=serio, 1.0=muy humorístico |
| sarcasm | number | 0.0-1.0 | 0.0=sincero, 1.0=muy sarcástico |
| enthusiasm | number | 0.0-1.0 | 0.0=plano, 1.0=energía alta |
| directness | number | 0.0-1.0 | 0.0=eufemístico, 1.0=directo al grano |

### Patrones

Patrones estadísticos de comunicación:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| sentence_length.mean | number | Longitud media de frase en palabras |
| sentence_length.stddev | number | Desviación estándar respecto a la media |
| emoji_usage.frequency | string | "low", "medium", "high" |
| emoji_usage.top_emojis | array[] | Emojis usados con más frecuencia |
| emoji_usage.position | string | "start", "end", "mixed" |
| punctuation.exclamation_frequency | number | Proporción de exclamaciones por frase |
| punctuation.question_frequency | number | Proporción de preguntas por frase |
| punctuation.ellipsis_usage | string | "low", "medium", "high" |

### Dominios

Áreas de especialización:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| name | string | Nombre del dominio (p. ej., "javascript") |
| confidence | number | Puntuación de confianza 0.0-1.0 |
| evidence | array[] | Tipos de evidencia de soporte |

### Valores

Creencias y posiciones inferidas:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| name | string | Nombre del valor (p. ej., "open_source") |
| sentiment | string | "positive", "negative", "neutral" |
| confidence | number | Puntuación de confianza 0.0-1.0 |

### Conocimiento

Entidades y conceptos específicos:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| frequent_terms | array[] | Términos técnicos más comunes |
| mentions.people | array[] | Personas mencionadas con frecuencia |
| mentions.projects | array[] | Proyectos mencionados con frecuencia |
| mentions.organizations | array[] | Organizaciones mencionadas con frecuencia |
| topics.primary | array[] | Temas de discusión principales |
| topics.secondary | array[] | Temas de discusión secundarios |

---

## Reglas de validación

### Campos obligatorios

Todos los archivos Idiomark DEBEN contener:
- La cadena de versión `idiomark`
- El identificador único `id`
- La marca de tiempo ISO 8601 `created`
- El objeto `personality.voice` con al menos `tone.primary`

### Validación de esquema

```typescript
import { Validator } from '@idiomark/core'

const result = Validator.validate(idiomarkFile)

if (!result.valid) {
  console.error('Validation failed:', result.errors)
}
```

### Umbral mínimo de confianza

Las dimensiones de personalidad con confianza &lt; 0.5 deben excluirse o marcarse como experimentales:

```json
{
  "domains": [
    {
      "name": "rust",
      "confidence": 0.42,
      "_experimental": true
    }
  ]
}
```

---

## Compatibilidad de versiones

| Versión | Cambios |
|---------|---------|
| 1.0.0 | Lanzamiento estable inicial |
| 1.1.0 | Añadido el array `metadata.entity.sources` |
| 1.2.0 | Añadido `personality.knowledge.mentions.organizations` |

---

**Copyright © 2026 Idiomark Contributors**

**Licencia**: MIT
