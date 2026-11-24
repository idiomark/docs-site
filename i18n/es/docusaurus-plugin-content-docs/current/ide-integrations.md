---
title: Integraciones con IDEs | Idiomark
description: Integra perfiles de desarrollador de Idiomark con GitHub Copilot y Cursor AI para generar código personalizado que coincida con tu estilo.
keywords: [idiomark, ide, copilot, cursor, github copilot, cursor ai, developer profile, code generation, idiomarkd]
sidebar_position: 15
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Integraciones con IDEs

Idiomark ofrece integraciones con los IDEs más populares potenciados por IA para ayudarte a generar código que coincida con tu estilo de desarrollador único. Usando perfiles de IdiomarkD (Idiomark para Desarrolladores), puedes personalizar los asistentes de código de IA para que sigan tus convenciones, preferencias y patrones.

## Resumen {#overview}

Los perfiles de IdiomarkD capturan tus patrones de comportamiento al programar:

| Dimensión | Qué captura | Impacto en la IA |
|-----------|------------------|--------------|
| **Estilo cognitivo** | Enfoque de resolución de problemas, estilo de aprendizaje | Cómo la IA explica las soluciones |
| **Estructura del código** | Longitud de funciones, tolerancia a la complejidad, organización | Sugerencias de estructura de código |
| **Convenciones de nombres** | Nombres de variables, tipos, constantes | Nombres de variables en las sugerencias |
| **Manejo de errores** | Fail-fast vs elegante, nivel de logging | Patrones de error en el código |
| **Pruebas** | Umbral de cobertura, estrategia de mocks | Estilo de generación de tests |
| **Revisión de código** | Áreas de foco, detalles minuciosos | Estilo de los comentarios de revisión |

:::info ¿Qué es IdiomarkD?
IdiomarkD (Idiomark para Desarrolladores) es una extensión del protocolo Idiomark diseñada específicamente para perfiles de comportamiento de desarrolladores. Usa `profile_type: "developer"` para distinguirse de los perfiles de personalidad generales. Consulta la [Documentación de IdiomarkD](/idiomarkd) para más detalles.
:::

---

## Elige tu IDE

<Tabs>
  <TabItem value="copilot" label="GitHub Copilot" default>

## Integración con GitHub Copilot

El paquete `@idiomark/copilot-integration` proporciona integración con GitHub Copilot en VS Code.

### Instalación

```bash
# Desde el monorepo
cd packages/copilot-integration
npm install
npm run build
```

### Configuración

#### 1. Crea un perfil IdiomarkD

Primero, crea tu perfil de desarrollador usando la CLI de Idiomark:

```bash
# Analiza tu codebase para generar un perfil IdiomarkD
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. Configura el entorno

```bash
# Establece la ruta del perfil
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json
```

#### 3. Ajustes de VS Code

Añade a tu `.vscode/settings.json`:

```json
{
  "github.copilot.inlineSuggest.count": 5,
  "github.copilot.enable": {
    "*": true
  }
}
```

### Uso programático

```typescript
import { createCopilotIntegration, COPILOT_LIMITATIONS } from '@idiomark/copilot-integration'

// Inicializar la integración
const integration = createCopilotIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true
})

const result = await integration.init()

if (!result.success) {
  console.error('Failed to initialize:', result.error)
}

// Obtener el perfil activo
const profile = integration.getActiveProfile()
console.log('Profile loaded:', profile?.metadata?.identity?.name)

// Consultar las limitaciones
console.log('Known limitations:', COPILOT_LIMITATIONS)
```

### Estructura del perfil para Copilot

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Developer Name"
    }
  },
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.7,
      "max_function_length": 25,
      "complexity_tolerance": "moderate",
      "file_organization": "co-located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE"
      }
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "on_error_only",
      "logging_level": "warn"
    },
    "testing": {
      "temperament": "pragmatic_not_zealot",
      "coverage_threshold": 0.7,
      "test_external_dependencies": true,
      "mock_strategy": "external_only"
    }
  }
}
```

### Limitaciones

:::warning Limitaciones importantes
La API pública de GitHub Copilot tiene limitaciones significativas para integraciones personalizadas:

