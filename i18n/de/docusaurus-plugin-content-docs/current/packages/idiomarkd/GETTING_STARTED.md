# IdiomarkD-Einführungshandbuch

Schnellstart-Anleitung zur Verwendung von IdiomarkD (Idiomark für Entwickler), um verhaltensbezogene Entwicklerprofile zu erfassen und anzuwenden.

## Was ist IdiomarkD?

IdiomarkD erweitert Idiomark speziell für Entwickler. Es erfasst:

- **Behavioral Layer**: Wie du Probleme angehst, Code strukturierst, Dinge benennst, Fehler behandelst, testest und Code reviewst
- **AI Personality Layer**: Wie KI-Tools dich darstellen und Code für dich generieren sollen
- **Environmental Layer** (optional): Editor-Einstellungen wie Theme und Schriftgröße

## Warum IdiomarkD?

KI-generierter Code "fühlt sich" oft nicht "wie deiner" an, weil:

1. **Inkonsistenter Stil**: Gemischte Benennung, unterschiedliche Kommentar-Muster
2. **Falscher Ansatz**: Funktional, wenn du imperativ bevorzugst; iterativ, wenn du rekursiv bevorzugst
3. **Fehlender Kontext**: Die KI kennt deine Philosophie zur Fehlerbehandlung nicht
4. **Generische Kommentare**: Erklärungen, wenn du knapp bevorzugst; ausführlich, wenn du detailliert bevorzugst

IdiomarkD löst diese Probleme durch **maschinenlesbare Verhaltensprofile**, die KI-Tools konsumieren können.

## Schnellstart

### Option 1: Web-Playground (am einfachsten)

1. Starte den IdiomarkD-API-Server:
   ```bash
   cd packages/idiomarkd-api
   pnpm dev
   ```

