# IdiomarkD — Idiomark pour développeurs

IdiomarkD (Idiomark for Developers) est une PEP (Idiomark Enhancement Proposal) pour analyser les schémas comportementaux des développeurs à partir d'échantillons de code.

## Qu'est-ce qu'IdiomarkD ?

IdiomarkD capture comment les développeurs écrivent du code, pas seulement ce qu'ils écrivent. Il analyse :

| Dimension | Analyse | Exemple de détection |
|-----------|----------|-------------------|
| **Style cognitif** | Schémas de boucles, commentaires, itérations | Boucles `for` vs `.map()`, fréquence des TODO/FIXME |
| **Structure du code** | Longueur des fonctions, profondeur d'imbrication, organisation | Imbrication sur 3 niveaux = forte tolérance à la complexité |
| **Nommage** | Conventions de variables, abréviations | `camelCase` vs `UPPER_SNAKE` |
| **Gestion d'erreurs** | Schémas try/catch, journalisation | Dégradation progressive vs fail-fast |
| **Tests** | Ratio tests/code, stratégie de mock | Intégriste TDD vs exploratoire |
| **Revue de code** | Commentaires, style de documentation | Collaboratif vs direct |

## Architecture {#architecture}

IdiomarkD s'exécute comme un serveur API autonome pour l'isolation :

```
Main API (3000)    → Social media personality extraction
Idiomark-Fun API (3002) → Social media personality roasts
IdiomarkD API (4000)    → Developer code analysis ← YOU ARE HERE
```

## Démarrage rapide

### Option 1 : playground web

Visitez [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

### Option 2 : API directe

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

### Option 3 : programmatique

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

## Référence API

### POST /api/v1/analyze

Analyse des échantillons de code pour en extraire les schémas comportementaux.

**Requête :**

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

**Réponse :**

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

## Dimensions comportementales

### Style cognitif

Comment les développeurs abordent les problèmes :

| Valeur | Description |
|-------|-------------|
| `iterative_refinement` | Construit de façon incrémentale avec des boucles et raffinements |
| `divide_conquer` | Décompose les problèmes en petits modules isolés |
| `mvp_first` | Fait fonctionner les fonctionnalités de base en premier |
| `spike_first` | Prototypes expérimentaux avant implémentation |

### Structure du code

Comment les développeurs organisent leur code :

| Champ | Valeurs |
|-------|--------|
| `function_length_preference` | `short` (&lt;10 lignes), `medium` (10-30), `long` (&gt;30) |
| `nesting_tolerance` | `minimal` (1-2), `moderate` (3-4), `high` (5+) |
| `organization_style` | `co-located`, `domain_driven`, `layered` |

### Conventions de nommage

Schémas de nommage des variables et fonctions :

| Convention | Exemple |
|------------|---------|
| `camelCase` | `userName`, `getUserById` |
| `PascalCase` | `UserName`, `GetUserById` |
| `UPPER_SNAKE` | `USER_NAME`, `MAX_RETRIES` |
| `kebab-case` | `user-name` (fichiers) |

### Gestion des erreurs

Approche des erreurs et des échecs :

| Approche | Description |
|----------|-------------|
| `graceful_degradation` | Try-catch avec solutions de repli, poursuit l'exécution |
| `fail_fast` | Lève immédiatement en cas d'entrée invalide |
| `defensive` | Validation extensive, vérifications null |

### Stratégie de test

| Stratégie | Description |
|----------|-------------|
| `tdd_zealot` | Tests en premier, objectif de couverture 100 % |
| `pragmatic` | Tests pour les chemins critiques, couverture 70 % |
| `exploratory` | Tests manuels, tests automatisés minimaux |

### Style de revue de code

| Style | Description |
|-------|-------------|
| `collaborative` | Suggestions, explications, enseignement |
| `direct` | Retours concis, centrés sur les problèmes |
| `mentoring` | Explications détaillées, exemples de code |

## Scores de confiance

Toute l'analyse inclut des scores de confiance (0,0-1,0) :

| Score | Interprétation |
|-------|----------------|
| 0.9-1.0 | Très confiant — motifs clairs, preuves abondantes |
| 0.7-0.8 | Confiant — motifs marqués, bonnes preuves |
| 0.5-0.6 | Modéré — quelques motifs, preuves limitées |
| 0.3-0.4 | Faible — motifs ténus, preuves minimes |
| 0.0-0.2 | Très faible — pas de motifs clairs, données insuffisantes |

## Limites

| Limite | Valeur |
|-------|-------|
| Échantillons max par requête | 100 |
| Taille max d'échantillon | 100 Ko |
| Limite de débit | 100 requêtes/minute/IP |

## Lancer le serveur

```bash
# From repository root
cd packages/idiomarkd-api
pnpm install
pnpm dev

# Server runs on http://localhost:4000
```

## v1 vs v2

| Version | Quoi | Statut |
|---------|------|--------|
| **v1** | Analyse statique de code (actuelle) | ✅ Implémentée |
| **v2** | Schémas d'évolution/historique Git | 📋 Planifiée |

IdiomarkD v2 analysera :
- Les schémas de commits (itératif vs big-bang)
- L'analyse de churn (fichiers modifiés par commit)
- Le style de collaboration PR/issue
- Le délai de correction

## En rapport

- [Documentation IdiomarkD](/idiomarkd) - Référence complète d'IdiomarkD
- [Paquet Core](https://github.com/idiomark/idiomarkengine/tree/main/packages/core)
- [Playground web](http://localhost:3000/playground/idiomarkd)