1. **Sin system prompts**: La API de Copilot Chat no soporta system prompts personalizados
2. **Solo configuración**: Solo puede inyectar vía la configuración del workspace de VS Code
3. **Sin contexto en tiempo de ejecución**: No puede modificar el contexto de Copilot tras la inicialización
4. **Límite de tokens**: La inyección del perfil consume tokens de sugerencia
:::

### Alternativas

Dado que la API de Copilot está limitada, usa estos enfoques alternativos:

#### Comentarios de configuración

Añade comentarios especiales a tu código para que Copilot los reconozca:

```typescript
// @idiomarkd-config
// Developer: Senior Full Stack Developer
// Problem Solving: iterative_refinement
// Learning: experimental
// Functional: 0.7
// Naming: camelCase
```

#### Snippets personalizados

Genera snippets de VS Code que coincidan con tu estilo:

```json
// .vscode/snippets.code-snippets
{
  "Error Handler": {
    "prefix": "eh",
    "body": [
      "try {",
      "  $1",
      "} catch (error) {",
      "  console.warn('[${2:module}]', error)",
      "  $3",
      "}"
    ],
    "description": "Error handler with graceful degradation"
  }
}
```

  </TabItem>
  <TabItem value="cursor" label="Cursor AI">

## Integración con Cursor AI

El paquete `@idiomark/cursor-integration` proporciona integración con el editor Cursor AI.

### Instalación

```bash
# Desde el monorepo
cd packages/cursor-integration
npm install
npm run build
```

### Configuración

#### 1. Crea un perfil IdiomarkD

```bash
# Analiza tu codebase para generar un perfil IdiomarkD
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. Establece la variable de entorno

```bash
# Establece la ruta del perfil
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json

# Lanza Cursor
cursor .
```

### Uso programático

```typescript
import {
  initCursorIntegration,
  createCursorIntegration
} from '@idiomark/cursor-integration'

// Inicializar con perfil basado en variables de entorno
const result = await initCursorIntegration()

if (result.success) {
  console.log('IdiomarkD loaded successfully')

  // Obtener la instancia de la integración
  const integration = createCursorIntegration()

  // Obtener el perfil activo
  const profile = integration.getActiveProfile()
  console.log('Profile loaded:', profile?.metadata?.identity?.name)

  // Generar la inyección de prompt para Cursor
  const prompt = integration.getPromptInjection()
  console.log('Prompt injection:', prompt)
}
```

### Formato de la inyección de prompt

La integración genera un system prompt que incluye:

```markdown
## Developer Profile
**Name:** Senior Full Stack Developer
**Version:** 1.1.0

## Behavioral Preferences

### Cognitive Style
- **Problem Solving:** iterative_refinement
- **Learning Style:** experimental
- **Documentation:** code_first_comments_selective

### Code Structure
- **Functional Preference:** 0.7
- **Max Function Length:** 25
- **Complexity:** moderate
- **Organization:** co-located

### Naming Conventions
- **Philosophy:** descriptive_over_brief
- **Variables:** camelCase
- **Types:** PascalCase
- **Constants:** UPPER_SNAKE

### Error Handling
- **Philosophy:** graceful_degradation
- **Fail Fast:** No
- **Error Context:** on_error_only
- **Logging:** warn

### Testing
- **Temperament:** pragmatic_not_zealot
- **Coverage Target:** 0.7
- **Test External:** Yes
- **Mock Strategy:** external_only
```

### Con capa de personalidad de IA

Opcionalmente, añade una capa de personalidad de IA para más control:

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "behavioral": { ... },
  "ai_personality": {
    "voice": {
      "tone": {
        "primary": "professional_friendly",
        "certainty": 0.8
      },
      "formality": "semi_formal",
      "humor": "subtle"
    },
    "code_generation": {
      "prefer_patterns_over_raw_code": true,
      "include_explanations": "on_request",
      "comment_style": "minimal_but_meaningful"
    },
    "interaction": {
      "question_response_style": "direct_with_context",
      "error_communication": "suggestive_not_prescriptive",
      "suggestion_openness": "offers_alternatives"
    }
  }
}
```

