---
title: Extensión de VS Code | Perfiles de desarrollador de IdiomarkD
description: Carga y aplica perfiles de IdiomarkD (Idiomark para desarrolladores) directamente en Visual Studio Code. Transforma el estilo de código, genera comentarios y aplica personalidad de desarrollador a tu flujo de trabajo.
keywords: [vscode, visual studio code, extension, idiomarkd, developer profile, code style, personality, copilot]
sidebar_position: 12
---

# Extensión de VS Code de IdiomarkD

Carga y aplica perfiles de IdiomarkD (Idiomark para desarrolladores) en Visual Studio Code para transformar el estilo del código, generar comentarios personalizados y aplicar rasgos de personalidad de desarrollador a tu flujo de trabajo de programación.

## Descripción general {#overview}

La extensión de VS Code de IdiomarkD permite a los desarrolladores cargar sus perfiles de personalidad directamente en su entorno de desarrollo. Una vez cargado, el perfil puede transformar el código para que coincida con tu estilo preferido, generar comentarios que reflejen tu voz y ofrecer una experiencia de programación consistente.

```mermaid
flowchart LR
    A[Load .idiomarkd.json] --> B[Profile Active]
    B --> C{Apply Profile}
    C --> D[Code Transformation]
    C --> E[Comment Generation]
    C --> F[Style Enforcement]
```

## Características

| Característica | Descripción |
|---------|-------------|
| **Carga de perfiles** | Carga perfiles de IdiomarkD desde el selector de archivos o la configuración |
| **Indicador en la barra de estado** | Muestra el perfil de desarrollador activo y su estado en la barra de estado |
| **Transformación de código** | Aplica preferencias de estilo de código (naming, comentarios, gestión de errores) |
| **Generación de comentarios** | Genera comentarios que coinciden con tu estilo de desarrollador |
| **Configuración** | Gestiona el perfil activo y los ajustes desde la configuración de VS Code |
| **Paleta de comandos** | Acceso rápido a todos los comandos de IdiomarkD vía Ctrl+Shift+P |

## Instalación

### Desde el código fuente (build de desarrollo)

La extensión está actualmente en desarrollo. Instálala manualmente:

1. **Compila la extensión:**
   ```bash
   cd packages/vscode-extension
   pnpm install
   pnpm run build
   ```

2. **Instálala en VS Code:**
   - Abre VS Code
   - Pulsa `F5` para lanzar el Extension Development Host
   - O instálala manualmente:
     - Ve a `Extensions: Install from VSIX...` en la paleta de comandos
     - Selecciona el paquete de la extensión compilada

### Instalación manual

```bash
# Clone the repository
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark/packages/vscode-extension

# Install dependencies
pnpm install

# Build the extension
pnpm run build

# Package as VSIX (optional)
pnpm run package
```

Luego carga la extensión:
1. Abre VS Code
2. Ve a Extensiones (`Ctrl+Shift+X` / `Cmd+Shift+X`)
3. Haz clic en el menú "..." de la esquina superior derecha
4. Selecciona "Install from VSIX..."
5. Elige el archivo `.vsix` generado

:::note
La extensión estará disponible en el Marketplace de Visual Studio Code en una versión futura.
:::

## Uso

### Cargar un perfil

Carga un perfil de IdiomarkD para activarlo en tu workspace:

1. Abre la paleta de comandos (`Ctrl+Shift+P` o `Cmd+Shift+P`)
2. Escribe `IdiomarkD: Load Profile` y selecciónalo
3. Elige un archivo `.idiomarkd.json` desde el selector de archivos
4. El perfil se carga y la barra de estado se actualiza mostrando el perfil activo

```
┌─────────────────────────────────────────────────┐
│ VS Code Status Bar                              │
│ ... | $(account) Your Name | ...                │
│      └── IdiomarkD Profile Indicator                 │
└─────────────────────────────────────────────────┘
```

### Aplicar un perfil

