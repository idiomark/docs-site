# Contribuer à Idiomark

Merci de votre intérêt pour la contribution ! Idiomark est un protocole ouvert, et nous accueillons les contributions de la communauté.

## Façons de contribuer

Nous accueillons les contributions sous de nombreuses formes :

- **Adaptateurs** - Créer des intégrations pour de nouvelles plateformes (gagnez des bounties !)
- **Documentation** - Améliorer les guides et les exemples
- **Signalements de bugs** - Nous aider à trouver et corriger les problèmes
- **Demandes de fonctionnalités** - Suggérer des améliorations
- **Revue de code** - Examiner les pull requests
- **Communauté** - Aider les autres utilisateurs

### Contributeurs d'adaptateurs

Vous voulez créer un adaptateur ? Consultez :

- **[Guide de contribution d'adaptateurs](./contributing-adapters.md)** - Guide pas à pas pour créer des adaptateurs
- **[Standards de qualité des adaptateurs](./adapter-quality.md)** - Critères de qualité et liste de contrôle
- **[Bounties](https://idiomark.org/bounties)** - Gagner de l'argent en créant des adaptateurs
- **[Temple de la renommée](https://idiomark.org/hall-of-fame)** - Voir qui contribue

## Démarrage rapide

1. Forkez le dépôt
2. Clonez votre fork : `git clone https://github.com/YOUR_USERNAME/idiomark.git`
3. Installez les dépendances : `pnpm install`
4. Effectuez vos modifications
5. Soumettez une pull request

## Développement

### Prérequis

- Node.js 18+
- pnpm 9+

### Mise en place

```bash
# Installer les dépendances
pnpm install

# Lancer en mode développement
pnpm dev

# Lancer les tests
pnpm test

# Compiler tous les paquets
pnpm build
```

### Structure du projet

```
idiomark/
├── packages/
│   ├── cli/          # Command-line interface
│   ├── core/         # Core extraction/validation logic
│   ├── sdk/          # Developer SDK
│   └── adapters/     # Platform adapters (Twitter, GitHub, etc.)
├── docs/             # Protocol specification
├── examples/         # Example .idiomark files
└── turbo.json        # Monorepo config
```

## Recommandations de contribution

### Style de code

- Utilisez TypeScript pour tout nouveau code
- Suivez le style de code existant
- Ajoutez des commentaires JSDoc pour les exports
- Gardez les fonctions petites et ciblées

### Messages de commit

Utilisez les commits conventionnels :

```
feat: add Twitter platform adapter
fix: resolve validation error for missing fields
docs: update spec with new personality dimensions
test: add tests for IdiomarkExtractor
```

### Soumettre des changements

1. Créez une nouvelle branche : `git checkout -b feature/my-feature`
2. Effectuez vos modifications
3. Écrivez des tests pour les nouvelles fonctionnalités
4. Assurez-vous que tous les tests passent : `pnpm test`
5. Soumettez une pull request

## Signaler des problèmes

Lors du signalement d'un problème, veuillez inclure :

- La version d'Idiomark
- La version de Node.js
- Le système d'exploitation
- Les étapes de reproduction
- Le comportement attendu
- Le comportement observé

## Documentation

- **[Guide de démarrage rapide](./quickstart.md)** - Commencer en 5 minutes
- **[Spécification du protocole](./spec.md)** - Spécification complète du protocole
- **[Implémentation d'adaptateurs](./adapters-guide.md)** - Fonctionnement des adaptateurs
- **[Documentation SDK](./sdk.md)** - Guide du SDK développeur
- **[Exemples](./examples.md)** - Exemples d'utilisation
- **[FAQ](./faq.md)** - Questions fréquentes

## Flux de contribution d'adaptateurs

```mermaid
graph LR
    A[Choose Adapter] --> B[Claim Bounty]
    B --> C[Implement]
    C --> D[Test]
    D --> E[Submit PR]
    E --> F[Review]
    F --> G[Merge]
    G --> H[Get Paid!]
```

1. **Parcourez** [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) pour les adaptateurs disponibles
2. **Réclamez** en commentant l'issue ou via la CLI
3. **Implémentez** en suivant [contributing-adapters.md](./contributing-adapters.md)
4. **Testez** pour garantir une couverture >80 %
5. **Soumettez** une PR avec le [template d'adaptateur](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md)
6. **Revoyez** avec les mainteneurs (2+ approbations requises)
7. **Fusionnez** et recevez le paiement de la bounty

## Temple de la renommée

Les meilleurs contributeurs sont reconnus dans le [Temple de la renommée](https://idiomark.org/hall-of-fame). Créez un adaptateur pour y figurer !

## Licence

En contribuant, vous acceptez que vos contributions soient placées sous la Business Source License 1.1.