### Archivo de reglas de Cursor

Crea un archivo `.cursorrules` en la raíz de tu proyecto que referencie tu perfil:

```
# IdiomarkD Integration

This project uses Idiomark for Developers for code generation consistency.

## Developer Profile

- **Problem Solving**: Iterative refinement - prefer incremental improvements
- **Code Structure**: Functional preference (0.7), max 25 lines per function
- **Naming**: Descriptive over brief, camelCase variables, PascalCase types
- **Error Handling**: Graceful degradation, warn-level logging
- **Testing**: Pragmatic (70% coverage), mock external dependencies only

## Code Review Focus Areas

- Architecture and maintainability
- Error handling patterns
- Asynchronous code patterns
```

  </TabItem>
</Tabs>

---

## Patrones generales de integración

### Patrón de carga de perfiles

Ambas integraciones siguen un patrón similar para cargar perfiles:

```typescript
interface IntegrationOptions {
  /** Ruta al archivo de perfil IdiomarkD */
  profilePath?: string
  /** Activar logging de depuración */
  debug?: boolean
}

interface IntegrationResult {
  success: boolean
  profile?: DevBehavior
  error?: string
}
```

### Detección de entorno

Ambas integraciones detectan su entorno correspondiente:

```typescript
// Detección del entorno de Copilot
const isCopilot = typeof window !== 'undefined' && (
  'vscode' in (window as any).constructor.name ||
  'github.github' in (window as any).document.URL
)

// Detección del entorno de Cursor
const isCursor = !!process.env.CURSOR_VERSION ||
  (typeof window !== 'undefined' &&
   'cursor' in (window as any).navigator.userAgent.toLowerCase())
```

### Validación de perfiles

Todos los perfiles se validan antes de usarse:

```typescript
// Campos requeridos para los perfiles IdiomarkD
const requiredFields = {
  idiomark: 'string',           // Cadena de versión
  profile_type: 'developer', // Debe ser "developer"
  behavioral: {
    cognitive_style: 'object',
    code_structure: 'object',
    naming: 'object',
    error_handling: 'object',
    testing: 'object'
  }
}
```

---

## Crear un perfil IdiomarkD

### A partir de código existente

```bash
# Analiza tu codebase local
npx @idiomark/core analyze-code ./src --format=idiomarkd > profile.idiomarkd.json

# Analiza archivos específicos
npx @idiomark/core analyze-code ./src/components/*.tsx --format=idiomarkd

# Analiza con límite de tamaño de muestra
npx @idiomark/core analyze-code ./src --samples=50 --format=idiomarkd
```

### Creación manual

Crea un perfil manualmente según tus preferencias:

```typescript
const profile = {
  idiomark: "1.1.0",
  profile_type: "developer",
  metadata: {
    identity: {
      name: "Your Name"
    }
  },
  behavioral: {
    cognitive_style: {
      problem_solving: "iterative_refinement", // o: decomposition, pattern_matching
      learning_style: "experimental", // o: documentation_first, tutorial_based
      documentation_preference: "code_first_comments_selective" // o: comments_first, minimal
    },
    code_structure: {
      functional_preference: 0.7, // escala 0-1
      max_function_length: 25,
      complexity_tolerance: "moderate", // low, moderate, high
      file_organization: "co-located" // o: feature_based, layer_based
    },
    naming: {
      philosophy: "descriptive_over_brief", // o: concise_practical
      conventions: {
        variables: "camelCase",
        types: "PascalCase",
        constants: "UPPER_SNAKE",
        files: "kebab-case"
      }
    },
    error_handling: {
      philosophy: "graceful_degradation", // o: fail_fast, defensive
      fail_fast: false,
      error_context: "on_error_only", // o: always_include_trace
      logging_level: "warn" // debug, info, warn, error
    },
    testing: {
      temperament: "pragmatic_not_zealot", // o: tdd_advocate, coverage_maximalist
      coverage_threshold: 0.7,
      test_external_dependencies: true,
      mock_strategy: "external_only" // o: none, all, mixed
    }
  }
}
```

---

## Resolución de problemas {#troubleshooting}

### Problemas comunes

