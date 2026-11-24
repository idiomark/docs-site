---
title: IDE Integrations | Idiomark
description: Intégrez les profils développeur Idiomark à GitHub Copilot et Cursor AI pour une génération de code personnalisée qui correspond à votre style.
keywords: [idiomark, ide, copilot, cursor, github copilot, cursor ai, developer profile, code generation, idiomarkd]
sidebar_position: 15
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Intégrations IDE

Idiomark fournit des intégrations avec les IDE IA les plus populaires pour vous aider à générer du code qui correspond à votre style de développeur unique. À l'aide des profils IdiomarkD (Idiomark for Developers), vous pouvez personnaliser les assistants de codage IA pour qu'ils suivent vos conventions, préférences et schémas.

## Vue d'ensemble {#overview}

Les profils IdiomarkD capturent vos schémas comportementaux de codage :

| Dimension | Ce qui est capturé | Impact sur l'IA |
|-----------|------------------|--------------|
| **Style cognitif** | Approche de résolution de problèmes, style d'apprentissage | Comment l'IA explique les solutions |
| **Structure du code** | Longueur des fonctions, tolérance à la complexité, organisation | Suggestions de structure de code |
| **Conventions de nommage** | Nommage des variables, types, constantes | Noms de variables dans les suggestions |
| **Gestion d'erreurs** | Fail-fast vs progressif, niveau de journalisation | Schémas d'erreur dans le code |
| **Tests** | Seuil de couverture, stratégie de mock | Style de génération de tests |
| **Revue de code** | Axes d'attention, minuties | Style des commentaires de revue |

:::info Qu'est-ce qu'IdiomarkD ?
IdiomarkD (Idiomark for Developers) est une extension du protocole Idiomark conçue spécifiquement pour les profils comportementaux de développeurs. Elle utilise `profile_type: "developer"` pour se distinguer des profils de personnalité généraux. Voir la [Documentation IdiomarkD](/idiomarkd) pour plus de détails.
:::

---

## Choisissez votre IDE

<Tabs>
  <TabItem value="copilot" label="GitHub Copilot" default>

## Intégration GitHub Copilot

Le paquet `@idiomark/copilot-integration` fournit l'intégration avec GitHub Copilot dans VS Code.

### Installation

```bash
# From the monorepo
cd packages/copilot-integration
npm install
npm run build
```

### Configuration

#### 1. Créer un profil IdiomarkD

D'abord, créez votre profil développeur avec la CLI Idiomark :

```bash
# Analyze your codebase to generate a IdiomarkD profile
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. Configurer l'environnement

```bash
# Set the profile path
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json
```

#### 3. Paramètres VS Code

Ajoutez à votre `.vscode/settings.json` :

```json
{
  "github.copilot.inlineSuggest.count": 5,
  "github.copilot.enable": {
    "*": true
  }
}
```

### Usage programmatique

```typescript
import { createCopilotIntegration, COPILOT_LIMITATIONS } from '@idiomark/copilot-integration'

// Initialize integration
const integration = createCopilotIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true
})

const result = await integration.init()

if (!result.success) {
  console.error('Failed to initialize:', result.error)
}

// Get the active profile
const profile = integration.getActiveProfile()
console.log('Profile loaded:', profile?.metadata?.identity?.name)

