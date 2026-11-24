# IdiomarkD - Idiomark pour les développeurs

IdiomarkD (Idiomark for Developers) est une **PEP (Idiomark Enhancement Proposal)** pour l'analyse des schémas comportementaux de développeurs à partir d'échantillons de code.

## v1 : Analyse comportementale statique

Analyse les schémas comportementaux des développeurs à partir d'échantillons de code statiques — aucun historique git requis.

### Ce qui est analysé

| Dimension | Analyse | Exemple |
|-----------|----------|--------|
| **Style cognitif** | Schémas de boucles, commentaires, itérations | Boucles `for` vs `.map()`, fréquence des TODO/FIXME |
| **Structure du code** | Longueur des fonctions, profondeur d'imbrication, organisation | 3 niveaux imbriqués = tolérance de complexité élevée |
| **Nommage** | Conventions de variables, abréviations | `camelCase` vs `UPPER_SNAKE` |
| **Gestion des erreurs** | Schémas try/catch, journalisation | Dégradation gracieuse vs fail-fast |
| **Tests** | Ratio tests/code, stratégie de mocks | Fervent du TDD vs exploratoire |
| **Revue de code** | Commentaires, style de documentation | Collaboratif vs direct |

---

## Endpoint API

### POST /api/v1/analyze

Analyse les échantillons de code à la recherche de schémas comportementaux de développeurs.

**URL de base :** `http://localhost:4000`

#### Requête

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

**Limites :**
- 100 échantillons maximum par requête
- 100 Ko maximum par échantillon
- Limité à 100 requêtes/minute

#### Réponse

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

## Utilisation de la CLI

```bash
# Analyze local codebase
npx @idiomark/core analyze-code ./src --format=idiomarkd

# Analyze specific file
npx @idiomark/core analyze-code ./src/components/Button.tsx --format=idiomarkd

# Save to file
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd
```

---

## v2 : Schémas d'évolution (prévu)

Travaux futurs — analyse de l'historique git et des schémas de commits.

**Fonctionnalités prévues :**
- Détection des schémas de commits (itératif vs big-bang)
- Analyse du churn (fichiers modifiés par commit)
- Style de collaboration PR/issue
- Délai de correction
- Réactivité aux revues de code

Voir : [Travaux futurs v2](/idiomarkd/v2-future)

---

## Vérification de l'état de santé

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

## Variables d'environnement

| Variable | Description | Valeur par défaut |
|----------|-------------|---------|
| `PORT` | Port du serveur | 4000 |
| `HOST` | Hôte du serveur | 0.0.0.0 |
| `GITHUB_TOKEN` | Token API GitHub (usage futur) | - |
| `RATE_LIMIT_PER_MIN` | Requêtes par minute | 100 |
| `LOG_LEVEL` | Verbosité de la journalisation | info |

---

## Types TypeScript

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

## Architecture

IdiomarkD v1 fonctionne sur le **port 4000** en tant que service séparé :

| Service | Port | Objectif |
|---------|------|---------|
| **API principale** | 3000 | Idiomark pour les profils de réseaux sociaux |
| **API IdiomarkD** | 4000 | Analyse comportementale statique pour les développeurs |

**Pourquoi séparé ?**
- IdiomarkD est intensif en CPU (analyse de code)
- La limite de débit de l'API GitHub n'affecte pas l'API principale
- Déploiement/rollback indépendants
- Mise à l'échelle séparée possible

---

## À voir aussi

- [Guide du SDK](../sdk.md) - Utilisation programmatique d'Idiomark
- [Référence CLI](../cli.md) - Outils en ligne de commande
