---
title: Github
sidebar_label: Github
---

# @idiomark/adapter-github

Adaptateur GitHub pour le système Idiomark (Personality Compression Protocol). Cet adaptateur extrait les données pertinentes pour la personnalité des profils GitHub, y compris commits, issues, pull requests, commentaires et discussions.

## Installation

```bash
npm install @idiomark/adapter-github
```

## Authentification

Vous aurez besoin d'un Personal Access Token GitHub pour utiliser cet adaptateur. Créez-en un sur : https://github.com/settings/tokens

**Scopes requis :**
- `public_repo` - Pour l'accès aux dépôts publics
- `read:org` - Pour l'accès aux dépôts d'organisations

## Utilisation

### Utilisation de base

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here'
})

// Authenticate
await adapter.authenticate()

// Fetch all data with default options (last 90 days, limit 100)
const content = await adapter.fetchData()

// Extract raw text for personality analysis
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} items from: ${metadata.sources.join(', ')}`)
```

### Utilisation avancée

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here',
  username: 'specific-username' // Optional: will be fetched from token
})

// Fetch with custom options
const content = await adapter.fetchData({
  limit: 500,              // Maximum number of items to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,    // Include comments and replies
  includeReactions: true   // Include reaction data
})

// Normalize content to standard Idiomark format
const normalized = content.map(item => adapter.normalize(item))
```

### Récupération de types de données spécifiques

```typescript
// Fetch only commits
const commits = await adapter.fetchCommits({
  limit: 200,
  startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // Last 90 days
  endDate: new Date()
})

// Fetch only issues
const issues = await adapter.fetchIssues({ limit: 50 })

// Fetch only pull requests
const pullRequests = await adapter.fetchPullRequests({ limit: 50 })

// Fetch comments
const comments = await adapter.fetchComments({ limit: 100 })

// Fetch discussions (if enabled on repos)
const discussions = await adapter.fetchDiscussions({ limit: 50 })

// Fetch user profile
const profile = await adapter.fetchUserProfile()
```

## Sources de données

L'adaptateur extrait les signaux de personnalité de plusieurs sources :

### 1. Profil utilisateur
- Bio et localisation
- Entreprise et blog
- Date de création du compte
- Statistiques d'activité publique (abonnés, dépôts, etc.)

### 2. Commits
- Messages de commit (révèlent le style de communication)
- Fréquence des commits
- Contexte des dépôts (langage, domaine)
- Schémas de revue de code (via commentaires de commit)

### 3. Issues
- Titres et descriptions des issues
- Manière de formuler les problèmes
- Langage technique utilisé
- Schémas de collaboration (labels, réactions)

### 4. Pull Requests
- Descriptions des PRs
- Approche de revue de code
- Prise de décision technique
- Style de collaboration

### 5. Commentaires
- Communication dans les revues de code
- Explications techniques
- Ton et style dans les discussions
- Schémas d'interaction

### 6. Discussions (si disponibles)
- Engagement communautaire
- Schémas de leadership
- Partage de connaissances

## Signaux de personnalité détectés

L'adaptateur capture ces signaux pertinents pour la personnalité :

### Style de communication
- Langage technique vs familier
- Directivité dans les commentaires de revue de code
- Usage des emojis dans les messages
- Schémas question vs affirmation

### Domaines techniques
- Langages de programmation (issus des dépôts)
- Frameworks et outils (issus du code/commits)
- Domaines d'expertise (issus des issues/PRs)

### Schémas de collaboration
- Manière de donner du feedback
- Réaction aux critiques
- Leadership dans les discussions
- Comportement de mentorat

### Schémas de travail
- Fréquence et temporalité des commits
- Niveau de détail des descriptions de PR
- Style de signalement des issues
- Préférences d'organisation du code

## Limitation de débit

L'adaptateur gère automatiquement les limites de l'API GitHub :

**Sans authentification :**
- API Core : 60 requêtes/heure
- API Search : 10 requêtes/minute

**Avec authentification :**
- API Core : 5 000 requêtes/heure
- API Search : 30 requêtes/minute

L'adaptateur attend automatiquement les réinitialisations de limite de débit lorsque nécessaire. Envisagez d'utiliser un token pour de meilleures limites.

## Gestion des erreurs

```typescript
try {
  const content = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    console.error('Invalid token')
  } else if (error.message.includes('404')) {
    console.error('User or repository not found')
  } else if (error.message.includes('rate limit')) {
    console.error('Rate limit exceeded')
  }
}
```

### Profils privés

Si un utilisateur a un profil privé ou si le token manque de permissions, l'adaptateur :
- renvoie `null` pour les données de profil
- ignore les dépôts privés
- continue la récupération des données publiques

## Format de sortie

```typescript
interface GitHubAdapterOutput {
  rawContent: string[]        // Array of all text content
  metadata: {
    sampleSize: number        // Number of items extracted
    timeframe: {
      from: string           // ISO date string
      to: string            // ISO date string
    }
    sources: string[]         // Types of data collected
  }
}
```

## Limitations de l'API

1. **Historique des commits** : limité aux dépôts accessibles par l'utilisateur. Les dépôts privés nécessitent les scopes de token appropriés.

2. **Discussions** : disponibles uniquement si les dépôts ont activé GitHub Discussions.

3. **API Search** : certaines requêtes de recherche avancées peuvent ne pas renvoyer tous les résultats en raison du classement de recherche de GitHub.

4. **Profils privés** : données limitées pour les utilisateurs avec des paramètres de confidentialité stricts.

5. **Données historiques** : les commits ou activités très anciens peuvent ne pas être accessibles via l'API.

## Exemples

### Extraire un profil de personnalité complet

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractGitHubPersonality(username: string, token: string) {
  const adapter = new GitHubAdapter({ token, username })
  await adapter.authenticate()

  // Fetch last 6 months of activity
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 1000,
    includeReplies: true
  })

  // Use Idiomark extractor to analyze
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: username,
      type: 'human',
      sources: ['github']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return idiomark
}
```

### Comparer les styles de développeurs

```typescript
async function compareDevelopers(usernames: string[], token: string) {
  const results = await Promise.all(
    usernames.map(async (username) => {
      const adapter = new GitHubAdapter({ token, username })
      const { rawContent } = await adapter.extractRawText({ limit: 200 })

      // Analyze commit message style
      const commits = rawContent.filter(c => c.type === 'commit')
      const avgCommitLength = commits.reduce((sum, c) =>
        sum + c.text.split(' ').length, 0
      ) / commits.length

      return { username, avgCommitLength, totalCommits: commits.length }
    })
  )

  return results
}
```

## Contribution

Les contributions sont les bienvenues ! Consultez le dépôt Idiomark principal pour les guidelines.

## Licence

BUSL 1.1

## Liens

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [Documentation de l'API REST GitHub](https://docs.github.com/en/rest)
