# Formato de archivo Idiomark

Guía completa de la estructura del archivo .idiomark.

## Resumen {#overview}

Un archivo `.idiomark` es un documento JSON que representa un plano de personalidad. Sigue la [Especificación de Idiomark](spec.md).

## Estructura del archivo

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": { ... },
  "personality": { ... },
  "signature": "sha256:..."
}
```

## Campos de nivel superior

| Campo | Tipo | Requerido | Descripción |
|-------|------|----------|-------------|
| `idiomark` | `string` | Sí | Versión del protocolo (semver) |
| `id` | `string` | Sí | Identificador único (debe empezar con `idiomark_`) |
| `created` | `string` | Sí | Marca de tiempo de creación en ISO 8601 |
| `updated` | `string` | Sí | Marca de tiempo de última actualización en ISO 8601 |
| `metadata` | `object` | Sí | Metadatos sobre la entidad y la extracción |
| `personality` | `object` | Sí | Datos de personalidad |
| `signature` | `string` | No | Firma criptográfica para verificación |

## Objeto metadata

```json
{
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2025-11-10T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  }
}
```

### Metadatos de entidad

| Campo | Tipo | Requerido | Descripción |
|-------|------|----------|-------------|
| `name` | `string` | No | Nombre legible por humanos |
| `type` | `string` | Sí | Tipo de entidad |
| `sources` | `array` | Sí | Plataformas de donde se extrajeron los datos |

**Tipos de entidad:**
- `human` - Persona real
- `brand` - Empresa/organización
- `bot` - Cuenta automatizada
- `fictional` - Personaje ficticio

### Metadatos de extracción

| Campo | Tipo | Requerido | Descripción |
|-------|------|----------|-------------|
| `date` | `string` | Sí | Cuándo ocurrió la extracción |
| `sample_size` | `number` | Sí | Número de posts analizados |
| `timeframe.from` | `string` | Sí | Inicio del rango de datos |
| `timeframe.to` | `string` | Sí | Fin del rango de datos |

## Objeto personality

```json
{
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

### Voice

Define cómo se comunica la entidad.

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

| Campo | Tipo | Rango | Descripción |
|-------|------|-------|-------------|
| `tone.primary` | `string` | - | Tono principal de comunicación |
| `tone.secondary` | `string` | - | Tono secundario (opcional) |
| `tone.confidence` | `number` | 0-1 | Confianza en la clasificación del tono |
| `formality` | `number` | 0-1 | 0=casual, 1=formal |
| `humor` | `number` | 0-1 | 0=serio, 1=muy humorístico |
| `sarcasm` | `number` | 0-1 | 0=sincero, 1=muy sarcástico |
| `enthusiasm` | `number` | 0-1 | 0=plano, 1=alta energía |
| `directness` | `number` | 0-1 | 0=eufemístico, 1=directo |

**Opciones de tono:**
- `casual` - Informal, relajado
- `formal` - Profesional, correcto
- `professional` - Apropiado para el trabajo
- `friendly` - Cálido, cercano
- `sarcastic` - Irónico, mordaz
- `dry` - Impasible, literal
- `enthusiastic` - Entusiasmado, energético
- `technical` - Preciso, detallado
- `poetic` - Artístico, expresivo
- `abrupt` - Breve, directo al grano

### Patterns

Patrones estadísticos de la comunicación.

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "paragraph_length": {
      "mean": 2.1,
      "stddev": 1.3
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
    },
    "capitalization": {
      "all_caps_frequency": 0.02,
      "random_caps": false
    }
  }
}
```

| Campo | Tipo | Valores | Descripción |
|-------|------|--------|-------------|
| `emoji_usage.frequency` | `string` | `none|low|medium|high` | Con qué frecuencia se usan emojis |
| `emoji_usage.position` | `string` | `start|end|mixed` | Dónde aparecen los emojis |
| `ellipsis_usage` | `string` | `none|low|medium|high` | Uso de "..." |

### Domains

Áreas de conocimiento y experiencia.

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks", "project_mentions"]
    }
  ]
}
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `name` | `string` | Nombre del dominio/tema |
| `confidence` | `number` | Puntuación de confianza 0-1 |
| `evidence` | `array` | Por qué se detectó este dominio (opcional) |

### Values

Creencias y posturas inferidas.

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

| Campo | Tipo | Valores | Descripción |
|-------|------|--------|-------------|
| `name` | `string` | - | Nombre del valor/creencia |
| `sentiment` | `string` | `positive|negative|neutral` | Postura sobre el valor |
| `confidence` | `number` | 0-1 | Confianza en la clasificación |

### Knowledge

Entidades y conceptos específicos referenciados.

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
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
}
```

## Firma (opcional)

Para la verificación de la integridad del archivo.

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

## Ejemplo de archivo completo

Consulta [`examples/demo.idiomark`](https://github.com/idiomark/idiomarkengine/blob/main/examples/demo.idiomark) para un ejemplo completo.

## Validación

Usa la CLI para validar archivos:

```bash
idiomark validate file.idiomark
idiomark validate file.idiomark --strict
```

O programáticamente:

```typescript
import { IdiomarkValidator } from '@idiomark/core'

const validator = new IdiomarkValidator({ strict: true })
const result = await validator.validate(data)

if (result.valid) {
  console.log('Valid!')
} else {
  console.log('Errors:', result.errors)
}
```

## Buenas prácticas

1. **Solo los campos requeridos** - No añadas campos personalizados sin actualizar el esquema
2. **Validación de rangos** - Todas las puntuaciones 0-1 deben estar dentro del rango
3. **Formato de marcas de tiempo** - Usa siempre ISO 8601
4. **Formato del ID** - Debe empezar con `idiomark_`
5. **Versionado** - Haz coincidir el campo `idiomark` con la versión de la especificación

## Puntos de extensión

Versiones futuras pueden añadir:

- Dimensiones de personalidad personalizadas
- Metadatos específicos por plataforma
- Soporte multilingüe
- Evolución temporal de la personalidad

Consulta [spec.md](spec.md) para la política de versionado.
