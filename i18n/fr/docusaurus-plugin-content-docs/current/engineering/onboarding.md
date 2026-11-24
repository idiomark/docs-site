# Idiomark - Guide d'intégration des développeurs

> **Dernière mise à jour** : 11/02/2026
> **Bienvenue dans l'équipe Idiomark !**

## Table des matières

1. [Bienvenue](#welcome)
2. [Jour 1 : installation](#day-1-setup)
3. [Semaine 1 : les fondations](#week-1-foundation)
4. [Semaine 2 : première contribution](#week-2-first-contribution)
5. [Mois 1 : maîtrise](#month-1-proficiency)
6. [Ressources](#resources)
7. [Obtenir de l'aide](#getting-help)

---

## Bienvenue {#welcome}

Nous sommes ravis de vous accueillir dans l'équipe Idiomark ! Ce guide vous aidera à monter en compétence rapidement et confortablement.

### Qu'est-ce qu'Idiomark ?

Idiomark est un standard ouvert pour représenter la personnalité et le style de communication humains pour les applications d'IA. Pensez-y comme :

- **« OAuth pour la personnalité »** - Une façon standard de représenter la personnalité
- **« RSS pour les flux de personnalité »** - Des profils de personnalité portables
- **« ActivityPub pour la personnalité »** - Des données de personnalité fédérées

### Notre mission

> « Démocratiser la modélisation de la personnalité pour les applications d'IA »

Nous croyons que la personnalité devrait être :

- **Portable** - Déplacez votre personnalité entre les services d'IA
- **Transparente** - Comprenez comment l'IA vous perçoit
- **Contrôlable** - Décidez quoi partager et avec qui

### Notre culture

| Valeur                   | Ce que cela signifie                        |
| ------------------------ | ------------------------------------------- |
| **Ouvert par défaut**    | Concevoir pour un usage public, pas des outils internes |
| **Livrer en confiance**  | Tests, documentation et finitions avant de merger |
| **Apprendre en public**  | Partager les progrès, les échecs et les apprentissages |
| **Respecter l'autonomie des utilisateurs** | Vie privée et contrôle utilisateur non négociables |

---

## Jour 1 : installation {#day-1-setup}

### 1. Configuration de l'environnement (30 minutes)

#### Prérequis

Assurez-vous d'avoir :

| Outil       | Version minimale | Vérifier avec    |
| ----------- | --------------- | ---------------- |
| **Node.js** | 18.x LTS        | `node --version` |
| **pnpm**    | 9.x             | `pnpm --version` |
| **Git**     | 2.x             | `git --version`  |
| **VS Code** | Dernière version | `code --version` |

#### Installer pnpm (si pas déjà fait)

```bash
npm install -g pnpm
```

### 2. Cloner le dépôt (5 minutes)

```bash
# Clone the repository
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# Install dependencies
pnpm install

# Verify installation
pnpm -r build
pnpm test
```

### 3. Environnement de développement (15 minutes)

#### Installer les extensions VS Code

Installez ces extensions pour une meilleure expérience de développement :

```bash
# From VS Code command palette (Cmd+Shift+P)
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension orta.vscode-jest
code --install-extension ms-vscode.vscode-typescript-next
```

#### Configurer les hooks Git

```bash
# Install husky for pre-commit hooks
pnpm install

# Verify hooks
cat .husky/pre-commit
```

### 4. Premier build (10 minutes)

```bash
# Build all packages
pnpm -r build

# Verify builds
ls packages/core/dist
ls packages/cli/dist
ls packages/adapters/github/dist
```

### 5. Exécuter les tests (5 minutes)

```bash
# Run all tests
pnpm test

# Run specific package tests
pnpm --filter @idiomark/core test

# Run tests with coverage
pnpm test --coverage
```

### 6. Configurer les clés API (5 minutes)

```bash
# For local development (optional)
# Create .env file in packages/core
cat > packages/core/.env << EOF
ANTHROPIC_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
EOF
```

### ✅ Liste de vérification du jour 1

- [ ] Environnement de développement configuré
- [ ] Dépôt cloné et dépendances installées
- [ ] Tous les paquets se construisent correctement
- [ ] Tous les tests passent
- [ ] Extensions VS Code installées
- [ ] Slack rejoint
- [ ] Accès GitHub confirmé

---

## Semaine 1 : les fondations {#week-1-foundation}

### Objectif : comprendre l'architecture du codebase

### Jour 1 : vue d'ensemble de l'architecture

**Lecture** (1 heure) :

1. [README.md](https://github.com/idiomark/idiomarkengine/blob/main/README.md) - Vue d'ensemble du projet
2. [PRD.md](../prd.md) - Exigences produit
3. [adapter-framework.md](../adapter-framework.md) - Fonctionnement des adapters

**Activité** (1 heure) :

```bash
# Explore the codebase structure
find packages -type f -name "*.ts" | head -20

# Read the main entry points
cat packages/core/src/index.ts
cat packages/cli/src/index.ts
cat packages/web/app/page.tsx
```

**Livrable** : créez un diagramme montrant les relations entre les paquets.

### Jour 2 : approfondissement du paquet core

**Lecture** (1 heure) :

1. [Core Types](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - Structures de données
2. [Extractor](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/extractor.ts) - Logique d'extraction principale
3. [Analyzer](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/analyzer.ts) - Intégration LLM

**Activité** (2 heures) :

```bash
# Run core tests with watch mode
pnpm --filter @idiomark/core test --watch

# Make a small change and see tests update
# Try: Add a console.log in extractor.ts
```

**Exercice** : créez une extraction simple à partir de texte :

```typescript
// Create test-file.ts
import { extractFromTextString } from "@idiomark/core";

const result = await extractFromTextString(
  "I love building open source software!",
);

console.log(result.personality);
```

Exécutez-le : `node --loader ts-node/esm test-file.ts`

### Jour 3 : le framework d'adapters

**Lecture** (1 heure) :

1. [Base Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/base.ts) - Classe de base
2. [GitHub Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/adapters/github/src/index.ts) - Implémentation d'exemple
3. [Adapter Registry](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/registry.ts) - Découverte

**Activité** (2 heures) :

```bash
# List available adapters
cat packages/adapters/registry.json

# Test GitHub adapter (if you have a token)
GITHUB_TOKEN=your_token pnpm extract --github --sample-size 10

# Examine adapter output
ls -la idiomark-output/
cat idiomark-output/*.idiomark.json | jq .
```

**Exercice** : ajoutez de la journalisation de débogage à l'adapter GitHub :

```typescript
// In packages/adapters/github/src/index.ts
console.log("Fetching repos for user:", username);
console.log("Found repos:", repos.length);
```

### Jour 4 : usage du CLI

**Lecture** (30 minutes) :

1. [CLI README](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/README.md) - Documentation du CLI
2. [CLI Source](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/src/index.ts) - Implémentation des commandes

**Activité** (2,5 heures) :

```bash
# Explore all CLI commands
idiomark --help

# Test extraction
idiomark extract --help

# Test validation
idiomark validate --help

# Test info command on sample file
idiomark info examples/sample.idiomark.json
```

**Exercice** : créez un profil personnalisé :

```bash
# Extract your own GitHub profile
idiomark extract --github --sample-size 100 --output ./my-profile
```

### Jour 5 : interface web

**Lecture** (30 minutes) :

1. [Web README](https://github.com/idiomark/idiomarkengine/blob/main/web/README.md) - Vue d'ensemble de l'application web
2. [Web Components](https://github.com/idiomark/idiomarkengine/tree/main/web/components) - Composants UI

**Activité** (1 heure) :

```bash
# Start web dev server
cd packages/web
pnpm dev

# Open http://localhost:3000
# Explore the interface
```

**Exercice** : modifiez l'UI :

```typescript
// In web/app/page.tsx
// Change the hero text
<h1 className="text-4xl font-bold">
  Hello, [Your Name]! 👋
</h1>
```

### ✅ Liste de vérification de la semaine 1

- [ ] Architecture comprise (diagramme créé)
- [ ] Code du paquet core relu
- [ ] Framework d'adapters compris
- [ ] Commandes CLI testées
- [ ] Interface web explorée
- [ ] Première modification de code faite et testée

---

## Semaine 2 : première contribution {#week-2-first-contribution}

### Objectif : réaliser votre première contribution significative

### Jour 1 : choisir une issue

**Bonnes premières issues** :

```bash
# Find issues tagged as good first issue
# Visit: https://github.com/idiomark/idiomarkengine/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22

# Or check bounties for paid work
cat bounties.yaml | grep -A 5 'status: open' | head -20
```

**Critères pour une première issue** :

- Périmètre réduit (réalisable en moins de 4 heures)
- Exigences bien définies
- Critères d'acceptation présents
- Hors du chemin critique

### Jours 2-3 : implémentation

**Flux de travail** :

1. **Créer une branche**

```bash
git checkout -b feature/your-issue-number
```

2. **Apporter les modifications**

```bash
# Edit files
code packages/core/src/file.ts

# Watch tests
pnpm test --watch
```

3. **Exécuter les tests**

```bash
# Run affected tests only
pnpm test --filter @idiomark/core

# Run with coverage
pnpm test --coverage
```

4. **Vérification de types**

```bash
pnpm -r type-check
```

5. **Lint**

```bash
pnpm -r lint
```

### Jour 4 : revue de code

**Avant de soumettre** :

- [ ] Tous les tests passent
- [ ] La couverture n'a pas diminué
- [ ] Aucune erreur de lint
- [ ] Documentation mise à jour (si nécessaire)
- [ ] Changelog mis à jour

**Créer la PR** :

```bash
# Push to GitHub
git push origin feature/your-issue-number

# Create PR via GitHub web interface
# Or use gh CLI:
gh pr create --title "Fix #123: Add feature X" --body "Fixes #123"
```

### Jour 5 : traiter les retours

**Processus** :

1. Examiner les retours dans les commentaires de la PR
2. Apporter les modifications demandées
3. Pousser sur la même branche
4. Demander une nouvelle relecture
5. Traiter tout retour restant

**Mergez !** 🎉

### ✅ Liste de vérification de la semaine 2

- [ ] Issue choisie et comprise
- [ ] Implémentation terminée
- [ ] Tests ajoutés/mis à jour
- [ ] PR créée et approuvée
- [ ] Modifications mergées

---

## Mois 1 : maîtrise {#month-1-proficiency}

### Objectif : devenir un contributeur productif

### Semaines 3-4 : approfondir les connaissances

#### Choisir un domaine d'attention

**Focus Core Team** :

- Intégration LLM et prompt engineering
- Améliorations de la précision de l'analyse
- Optimisation des performances

**Focus Adapter Team** :

- Implémentations de nouveaux adapters
- Fiabilité des adapters
- Gestion des limites de débit

**Focus Web Team** :

- Améliorations UI/UX
- Mises à jour en temps réel
- Visualisation

**Focus Platform Team** :

- Scalabilité de l'infrastructure
- Automatisation du déploiement
- Supervision et alertes

#### Planification de sprint

```bash
# Plan your sprint
# 1. Pick 2-3 issues for the sprint
# 2. Estimate effort (hours)
# 3. Create GitHub project board
# 4. Track progress
```

### Objectifs du mois 1

#### Compétences techniques

- [ ] À l'aise pour naviguer dans le monorepo
- [ ] Comprend l'architecture des adapters
- [ ] Peut implémenter de nouvelles fonctionnalités
- [ ] Peut déboguer des problèmes de manière autonome

#### Compétences processus

- [ ] Crée des PRs de haute qualité
- [ ] Relit les PRs des autres
- [ ] Participe aux discussions de conception
- [ ] Documente les décisions

#### Livrables

- [ ] 3 à 5 issues terminées
- [ ] 1 à 2 issues relues
- [ ] 1 ADR créé (si applicable)
- [ ] 1 article de blog ou dev log (optionnel)

---

## Ressources {#resources}

### Documentation

| Document                  | Utilité                | Emplacement                                                     |
| ------------------------- | ---------------------- | ------------------------------------------------------------ |
| **PRD**                   | Exigences produit      | [docs/prd.md](../prd.md)                             |
| **Adapter Framework**     | Développement d'adapters | [docs/adapter-framework.md](../adapter-framework.md) |
| **API Docs**              | Référence API          | [docs/engineering/API.md](./api.md)                          |
| **Engineering Standards** | Qualité de code        | [docs/engineering/STANDARDS.md](./standards.md)              |
| **ADRs**                  | Décisions d'architecture | [docs/engineering/ADRS.md](./adr.md)                         |

### Outils

| Outil                  | Utilité             | Lien                                                 |
| ---------------------- | ------------------- | ---------------------------------------------------- |
| **GitHub**             | Hébergement de code | https://github.com/idiomark/idiomarkengine             |
| **GitHub Issues**      | Suivi des issues    | https://github.com/idiomark/idiomarkengine/issues      |
| **GitHub Discussions** | Q&R, discussions    | https://github.com/idiomark/idiomarkengine/discussions |
| **Slack**              | Communication quotidienne | [your-org].slack.com                                 |
| **Notion**             | Documentation       | https://notion.so/idiomark                       |
| **Figma**              | Maquettes de design | https://figma.com/file/idiomark                  |

### Ressources d'apprentissage

**Ressources externes** :

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Anthropic Claude API](https://docs.anthropic.com/)
- [OpenAI API](https://platform.openai.com/docs/)

---

## Obtenir de l'aide {#getting-help}

### Quand demander

| Type de question          | Où demander       | Réponse attendue     |
| ------------------------- | ----------------- | -------------------- |
| **Question de syntaxe rapide** | Slack #dev        | &lt; 1 heure             |
| **Question d'architecture** | GitHub Discussion | &lt; 24 heures           |
| **Rapport de bug**        | GitHub Issue      | Triage en 48 heures   |
| **Demande de fonctionnalité** | GitHub Discussion | Discussion communautaire |
| **Blocage d'intégration** | Slack #onboarding | &lt; 2 heures            |
| **Problème de production** | Ingénieur d'astreinte | &lt; 15 minutes         |

### Poser de bonnes questions

**Modèle** :

```markdown
## Question: [Short title]

### Context

What I'm trying to accomplish...

### What I've tried

Steps I've taken...

### Expected vs Actual

I expected X but got Y...

### Environment

- OS: [e.g., macOS 14]
- Node version: [e.g., 20.x]
- Package version: [e.g., 1.2.3]

### Code/Logs

\`\`\`typescript
// Relevant code snippet
\`\`\`

Error message or logs here...
```

### Permanences

| Session                          | Horaire                 | Sujet              |
| -------------------------------- | -------------------- | ------------------ |
| **New Contributor Office Hours** | Mercredis 14h-15h PT | Aide à l'intégration |
| **Architecture Office Hours**    | Jeudis 10h-11h PT    | Discussions de conception |
| **Bug Triage**                   | Vendredis 9h-10h PT  | Triage des issues  |

### Programme de mentorat

**Pour les nouveaux contributeurs** :

1. Demandez un mentor dans `#onboarding`
2. Planifiez des sessions en tête-à-tête
3. Obtenez du support pour les revues de code
4. Points d'étape à 2 semaines, 1 mois, 3 mois

**Pour les mentors** :

- Rencontrer le mentoré chaque semaine
- Relire ensemble les premières PRs
- Aider à naviguer dans le codebase
- Fournir des retours de progression

---

## Flux de développement

### Flux quotidien

1. **Le matin**
   - Consulter les notifications Slack
   - Examiner les issues GitHub assignées
   - Planifier le travail de la journée

2. **Développement**
   - Créer/se placer sur une branche de fonctionnalité
   - Écrire le code + les tests
   - Exécuter les tests fréquemment

3. **Avant la fin de journée**
   - Pousser le travail sur GitHub
   - Créer/mettre à jour la PR si prête
   - Mettre à jour le statut de l'issue

### Flux Git

```bash
# 1. Update main branch
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feature/issue-number

# 3. Make changes and commit
git add .
git commit -m "feat: add feature X"

# 4. Push and create PR
git push origin feature/issue-number
gh pr create --title "feat: Add feature X" --body "Closes #123"
```

### Format des messages de commit

```
<type>: <subject>

<body>

<footer>
```

**Types** : feat, fix, docs, refactor, test, chore

**Exemples** :

```
feat: add Reddit adapter support

Implements Reddit adapter using OAuth2 authentication.

Closes #45
```

```
fix: handle rate limit expiry correctly

Previously, we used the wrong timestamp format
for rate limit reset calculation.

Fixes #67
```

---

## Tâches courantes

### Exécuter le projet

```bash
# Development mode (all packages)
pnpm dev

# Development mode (specific package)
pnpm --filter @idiomark/web dev

# Production build
pnpm -r build

# Run tests
pnpm test
```

### Débogage

```bash
# Debug Node.js code
node --inspect-brk $(which idiomark) extract --github
# Then open chrome://inspect in Chrome

# Debug tests
pnpm test --debug

# Debug web app
cd packages/web && pnpm dev
# Then use VS Code debugger
```

### Travailler avec les adapters

```bash
# List adapters
idiomark adapter list

# Create new adapter
idiomark adapter create myplatform --template rest

# Test adapter
idiomark adapter test ./my-adapter

# Validate adapter
idiomark adapter validate ./my-adapter
```

---

## Étapes suivantes

Après l'intégration, vous devriez :

1. **Rejoindre une équipe** - Core, Adapter, Web ou Platform
2. **Choisir un domaine d'attention** - Approfondir votre expertise dans un domaine
3. **Contribuer régulièrement** - Visez 1 à 2 PRs par semaine
4. **Participer aux discussions** - Architecture, conception, planification
5. **Mentorer les autres** - Aider les nouveaux contributeurs (après 3 mois)

---

## Évolution de carrière

### Progression

| Niveau           | Critères                                   | Chronologie |
| ---------------- | ------------------------------------------ | ---------- |
| **Contributor**  | 1+ PRs mergées                             | -          |
| **Collaborator** | 5+ PRs mergées, relecteur actif            | 3 mois     |
| **Maintainer**   | 20+ PRs mergées, auteur d'ADR, relecteur   | 6 mois     |
| **Lead**         | Expert du domaine, tech lead sur des fonctionnalités majeures | 12+ mois |

### Développement des compétences

**Compétences techniques** :

- Maîtrise de TypeScript
- Bonnes pratiques Node.js
- Intégration LLM
- Conception d'API
- Conception de systèmes

**Compétences humaines** :

- Rédaction technique
- Revue de code
- Mentorat
- Communication
- Leadership

---

**Encore bienvenue ! Nous sommes ravis de vous avoir ici.** 🚀

**Des questions ?** Contactez-nous dans `#onboarding` ou par e-mail à eng@idiomark.org
