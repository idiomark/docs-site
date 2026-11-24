---
title: Getting Started | Idiomark
description: Apprenez à installer et utiliser Idiomark pour créer, stocker et synchroniser des profils de personnalité IA sur plusieurs plateformes et appareils.
keywords: [idiomark, getting started, installation, personality profile, ai personality, tutorial, setup]
sidebar_position: 2
---

# Idiomark — Guide de démarrage

Bienvenue dans Idiomark ! Ce guide vous aidera à être opérationnel avec des profils porteurs de personnalité pour vos applications IA.

---

## Qu'est-ce qu'Idiomark ?

Idiomark (Personality-Carrying Protocol) est un standard universel pour stocker, synchroniser et utiliser des profils de personnalité IA. Un fichier Idiomark contient :

- **Voice** - Comment une personne parle (ton, style)
- **Patterns** - Habitudes de communication (usage des emojis, longueur des phrases, ponctuation)
- **Domains** - Domaines d'expertise (programmation, design, etc.)
- **Values** - Croyances et associations
- **Knowledge** - Sujets et mentions fréquents

### Pourquoi utiliser Idiomark ?

| Cas d'usage | Bénéfice |
|----------|---------|
| **Chatbots IA** | Voix de marque cohérente sur tous les canaux |
| **PNJ de jeux vidéo** | Personnages mémorables avec des styles de dialogue uniques |
| **Assistants virtuels** | IA personnalisée qui connaît vos préférences |
| **Création de contenu** | Générer articles, publications, e-mails dans votre voix |
| **Jumeaux numériques** | Préserver et interagir avec des profils de personnalité |

---

## Installation

:::note Prérequis
Avant d'installer Idiomark, assurez-vous d'avoir :
- **Node.js 18+** installé (vérifiez avec `node --version`)
- **pnpm 9+** ou npm (vérifiez avec `pnpm --version`)
- Une **clé API OpenAI** ou un fournisseur LLM compatible pour les fonctionnalités de génération
:::

### Option 1 : via la CLI (recommandé pour une première fois)

:::tip Recommandé pour les débutants
La CLI est la façon la plus simple d'explorer Idiomark. Elle fournit des commandes interactives pour extraire, consulter et utiliser des profils de personnalité sans écrire une ligne de code.
:::

```bash
# Install Idiomark CLI globally
npm install -g @idiomark/cli

# Or using pnpm
pnpm add -g @idiomark/cli

# Verify installation
idiomark --version
```

### Option 2 : dans votre projet

```bash
# Install core package
npm install @idiomark/core

# Or with pnpm
pnpm add @idiomark/core
```

---

## Votre premier fichier Idiomark

Créons votre premier profil de personnalité !

### Étape 1 : extraire une personnalité

```bash
# Extract from Twitter/X
idiomark extract twitter --handle @yourhandle --output your-profile.idiomark

# Extract from GitHub
idiomark extract github --username yourusername --output your-profile.idiomark

# Extract from raw text
idiomark extract text --input "your-text-here" --output your-profile.idiomark
```

### Étape 2 : consulter votre fichier Idiomark

```bash
idiomark view your-profile.idiomark
```

Cela affichera votre profil de personnalité dans un format lisible :

```
╔═══════════════════════════════════════════════════════════════╗
║                   Personality Profile                             ║
╠═══════════════════════════════════════════════════════════════╣
║ ID: abc-123-def-456                                              ║
║ Entity: human                                                     ║
║ Sources: twitter, github                                         ║
║ Sample Size: 150 posts                                            ║
║ Extracted: 2024-01-15T10:30:00Z                                 ║
╠═══════════════════════════════════════════════════════════════╣
║ Voice                                                            ║
║   Primary Tone: friendly (confidence: 0.92)                        ║
║   Secondary: enthusiastic                                         ║
╠═══════════════════════════════════════════════════════════════╣
║ Patterns                                                         ║
║   Sentence Length: 14.2 words avg                               ║
║   Emoji Usage: high (👍, 🎉, 🚀)                                  ║
║   Punctuation: Exclamation frequent                             ║
╠═══════════════════════════════════════════════════════════════╣
║ Domains (Expertise)                                             ║
║   • TypeScript (0.95)                                            ║
║   • React (0.88)                                                 ║
║   • Web Development (0.82)                                      ║
╠═══════════════════════════════════════════════════════════════╣
║ Values                                                           ║
║   • open-source (positive, 0.91)                                 ║
║   • innovation (positive, 0.85)                                  ║
║   • clean code (positive, 0.78)                                  ║
╠═══════════════════════════════════════════════════════════════╣
║ Knowledge                                                        ║
║   Frequent Terms: typescript, react, component, interface       ║
║   Primary Topics: web development, frontend, UI/UX                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## Utiliser votre personnalité

### Générer des réponses

```bash
# Interactive chat mode
idiomark chat your-profile.idiomark

