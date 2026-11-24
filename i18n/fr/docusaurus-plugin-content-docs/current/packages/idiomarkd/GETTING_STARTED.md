# Guide de démarrage d'IdiomarkD

Guide de démarrage rapide pour utiliser IdiomarkD (Idiomark for Developers) afin de capturer et d'appliquer des profils comportementaux de développeurs.

## Qu'est-ce qu'IdiomarkD ?

IdiomarkD étend Idiomark spécifiquement pour les développeurs. Il capture :

- **Couche comportementale** : votre approche des problèmes, la structuration du code, le nommage, la gestion des erreurs, les tests et la revue de code
- **Couche personnalité IA** : comment les outils d'IA doivent vous représenter et générer du code pour vous
- **Couche environnementale** (optionnelle) : préférences d'éditeur comme le thème et la taille de police

## Pourquoi IdiomarkD ?

Le code généré par IA ne « sonne » souvent pas comme le vôtre, car :

1. **Style incohérent** : nommage variable, schémas de commentaires différents
2. **Mauvaise approche** : fonctionnel quand vous préférez l'impératif, itératif quand vous préférez le récursif
3. **Contexte manquant** : l'IA ne connaît pas votre philosophie de gestion des erreurs
4. **Commentaires génériques** : des explications quand vous préférez la concision, du verbeux quand vous préférez le détail

IdiomarkD résout ces problèmes en fournissant des **profils comportementaux lisibles par machine** que les outils d'IA peuvent consommer.

## Démarrage rapide

### Option 1 : Playground web (le plus simple)

1. Démarrez le serveur API IdiomarkD :
   ```bash
   cd packages/idiomarkd-api
   pnpm dev
   ```