// Check limitations
console.log('Known limitations:', COPILOT_LIMITATIONS)
```

### Structure du profil pour Copilot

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

### Limitations

:::warning Limitations importantes
L'API publique de GitHub Copilot présente des limitations importantes pour les intégrations personnalisées :

1. **Pas de prompts système** : l'API Copilot Chat ne supporte pas les prompts système personnalisés
2. **Configuration uniquement** : injection possible uniquement via la configuration de l'espace de travail VS Code
3. **Pas de contexte à l'exécution** : impossible de modifier le contexte de Copilot après l'initialisation
4. **Limite de jetons** : l'injection de profil consomme des jetons de suggestion
:::

### Solutions de contournement

L'API de Copilot étant limitée, utilisez ces approches alternatives :

#### Commentaires de configuration

Ajoutez des commentaires spéciaux dans votre code pour que Copilot les reconnaisse :

```typescript
// @idiomarkd-config
// Developer: Senior Full Stack Developer
// Problem Solving: iterative_refinement
// Learning: experimental
// Functional: 0.7
// Naming: camelCase
```

#### Snippets personnalisés

Générez des snippets VS Code correspondant à votre style :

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

## Intégration Cursor AI

Le paquet `@idiomark/cursor-integration` fournit l'intégration avec l'éditeur Cursor AI.

### Installation

```bash
# From the monorepo
cd packages/cursor-integration
npm install
npm run build
```

### Configuration

#### 1. Créer un profil IdiomarkD

```bash
# Analyze your codebase to generate a IdiomarkD profile
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. Définir la variable d'environnement

```bash
# Set the profile path
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json

# Launch Cursor
cursor .
```

### Usage programmatique

```typescript
import {
  initCursorIntegration,
  createCursorIntegration
} from '@idiomark/cursor-integration'

// Initialize with environment-based profile
const result = await initCursorIntegration()

if (result.success) {
  console.log('IdiomarkD loaded successfully')

  // Get the integration instance
  const integration = createCursorIntegration()

  // Get active profile
  const profile = integration.getActiveProfile()
  console.log('Profile loaded:', profile?.metadata?.identity?.name)

  // Generate prompt injection for Cursor
  const prompt = integration.getPromptInjection()
  console.log('Prompt injection:', prompt)
}
```

### Format d'injection de prompt

L'intégration génère un prompt système qui inclut :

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

### Avec une couche de personnalité IA

Ajoutez éventuellement une couche de personnalité IA pour plus de contrôle :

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

### Fichier de règles Cursor

Créez un fichier `.cursorrules` à la racine de votre projet qui référence votre profil :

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

## Patterns d'intégration généraux

### Pattern de chargement de profil

Les deux intégrations suivent un pattern similaire pour charger les profils :

```typescript
interface IntegrationOptions {
  /** Path to IdiomarkD profile file */
  profilePath?: string
  /** Enable debug logging */
  debug?: boolean
}

interface IntegrationResult {
  success: boolean
  profile?: DevBehavior
  error?: string
}
```

### Détection d'environnement

Les deux intégrations détectent leur environnement respectif :

```typescript
// Copilot environment detection
const isCopilot = typeof window !== 'undefined' && (
  'vscode' in (window as any).constructor.name ||
  'github.github' in (window as any).document.URL
)

// Cursor environment detection
const isCursor = !!process.env.CURSOR_VERSION ||
  (typeof window !== 'undefined' &&
   'cursor' in (window as any).navigator.userAgent.toLowerCase())
```

### Validation des profils

Tous les profils sont validés avant usage :

```typescript
// Required fields for IdiomarkD profiles
const requiredFields = {
  idiomark: 'string',           // Version string
  profile_type: 'developer', // Must be "developer"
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

## Créer un profil IdiomarkD

### À partir du code existant

```bash
# Analyze your local codebase
npx @idiomark/core analyze-code ./src --format=idiomarkd > profile.idiomarkd.json

