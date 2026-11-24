---
title: VS Code Extension | IdiomarkD Developer Profiles
description: Lade IdiomarkD-Profile (Idiomark für Entwickler) direkt in Visual Studio Code und wende sie an. Verändere den Code-Stil, generiere Kommentare und bringe Entwicklerpersönlichkeit in deinen Workflow ein.
keywords: [vscode, visual studio code, extension, idiomarkd, developer profile, code style, personality, copilot]
sidebar_position: 12
---

# IdiomarkD VS Code Extension

Lade IdiomarkD-Profile (Idiomark für Entwickler) in Visual Studio Code, um den Code-Stil zu verändern, personalisierte Kommentare zu generieren und Persönlichkeitsmerkmale von Entwicklern in deinen Coding-Workflow einfließen zu lassen.

## Überblick

Mit der IdiomarkD VS Code Extension können Entwickler ihre Persönlichkeitsprofile direkt in die Entwicklungsumgebung laden. Einmal geladen, kann das Profil Code an deinen bevorzugten Stil anpassen, Kommentare in deiner Stimme generieren und ein konsistentes Coding-Erlebnis bieten.

```mermaid
flowchart LR
    A[Load .idiomarkd.json] --> B[Profile Active]
    B --> C{Apply Profile}
    C --> D[Code Transformation]
    C --> E[Comment Generation]
    C --> F[Style Enforcement]
```

## Funktionen

| Funktion | Beschreibung |
|---------|-------------|
| **Profile Loading** | IdiomarkD-Profile über Dateiauswahl oder Konfiguration laden |
| **Status Bar Indicator** | Zeigt das aktive Entwicklerprofil und den Status in der Statusleiste |
| **Code Transformation** | Code-Stil-Präferenzen anwenden (Namensgebung, Kommentare, Fehlerbehandlung) |
| **Comment Generation** | Kommentare im Stil deiner Entwicklerpersönlichkeit generieren |
| **Configuration** | Aktives Profil und Einstellungen über die VS Code-Einstellungen verwalten |
| **Command Palette** | Schneller Zugriff auf alle IdiomarkD-Befehle via Ctrl+Shift+P |

## Installation

### Aus dem Quellcode (Development Build)

Die Erweiterung befindet sich derzeit in Entwicklung. Installiere sie manuell:

1. **Erweiterung bauen:**
   ```bash
   cd packages/vscode-extension
   pnpm install
   pnpm run build
   ```

2. **In VS Code installieren:**
   - VS Code öffnen
   - `F5` drücken, um den Extension Development Host zu starten
   - Oder manuell installieren:
     - In der Command Palette `Extensions: Install from VSIX...` aufrufen
     - Das gebaute Erweiterungspaket auswählen

### Manuelle Installation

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

Dann die Erweiterung laden:
1. VS Code öffnen
2. Zu Extensions gehen (`Ctrl+Shift+X` / `Cmd+Shift+X`)
3. Auf das Menü „..." oben rechts klicken
4. „Install from VSIX..." wählen
5. Die erzeugte `.vsix`-Datei auswählen

:::note
Die Erweiterung wird in einem zukünftigen Release im Visual Studio Code Marketplace verfügbar sein.
:::

## Verwendung

### Ein Profil laden

Lade ein IdiomarkD-Profil, um es in deinem Workspace zu aktivieren:

1. Command Palette öffnen (`Ctrl+Shift+P` oder `Cmd+Shift+P`)
2. `IdiomarkD: Load Profile` eingeben und auswählen
3. Eine `.idiomarkd.json`-Datei im Dateiauswahl-Dialog wählen
4. Das Profil lädt und die Statusleiste zeigt das aktive Profil an

```
┌─────────────────────────────────────────────────┐
│ VS Code Status Bar                              │
│ ... | $(account) Your Name | ...                │
│      └── IdiomarkD Profile Indicator                 │
└─────────────────────────────────────────────────┘
```

### Ein Profil anwenden

Wende dein geladenes Profil an, um Code im aktiven Editor zu verändern:

1. Eine Datei im Editor öffnen
2. (Optional) Einen Codeabschnitt markieren, oder nichts markieren, um die gesamte Datei zu transformieren
3. Command Palette öffnen (`Ctrl+Shift+P` oder `Cmd+Shift+P`)
4. `IdiomarkD: Apply Active Profile` eingeben und auswählen
5. Der Code wird an die Stilpräferenzen des Profils angepasst

:::tip
Ohne Markierung wird das gesamte Dokument transformiert. Markiere bestimmte Codeblöcke, um nur diese Abschnitte zu verändern.
:::

### Profilinformationen anzeigen

Details zum aktuell geladenen Profil anzeigen:

1. Command Palette öffnen (`Ctrl+Shift+P` oder `Cmd+Shift+P`)
2. `IdiomarkD: Show Active Profile` eingeben und auswählen
3. Ein neues Markdown-Dokument öffnet sich mit deinen Profildetails:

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

### Ein Profil entladen

Das aktive Profil entfernen:

