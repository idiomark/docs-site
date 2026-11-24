---
title: Extension VS Code | Profils développeurs IdiomarkD
description: Chargez et appliquez des profils IdiomarkD (Idiomark pour développeurs) directement dans Visual Studio Code. Transformez le style de code, générez des commentaires et appliquez la personnalité du développeur à votre flux de travail.
keywords: [vscode, visual studio code, extension, idiomarkd, developer profile, code style, personality, copilot]
sidebar_position: 12
---

# Extension VS Code IdiomarkD

Chargez et appliquez des profils IdiomarkD (Idiomark pour développeurs) dans Visual Studio Code pour transformer le style de code, générer des commentaires personnalisés et appliquer les traits de personnalité du développeur à votre flux de travail de codage.

## Aperçu {#overview}

L'extension VS Code IdiomarkD permet aux développeurs de charger leurs profils de personnalité directement dans leur environnement de développement. Une fois chargé, le profil peut transformer le code pour correspondre à votre style préféré, générer des commentaires dans votre voix et offrir une expérience de codage cohérente.

```mermaid
flowchart LR
    A[Load .idiomarkd.json] --> B[Profile Active]
    B --> C{Apply Profile}
    C --> D[Code Transformation]
    C --> E[Comment Generation]
    C --> F[Style Enforcement]
```

## Fonctionnalités

| Fonctionnalité | Description |
|---------|-------------|
| **Chargement de profil** | Charger des profils IdiomarkD via un sélecteur de fichiers ou la configuration |
| **Indicateur dans la barre d'état** | Affiche le profil développeur actif et son état dans la barre d'état |
| **Transformation de code** | Appliquer les préférences de style de code (nommage, commentaires, gestion des erreurs) |
| **Génération de commentaires** | Générer des commentaires correspondant à votre style de développeur |
| **Configuration** | Gérer le profil actif et les paramètres via les paramètres VS Code |
| **Palette de commandes** | Accès rapide à toutes les commandes IdiomarkD via Ctrl+Shift+P |

## Installation

### Depuis les sources (build de développement)

L'extension est actuellement en développement. Installez-la manuellement :

1. **Construire l'extension :**
   ```bash
   cd packages/vscode-extension
   pnpm install
   pnpm run build
   ```

2. **Installer dans VS Code :**
   - Ouvrez VS Code
   - Appuyez sur `F5` pour lancer l'Extension Development Host
   - Ou installez manuellement :
     - Naviguez vers `Extensions: Install from VSIX...` dans la palette de commandes
     - Sélectionnez le paquet d'extension construit

### Installation manuelle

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

Puis chargez l'extension :
1. Ouvrez VS Code
2. Allez dans Extensions (`Ctrl+Shift+X` / `Cmd+Shift+X`)
3. Cliquez sur le menu « ... » en haut à droite
4. Sélectionnez « Install from VSIX... »
5. Choisissez le fichier `.vsix` généré

:::note
L'extension sera disponible sur le Marketplace Visual Studio Code dans une version future.
:::

## Utilisation

### Charger un profil

Chargez un profil IdiomarkD pour l'activer dans votre espace de travail :

1. Ouvrez la palette de commandes (`Ctrl+Shift+P` ou `Cmd+Shift+P`)
2. Tapez `IdiomarkD: Load Profile` et sélectionnez-le
3. Choisissez un fichier `.idiomarkd.json` via le sélecteur de fichiers
4. Le profil se charge et la barre d'état se met à jour pour afficher le profil actif

```
┌─────────────────────────────────────────────────┐
│ VS Code Status Bar                              │
│ ... | $(account) Your Name | ...                │
│      └── IdiomarkD Profile Indicator                 │
└─────────────────────────────────────────────────┘
```

### Appliquer un profil

Appliquez votre profil chargé pour transformer le code dans l'éditeur actif :

1. Ouvrez un fichier dans l'éditeur
2. (Facultatif) Sélectionnez une portion de code, ou ne sélectionnez rien pour transformer tout le fichier
3. Ouvrez la palette de commandes (`Ctrl+Shift+P` ou `Cmd+Shift+P`)
4. Tapez `IdiomarkD: Apply Active Profile` et sélectionnez-le
5. Le code se transforme pour correspondre aux préférences de style de votre profil

:::tip
Si aucune sélection n'est faite, tout le document sera transformé. Sélectionnez des blocs de code spécifiques pour ne transformer que ces sections.
:::

### Consulter les informations du profil

Consultez les détails de votre profil actuellement chargé :

1. Ouvrez la palette de commandes (`Ctrl+Shift+P` ou `Cmd+Shift+P`)
2. Tapez `IdiomarkD: Show Active Profile` et sélectionnez-le
3. Un nouveau document Markdown s'ouvre avec les détails de votre profil :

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

