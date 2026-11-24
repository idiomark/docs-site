# IdiomarkD – Idiomark for Developers

IdiomarkD (Idiomark for Developers) ist ein PEP (Idiomark Enhancement Proposal) zur Analyse verhaltensbasierter Entwicklermuster aus Codebeispielen.

## Was ist IdiomarkD?

IdiomarkD erfasst, wie Entwickler Code schreiben, nicht nur was sie schreiben. Es analysiert:

| Dimension | Analysiert | Beispiel-Erkennung |
|-----------|----------|-------------------|
| **Kognitiver Stil** | Schleifenmuster, Kommentare, Iterationen | `for`-Schleifen vs. `.map()`, TODO/FIXME-Frequenz |
| **Codestruktur** | Funktionslänge, Verschachtelungstiefe, Organisation | 3-fach verschachtelt = hohe Komplexitätstoleranz |
| **Benennung** | Variablenkonventionen, Abkürzungen | `camelCase` vs. `UPPER_SNAKE` |
| **Fehlerbehandlung** | try/catch-Muster, Logging | Graceful Degradation vs. Fail-fast |
| **Testing** | Test-zu-Code-Verhältnis, Mock-Strategie | TDD-Fanatiker vs. explorativ |
| **Code-Review** | Kommentare, Dokumentationsstil | Kollaborativ vs. direkt |

## Architektur {#architecture}

IdiomarkD läuft als eigenständiger API-Server zur Isolation:

```
Main API (3000)    → Social media personality extraction
Idiomark-Fun API (3002) → Social media personality roasts
IdiomarkD API (4000)    → Developer code analysis ← YOU ARE HERE
```

## Schnellstart

### Option 1: Web-Playground

Besuche [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

### Option 2: Direkt über die API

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

### Option 3: Programmatisch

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

## API-Referenz

### POST /api/v1/analyze

Analysiert Codebeispiele auf verhaltensbasierte Muster.

**Anfrage:**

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

**Antwort:**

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

## Verhaltensdimensionen

### Kognitiver Stil

Wie Entwickler an Probleme herangehen:

| Wert | Beschreibung |
|-------|-------------|
| `iterative_refinement` | Baut inkrementell mit Schleifen und Verfeinerung |
| `divide_conquer` | Zerlegt Probleme in kleine, isolierte Module |
| `mvp_first` | Bringt zuerst die grundlegende Funktionalität ans Laufen |
| `spike_first` | Experimentelle Prototypen vor der Implementierung |

### Codestruktur

Wie Entwickler Code organisieren:

| Feld | Werte |
|-------|--------|
| `function_length_preference` | `short` (&lt;10 Zeilen), `medium` (10-30), `long` (&gt;30) |
| `nesting_tolerance` | `minimal` (1-2), `moderate` (3-4), `high` (5+) |
| `organization_style` | `co-located`, `domain_driven`, `layered` |

### Namenskonventionen

Benennungsmuster für Variablen und Funktionen:

| Konvention | Beispiel |
|------------|---------|
| `camelCase` | `userName`, `getUserById` |
| `PascalCase` | `UserName`, `GetUserById` |
| `UPPER_SNAKE` | `USER_NAME`, `MAX_RETRIES` |
| `kebab-case` | `user-name` (Dateien) |

### Fehlerbehandlung

Ansatz bei Fehlern und Ausfällen:

| Ansatz | Beschreibung |
|----------|-------------|
| `graceful_degradation` | Try-catch mit Fallbacks, setzt die Ausführung fort |
| `fail_fast` | Wirft bei ungültiger Eingabe sofort |
| `defensive` | Umfangreiche Validierung, Null-Checks |

### Teststrategie

| Strategie | Beschreibung |
|----------|-------------|
| `tdd_zealot` | Tests zuerst, 100 % Coverage-Ziel |
| `pragmatic` | Tests für kritische Pfade, 70 % Coverage |
| `exploratory` | Manuelles Testen, minimale automatisierte Tests |

### Code-Review-Stil

| Stil | Beschreibung |
|-------|-------------|
| `collaborative` | Vorschläge, Erklärungen, Lehren |
| `direct` | Kompaktes Feedback, fokussiert auf Probleme |
| `mentoring` | Detaillierte Erklärungen, Codebeispiele |

## Confidence-Werte

Jede Analyse enthält Confidence-Werte (0.0-1.0):

| Score | Interpretation |
|-------|----------------|
| 0.9-1.0 | Sehr sicher - klare Muster, reichlich Belege |
| 0.7-0.8 | Sicher - starke Muster, gute Belege |
| 0.5-0.6 | Moderat - einige Muster, begrenzte Belege |
| 0.3-0.4 | Niedrig - schwache Muster, minimale Belege |
| 0.0-0.2 | Sehr niedrig - keine klaren Muster, unzureichende Daten |

## Limits

| Limit | Wert |
|-------|-------|
| Max. Samples pro Anfrage | 100 |
| Max. Sample-Größe | 100 KB |
| Rate-Limit | 100 Anfragen/Minute/IP |

## Den Server betreiben

```bash
# From repository root
cd packages/idiomarkd-api
pnpm install
pnpm dev

# Server runs on http://localhost:4000
```

## v1 vs. v2

| Version | Was | Status |
|---------|------|--------|
| **v1** | Statische Code-Analyse (aktuell) | ✅ Implementiert |
| **v2** | Git-Historie-/Evolutionsmuster | 📋 Geplant |

IdiomarkD v2 wird analysieren:
- Commit-Muster (iterativ vs. Big-Bang)
- Churn-Analyse (geänderte Dateien pro Commit)
- PR-/Issue-Kollaborationsstil
- Zeit bis zur Fehlerbehebung

## Verwandt

- [IdiomarkD-Dokumentation](/idiomarkd) - Vollständige IdiomarkD-Referenz
- [Core-Paket](https://github.com/idiomark/idiomarkengine/tree/main/packages/core)
- [Web-Playground](http://localhost:3000/playground/idiomarkd)