Aplica tu perfil cargado para transformar el código del editor activo:

1. Abre un archivo en el editor
2. (Opcional) Selecciona una porción de código, o no selecciones nada para transformar el archivo completo
3. Abre la paleta de comandos (`Ctrl+Shift+P` o `Cmd+Shift+P`)
4. Escribe `IdiomarkD: Apply Active Profile` y selecciónalo
5. El código se transforma para coincidir con las preferencias de estilo de tu perfil

:::tip
Si no haces ninguna selección, se transformará todo el documento. Selecciona bloques de código concretos para transformar solo esas secciones.
:::

### Ver la información del perfil

Consulta los detalles de tu perfil cargado actualmente:

1. Abre la paleta de comandos (`Ctrl+Shift+P` o `Cmd+Shift+P`)
2. Escribe `IdiomarkD: Show Active Profile` y selecciónalo
3. Se abre un nuevo documento Markdown con los detalles de tu perfil:

```markdown
## IdiomarkD Profile

**Developer:** Your Name
**Version:** 1.1.0

### Cognitive Style
- **Problem Solving:** iterative_refinement
- **Learning Style:** experimental
- **Documentation:** code_first_comments_selective

### Code Structure
- **Functional Preference:** 0.7
- **Max Function Length:** 25
- **Complexity:** moderate
- **Organization:** co-located

### Naming
- **Philosophy:** descriptive_over_brief
- **Variables:** camelCase
- **Types:** PascalCase
- **Constants:** UPPER_SNAKE
```

### Limpiar un perfil

Elimina el perfil activo:

1. Abre la paleta de comandos (`Ctrl+Shift+P` o `Cmd+Shift+P`)
2. Escribe `IdiomarkD: Clear Profile` y selecciónalo
3. El perfil se descarga y la barra de estado se actualiza

## Referencia de comandos

| Comando | Descripción | Atajo de teclado |
|---------|-------------|-------------------|
| `IdiomarkD: Load Profile` | Carga un perfil de IdiomarkD desde un archivo | - |
| `IdiomarkD: Apply Active Profile` | Aplica el perfil cargado al editor activo | - |
| `IdiomarkD: Show Active Profile` | Muestra los detalles del perfil en un nuevo documento | - |
| `IdiomarkD: Clear Profile` | Elimina el perfil activo | - |

## Configuración

Configura la extensión en los ajustes de VS Code (`Ctrl+,` o `Cmd+,`). Busca "IdiomarkD" para encontrar todos los ajustes disponibles:

### Referencia de ajustes

| Ajuste | Tipo | Por defecto | Descripción |
|---------|------|---------|-------------|
| `idiomarkd.activeProfile` | `string` | `""` | Ruta al archivo de perfil de IdiomarkD activo. Configúralo para cargar automáticamente un perfil al arrancar. |
| `idiomarkd.showStatusBar` | `boolean` | `true` | Muestra el indicador de IdiomarkD en la barra de estado |
| `idiomarkd.autoApply` | `boolean` | `false` | Aplica automáticamente el perfil al código nuevo (experimental) |

### Configurar vía JSON

Añade esto a tu `settings.json`:

```json
{
  "idiomarkd.activeProfile": "/path/to/your/profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true,
  "idiomarkd.autoApply": false
}
```

### Ajustes del workspace

Para consistencia de equipo, añade los ajustes de IdiomarkD a tu `.vscode/settings.json`:

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/team-profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true
}
```

## Estructura del perfil

Los perfiles de IdiomarkD son archivos JSON con `profile_type: "developer"`. Capturan tu estilo de programación, preferencias y patrones de comportamiento.

### Campos requeridos

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Your Name"
    }
  },
  "behavioral": {
    // ... behavioral traits
  }
}
```

