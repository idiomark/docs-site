# Guía de inicio de IdiomarkD

Guía de inicio rápido para usar IdiomarkD (Idiomark para Desarrolladores) con el fin de capturar y aplicar perfiles de comportamiento de desarrolladores.

## ¿Qué es IdiomarkD?

IdiomarkD extiende Idiomark específicamente para desarrolladores. Captura:

- **Capa de comportamiento**: Cómo abordas los problemas, estructuras el código, nombras las cosas, manejas errores, haces pruebas y revisas código
- **Capa de personalidad de IA**: Cómo las herramientas de IA deben representarte y generar código para ti
- **Capa ambiental** (opcional): Preferencias del editor como tema y tamaño de fuente

## ¿Por qué IdiomarkD?

El código generado por IA a menudo no "se siente tuyo" porque:

1. **Estilo inconsistente**: Nomenclatura mixta, patrones de comentarios diferentes
2. **Enfoque equivocado**: Funcional cuando prefieres imperativo, iterativo cuando prefieres recursivo
3. **Contexto faltante**: La IA no conoce tu filosofía de manejo de errores
4. **Comentarios genéricos**: Explicaciones cuando prefieres breves, verbosos cuando prefieres detallados

IdiomarkD resuelve esto proporcionando **perfiles de comportamiento legibles por máquina** que las herramientas de IA pueden consumir.

## Inicio rápido

### Opción 1: Playground web (la más fácil)

1. Inicia el servidor de la API de IdiomarkD:
   ```bash
   cd packages/idiomarkd-api
   pnpm dev
   ```