### Effacer un profil

Supprimez le profil actif :

1. Ouvrez la palette de commandes (`Ctrl+Shift+P` ou `Cmd+Shift+P`)
2. Tapez `IdiomarkD: Clear Profile` et sélectionnez-le
3. Le profil est déchargé et la barre d'état se met à jour

## Référence des commandes

| Commande | Description | Raccourci clavier |
|---------|-------------|-------------------|
| `IdiomarkD: Load Profile` | Charger un profil IdiomarkD depuis un fichier | - |
| `IdiomarkD: Apply Active Profile` | Appliquer le profil chargé à l'éditeur actif | - |
| `IdiomarkD: Show Active Profile` | Afficher les détails du profil dans un nouveau document | - |
| `IdiomarkD: Clear Profile` | Supprimer le profil actif | - |

## Configuration

Configurez l'extension dans les paramètres VS Code (`Ctrl+,` ou `Cmd+,`). Recherchez « IdiomarkD » pour trouver tous les paramètres disponibles :

### Référence des paramètres

| Paramètre | Type | Défaut | Description |
|---------|------|---------|-------------|
| `idiomarkd.activeProfile` | `string` | `""` | Chemin vers le fichier de profil IdiomarkD actif. Définissez-le pour charger automatiquement un profil au démarrage. |
| `idiomarkd.showStatusBar` | `boolean` | `true` | Afficher l'indicateur IdiomarkD dans la barre d'état |
| `idiomarkd.autoApply` | `boolean` | `false` | Appliquer automatiquement le profil au nouveau code (expérimental) |

### Définir via JSON

Ajoutez ceci à votre `settings.json` :

```json
{
  "idiomarkd.activeProfile": "/path/to/your/profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true,
  "idiomarkd.autoApply": false
}
```

### Paramètres d'espace de travail

Pour la cohérence d'équipe, ajoutez les paramètres IdiomarkD à votre `.vscode/settings.json` :

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/team-profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true
}
```

## Structure d'un profil

Les profils IdiomarkD sont des fichiers JSON avec `profile_type: "developer"`. Ils capturent votre style de codage, vos préférences et vos schémas comportementaux.

### Champs requis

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

### Exemple de profil complet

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

### Référence des traits comportementaux

| Catégorie de trait | Propriétés | Valeurs |
|----------------|------------|--------|
| **Style cognitif** | `problem_solving` | `iterative_refinement`, `planned_architecture`, `exploratory` |
| | `learning_style` | `experimental`, `documentation_first`, `tutorial_based` |
| | `documentation_preference` | `code_first_comments_selective`, `document_everything`, `minimalist` |
| **Structure du code** | `functional_preference` | `0.0` - `1.0` (impératif vers fonctionnel) |
| | `max_function_length` | Nombre (lignes) |
| | `complexity_tolerance` | `low`, `moderate`, `high` |
| | `file_organization` | `co-located`, `by-feature`, `by-layer` |
| **Nommage** | `philosophy` | `descriptive_over_brief`, `brief_over_descriptive`, `balanced` |
| | `conventions.variables` | `camelCase`, `snake_case`, `PascalCase` |
| | `conventions.types` | `PascalCase`, `camelCase`, `UPPER_SNAKE` |
| | `conventions.constants` | `UPPER_SNAKE`, `camelCase` |
| **Gestion des erreurs** | `philosophy` | `graceful_degradation`, `fail_fast`, `defensive` |
| | `fail_fast` | `true`, `false` |
| | `error_context` | `always`, `on_error_only`, `minimal` |
| | `logging_level` | `debug`, `info`, `warn`, `error` |

## Raccourcis clavier

L'extension ne définit pas de raccourcis clavier par défaut. Vous pouvez ajouter des combinaisons personnalisées :

1. Ouvrez les raccourcis clavier (`Ctrl+K Ctrl+S` ou `Cmd+K Cmd+S`)
2. Recherchez « IdiomarkD »
3. Cliquez sur le bouton + pour ajouter votre raccourci préféré

### Raccourcis recommandés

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

## Dépannage {#troubleshooting}

### Le profil ne se charge pas

**Symptômes :** message d'erreur lors de la tentative de chargement d'un profil.

**Solutions :**
1. Vérifiez que le fichier est un JSON valide (utilisez un validateur JSON)
2. Vérifiez que `profile_type` est défini à `"developer"`
3. Assurez-vous que tous les champs requis sont présents
4. Consultez le panneau Sortie de VS Code pour des messages d'erreur détaillés

```
Error: Not a IdiomarkD (developer) profile
```

Cette erreur signifie que le fichier de profil existe mais n'a pas `profile_type: "developer"`.

### La transformation de code ne fonctionne pas

**Symptômes :** la commande Apply Profile ne transforme pas le code.

**Solutions :**
1. Assurez-vous qu'un profil est chargé (vérifiez la barre d'état)
2. Vérifiez que l'éditeur a un fichier actif ouvert
3. Consultez la console pour les erreurs (`Help > Toggle Developer Tools`)
4. Essayez de recharger la fenêtre VS Code (`Developer: Reload Window`)

### La barre d'état ne s'affiche pas

**Symptômes :** aucun indicateur IdiomarkD dans la barre d'état.

**Solutions :**
1. Vérifiez que `idiomarkd.showStatusBar` est défini à `true`
2. Rechargez la fenêtre VS Code
3. Vérifiez que l'extension est activée (consultez le panneau Extensions)

### Profil effacé au redémarrage

**Symptômes :** le profil doit être rechargé après le redémarrage de VS Code.

**Solution :**
Définissez le paramètre `idiomarkd.activeProfile` sur le chemin de votre profil :

```json
{
  "idiomarkd.activeProfile": "/absolute/path/to/your/profile.idiomarkd.json"
}
```

Ou utilisez un chemin relatif à l'espace de travail :

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/profile.idiomarkd.json"
}
```