### Ejemplo de perfil completo

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Jane Developer",
      "handle": "@janedev"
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
      "temperament": "pragmatic_not_zealot",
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
    "code_generation": {
      "include_explanations": "always",
      "comment_style": "why_not_what"
    }
  }
}
```

### Referencia de rasgos de comportamiento

| Categoría de rasgo | Propiedades | Valores |
|----------------|------------|--------|
| **Estilo cognitivo** | `problem_solving` | `iterative_refinement`, `planned_architecture`, `exploratory` |
| | `learning_style` | `experimental`, `documentation_first`, `tutorial_based` |
| | `documentation_preference` | `code_first_comments_selective`, `document_everything`, `minimalist` |
| **Estructura de código** | `functional_preference` | `0.0` - `1.0` (imperativo a funcional) |
| | `max_function_length` | Número (líneas) |
| | `complexity_tolerance` | `low`, `moderate`, `high` |
| | `file_organization` | `co-located`, `by-feature`, `by-layer` |
| **Naming** | `philosophy` | `descriptive_over_brief`, `brief_over_descriptive`, `balanced` |
| | `conventions.variables` | `camelCase`, `snake_case`, `PascalCase` |
| | `conventions.types` | `PascalCase`, `camelCase`, `UPPER_SNAKE` |
| | `conventions.constants` | `UPPER_SNAKE`, `camelCase` |
| **Gestión de errores** | `philosophy` | `graceful_degradation`, `fail_fast`, `defensive` |
| | `fail_fast` | `true`, `false` |
| | `error_context` | `always`, `on_error_only`, `minimal` |
| | `logging_level` | `debug`, `info`, `warn`, `error` |

## Atajos de teclado

La extensión no define atajos de teclado por defecto. Puedes añadir keybindings personalizados:

1. Abre Atajos de teclado (`Ctrl+K Ctrl+S` o `Cmd+K Cmd+S`)
2. Busca "IdiomarkD"
3. Haz clic en el botón + para añadir tu atajo preferido

### Atajos recomendados

```json
// keybindings.json
[
  {
    "key": "ctrl+alt+l",
    "command": "idiomarkd.loadProfile"
  },
  {
    "key": "ctrl+alt+a",
    "command": "idiomarkd.applyProfile"
  },
  {
    "key": "ctrl+alt+s",
    "command": "idiomarkd.showActiveProfile"
  }
]
```

## Solución de problemas {#troubleshooting}

### El perfil no se carga

**Síntomas:** Mensaje de error al intentar cargar un perfil.

**Soluciones:**
1. Verifica que el archivo es JSON válido (usa un validador de JSON)
2. Comprueba que `profile_type` está establecido a `"developer"`
3. Asegúrate de que todos los campos requeridos están presentes
4. Revisa el panel Output de VS Code para mensajes de error detallados

```
Error: Not a IdiomarkD (developer) profile
```

Este error significa que el archivo de perfil existe pero no tiene `profile_type: "developer"`.

### La transformación de código no funciona

**Síntomas:** El comando Apply Profile no transforma el código.

**Soluciones:**
1. Asegúrate de que hay un perfil cargado (revisa la barra de estado)
2. Verifica que el editor tiene un archivo activo abierto
3. Revisa la consola en busca de errores (`Help > Toggle Developer Tools`)
4. Prueba a recargar la ventana de VS Code (`Developer: Reload Window`)

### La barra de estado no se muestra

**Síntomas:** No hay indicador de IdiomarkD en la barra de estado.

**Soluciones:**
1. Comprueba que `idiomarkd.showStatusBar` está establecido a `true`
2. Recarga la ventana de VS Code
3. Verifica que la extensión está activada (revisa el panel de Extensiones)

### El perfil se limpia al reiniciar

**Síntomas:** Hay que volver a cargar el perfil después de reiniciar VS Code.

**Solución:**
Establece el ajuste `idiomarkd.activeProfile` con la ruta de tu perfil:

```json
{
  "idiomarkd.activeProfile": "/absolute/path/to/your/profile.idiomarkd.json"
}
```

O usa una ruta relativa al workspace:

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/profile.idiomarkd.json"
}
```