2. Visita [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

3. Pega muestras de código y haz clic en "Analyze"

### Opción 2: API HTTP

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

### Opción 3: Crear un perfil IdiomarkD

**Opción A: Creación manual**

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "id": "my-developer-profile",
  "metadata": {
    "identity": {
      "name": "Your Name"
    },
    "created": "2026-02-13T00:00:00Z",
    "updated": "2026-02-13T00:00:00Z",
    "sources": ["manual"]
  },
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.8,
      "max_function_length": 30,
      "complexity_tolerance": "moderate",
      "file_organization": "co-located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
      }
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "on_error_only",
      "logging_level": "warn"
    },
    "testing": {
      "temperament": "pragmatic_not_zealous",
      "coverage_threshold": 0.7,
      "test_external_dependencies": true,
      "mock_strategy": "external_only"
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["architecture", "maintainability", "security"],
      "nit_picks": ["inconsistency", "no_tests", "silent_failures"]
    }
  },
  "ai_personality": {
    "voice": {
      "tone": {
        "primary": "professional_but_casual",
        "certainty": "confident_with_edges"
      },
      "formality": 0.6,
      "humor": 0.3,
      "enthusiasm": 0.7,
      "directness": 0.5
    },
    "code_generation": {
      "prefer_patterns_over_raw_code": true,
      "include_explanations": "selective",
      "comment_style": "why_not_what",
      "docstring_preference": "jsdoc"
    },
    "interaction": {
      "question_response_style": "direct_with_options",
      "error_communication": "explain_then_fix",
      "suggestion_openness": "high_but_skeptical"
    }
  }
}
```

**Opción B: Extraer de tu código**

```bash
# Using the CLI
idiomark extract:developer --github -u <your-username> -t <your-token> --output my-profile.idiomarkd.json
```

### 2. Valida tu perfil

```bash
idiomark validate my-profile.idiomarkd.json
```

### 3. Usa tu perfil

**Extensión de VS Code** (ver [Extensión de VS Code](/vscode-extension))

1. Abre la paleta de comandos (`Ctrl+Shift+P` o `Cmd+Shift+P`)
2. Selecciona "IdiomarkD: Load Profile"
3. Selecciona tu archivo `my-profile.idiomarkd.json`
4. El perfil se carga y la barra de estado se actualiza

**Integración con Cursor** (ver [Integración con Cursor](/ide-integrations))

```bash
export IdiomarkD_PROFILE=/path/to/my-profile.idiomarkd.json
cursor .
```

## Entendiendo tu perfil

### Estilo cognitivo

| Valor | Descripción | Ejemplo |
|-------|-------------|---------|
| `iterative_refinement` | Construye soluciones incrementalmente con bucles | Mejora el código gradualmente con pruebas |
| `divide_conquer` | Divide los problemas en módulos pequeños | Separación limpia de responsabilidades |
| `mvp_first` | Logra primero la funcionalidad básica | Prototipado rápido antes de refinar |
| `spike_first` | Prototipos experimentales antes de implementar | Exploración de prueba de concepto |

### Estructura del código

| Campo | Rango | Descripción |
|-------|-------|-------------|
| `functional_preference` | 0.0-1.0 | Más alto = más funcional (map/filter/reduce) |
| `max_function_length` | Cualquiera | Longitud promedio de las funciones en líneas |
| `complexity_tolerance` | `minimal`, `moderate`, `high` | Tolerancia a la profundidad de anidamiento |
| `file_organization` | `co-located`, `domain_driven`, `layered` | Cómo se organizan los archivos de código |

### Manejo de errores

| Filosofía | Descripción |
|----------|-------------|
| `graceful_degradation` | Try-catch con devolución de errores | Degrada con elegancia y continúa la ejecución |
| `fail_fast` | Lanza errores inmediatamente | Valida las entradas y falla pronto |
| `defensive` | Validación extensiva | Comprobaciones de nulos, copias defensivas |

## Dimensiones de comportamiento

### 1. Estilo cognitivo
- **Resolución de problemas**: ¿Cómo abordas los problemas complejos?
- **Estilo de aprendizaje**: ¿Cómo aprendes nuevas tecnologías?
- **Documentación**: ¿Primero el código o primero los comentarios?

### 2. Estructura del código
- **Preferencia funcional**: Imperativo vs. funcional
- **Longitud de funciones**: Líneas promedio por función
- **Complejidad**: Tolerancia al anidamiento mínima, moderada o alta
- **Organización**: Co-ubicada, dirigida por dominio o en capas

### 3. Nomenclatura
- **Filosofía**: ¿Descriptiva o eficiente?
- **Variables**: ¿camelCase, PascalCase, UPPER_SNAKE?
- **Tipos**: Convención de nomenclatura de tipos
- **Constantes**: Convención de nomenclatura de constantes

### 4. Manejo de errores
- **Filosofía**: Enfoque ante los errores
- **Fail Fast**: ¿Lanzar inmediatamente o validar primero?
- **Contexto del error**: ¿Stack traces o solo en caso de error?
- **Logging**: ¿Silencioso, fatal, error, warn, info, debug?

### 5. Pruebas
- **Temperamento**: ¿Pragmático, fanático del TDD o exploratorio?
- **Cobertura**: Umbral de cobertura objetivo (0.0-1.0)
- **Externas**: ¿Probar contra APIs reales o simular todo?
- **Mocks**: ¿Solo externos, mixto o mínimos?

### 6. Revisión de código
- **Estilo**: ¿Colaborativo, directo o de mentoría?
- **Áreas de enfoque**: ¿Qué importa más en las revisiones?
- **Nit Picks**: Problemas comunes que desencadenan comentarios

## Capa de personalidad de IA

### Voz
- **Tono**: Profesional, casual, técnico, amigable
- **Certeza**: Confiado con matices, muy seguro o incierto
- **Formalidad**: De 0.0 (casual) a 1.0 (formal)
- **Humor**: De 0.0 a 1.0
- **Entusiasmo**: De 0.0 a 1.0
- **Franqueza**: De 0.0 a 1.0

### Generación de código
- **Preferir patrones**: ¿Usar librerías o código en bruto?
- **Incluir explicaciones**: ¿Siempre, selectivamente o nunca?
- **Estilo de comentarios**: ¿Centrado en el porqué, solo el qué, o cómo y por qué?
- **Docstrings**: ¿JSDoc, TSDoc o ninguna?

### Interacción
- **Preguntas**: ¿Directas con opciones, socráticas o explicativas?
- **Errores**: ¿Explicar y luego arreglar, solo arreglar o solo reconocer?
- **Sugerencias**: ¿Altas pero escépticas, equilibradas o conservadoras?

## Validación

Un archivo IdiomarkD válido debe tener:

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer"
}
```