1. Command Palette öffnen (`Ctrl+Shift+P` oder `Cmd+Shift+P`)
2. `IdiomarkD: Clear Profile` eingeben und auswählen
3. Das Profil wird entladen und die Statusleiste aktualisiert sich

## Befehlsreferenz

| Befehl | Beschreibung | Tastenkürzel |
|---------|-------------|-------------------|
| `IdiomarkD: Load Profile` | IdiomarkD-Profil aus einer Datei laden | – |
| `IdiomarkD: Apply Active Profile` | Geladenes Profil im aktiven Editor anwenden | – |
| `IdiomarkD: Show Active Profile` | Profildetails in einem neuen Dokument anzeigen | – |
| `IdiomarkD: Clear Profile` | Aktives Profil entfernen | – |

## Konfiguration

Die Erweiterung wird in den VS Code Settings konfiguriert (`Ctrl+,` oder `Cmd+,`). Suche nach „IdiomarkD", um alle verfügbaren Einstellungen zu finden:

### Einstellungsreferenz

| Einstellung | Typ | Standard | Beschreibung |
|---------|------|---------|-------------|
| `idiomarkd.activeProfile` | `string` | `""` | Pfad zur aktiven IdiomarkD-Profil-Datei. Damit wird ein Profil beim Start automatisch geladen. |
| `idiomarkd.showStatusBar` | `boolean` | `true` | IdiomarkD-Statusindikator in der Statusleiste anzeigen |
| `idiomarkd.autoApply` | `boolean` | `false` | Profil automatisch auf neuen Code anwenden (experimentell) |

### Festlegen per JSON

Füge dies zu deiner `settings.json` hinzu:

```json
{
  "idiomarkd.activeProfile": "/path/to/your/profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true,
  "idiomarkd.autoApply": false
}
```

### Workspace-Einstellungen

Für Teamkonsistenz die IdiomarkD-Einstellungen in eure `.vscode/settings.json` aufnehmen:

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/team-profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true
}
```

## Profilstruktur

IdiomarkD-Profile sind JSON-Dateien mit `profile_type: "developer"`. Sie erfassen deinen Coding-Stil, deine Präferenzen und Verhaltensmuster.

### Erforderliche Felder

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

### Vollständiges Profilbeispiel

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

### Referenz der Verhaltensmerkmale

| Merkmalskategorie | Eigenschaften | Werte |
|----------------|------------|--------|
| **Cognitive Style** | `problem_solving` | `iterative_refinement`, `planned_architecture`, `exploratory` |
| | `learning_style` | `experimental`, `documentation_first`, `tutorial_based` |
| | `documentation_preference` | `code_first_comments_selective`, `document_everything`, `minimalist` |
| **Code Structure** | `functional_preference` | `0.0` - `1.0` (imperativ bis funktional) |
| | `max_function_length` | Zahl (Zeilen) |
| | `complexity_tolerance` | `low`, `moderate`, `high` |
| | `file_organization` | `co-located`, `by-feature`, `by-layer` |
| **Naming** | `philosophy` | `descriptive_over_brief`, `brief_over_descriptive`, `balanced` |
| | `conventions.variables` | `camelCase`, `snake_case`, `PascalCase` |
| | `conventions.types` | `PascalCase`, `camelCase`, `UPPER_SNAKE` |
| | `conventions.constants` | `UPPER_SNAKE`, `camelCase` |
| **Error Handling** | `philosophy` | `graceful_degradation`, `fail_fast`, `defensive` |
| | `fail_fast` | `true`, `false` |
| | `error_context` | `always`, `on_error_only`, `minimal` |
| | `logging_level` | `debug`, `info`, `warn`, `error` |

## Tastenkürzel

Die Erweiterung definiert keine Standard-Tastenkürzel. Du kannst eigene Tastenbelegungen hinzufügen:

1. Keyboard Shortcuts öffnen (`Ctrl+K Ctrl+S` oder `Cmd+K Cmd+S`)
2. Nach „IdiomarkD" suchen
3. Auf die Schaltfläche + klicken, um dein bevorzugtes Kürzel hinzuzufügen

### Empfohlene Kürzel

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

## Fehlerbehebung

### Profil lädt nicht

**Symptome:** Fehlermeldung beim Versuch, ein Profil zu laden.

**Lösungen:**
1. Prüfen, ob die Datei gültiges JSON ist (JSON-Validator verwenden)
2. Prüfen, ob `profile_type` auf `"developer"` gesetzt ist
3. Sicherstellen, dass alle erforderlichen Felder vorhanden sind
4. Das VS Code Output-Panel auf detaillierte Fehlermeldungen prüfen

```
Error: Not a IdiomarkD (developer) profile
```

Dieser Fehler bedeutet, dass die Profil-Datei existiert, aber kein `profile_type: "developer"` gesetzt hat.

### Code-Transformation funktioniert nicht

**Symptome:** Der Apply-Profile-Befehl verändert den Code nicht.

**Lösungen:**
1. Sicherstellen, dass ein Profil geladen ist (Statusleiste prüfen)
2. Prüfen, ob im Editor eine aktive Datei geöffnet ist
3. Konsole auf Fehler prüfen (`Help > Toggle Developer Tools`)
4. VS Code-Fenster neu laden (`Developer: Reload Window`)

### Statusleiste wird nicht angezeigt

**Symptome:** Kein IdiomarkD-Indikator in der Statusleiste.

**Lösungen:**
1. Prüfen, ob `idiomarkd.showStatusBar` auf `true` steht
2. VS Code-Fenster neu laden
3. Prüfen, ob die Erweiterung aktiviert ist (Extensions-Panel prüfen)

### Profil nach Neustart verworfen

**Symptome:** Profil muss nach einem VS Code-Neustart neu geladen werden.

**Lösung:**
Die Einstellung `idiomarkd.activeProfile` auf deinen Profilpfad setzen:

```json
{
  "idiomarkd.activeProfile": "/absolute/path/to/your/profile.idiomarkd.json"
}
```

Oder einen workspace-relativen Pfad verwenden:

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/profile.idiomarkd.json"
}
```