<Tabs>
  <TabItem value="copilot-issues" label="Copilot">

#### "Copilot environment not detected"

Asegúrate de estar ejecutando dentro de VS Code con la extensión de Copilot instalada y activada.

**Solución:**
```bash
# Verifica que VS Code está en ejecución
code --version

# Comprueba que la extensión de Copilot está instalada
code --list-extensions | grep copilot
```

#### "Failed to load profile"

El archivo de perfil puede ser inválido o le faltan campos requeridos.

**Solución:**
```bash
# Valida el perfil
idiomark validate profile.idiomarkd.json --strict

# Comprueba que el archivo existe
ls -la $IdiomarkD_PROFILE
```

#### "No runtime context modification"

Esta es una limitación conocida de la API de Copilot.

**Solución:** Usa comentarios de configuración o snippets personalizados como alternativa.

  </TabItem>
  <TabItem value="cursor-issues" label="Cursor">

#### "Not running in Cursor environment"

Asegúrate de que Cursor está correctamente instalado y de que estás lanzando desde Cursor.

**Solución:**
```bash
# Verifica que Cursor está instalado
which cursor

# Lanza desde Cursor
cursor /path/to/project
```

#### "Profile not loading from environment"

Puede que la variable de entorno no esté establecida.

**Solución:**
```bash
# Verifica la variable de entorno
echo $IdiomarkD_PROFILE

# Establécela correctamente
export IdiomarkD_PROFILE=/absolute/path/to/profile.idiomarkd.json
```

#### "Prompt injection not working"

Comprueba que la integración está correctamente inicializada.

**Solución:**
```typescript
const integration = createCursorIntegration({
  profilePath: '/absolute/path/to/profile.idiomarkd.json',
  debug: true
})

const result = await integration.init()
console.log('Init result:', result)
```

  </TabItem>
</Tabs>

### Modo de depuración

Activa el modo de depuración para logging detallado:

```typescript
const integration = createIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true // Activar logging de depuración
})
```

### Errores de validación de perfiles

| Error | Causa | Solución |
|-------|-------|----------|
| `Invalid IdiomarkD file: must have profile_type "developer"` | Tipo de perfil incorrecto | Añade `"profile_type": "developer"` |
| `Invalid IdiomarkD file: missing behavioral layer` | Campo requerido ausente | Añade el objeto `behavioral` |
| `Failed to load profile: ENOENT` | Archivo no encontrado | Revisa la ruta del archivo |
| `Failed to load profile: Unexpected token` | JSON inválido | Valida la sintaxis del JSON |

---

## Referencia de la API

### Integración con Copilot

```typescript
import {
  createCopilotIntegration,
  COPILOT_LIMITATIONS,
  COPILOT_WORKAROUNDS
} from '@idiomark/copilot-integration'

// Tipos
interface CopilotIntegrationOptions {
  profilePath?: string
  debug?: boolean
}

interface CopilotIntegrationResult {
  success: boolean
  profile?: DevBehavior
  method: 'config' | 'comment' | 'environment'
  error?: string
}

// Métodos
const integration = createCopilotIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.isActive()
integration.dispose()
```

### Integración con Cursor

```typescript
import {
  createCursorIntegration,
  initCursorIntegration
} from '@idiomark/cursor-integration'

// Tipos
interface CursorIntegrationOptions {
  profilePath?: string
  debug?: boolean
  maxTokens?: number
}

interface CursorIntegrationResult {
  success: boolean
  profile?: DevBehavior
  promptInjection?: string
  error?: string
}

// Métodos
const integration = createCursorIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.getPromptInjection()
integration.isActive()
integration.dispose()

// Función auxiliar
const result = await initCursorIntegration()
```

---

## Ver también

- [Documentación de IdiomarkD](/idiomarkd) - Referencia completa de Idiomark para Desarrolladores
- [Guía del SDK](sdk.md) - Uso programático de Idiomark
- [Referencia de la CLI](cli.md) - Herramientas de línea de comandos
- [Especificación del formato](format.md) - Detalles del formato de archivo Idiomark
- [Extensión de navegador](browser-extension.md) - Integración con ChatGPT y Claude