2. Besuche [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

3. Füge Codebeispiele ein und klicke auf "Analyze"

### Option 2: HTTP-API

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

### Option 3: Ein IdiomarkD-Profil erstellen

**Option A: Manuelle Erstellung**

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

**Option B: Aus deinem Code extrahieren**

```bash
# Using the CLI
idiomark extract:developer --github -u <your-username> -t <your-token> --output my-profile.idiomarkd.json
```

### 2. Dein Profil validieren

```bash
idiomark validate my-profile.idiomarkd.json
```

### 3. Dein Profil verwenden

**VS Code Extension** (siehe [VS Code Extension](/vscode-extension))

1. Öffne die Command Palette (`Ctrl+Shift+P` oder `Cmd+Shift+P`)
2. Wähle "IdiomarkD: Load Profile"
3. Wähle deine Datei `my-profile.idiomarkd.json`
4. Das Profil wird geladen und die Statusleiste aktualisiert sich

**Cursor-Integration** (siehe [Cursor-Integration](/ide-integrations))

```bash
export IdiomarkD_PROFILE=/path/to/my-profile.idiomarkd.json
cursor .
```

## Dein Profil verstehen

### Kognitiver Stil

| Wert | Beschreibung | Beispiel |
|-------|-------------|---------|
| `iterative_refinement` | Entwickelt Lösungen schrittweise in Schleifen | Verbessert Code allmählich durch Testen |
| `divide_conquer` | Zerlegt Probleme in kleine Module | Klare Trennung der Zuständigkeiten |
| `mvp_first` | Bringt zuerst die Grundfunktionalität zum Laufen | Schnelles Prototyping vor der Verfeinerung |
| `spike_first` | Experimentelle Prototypen vor der Implementierung | Erkundung von Machbarkeitsnachweisen |

### Codestruktur

| Feld | Bereich | Beschreibung |
|-------|-------|-------------|
| `functional_preference` | 0.0-1.0 | Höher = funktionaler (map/filter/reduce) |
| `max_function_length` | Beliebig | Durchschnittliche Funktionslänge in Zeilen |
| `complexity_tolerance` | `minimal`, `moderate`, `high` | Toleranz für Verschachtelungstiefe |
| `file_organization` | `co-located`, `domain_driven`, `layered` | Wie Codedateien organisiert sind |

### Fehlerbehandlung

| Philosophie | Beschreibung |
|----------|-------------|
| `graceful_degradation` | Try-catch mit Fehler-Rückgaben | Degradiert sanft und setzt die Ausführung fort |
| `fail_fast` | Wirft Fehler sofort | Validiert Eingaben, scheitert früh |
| `defensive` | Umfangreiche Validierung | Null-Checks, defensives Kopieren |

## Verhaltensdimensionen

### 1. Kognitiver Stil
- **Problemlösung**: Wie gehst du komplexe Probleme an?
- **Lernstil**: Wie lernst du neue Technologien?
- **Dokumentation**: Zuerst Code oder zuerst Kommentare?

### 2. Codestruktur
- **Funktionale Präferenz**: Imperativ vs. funktional
- **Funktionslänge**: Durchschnittliche Zeilen pro Funktion
- **Komplexität**: Minimale, moderate oder hohe Verschachtelungstoleranz
- **Organisation**: Co-located, domänengesteuert oder geschichtet

### 3. Benennung
- **Philosophie**: Beschreibend oder effizient?
- **Variablen**: camelCase, PascalCase, UPPER_SNAKE?
- **Typen**: Namenskonvention für Typen
- **Konstanten**: Namenskonvention für Konstanten

### 4. Fehlerbehandlung
- **Philosophie**: Ansatz für Fehler
- **Fail Fast**: Sofort werfen oder erst validieren?
- **Fehlerkontext**: Stack Traces oder nur bei Fehler?
- **Logging**: Silent, fatal, error, warn, info, debug?

### 5. Testing
- **Temperament**: Pragmatisch, TDD-Fanatiker oder explorativ?
- **Abdeckung**: Ziel-Schwellenwert für Abdeckung (0.0-1.0)
- **Extern**: Gegen echte APIs testen oder alles mocken?
- **Mocks**: Nur extern, gemischt oder minimal?

### 6. Code Review
- **Stil**: Kollaborativ, direkt oder mentorenhaft?
- **Schwerpunktbereiche**: Was zählt bei Reviews am meisten?
- **Kleinigkeiten**: Häufige Probleme, die Kommentare auslösen

## AI Personality Layer

### Voice
- **Tonalität**: Professionell, lässig, technisch, freundlich
- **Gewissheit**: Selbstbewusst mit Einschränkungen, sehr gewiss oder unsicher
- **Formalität**: 0.0 (lässig) bis 1.0 (förmlich)
- **Humor**: 0.0 bis 1.0
- **Enthusiasmus**: 0.0 bis 1.0
- **Direktheit**: 0.0 bis 1.0

### Code-Generierung
- **Muster bevorzugen**: Bibliotheken vs. Rohcode?
- **Erklärungen einbeziehen**: Immer, selektiv oder nie?
- **Kommentarstil**: Warum-fokussiert, nur was, oder wie-und-warum?
- **Docstrings**: JSDoc, TSDoc oder keine?

### Interaktion
- **Fragen**: Direkt mit Optionen, sokratisch oder erklärend?
- **Fehler**: Erklären und dann beheben, nur beheben oder nur bestätigen?
- **Vorschläge**: Hoch aber skeptisch, ausgewogen oder konservativ?

## Validierung

Eine gültige IdiomarkD-Datei muss enthalten:

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer"
}
```

Erforderliche Felder:
- ✅ `metadata` mit `identity`
- ✅ `behavioral` mit allen 6 Unterdimensionen

Optionale Felder:
- ⭕ `ai_personality`-Ebene
- ⭕ `environmental`-Ebene

## Confidence-Scores

Jede Analyse enthält Confidence-Scores (0.0-1.0):

- **Gesamt**: Durchschnitt aller Dimensionen
- **Pro Dimension**: Individuelle Confidence für jede Verhaltensdimension

**Interpretation der Scores:**
- **0.9-1.0**: Sehr sicher - klare Muster, reichlich Belege
- **0.7-0.8**: Sicher - starke Muster, gute Belege
- **0.5-0.6**: Moderat - einige Muster, begrenzte Belege
- **0.3-0.4**: Geringe Sicherheit - schwache Muster, minimale Belege
- **0.0-0.2**: Sehr geringe Sicherheit - keine klaren Muster, unzureichende Daten

## Dateistruktur

```
your-project/
├── docs/
│   └── idiomarkd/
│       ├── GETTING_STARTED.md (diese Datei)
│       ├── API_REFERENCE.md
│       ├── FIELD_DEFINITIONS.md
│       └── ...
├── packages/
│   ├── core/
│   │   └── src/
│   │       ├── types-dev.ts (Typdefinitionen)
│   │       ├── schemas-dev.ts (Zod-Schemata)
│   │       ├── validator-dev.ts (Validierungslogik)
│   │       ├── analyzer-dev.ts (Verhaltensanalyse)
│   │       └── integration-dev.ts (plattformagnostische API)
│   ├── cli/
│   │   └── src/
│   │       └── commands/
│   │           └── extract-developer.ts (CLI-Extraktion)
│   ├── adapters/
│   │   └── github/
│   │       └── src/
│   │           ├── index.ts (GitHub-Adapter)
│   │           └── developer-extractor.ts (Codebeispiel-Fetcher)
│   └── vscode-extension/
│       └── src/
│           └── extension.ts (VS Code Extension)
```

## Nächste Schritte

1. **Profil erstellen** - Per Extraktion oder manuelle Erstellung
2. **Validieren** - Struktur mit der CLI prüfen
3. **Integrieren** - In deinem Editor verwenden (VS Code, Cursor usw.)
4. **Iterieren** - Bei der Nutzung verfeinern

## Fehlerbehebung

### Extraktion schlägt fehl

**Problem**: "No code samples found"
- **Ursache**: Private Repositories oder keine TypeScript/JavaScript-Dateien
- **Lösung**: `repo`-Scope zum Token hinzufügen, prüfen, dass die Repositories Codedateien haben

**Problem**: "GitHub authentication failed"
- **Ursache**: Ungültiges oder abgelaufenes Token
- **Lösung**: Neues Token generieren, Berechtigungen prüfen

### Validierungsfehler

**Problem**: "Invalid IdiomarkD file"
- **Ursache**: Fehlende Pflichtfelder, falsche Enum-Werte
- **Lösung**: Profil gegen das Schema prüfen, Fehler beheben

### Integrationsprobleme

**Problem**: "Profil wird in Cursor nicht angewendet"
- **Ursache**: Umgebungsvariable nicht korrekt gesetzt
- **Lösung**: `IdiomarkD_PROFILE` mit vollständigem Pfad setzen, Cursor neu starten

**Problem**: "Copilot erkennt das Profil nicht"
- **Ursache**: Nur-Konfiguration-API, eingeschränkte Copilot-Funktionen
- **Lösung**: Codekommentare mit Hinweisen und benutzerdefinierte Snippets verwenden

## Ressourcen

- [Installationshandbuch](/installation) - Vollständige Idiomark-Protokoll-Installation
- [Testhandbuch](TESTING.md) - Wie man IdiomarkD testet
- [API-Referenz](API_REFERENCE.md) - Vollständige API-Dokumentation
- Integration Guide - Integration in Tools
- Field Definitions - Detaillierte Felderklärungen

## Support

- **GitHub Issues**: https://github.com/idiomark/idiomarkengine/issues
- **Discussions**: https://github.com/orgs/idiomark-community/discussions