## Architecture {#architecture}

L'extension utilise l'interface d'intégration agnostique de la plateforme de `@idiomark/core` :

```mermaid
graph TB
    A[VS Code Extension] --> B[IdiomarkDStateManager]
    B --> C[EditorIntegration Interface]
    C --> D[DevBehavior Type]
    C --> E[CodeTransformation Type]
    D --> F[Profile JSON]
    E --> G[Transformed Code]
```

### Composants clés

| Composant | Description |
|-----------|-------------|
| `IdiomarkDStateManager` | Gère l'état de l'extension, le chargement des profils et la barre d'état |
| `EditorIntegration` | Interface standard pour charger et appliquer des profils |
| `DevBehavior` | Type TypeScript représentant un profil développeur chargé |
| `CodeTransformation` | Résultat d'une transformation de style de code |

### Activation de l'extension

L'extension s'active au démarrage de VS Code (`onStartup`). À l'activation, elle :

1. Crée l'instance `IdiomarkDStateManager`
2. Enregistre toutes les commandes
3. Crée l'élément de la barre d'état
4. Charge tout profil spécifié dans la configuration

## Limitations

:::warning Limitations actuelles

- **Transformation de code** : implémentation basique centrée sur les conventions de nommage et les commentaires
- **Pas de transformation en temps réel** : le profil doit être appliqué manuellement
- **Pas d'intégration IA** : chargement de profil uniquement ; pas de génération de code directe
- **Profil unique** : un seul profil peut être actif à la fois
- **Pas de Language Server** : pas de complétion ni de validation de code en temps réel

:::

## Améliorations futures

Les fonctionnalités suivantes sont prévues pour les versions futures :

- [ ] Intégration d'un Language Server pour la complétion de code en temps réel
- [ ] Transformation de code en temps réel pendant la saisie
- [ ] Prise en charge multi-profils avec bascule rapide
- [ ] Validation des profils et retours d'erreur
- [ ] Intégration avec GitHub Copilot, Cursor et autres outils IA
- [ ] Partage et synchronisation de profils d'équipe
- [ ] Publication sur le Marketplace Visual Studio Code

## Développement

### Construire depuis les sources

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

### Débogage

1. Ouvrez le dossier de l'extension dans VS Code
2. Appuyez sur `F5` pour lancer l'Extension Development Host
3. L'extension s'exécute dans une nouvelle fenêtre VS Code avec le débogage activé
4. Définissez des points d'arrêt dans le code source selon vos besoins

### Structure du projet

```
packages/vscode-extension/
├── src/
│   └── extension.ts       # Main extension code
├── out/                   # Compiled output
├── package.json           # Extension manifest
├── tsconfig.json          # TypeScript configuration
└── tsup.config.ts         # Build configuration
```

## Documentation associée

- [Spécification du format Idiomark](/format) - En savoir plus sur le format de fichier Idiomark
- [Premiers pas](/getting-started) - Créer votre premier profil
- [Référence CLI](/cli) - Utiliser la CLI Idiomark pour la gestion des profils
- [Référence SDK](/sdk) - Construire des intégrations personnalisées

## Contribuer

Les contributions à l'extension VS Code sont les bienvenues ! Voir :

- [Guide de contribution](/contributing) - Directives générales de contribution
- [Dépôt GitHub](https://github.com/idiomark/idiomarkengine/tree/main/packages/vscode-extension) - Code source

## Licence

BUSL 1.1 - Voir [LICENSE](https://github.com/idiomark/idiomarkengine/blob/main/LICENSE) pour les détails.