# Analyze specific files
npx @idiomark/core analyze-code ./src/components/*.tsx --format=idiomarkd

# Analyze with sample size limit
npx @idiomark/core analyze-code ./src --samples=50 --format=idiomarkd
```

### Création manuelle

Créez un profil manuellement selon vos préférences :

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
      problem_solving: "iterative_refinement", // or: decomposition, pattern_matching
      learning_style: "experimental", // or: documentation_first, tutorial_based
      documentation_preference: "code_first_comments_selective" // or: comments_first, minimal
    },
    code_structure: {
      functional_preference: 0.7, // 0-1 scale
      max_function_length: 25,
      complexity_tolerance: "moderate", // low, moderate, high
      file_organization: "co-located" // or: feature_based, layer_based
    },
    naming: {
      philosophy: "descriptive_over_brief", // or: concise_practical
      conventions: {
        variables: "camelCase",
        types: "PascalCase",
        constants: "UPPER_SNAKE",
        files: "kebab-case"
      }
    },
    error_handling: {
      philosophy: "graceful_degradation", // or: fail_fast, defensive
      fail_fast: false,
      error_context: "on_error_only", // or: always_include_trace
      logging_level: "warn" // debug, info, warn, error
    },
    testing: {
      temperament: "pragmatic_not_zealot", // or: tdd_advocate, coverage_maximalist
      coverage_threshold: 0.7,
      test_external_dependencies: true,
      mock_strategy: "external_only" // or: none, all, mixed
    }
  }
}
```

---

## Dépannage {#troubleshooting}

### Problèmes courants

<Tabs>
  <TabItem value="copilot-issues" label="Copilot">

#### « Copilot environment not detected »

Assurez-vous de travailler dans VS Code avec l'extension Copilot installée et activée.

**Solution :**
```bash
# Verify VS Code is running
code --version

# Check Copilot extension is installed
code --list-extensions | grep copilot
```

#### « Failed to load profile »

Le fichier de profil est peut-être invalide ou manque de champs requis.

**Solution :**
```bash
# Validate the profile
idiomark validate profile.idiomarkd.json --strict

# Check file exists
ls -la $IdiomarkD_PROFILE
```

#### « No runtime context modification »

C'est une limitation connue de l'API de Copilot.

**Solution :** utilisez des commentaires de configuration ou des snippets personnalisés comme solutions de contournement.

  </TabItem>
  <TabItem value="cursor-issues" label="Cursor">

#### « Not running in Cursor environment »

Assurez-vous que Cursor est correctement installé et que vous lancez depuis Cursor.

**Solution :**
```bash
# Verify Cursor is installed
which cursor

# Launch from Cursor
cursor /path/to/project
```

#### « Profile not loading from environment »

La variable d'environnement n'est peut-être pas définie.

**Solution :**
```bash
# Verify environment variable
echo $IdiomarkD_PROFILE

# Set it correctly
export IdiomarkD_PROFILE=/absolute/path/to/profile.idiomarkd.json
```

#### « Prompt injection not working »

Vérifiez que l'intégration est correctement initialisée.

**Solution :**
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

### Mode débogage

Activez le mode débogage pour une journalisation verbeuse :

```typescript
const integration = createIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true // Enable debug logging
})
```

### Erreurs de validation de profil

| Erreur | Cause | Solution |
|-------|-------|----------|
| `Invalid IdiomarkD file: must have profile_type "developer"` | Type de profil erroné | Ajoutez `"profile_type": "developer"` |
| `Invalid IdiomarkD file: missing behavioral layer` | Champ requis manquant | Ajoutez l'objet `behavioral` |
| `Failed to load profile: ENOENT` | Fichier introuvable | Vérifiez le chemin du fichier |
| `Failed to load profile: Unexpected token` | JSON invalide | Validez la syntaxe JSON |

---

## Référence API

### Intégration Copilot

```typescript
import {
  createCopilotIntegration,
  COPILOT_LIMITATIONS,
  COPILOT_WORKAROUNDS
} from '@idiomark/copilot-integration'

// Types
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

// Methods
const integration = createCopilotIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.isActive()
integration.dispose()
```

### Intégration Cursor

```typescript
import {
  createCursorIntegration,
  initCursorIntegration
} from '@idiomark/cursor-integration'

// Types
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

// Methods
const integration = createCursorIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.getPromptInjection()
integration.isActive()
integration.dispose()

// Helper function
const result = await initCursorIntegration()
```

---

## Voir aussi

- [Documentation IdiomarkD](/idiomarkd) - Référence complète d'Idiomark for Developers
- [Guide SDK](sdk.md) - Usage programmatique d'Idiomark
- [Référence CLI](cli.md) - Outils en ligne de commande
- [Spécification du format](format.md) - Détails du format de fichier Idiomark
- [Extension navigateur](browser-extension.md) - Intégration ChatGPT et Claude