## Arquitectura {#architecture}

La extensión usa la interfaz de integración agnóstica de plataforma de `@idiomark/core`:

```mermaid
graph TB
    A[VS Code Extension] --> B[IdiomarkDStateManager]
    B --> C[EditorIntegration Interface]
    C --> D[DevBehavior Type]
    C --> E[CodeTransformation Type]
    D --> F[Profile JSON]
    E --> G[Transformed Code]
```

### Componentes clave

| Componente | Descripción |
|-----------|-------------|
| `IdiomarkDStateManager` | Gestiona el estado de la extensión, la carga de perfiles y la barra de estado |
| `EditorIntegration` | Interfaz estándar para cargar y aplicar perfiles |
| `DevBehavior` | Tipo de TypeScript que representa un perfil de desarrollador cargado |
| `CodeTransformation` | Resultado de la transformación de estilo de código |

### Activación de la extensión

La extensión se activa al arrancar VS Code (`onStartup`). Al activarse:

1. Crea la instancia de `IdiomarkDStateManager`
2. Registra todos los comandos
3. Crea el elemento de la barra de estado
4. Carga cualquier perfil especificado en la configuración

## Limitaciones

:::warning Limitaciones actuales

- **Transformación de código**: implementación básica centrada en convenciones de naming y comentarios
- **Sin transformación en tiempo real**: el perfil debe aplicarse manualmente
- **Sin integración de IA**: solo carga de perfiles; sin generación directa de código
- **Perfil único**: solo puede haber un perfil activo a la vez
- **Sin language server**: sin autocompletado ni validación en tiempo real

:::

## Mejoras futuras

Las siguientes funcionalidades están planificadas para versiones futuras:

- [ ] Integración con language server para autocompletado en tiempo real
- [ ] Transformación de código en tiempo real mientras escribes
- [ ] Soporte multi-perfil con cambio rápido
- [ ] Validación de perfiles y feedback de errores
- [ ] Integración con GitHub Copilot, Cursor y otras herramientas de IA
- [ ] Compartición y sincronización de perfiles de equipo
- [ ] Publicación en el Marketplace de Visual Studio Code

## Desarrollo

### Compilar desde el código fuente

```bash
# Navigate to extension directory
cd packages/vscode-extension

# Install dependencies
pnpm install

# Build the extension
pnpm run build

# Watch mode for development
pnpm run watch

# Run tests
pnpm test

# Package for release
pnpm run package
```

### Depuración

1. Abre la carpeta de la extensión en VS Code
2. Pulsa `F5` para lanzar el Extension Development Host
3. La extensión se ejecuta en una nueva ventana de VS Code con depuración activada
4. Establece breakpoints en el código fuente según sea necesario

### Estructura del proyecto

```
packages/vscode-extension/
├── src/
│   └── extension.ts       # Main extension code
├── out/                   # Compiled output
├── package.json           # Extension manifest
├── tsconfig.json          # TypeScript configuration
└── tsup.config.ts         # Build configuration
```

## Documentación relacionada

- [Especificación del formato Idiomark](/format) - Aprende sobre el formato de archivo Idiomark
- [Primeros pasos](/getting-started) - Crea tu primer perfil
- [Referencia de la CLI](/cli) - Usa la CLI de Idiomark para la gestión de perfiles
- [Referencia del SDK](/sdk) - Construye integraciones personalizadas

## Contribuir

¡Aceptamos contribuciones a la extensión de VS Code! Consulta:

- [Guía de contribución](/contributing) - Directrices generales de contribución
- [Repositorio de GitHub](https://github.com/idiomark/idiomarkengine/tree/main/packages/vscode-extension) - Código fuente

## Licencia

BUSL 1.1 - Consulta [LICENSE](https://github.com/idiomark/idiomarkengine/blob/main/LICENSE) para más detalles.
