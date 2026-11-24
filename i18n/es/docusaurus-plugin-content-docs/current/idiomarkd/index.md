# IdiomarkD - Idiomark para Desarrolladores

IdiomarkD (Idiomark para Desarrolladores) es una **PEP (Propuesta de Mejora de Idiomark)** para analizar patrones de comportamiento de desarrolladores a partir de muestras de código.

## v1: Análisis de comportamiento estático

Analiza patrones de comportamiento de desarrolladores a partir de muestras de código estáticas - no requiere historial de git.

### Qué analiza

| Dimensión | Analiza | Ejemplo |
|-----------|----------|--------|
| **Estilo cognitivo** | Patrones de bucles, comentarios, iteraciones | Bucles `for` vs. `.map()`, frecuencia de TODO/FIXME |
| **Estructura del código** | Longitud de funciones, profundidad de anidamiento, organización | Anidamiento de 3 capas = alta tolerancia a la complejidad |
| **Nomenclatura** | Convenciones de variables, abreviaturas | `camelCase` vs. `UPPER_SNAKE` |
| **Manejo de errores** | Patrones try/catch, logging | Degradación elegante vs. fail-fast |
| **Pruebas** | Ratio de pruebas a código, estrategia de mocks | Fanático del TDD vs. exploratorio |
| **Revisión de código** | Comentarios, estilo de documentación | Colaborativo vs. directo |

---

## Endpoint de la API

### POST /api/v1/analyze

Analiza muestras de código en busca de patrones de comportamiento de desarrolladores.

**URL base:** `http://localhost:4000`

#### Solicitud

```json
{
  "code_samples": [
    {
      "filePath": "src/components/Button.tsx",
      "content": "export function Button() {\n  return <button>Click</button>\n}",
      "language": "typescript"
    },
    {
      "filePath": "src/utils/helpers.ts",
      "content": "export const formatDate = (date: Date) => {...}",
      "language": "typescript"
    }
  ]
}
```

**Límites:**
- Máximo 100 muestras por solicitud
- Máximo 100KB por muestra
- Límite de tasa de 100 solicitudes/minuto

#### Respuesta

```json
{
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimentation",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.65,
      "max_function_length": 18,
      "complexity_tolerance": "moderate",
      "file_organization": "co_located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
      },
      "abbreviations": ["ctx", "fmt", "cfg"],
      "anti_patterns": ["data", "temp", "obj"]
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "always_include_trace",
      "logging_level": "info"
    },
    "testing": {
      "temperament": "pragmatic_not_zealous",
      "coverage_threshold": 0.72,
      "test_external_dependencies": true,
      "mock_strategy": "mixed"
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["asynchronous_patterns", "error_handling", "logging"],
      "nit_picks": ["console_logs", "magic_numbers"]
    }
  },
  "confidence": {
    "overall": 0.82,
    "cognitive_style": 0.85,
    "code_structure": 0.78,
    "naming": 0.88,
    "error_handling": 0.75,
    "testing": 0.80,
    "code_review": 0.76
  },
  "sampleCount": 42,
  "analyzedAt": "2026-02-14T12:00:00.000Z",
  "meta": {
    "processedAt": "2026-02-14T12:00:05.123Z",
    "processingTimeMs": 123,
    "apiVersion": "1.0.0"
  }
}
```

---

## Uso de la CLI

```bash
# Analyze local codebase
npx @idiomark/core analyze-code ./src --format=idiomarkd

# Analyze specific file
npx @idiomark/core analyze-code ./src/components/Button.tsx --format=idiomarkd

# Save to file
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd
```

---

## v2: Patrones de evolución (planificado)

Trabajo futuro - análisis de historial de git y patrones de commits.

**Funcionalidades planificadas:**
- Detección de patrones de commits (iterativo vs. big-bang)
- Análisis de churn (archivos cambiados por commit)
- Estilo de colaboración en PRs/issues
- Tiempo de resolución de arreglos
- Capacidad de respuesta en revisiones de código

Ver: [Trabajo futuro de v2](/idiomarkd/v2-future)

---

## Comprobación de salud

### GET /health

```bash
curl http://localhost:4000/health
```

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-14T12:00:00.000Z"
}
```

---

## Variables de entorno

| Variable | Descripción | Predeterminado |
|----------|-------------|---------|
| `PORT` | Puerto del servidor | 4000 |
| `HOST` | Host del servidor | 0.0.0.0 |
| `GITHUB_TOKEN` | Token de la API de GitHub (uso futuro) | - |
| `RATE_LIMIT_PER_MIN` | Solicitudes por minuto | 100 |
| `LOG_LEVEL` | Verbosidad del logging | info |

---

## Tipos de TypeScript

```typescript
import type { CodeSample, BehavioralAnalysisResult } from '@idiomark/core/types-dev'

const samples: CodeSample[] = [
  {
    filePath: 'src/index.ts',
    content: 'export function main() {}',
    language: 'typescript',
    metadata: {
      commitHash: 'abc123',
      timestamp: '2026-02-14T12:00:00Z',
      author: 'developer'
    }
  }
]

const result: BehavioralAnalysisResult = await analyzeDeveloperBehavior(samples)
```

---

## Arquitectura

IdiomarkD v1 se ejecuta en el **puerto 4000** como un servicio separado:

| Servicio | Puerto | Propósito |
|---------|------|---------|
| **API principal** | 3000 | Idiomark para perfiles de redes sociales |
| **API de IdiomarkD** | 4000 | Análisis de comportamiento estático para desarrolladores |

**¿Por qué separado?**
- IdiomarkD es intensivo en CPU (parseo de código)
- El límite de tasa de la API de GitHub no afecta a la API principal
- Despliegue/rollback independientes
- Puede escalar por separado

---

## Ver también

- [Guía del SDK](../sdk.md) - Uso programático de Idiomark
- [Referencia de la CLI](../cli.md) - Herramientas de línea de comandos
