---
title: Gitlab
sidebar_label: Gitlab
---

# @idiomark/adapter-gitlab

Adaptateur GitLab pour l'extraction Idiomark.

## Fonctionnalités

- **User Profile** : récupération des informations de profil utilisateur, y compris bio, localisation, organisation, titre de poste
- **Commits** : historique des commits des projets de l'utilisateur
- **Issues** : issues créées par l'utilisateur
- **Merge Requests** : merge requests (PRs) créées par l'utilisateur
- **Comments** : notes et commentaires sur les issues et merge requests
- **Snippets** : snippets de code créés par l'utilisateur

## Authentification

Utilise une authentification par Bearer token avec un personal access token.

### Obtenir un Personal Access Token GitLab

1. Allez dans GitLab Settings -&gt; Access Tokens
2. Créez un jeton avec les scopes `read_user`, `read_api`, `read_repository`
3. Utilisez le jeton dans le constructeur de l'adaptateur

## Limites de débit

- **Requests** : 2 000 par minute pour les utilisateurs authentifiés
- **Documentation** : https://docs.gitlab.com/ee/api/rest/

L'adaptateur gère automatiquement la limitation de débit en :
- Suivant le nombre de requêtes dans une fenêtre glissante
- attendant la réinitialisation à l'approche de la limite (seuil de 90 %)
- réinitialisant les compteurs après chaque fenêtre d'une minute

## Utilisation

```typescript
import { GitLabAdapter } from '@idiomark/adapter-gitlab'

const adapter = new GitLabAdapter({
  token: 'your_gitlab_token',
  instanceUrl: 'https://gitlab.com/api/v4' // Optional, defaults to gitlab.com
})

// Authenticate
const authenticated = await adapter.authenticate()

// Fetch data
const data = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const result = await adapter.extractRawText({ limit: 100 })
```

## Types de données

| Type | Description |
|------|-------------|
| `profile` | Informations de profil utilisateur |
| `commit` | Commits Git avec messages |
| `issue` | Issues avec descriptions et labels |
| `merge_request` | Merge requests avec discussions |
| `comment` | Notes et commentaires sur les issues/MRs |
| `snippet` | Snippets de code |

## Instances GitLab auto-hébergées

Pour les instances GitLab auto-hébergées, fournissez l'URL de l'instance :

```typescript
const adapter = new GitLabAdapter({
  token: 'your_token',
  instanceUrl: 'https://gitlab.example.com/api/v4'
})
```

## Méthodes API

- `authenticate()` - Authentifie et récupère le profil utilisateur
- `fetchData(options)` - Récupère toutes les données pertinentes pour l'analyse de personnalité
- `fetchUserProfile()` - Récupère les informations de profil utilisateur
- `fetchCommits(options)` - Récupère les commits des projets de l'utilisateur
- `fetchIssues(options)` - Récupère les issues créées par l'utilisateur
- `fetchMergeRequests(options)` - Récupère les merge requests créées par l'utilisateur
- `fetchComments(options)` - Récupère les commentaires sur les issues et MRs
- `fetchSnippets(options)` - Récupère les snippets de code
- `extractRawText(options)` - Extrait le contenu textuel brut pour l'analyse
- `healthCheck()` - Vérifie la santé et la latence de l'adaptateur
- `reset()` - Réinitialise les données en cache
- `dispose()` - Libère les ressources

## Licence

BUSL 1.1
