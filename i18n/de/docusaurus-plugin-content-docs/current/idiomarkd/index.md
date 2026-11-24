# IdiomarkD - Idiomark for Developers

IdiomarkD (Idiomark für Entwickler) ist ein **PEP (Idiomark Enhancement Proposal)** zur Analyse verhaltensbezogener Entwicklermuster aus Codebeispielen.

## v1: Statische Verhaltensanalyse

Analysiert verhaltensbezogene Entwicklermuster aus statischen Codebeispielen - keine Git-Historie erforderlich.

### Was analysiert wird

| Dimension | Analyse | Beispiel |
|-----------|----------|--------|
| **Kognitiver Stil** | Schleifenmuster, Kommentare, Iterationen | `for`-Schleifen vs. `.map()`, TODO/FIXME-Häufigkeit |
| **Codestruktur** | Funktionslänge, Verschachtelungstiefe, Organisation | 3-fach verschachtelt = hohe Komplexitätstoleranz |
| **Benennung** | Variablenkonventionen, Abkürzungen | `camelCase` vs. `UPPER_SNAKE` |
| **Fehlerbehandlung** | try/catch-Muster, Logging | Graceful Degradation vs. Fail-fast |
| **Testing** | Test-zu-Code-Verhältnis, Mock-Strategie | TDD-Fanatiker vs. explorativ |
| **Code Review** | Kommentare, Dokumentationsstil | Kollaborativ vs. direkt |

---

## API-Endpunkt

### POST /api/v1/analyze

Analysiert Codebeispiele auf verhaltensbezogene Entwicklermuster.

**Basis-URL:** `http://localhost:4000`

#### Anfrage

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

**Limits:**
- Max. 100 Beispiele pro Anfrage
- Max. 100KB pro Beispiel
- Rate-Limit von 100 Anfragen/Minute

#### Antwort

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

## CLI-Nutzung

```bash
# Analyze local codebase
npx @idiomark/core analyze-code ./src --format=idiomarkd

# Analyze specific file
npx @idiomark/core analyze-code ./src/components/Button.tsx --format=idiomarkd

# Save to file
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd
```

---

## v2: Evolutionsmuster (geplant)

Zukünftige Arbeit - Git-Historie und Commit-Musteranalyse.

**Geplante Funktionen:**
- Commit-Mustererkennung (iterativ vs. Big-Bang)
- Churn-Analyse (geänderte Dateien pro Commit)
- PR/Issue-Kollaborationsstil
- Fix-Durchlaufzeit
- Code-Review-Reaktionsfähigkeit

Siehe: [v2 Zukunftarbeiten](/idiomarkd/v2-future)

---

## Health Check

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

## Umgebungsvariablen

| Variable | Beschreibung | Standard |
|----------|-------------|---------|
| `PORT` | Server-Port | 4000 |
| `HOST` | Server-Host | 0.0.0.0 |
| `GITHUB_TOKEN` | GitHub-API-Token (zukünftige Nutzung) | - |
| `RATE_LIMIT_PER_MIN` | Anfragen pro Minute | 100 |
| `LOG_LEVEL` | Logging-Ausführlichkeit | info |

---

## TypeScript-Typen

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

## Architektur

IdiomarkD v1 läuft als separater Dienst auf **Port 4000**:

| Dienst | Port | Zweck |
|---------|------|---------|
| **Main API** | 3000 | Idiomark für Social-Media-Profile |
| **IdiomarkD API** | 4000 | Statische Verhaltensanalyse für Entwickler |

**Warum getrennt?**
- IdiomarkD ist CPU-intensiv (Code-Parsing)
- GitHub-API-Rate-Limiting betrifft die Main API nicht
- Unabhängiges Deployment/Rollback
- Kann separat skaliert werden

---

## Siehe auch

- [SDK-Handbuch](../sdk.md) - Programmatische Idiomark-Nutzung
- [CLI-Referenz](../cli.md) - Kommandozeilen-Tools
