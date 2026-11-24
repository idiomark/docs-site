---
title: IDE-Integrationen | Idiomark
description: Integriere Idiomark-Entwicklerprofile mit GitHub Copilot und Cursor AI für personalisierte Code-Generierung im Stil deines Entwicklerstils.
keywords: [idiomark, ide, copilot, cursor, github copilot, cursor ai, developer profile, code generation, idiomarkd]
sidebar_position: 15
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# IDE-Integrationen

Idiomark bietet Integrationen mit beliebten KI-gestützten IDEs, damit du Code generieren kannst, der deinem einzigartigen Entwicklerstil entspricht. Mit IdiomarkD-Profilen (Idiomark for Developers) kannst du KI-Coding-Assistenten so anpassen, dass sie deinen Konventionen, Präferenzen und Mustern folgen.

## Überblick {#overview}

IdiomarkD-Profile erfassen deine verhaltensbasierten Coding-Muster:

| Dimension | Was erfasst wird | Auswirkung auf die KI |
|-----------|------------------|--------------|
| **Kognitiver Stil** | Problemlösungsansatz, Lernstil | Wie die KI Lösungen erklärt |
| **Codestruktur** | Funktionslänge, Komplexitätstoleranz, Organisation | Vorschläge zur Codestruktur |
| **Namenskonventionen** | Benennung von Variablen, Typen, Konstanten | Variablennamen in Vorschlägen |
| **Fehlerbehandlung** | Fail-fast vs. graceful, Log-Level | Fehlermuster im Code |
| **Testing** | Coverage-Schwelle, Mock-Strategie | Stil der Testgenerierung |
| **Code-Review** | Fokusbereiche, Kleinigkeiten | Stil von Review-Kommentaren |

:::info Was ist IdiomarkD?
IdiomarkD (Idiomark for Developers) ist eine Erweiterung des Idiomark-Protokolls, die speziell für verhaltensbasierte Entwicklerprofile konzipiert ist. Sie verwendet `profile_type: "developer"`, um sich von allgemeinen Persönlichkeitsprofilen zu unterscheiden. Siehe die [IdiomarkD-Dokumentation](/idiomarkd) für weitere Details.
:::

---

## Deine IDE wählen

<Tabs>
  <TabItem value="copilot" label="GitHub Copilot" default>

## GitHub-Copilot-Integration

Das Paket `@idiomark/copilot-integration` bietet die Integration mit GitHub Copilot in VS Code.

### Installation

```bash
# From the monorepo
cd packages/copilot-integration
npm install
npm run build
```

### Konfiguration

#### 1. Ein IdiomarkD-Profil erstellen

Erstelle zuerst dein Entwicklerprofil mit der Idiomark-CLI:

```bash
# Analyze your codebase to generate a IdiomarkD profile
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. Umgebung einrichten

```bash
# Set the profile path
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json
```

#### 3. VS-Code-Einstellungen

Ergänze deine `.vscode/settings.json`:

```json
{
  "github.copilot.inlineSuggest.count": 5,
  "github.copilot.enable": {
    "*": true
  }
}
```

### Programmatische Verwendung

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

### Profilstruktur für Copilot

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

### Einschränkungen

:::warning Wichtige Einschränkungen
Die öffentliche API von GitHub Copilot hat erhebliche Einschränkungen für eigene Integrationen:

1. **Keine System-Prompts**: Die Copilot-Chat-API unterstützt keine eigenen System-Prompts
2. **Nur Konfiguration**: Injektion ist nur über die VS-Code-Workspace-Konfiguration möglich
3. **Kein Laufzeitkontext**: Der Copilot-Kontext kann nach der Initialisierung nicht mehr verändert werden
4. **Token-Limit**: Die Profilinjektion nutzt Suggestion-Tokens
:::

### Workarounds

Da Copilots API eingeschränkt ist, verwende diese alternativen Ansätze:

#### Konfigurationskommentare

Spezielle Kommentare in deinen Code einfügen, die Copilot erkennt:

```typescript
// @idiomarkd-config
// Developer: Senior Full Stack Developer
// Problem Solving: iterative_refinement
// Learning: experimental
// Functional: 0.7
// Naming: camelCase
```

#### Eigene Snippets

VS-Code-Snippets generieren, die deinem Stil entsprechen:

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

## Cursor-AI-Integration

Das Paket `@idiomark/cursor-integration` bietet die Integration mit dem Cursor-AI-Editor.

### Installation

```bash
# From the monorepo
cd packages/cursor-integration
npm install
npm run build
```

### Konfiguration

#### 1. Ein IdiomarkD-Profil erstellen

```bash
# Analyze your codebase to generate a IdiomarkD profile
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. Umgebungsvariable setzen

