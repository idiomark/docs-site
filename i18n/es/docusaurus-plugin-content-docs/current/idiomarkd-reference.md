# IdiomarkD - Idiomark para Desarrolladores

IdiomarkD (Idiomark para Desarrolladores) es un PEP (Propuesta de Mejora de Idiomark) para analizar patrones de comportamiento de desarrolladores a partir de muestras de código.

## ¿Qué es IdiomarkD?

IdiomarkD captura cómo escriben código los desarrolladores, no solo qué escriben. Analiza:

| Dimensión | Analiza | Ejemplo de detección |
|-----------|----------|-------------------|
| **Estilo cognitivo** | Patrones de bucles, comentarios, iteraciones | Bucles `for` vs `.map()`, frecuencia de TODO/FIXME |
| **Estructura del código** | Longitud de funciones, profundidad de anidamiento, organización | Anidamiento de 3 capas = alta tolerancia a la complejidad |
| **Nombres** | Convenciones de variables, abreviaturas | `camelCase` vs `UPPER_SNAKE` |
| **Manejo de errores** | Patrones try/catch, logging | Degradación elegante vs fail-fast |
| **Pruebas** | Ratio tests/código, estrategia de mocks | Fanático de TDD vs exploratorio |
| **Revisión de código** | Comentarios, estilo de documentación | Colaborativo vs directo |

## Arquitectura {#architecture}

IdiomarkD funciona como un servidor de API independiente para aislarlo:

```
Main API (3000)    → Social media personality extraction
Idiomark-Fun API (3002) → Social media personality roasts
IdiomarkD API (4000)    → Developer code analysis ← YOU ARE HERE
```

## Inicio rápido

### Opción 1: Playground web

Visita [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

### Opción 2: API directa

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a: number, b: number) {\n  return a + b\n}",
        "language": "typescript"
      }
    ]
  }'
```

### Opción 3: Programática

```typescript
import { analyzeDeveloperBehavior, type CodeSample } from '@idiomark/core/analyzer-dev'

const samples: CodeSample[] = [
  {
    filePath: 'src/utils.ts',
    content: '...',
    language: 'typescript'
  }
]

const result = await analyzeDeveloperBehavior(samples)
console.log(result.behavioral.cognitive_style.problem_solving)
```

## Referencia de la API

### POST /api/v1/analyze

Analiza muestras de código en busca de patrones de comportamiento.

**Petición:**

```json
{
  "code_samples": [
    {
      "filePath": "src/components/Button.tsx",
      "content": "export function Button() { ... }",
      "language": "typescript"
    }
  ]
}
```

**Respuesta:**

```json
{
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "function_length_preference": "short",
      "nesting_tolerance": "moderate",
      "organization_style": "co-located"
    },
    "naming": {
      "variable_style": "camelCase",
      "function_style": "camelCase",
      "constant_style": "UPPER_SNAKE"
    },
    "error_handling": {
      "approach": "graceful_degradation",
      "logging_style": "warn",
      "recovery_pattern": "try_catch"
    },
    "testing": {
      "strategy": "pragmatic",
      "coverage_preference": "moderate",
      "mock_usage": "external_only"
    },
    "code_review": {
      "comment_frequency": "selective",
      "documentation_style": "brief",
      "collaboration_style": "collaborative"
    }
  },
  "confidence": {
    "overall": 0.85,
    "cognitive_style": 0.9,
    "code_structure": 0.8,
    "naming": 0.95,
    "error_handling": 0.7,
    "testing": 0.75,
    "code_review": 0.6
  },
  "sampleCount": 42,
  "meta": {
    "processedAt": "2026-02-15T12:00:00Z",
    "processingTimeMs": 150,
    "apiVersion": "1.0.0"
  }
}
```

## Dimensiones de comportamiento

### Estilo cognitivo

Cómo abordan los desarrolladores los problemas:

| Valor | Descripción |
|-------|-------------|
| `iterative_refinement` | Construye incrementalmente con bucles y refinamiento |
| `divide_conquer` | Divide los problemas en módulos pequeños y aislados |
| `mvp_first` | Pone primero la funcionalidad básica en marcha |
| `spike_first` | Prototipos experimentales antes de la implementación |

### Estructura del código

Cómo organizan el código los desarrolladores:

| Campo | Valores |
|-------|--------|
| `function_length_preference` | `short` (&lt;10 líneas), `medium` (10-30), `long` (&gt;30) |
| `nesting_tolerance` | `minimal` (1-2), `moderate` (3-4), `high` (5+) |
| `organization_style` | `co-located`, `domain_driven`, `layered` |

### Convenciones de nombres

Patrones de nombres de variables y funciones:

| Convención | Ejemplo |
|------------|---------|
| `camelCase` | `userName`, `getUserById` |
| `PascalCase` | `UserName`, `GetUserById` |
| `UPPER_SNAKE` | `USER_NAME`, `MAX_RETRIES` |
| `kebab-case` | `user-name` (archivos) |

### Manejo de errores

Enfoque ante errores y fallos:

| Enfoque | Descripción |
|----------|-------------|
| `graceful_degradation` | Try-catch con alternativas, continúa la ejecución |
| `fail_fast` | Lanza inmediatamente ante entradas inválidas |
| `defensive` | Validación extensa, comprobaciones de null |

### Estrategia de pruebas

| Estrategia | Descripción |
|----------|-------------|
| `tdd_zealot` | Primero tests, objetivo de 100% de cobertura |
| `pragmatic` | Tests para rutas críticas, 70% de cobertura |
| `exploratory` | Pruebas manuales, tests automatizados mínimos |

### Estilo de revisión de código

| Estilo | Descripción |
|-------|-------------|
| `collaborative` | Sugerencias, explicaciones, enseñanza |
| `direct` | Retroalimentación concisa, centrada en los problemas |
| `mentoring` | Explicaciones detalladas, ejemplos de código |

## Puntuaciones de confianza

Todo análisis incluye puntuaciones de confianza (0.0-1.0):

| Puntuación | Interpretación |
|-------|----------------|
| 0.9-1.0 | Muy confiada - patrones claros, evidencia abundante |
| 0.7-0.8 | Confiada - patrones fuertes, buena evidencia |
| 0.5-0.6 | Moderada - algunos patrones, evidencia limitada |
| 0.3-0.4 | Baja - patrones débiles, evidencia mínima |
| 0.0-0.2 | Muy baja - sin patrones claros, datos insuficientes |

## Límites

| Límite | Valor |
|-------|-------|
| Máximo de muestras por petición | 100 |
| Tamaño máximo de muestra | 100KB |
| Límite de peticiones | 100 peticiones/minuto/IP |

## Ejecutar el servidor

```bash
# Desde la raíz del repositorio
cd packages/idiomarkd-api
pnpm install
pnpm dev

# El servidor corre en http://localhost:4000
```

## v1 vs v2

| Versión | Qué | Estado |
|---------|------|--------|
| **v1** | Análisis estático de código (actual) | ✅ Implementado |
| **v2** | Patrones de historial/evolución de Git | 📋 Planificado |

IdiomarkD v2 analizará:
- Patrones de commits (iterativo vs big-bang)
- Análisis de churn (archivos cambiados por commit)
- Estilo de colaboración en PRs/issues
- Tiempo de resolución de fixes

## Relacionados

- [Documentación de IdiomarkD](/idiomarkd) - Referencia completa de IdiomarkD
- [Paquete Core](https://github.com/idiomark/idiomarkengine/tree/main/packages/core)
- [Playground web](http://localhost:3000/playground/idiomarkd)