2. Rendez-vous sur [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

3. Collez des échantillons de code et cliquez sur « Analyze »

### Option 2 : API HTTP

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

### Option 3 : Créer un profil IdiomarkD

**Option A : Création manuelle**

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

**Option B : Extraction depuis votre code**

```bash
# Using the CLI
idiomark extract:developer --github -u <your-username> -t <your-token> --output my-profile.idiomarkd.json
```

### 2. Valider votre profil

```bash
idiomark validate my-profile.idiomarkd.json
```

### 3. Utiliser votre profil

**Extension VS Code** (voir [Extension VS Code](/vscode-extension))

1. Ouvrez la palette de commandes (`Ctrl+Shift+P` ou `Cmd+Shift+P`)
2. Sélectionnez « IdiomarkD: Load Profile »
3. Sélectionnez votre fichier `my-profile.idiomarkd.json`
4. Le profil se charge et la barre d'état se met à jour

**Intégration Cursor** (voir [Intégration Cursor](/ide-integrations))

```bash
export IdiomarkD_PROFILE=/path/to/my-profile.idiomarkd.json
cursor .
```

## Comprendre votre profil

### Style cognitif

| Valeur | Description | Exemple |
|-------|-------------|---------|
| `iterative_refinement` | Construit des solutions par itérations successives | Améliore progressivement le code avec des tests |
| `divide_conquer` | Découpe les problèmes en petits modules | Séparation nette des responsabilités |
| `mvp_first` | Fait fonctionner l'essentiel d'abord | Prototypage rapide avant raffinement |
| `spike_first` | Prototypes expérimentaux avant implémentation | Exploration par preuve de concept |

### Structure du code

| Champ | Plage | Description |
|-------|-------|-------------|
| `functional_preference` | 0.0-1.0 | Plus élevé = plus fonctionnel (map/filter/reduce) |
| `max_function_length` | Quelconque | Longueur moyenne des fonctions en lignes |
| `complexity_tolerance` | `minimal`, `moderate`, `high` | Tolérance à la profondeur d'imbrication |
| `file_organization` | `co-located`, `domain_driven`, `layered` | Organisation des fichiers de code |

### Gestion des erreurs

| Philosophie | Description |
|----------|-------------|
| `graceful_degradation` | Try-catch avec retour d'erreurs | Se dégrade proprement, poursuit l'exécution |
| `fail_fast` | Lève les erreurs immédiatement | Valide les entrées, échoue tôt |
| `defensive` | Validation extensive | Vérifications de null, copies défensives |

## Dimensions comportementales

### 1. Style cognitif
- **Résolution de problèmes** : comment abordez-vous les problèmes complexes ?
- **Style d'apprentissage** : comment apprenez-vous les nouvelles technologies ?
- **Documentation** : code d'abord ou commentaires d'abord ?

### 2. Structure du code
- **Préférence fonctionnelle** : impératif vs fonctionnel
- **Longueur des fonctions** : lignes moyennes par fonction
- **Complexité** : tolérance d'imbrication minimale, modérée ou élevée
- **Organisation** : co-localisée, orientée domaine ou en couches

### 3. Nommage
- **Philosophie** : descriptif ou efficace ?
- **Variables** : camelCase, PascalCase, UPPER_SNAKE ?
- **Types** : convention de nommage des types
- **Constantes** : convention de nommage des constantes

### 4. Gestion des erreurs
- **Philosophie** : approche des erreurs
- **Fail Fast** : lever immédiatement ou valider d'abord ?
- **Contexte d'erreur** : piles d'appels ou seulement en cas d'erreur ?
- **Journalisation** : silent, fatal, error, warn, info, debug ?

### 5. Tests
- **Tempérament** : pragmatique, fervent du TDD ou exploratoire ?
- **Couverture** : seuil de couverture visé (0.0-1.0)
- **Externe** : tester contre de vraies API ou tout mocker ?
- **Mocks** : externes uniquement, mixte ou minimal ?

### 6. Revue de code
- **Style** : collaboratif, direct ou bienveillant ?
- **Points d'attention** : qu'importe le plus lors des revues ?
- **Nit Picks** : détails récurrents qui déclenchent des commentaires

## Couche personnalité IA

### Voix
- **Ton** : professionnel, décontracté, technique, amical
- **Certitude** : assuré avec des atténuations, très certain ou incertain
- **Formalité** : 0.0 (décontracté) à 1.0 (formel)
- **Humour** : 0.0 à 1.0
- **Enthousiasme** : 0.0 à 1.0
- **Franc-direct** : 0.0 à 1.0

### Génération de code
- **Préférence pour les schémas** : bibliothèques plutôt que code brut ?
- **Explications incluses** : toujours, sélectivement ou jamais ?
- **Style de commentaires** : centré sur le pourquoi, le quoi uniquement, ou comment-et-pourquoi ?
- **Docstrings** : JSDoc, TSDoc ou aucune ?

### Interaction
- **Questions** : direct avec options, socratique ou explicatif ?
- **Erreurs** : expliquer puis corriger, corriger sans expliquer, ou simple constat ?
- **Suggestions** : élevé mais sceptique, équilibré ou conservateur ?

## Validation

Un fichier IdiomarkD valide doit contenir :

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer"
}
```

Champs obligatoires :
- ✅ `metadata` avec `identity`
- ✅ `behavioral` avec les 6 sous-dimensions

Champs optionnels :
- ⭕ couche `ai_personality`
- ⭕ couche `environmental`

## Scores de confiance

Toute analyse inclut des scores de confiance (0.0-1.0) :

- **Global** : moyenne de toutes les dimensions
- **Par dimension** : confiance individuelle pour chaque dimension comportementale

**Interprétation des scores :**
- **0.9-1.0** : très confiante — schémas nets, abondance d'indices
- **0.7-0.8** : confiante — schémas solides, bons indices
- **0.5-0.6** : modérée — quelques schémas, indices limités
- **0.3-0.4** : faible confiance — schémas ténus, indices minimaux
- **0.0-0.2** : très faible confiance — aucun schéma net, données insuffisantes

## Structure des fichiers

```
your-project/
├── docs/
│   └── idiomarkd/
│       ├── GETTING_STARTED.md (this file)
│       ├── API_REFERENCE.md
│       ├── FIELD_DEFINITIONS.md
│       └── ...
├── packages/
│   ├── core/
│   │   └── src/
│   │       ├── types-dev.ts (type definitions)
│   │       ├── schemas-dev.ts (Zod schemas)
│   │       ├── validator-dev.ts (validation logic)
│   │       ├── analyzer-dev.ts (behavioral analysis)
│   │       └── integration-dev.ts (platform-agnostic API)
│   ├── cli/
│   │   └── src/
│   │       └── commands/
│   │           └── extract-developer.ts (CLI extraction)
│   ├── adapters/
│   │   └── github/
│   │       └── src/
│   │           ├── index.ts (GitHub adapter)
│   │           └── developer-extractor.ts (code sample fetcher)
│   └── vscode-extension/
│       └── src/
│           └── extension.ts (VS Code extension)
```

## Prochaines étapes

1. **Créer un profil** - via extraction ou création manuelle
2. **Valider** - vérifier la structure avec la CLI
3. **Intégrer** - utiliser dans votre éditeur (VS Code, Cursor, etc.)
4. **Itérer** - affiner au fil de l'utilisation

## Dépannage

### Échec de l'extraction

**Problème** : « No code samples found »
- **Cause** : dépôts privés ou absence de fichiers TypeScript/JavaScript
- **Solution** : ajouter le scope `repo` au token, vérifier que les dépôts contiennent des fichiers de code

**Problème** : « GitHub authentication failed »
- **Cause** : token invalide ou expiré
- **Solution** : générer un nouveau token, vérifier les permissions

### Erreurs de validation

**Problème** : « Invalid IdiomarkD file »
- **Cause** : champs obligatoires manquants, valeurs d'énumération incorrectes
- **Solution** : comparer le profil au schéma, corriger les erreurs

### Problèmes d'intégration

**Problème** : « Profile not applying in Cursor »
- **Cause** : variable d'environnement mal définie
- **Solution** : définir `IdiomarkD_PROFILE` avec le chemin complet, redémarrer Cursor

**Problème** : « Copilot not recognizing profile »
- **Cause** : API de configuration uniquement, fonctionnalités Copilot limitées
- **Solution** : utiliser des commentaires de code avec indices, snippets personnalisés

## Ressources

- [Guide d'installation](/installation) - Installation complète du protocole Idiomark
- [Guide de test](TESTING.md) - Comment tester IdiomarkD
- [Référence API](API_REFERENCE.md) - Documentation API complète
- Integration Guide - Comment intégrer avec les outils
- Field Definitions - Explications détaillées des champs

## Assistance

- **GitHub Issues** : https://github.com/idiomark/idiomarkengine/issues
- **Discussions** : https://github.com/orgs/idiomark-community/discussions