```bash
# Set the profile path
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json

# Launch Cursor
cursor .
```

### Programmatische Verwendung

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

### Prompt-Injektionsformat

Die Integration generiert einen System-Prompt, der Folgendes enthält:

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

### Mit KI-Persönlichkeitsschicht

Optional eine KI-Persönlichkeitsschicht für mehr Kontrolle ergänzen:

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

### Cursor-Rules-Datei

Eine `.cursorrules`-Datei im Projektstamm anlegen, die auf dein Profil verweist:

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

## Allgemeine Integrationsmuster

### Profil-Ladepattern

Beide Integrationen folgen einem ähnlichen Muster zum Laden von Profilen:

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

### Umgebungserkennung

Beide Integrationen erkennen ihre jeweilige Umgebung:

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

### Profilvalidierung

Alle Profile werden vor der Verwendung validiert:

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

## Ein IdiomarkD-Profil erstellen

### Aus vorhandenem Code

```bash
# Analyze your local codebase
npx @idiomark/core analyze-code ./src --format=idiomarkd > profile.idiomarkd.json

# Analyze specific files
npx @idiomark/core analyze-code ./src/components/*.tsx --format=idiomarkd

# Analyze with sample size limit
npx @idiomark/core analyze-code ./src --samples=50 --format=idiomarkd
```

### Manuelle Erstellung

Ein Profil manuell anhand deiner Präferenzen erstellen:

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

## Fehlerbehebung {#troubleshooting}

### Häufige Probleme

<Tabs>
  <TabItem value="copilot-issues" label="Copilot">

#### „Copilot environment not detected"

Stelle sicher, dass du innerhalb von VS Code mit installierter und aktivierter Copilot-Erweiterung arbeitest.

**Lösung:**
```bash
# Verify VS Code is running
code --version

# Check Copilot extension is installed
code --list-extensions | grep copilot
```

#### „Failed to load profile"

Die Profildatei ist möglicherweise ungültig oder es fehlen Pflichtfelder.

**Lösung:**
```bash
# Validate the profile
idiomark validate profile.idiomarkd.json --strict

# Check file exists
ls -la $IdiomarkD_PROFILE
```

#### „No runtime context modification"

Das ist eine bekannte Einschränkung der Copilot-API.

**Lösung:** Konfigurationskommentare oder eigene Snippets als Workaround verwenden.

  </TabItem>
  <TabItem value="cursor-issues" label="Cursor">

#### „Not running in Cursor environment"

Stelle sicher, dass Cursor korrekt installiert ist und du aus Cursor heraus startest.

**Lösung:**
```bash
# Verify Cursor is installed
which cursor

# Launch from Cursor
cursor /path/to/project
```

#### „Profile not loading from environment"

Die Umgebungsvariable ist möglicherweise nicht gesetzt.

**Lösung:**
```bash
# Verify environment variable
echo $IdiomarkD_PROFILE

# Set it correctly
export IdiomarkD_PROFILE=/absolute/path/to/profile.idiomarkd.json
```

#### „Prompt injection not working"

Prüfe, ob die Integration korrekt initialisiert wurde.

**Lösung:**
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

### Debug-Modus

Debug-Modus für ausführliches Logging aktivieren:

```typescript
const integration = createIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true // Enable debug logging
})
```

### Profilvalidierungsfehler

| Fehler | Ursache | Lösung |
|-------|-------|----------|
| `Invalid IdiomarkD file: must have profile_type "developer"` | Falscher Profiltyp | `"profile_type": "developer"` ergänzen |
| `Invalid IdiomarkD file: missing behavioral layer` | Pflichtfeld fehlt | `behavioral`-Objekt ergänzen |
| `Failed to load profile: ENOENT` | Datei nicht gefunden | Dateipfad prüfen |
| `Failed to load profile: Unexpected token` | Ungültiges JSON | JSON-Syntax validieren |

---

## API-Referenz

### Copilot-Integration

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

### Cursor-Integration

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

## Siehe auch

- [IdiomarkD-Dokumentation](/idiomarkd) - Vollständige Idiomark-for-Developers-Referenz
- [SDK-Leitfaden](sdk.md) - Programmatische Idiomark-Verwendung
- [CLI-Referenz](cli.md) - Kommandozeilen-Tools
- [Format-Spezifikation](format.md) - Details zum Idiomark-Dateiformat
- [Browser-Erweiterung](browser-extension.md) - ChatGPT- und Claude-Integration