Campos requeridos:
- ✅ `metadata` con `identity`
- ✅ `behavioral` con las 6 sub-dimensiones

Campos opcionales:
- ⭕ capa `ai_personality`
- ⭕ capa `environmental`

## Puntuaciones de confianza

Todo análisis incluye puntuaciones de confianza (0.0-1.0):

- **General**: Promedio de todas las dimensiones
- **Por dimensión**: Confianza individual para cada dimensión de comportamiento

**Interpretación de las puntuaciones:**
- **0.9-1.0**: Muy confiado - patrones claros, evidencia abundante
- **0.7-0.8**: Confiado - patrones fuertes, buena evidencia
- **0.5-0.6**: Moderado - algunos patrones, evidencia limitada
- **0.3-0.4**: Confianza baja - patrones débiles, evidencia mínima
- **0.0-0.2**: Confianza muy baja - sin patrones claros, datos insuficientes

## Estructura de archivos

```
your-project/
├── docs/
│   └── idiomarkd/
│       ├── GETTING_STARTED.md (this file)
│       ├── API_REFERENCE.md
│       ├── FIELD_DEFINITIONS.md
│       └── ...
├── packages/
│   ├── core/
│   │   └── src/
│   │       ├── types-dev.ts (type definitions)
│   │       ├── schemas-dev.ts (Zod schemas)
│   │       ├── validator-dev.ts (validation logic)
│   │       ├── analyzer-dev.ts (behavioral analysis)
│   │       └── integration-dev.ts (platform-agnostic API)
│   ├── cli/
│   │   └── src/
│   │       └── commands/
│   │           └── extract-developer.ts (CLI extraction)
│   ├── adapters/
│   │   └── github/
│   │       └── src/
│   │           ├── index.ts (GitHub adapter)
│   │           └── developer-extractor.ts (code sample fetcher)
│   └── vscode-extension/
│       └── src/
│           └── extension.ts (VS Code extension)
```

## Próximos pasos

1. **Crea un perfil** - Usa la extracción o la creación manual
2. **Valida** - Verifica la estructura con la CLI
3. **Integra** - Úsalo en tu editor (VS Code, Cursor, etc.)
4. **Itera** - Refina mientras lo usas

## Solución de problemas

### La extracción falla

**Problema**: "No code samples found"
- **Causa**: Repositorios privados o sin archivos TypeScript/JavaScript
- **Solución**: Añade el scope `repo` al token, verifica que los repos tengan archivos de código

**Problema**: "GitHub authentication failed"
- **Causa**: Token inválido o expirado
- **Solución**: Genera un nuevo token, verifica los permisos

### Errores de validación

**Problema**: "Invalid IdiomarkD file"
- **Causa**: Campos requeridos faltantes, valores de enum incorrectos
- **Solución**: Compara el perfil contra el esquema y corrige los errores

### Problemas de integración

**Problema**: "Profile not applying in Cursor"
- **Causa**: Variable de entorno configurada incorrectamente
- **Solución**: Configura `IdiomarkD_PROFILE` con la ruta completa, reinicia Cursor

**Problema**: "Copilot not recognizing profile"
- **Causa**: API solo de configuración, funciones de Copilot limitadas
- **Solución**: Usa comentarios de código con pistas y snippets personalizados

## Recursos

- [Guía de instalación](/installation) - Instalación completa del protocolo Idiomark
- [Guía de pruebas](TESTING.md) - Cómo probar IdiomarkD
- [Referencia de API](API_REFERENCE.md) - Documentación completa de la API
- Integration Guide - Cómo integrar con herramientas
- Field Definitions - Explicación detallada de los campos

## Soporte

- **GitHub Issues**: https://github.com/idiomark/idiomarkengine/issues
- **Discussions**: https://github.com/orgs/idiomark-community/discussions
