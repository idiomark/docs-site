# CLI de génération d'adaptateurs Idiomark — Guide utilisateur

## Vue d'ensemble {#overview}

La CLI de génération d'adaptateurs Idiomark est un outil en ligne de commande pleinement fonctionnel qui génère de nouveaux adaptateurs avec un minimum de travail manuel. Les utilisateurs exécutent une commande et obtiennent un squelette d'adaptateur opérationnel.

## Installation

La CLI fait partie du paquet `@idiomark/cli` :

```bash
cd /e/dev/projects/idiomark
pnpm install
pnpm build
```

## Commandes disponibles

### 1. Créer un nouvel adaptateur

```bash
idiomark adapter create <name> [options]
```

**Options :**
- `-t, --template <type>` - Template d'adaptateur (rest, graphql, scrape, rss, email, forum)
- `-a, --auth <type>` - Type d'authentification (oauth2, bearer, apikey, none)
- `-b, --base-url <url>` - URL de base de l'API
- `-d, --docs <url>` - URL de la documentation de l'API
- `-o, --output <path>` - Répertoire de sortie
- `-D, --description <text>` - Description de l'adaptateur
- `-i, --interactive` - Mode interactif avec invites

**Exemple :**
```bash
idiomark adapter create discord --template rest --auth oauth2 --base-url https://discord.com/api/v10
```

**Ce qui est généré :**
```
packages/adapters/discord/
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md (with API docs link)
└── src/
    ├── index.ts (adapter implementation)
    ├── types.ts (TypeScript types)
    ├── api.ts (API client)
    └── config.ts (configuration)
```

### 2. Valider un adaptateur

```bash
idiomark adapter validate <name>
```

**Options :**
- `-s, --strict` - Mode de validation stricte

**Vérifications :**
- Implémente correctement l'interface BaseAdapter
- Possède des types TypeScript appropriés
- Exporte les fonctions requises
- Le README est complet
- Compile avec succès

### 3. Tester un adaptateur

```bash
idiomark adapter test <name> [options]
```

**Options :**
- `-m, --mock` - Utiliser des données fictives (défaut)
- `-l, --live` - Effectuer de vrais appels API
- `-u, --username <user>` - Tester avec un utilisateur spécifique

### 4. Lister les adaptateurs

```bash
idiomark adapter list
```

**Affiche :**
- Tous les adaptateurs installés
- Leur statut (working, deprecated, experimental)
- La disponibilité de l'API
- Les informations de limite de débit

### 5. Informations sur un adaptateur

```bash
idiomark adapter info <name>
```

**Affiche des informations détaillées :**
- Description
- Liens de la documentation API
- Configuration de l'authentification
- Limites de débit
- Exemple d'usage

## Templates d'adaptateurs {#adapter-templates}

### API REST
Idéal pour les API REST traditionnelles avec points d'entrée.

### GraphQL
Idéal pour les API GraphQL avec support query/mutation.

### Scraper web
Idéal pour les plateformes sans API publiques. Inclut des mesures anti-détection.

### Flux RSS/Atom
Idéal pour les blogs, sites d'actualités et flux.

### E-mail/Newsletter
Idéal pour les serveurs de messagerie et newsletters (IMAP/POP3).

### Forum/Communauté
Idéal pour les forums de discussion et plateformes communautaires.

## Exemple de workflow

1. **Créer un nouvel adaptateur :**
```bash
idiomark adapter create reddit --template rest --auth bearer --base-url https://oauth.reddit.com
```

2. **Naviguer vers l'adaptateur :**
```bash
cd packages/adapters/reddit
```

3. **Installer les dépendances :**
```bash
npm install
```

4. **Implémenter les méthodes de l'adaptateur dans `src/index.ts`**

5. **Compiler l'adaptateur :**
```bash
npm run build
```

6. **Valider l'adaptateur :**
```bash
idiomark adapter validate reddit
```

7. **Tester l'adaptateur :**
```bash
idiomark adapter test reddit --live
```

## Fonctionnalités du code généré

Tous les adaptateurs générés incluent :
- Support TypeScript complet avec définitions de types
- Gestion des erreurs appropriée
- Limitation de débit (le cas échéant)
- Support du cache
- Gestion de l'authentification (OAuth2, Bearer, clé API ou aucune)
- Exemple d'usage dans le README
- Configuration de build avec tsup
- Templates de fichiers de tests

## Mode interactif

Pour une expérience guidée, utilisez l'option interactive :

```bash
idiomark adapter create myadapter --interactive
```

Il vous sera demandé :
- Le type de template d'adaptateur
- Le type d'authentification
- L'URL de base de l'API
- L'URL de la documentation
- La description
- Le répertoire de sortie

## Structure du projet

```
packages/cli/
├── src/
│   ├── commands/
│   │   └── adapter.ts          # Main adapter commands
│   ├── generators/
│   │   ├── rest-generator.ts   # REST API generator
│   │   ├── graphql-generator.ts # GraphQL generator
│   │   ├── scrape-generator.ts  # Web scraper generator
│   │   ├── rss-generator.ts     # RSS feed generator
│   │   ├── email-generator.ts   # Email generator
│   │   └── forum-generator.ts   # Forum generator
│   ├── validators/
│   │   └── adapter-validator.ts # Adapter validation
│   ├── utils/
│   │   └── test-runner.ts       # Test execution
│   └── index.ts                # CLI entry point
└── package.json
```

## Contribution

Pour ajouter un nouveau template d'adaptateur :

1. Créez un nouveau fichier générateur dans `src/generators/`
2. Implémentez la fonction `generate[Template]Adapter`
3. Ajoutez-le à l'objet generators dans `commands/adapter.ts`
4. Mettez à jour le texte d'aide de la CLI

## Licence

BUSL 1.1