## Architektur

Die Erweiterung verwendet die plattformagnostische Integrationsschnittstelle aus `@idiomark/core`:

```mermaid
graph TB
    A[VS Code Extension] --> B[IdiomarkDStateManager]
    B --> C[EditorIntegration Interface]
    C --> D[DevBehavior Type]
    C --> E[CodeTransformation Type]
    D --> F[Profile JSON]
    E --> G[Transformed Code]
```

### Kernkomponenten

| Komponente | Beschreibung |
|-----------|-------------|
| `IdiomarkDStateManager` | Verwaltet Erweiterungszustand, Profil-Laden und Statusleiste |
| `EditorIntegration` | Standardschnittstelle zum Laden und Anwenden von Profilen |
| `DevBehavior` | TypeScript-Typ, der ein geladenes Entwicklerprofil repräsentiert |
| `CodeTransformation` | Ergebnis der Code-Stil-Transformation |

### Erweiterungsaktivierung

Die Erweiterung aktiviert sich beim VS Code-Start (`onStartup`). Bei der Aktivierung:

1. Wird die `IdiomarkDStateManager`-Instanz erstellt
2. Werden alle Befehle registriert
3. Wird das Statusleisten-Element erstellt
4. Wird jedes in der Konfiguration angegebene Profil geladen

## Einschränkungen

:::warning Aktuelle Einschränkungen

- **Code Transformation**: Basisimplementierung mit Fokus auf Namenskonventionen und Kommentare
- **Keine Echtzeit-Transformation**: Profil muss manuell angewendet werden
- **Keine KI-Integration**: Nur Profil-Laden; keine direkte Code-Generierung
- **Einzelprofil**: Nur ein Profil kann gleichzeitig aktiv sein
- **Kein Language Server**: Keine Echtzeit-Codevervollständigung oder -validierung

:::

## Geplante Erweiterungen

Die folgenden Funktionen sind für zukünftige Releases geplant:

- [ ] Language-Server-Integration für Echtzeit-Codevervollständigung
- [ ] Echtzeit-Code-Transformation beim Tippen
- [ ] Multi-Profil-Unterstützung mit Schnellwechsel
- [ ] Profilvalidierung und Fehler-Feedback
- [ ] Integration mit GitHub Copilot, Cursor und anderen KI-Tools
- [ ] Team-Profil-Sharing und -Synchronisation
- [ ] Veröffentlichung im Visual Studio Code Marketplace

## Entwicklung

### Bauen aus dem Quellcode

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

### Debugging

1. Den Erweiterungsordner in VS Code öffnen
2. `F5` drücken, um den Extension Development Host zu starten
3. Die Erweiterung läuft in einem neuen VS Code-Fenster mit aktiviertem Debugging
4. Breakpoints im Quellcode nach Bedarf setzen

### Projektstruktur

```
packages/vscode-extension/
├── src/
│   └── extension.ts       # Main extension code
├── out/                   # Compiled output
├── package.json           # Extension manifest
├── tsconfig.json          # TypeScript configuration
└── tsup.config.ts         # Build configuration
```

## Verwandte Dokumentation

- [Idiomark-Formatspezifikation](/format) – Alles über das Idiomark-Dateiformat
- [Getting Started](/getting-started) – Dein erstes Profil erstellen
- [CLI-Referenz](/cli) – Die Idiomark-CLI für Profilmanagement nutzen
- [SDK-Referenz](/sdk) – Eigene Integrationen bauen

## Mitwirken

Wir freuen uns über Beiträge zur VS Code-Erweiterung! Siehe:

- [Contributing Guide](/contributing) – Allgemeine Beitragsrichtlinien
- [GitHub-Repository](https://github.com/idiomark/idiomarkengine/tree/main/packages/vscode-extension) – Quellcode

## Lizenz

BUSL 1.1 – Details siehe [LICENSE](https://github.com/idiomark/idiomarkengine/blob/main/LICENSE).