# Single prompt
idiomark ask your-profile.idiomark "What's your opinion on React vs Vue?"
```

### Dans votre code

```typescript
import { loadIdiomarkFile, generateResponse } from '@idiomark/core'

// Load personality
const personality = await loadIdiomarkFile('./your-profile.idiomark')

// Generate response
const response = await generateResponse(personality, {
  message: "Hello! How are you today?"
})

console.log(response.content)
```

---

## Stockage cloud et synchronisation

### Stocker dans le cloud

```bash
# Configure API
idiomark config set apiKey your-api-key
idiomark config set baseURL https://api.idiomark.org

# Upload your personality
idiomark push your-profile.idiomark
```

### Synchroniser entre appareils

```bash
# Enable sync
idiomark sync enable

# Pull latest changes
idiomark pull

# Push your changes
idiomark push
```

---

## Intégration mobile

### Application iOS

```swift
import IdiomarkSDK

// Load personality
let file = try await IdiomarkSDK.shared.load(id: "your-profile-id")

// Generate response
let response = try await IdiomarkSDK.shared.respond(
    message: "Hello!",
    personalityId: "your-profile-id"
)
```

### Application Android

```kotlin
import xyz.idiomark.sdk.IdiomarkSDK

// Load personality
val file = IdiomarkSDK.load("your-profile-id")

// Generate response
val response = IdiomarkSDK.respond(
    message = "Hello!",
    personalityId = "your-profile-id"
)
```

---

## Prochaines étapes

### En savoir plus

- 📖 [Documentation complète](./intro.md)
- 🔌 [Référence API](./api-reference.md)
- 📱 [Guide SDK](./sdk.md)

### Explorer

- 🔗 **Exemples** : parcourez le répertoire [examples/](examples/)
- 🌐 **Communauté** : rejoignez notre [Discord](https://discord.gg/idiomark)

### Construire

- 🏗️ **Adaptateurs de plateforme** : créez des adaptateurs pour vos plateformes préférées
- 🔌 **Intégrations** : ajoutez Idiomark à vos outils existants
- 🎮 **Applications** : créez des applications et jeux propulsés par Idiomark

---

## Workflows courants

### Workflow 1 : créer et utiliser une personnalité

```bash
# 1. Extract personality
idiomark extract twitter --handle @user --output user.idiomark

# 2. Upload to cloud
idiomark push user.idiomark

# 3. Use in your app
idiomark ask user.idiomark "Introduce yourself"
```

### Workflow 2 : collaboration d'équipe

```bash
# 1. Create a team
idiomark teams create "My Team" --tier pro

# 2. Invite members
idiomark teams invite user@example.com --role admin

# 3. Share personality
idiomark teams share user.idiomark --scope team

# 4. Members can now use it
idiomark ask user.idiomark "Hello!" --as-team "My Team"
```

### Workflow 3 : vérifier une identité

```bash
# 1. Generate identity keys
idiomark identity generate

# 2. Issue ownership claim
idiomark identity claim twitter --handle @user

# 3. Verify claim
idiomark identity verify claim-id

# 4. Check trust score
idiomark identity trust your-did
```

---

## Dépannage {#troubleshooting}

:::warning Problèmes courants et solutions
La plupart des problèmes d'installation proviennent de la configuration du PATH ou de dépendances manquantes. En cas d'erreur, essayez ces étapes dans l'ordre :
1. Vérifiez que Node.js et pnpm sont correctement installés
2. Utilisez `npx @idiomark/cli` comme alternative à l'installation globale
3. Vérifiez que vos clés API sont correctement définies avec `idiomark config get apiKey`
:::

### « Command not found: idiomark »

```bash
# Install CLI globally
npm install -g @idiomark/cli

# Or use npx
npx @idiomark/cli --help
```

### « Invalid API key »

```bash
# Set your API key
idiomark config set apiKey YOUR_API_KEY

# Verify
idiomark config get apiKey
```

### « Personality not found »

```bash
# Check available personalities
idiomark list

# Make sure you're using the correct ID
idiomark view personality-id
```

---

## Obtenir de l'aide {#getting-help}

- 📖 [Documentation](./intro.md)
- 💬 [Communauté Discord](https://discord.gg/idiomark)
- 🐛 [Issues GitHub](https://github.com/idiomark/idiomark/issues)
- 📧 [Support par e-mail](mailto:support@idiomark.protocol)

---

**Bonne création de personnalités ! 🎉**
