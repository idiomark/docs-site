---
title: Notion
sidebar_label: Notion
---

# @idiomark/adapter-notion

Adaptateur Notion pour l'extraction Idiomark (Personality Compute Protocol).

## Fonctionnalités

- **User Profile** : informations utilisateur de base
- **Pages** : toutes les pages avec titres et contenus
- **Databases** : collections de données structurées
- **Page Content** : contenu complet des pages, y compris texte, titres, listes, todos, blocs de code
- **Database Items** : éléments stockés dans les bases de données (journal intime, notes, etc.)
- **Block Content** : blocs de contenu individuels (paragraphes, titres, listes, callouts, citations, code)

## Types de données

| Type de données | Description | Insights de personnalité |
|-----------|-------------|---------------------|
| Pages | Documents avec titres et contenus | Style d'organisation, sujets d'intérêt |
| Page Content | Texte et structure complets des pages | Style d'écriture, schémas d'expression |
| Databases | Collections de données structurées | Préférences d'organisation |
| Database Items | Entrées individuelles de bases de données | Habitudes de journal intime, style de prise de notes |
| Blocks | Blocs de contenu (texte, listes, todos) | Style de communication, gestion des tâches |

## Authentification

Cet adaptateur utilise l'authentification OAuth2 avec l'API Notion.

```typescript
import { NotionAdapter } from '@idiomark/adapter-notion'

const adapter = new NotionAdapter({
  accessToken: 'your-access-token'
})
```

### Obtenir des jetons d'accès

1. Créez une intégration sur https://www.notion.so/my-integrations
2. Obtenez le jeton d'accès (Internal Integration Token)
3. Partagez vos pages/bases de données avec l'intégration

## Utilisation

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Search for pages
const pages = await adapter.searchPages({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Extract personality-relevant content
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Get raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText()
```

## Limites de débit

Notion applique des limites de débit :
- **Limite de requêtes** : 3 requêtes par seconde

Cet adaptateur implémente la limitation de débit avec nouvelles tentatives automatiques.

## Analyse de personnalité

L'adaptateur Notion fournit des insights sur :

- **Writing Style** : schémas de langage, vocabulaire, expression
- **Organization** : préférence de structure (pages vs bases de données, hiérarchies)
- **Task Management** : usage des todos, schémas de cases à cocher, achèvement des tâches
- **Self-Reflection** : fréquence du journal intime, profondeur de l'introspection
- **Planning** : fixation d'objectifs, habitudes de planification de projets
- **Creativity** : usage des différents types de contenu, expression créative
- **Note-Taking** : organisation de l'information, style de gestion des connaissances
- **Interests** : sujets et thèmes des pages et bases de données

## Couverture API

| Endpoint | Accès | Type de données |
|----------|--------|-----------|
| `/users/me` | Profile | Profil utilisateur |
| `/search` | Search | Pages et bases de données |
| `/blocks/{id}/children` | Content | Blocs de contenu de page |
| `/databases/{id}/query` | Database | Éléments de base de données |

## Types de contenu pris en charge

L'adaptateur extrait le texte des éléments suivants :

- **Text Blocks** : paragraphes et texte brut
- **Headings** : titres H1, H2, H3 (structure hiérarchique)
- **Lists** : listes à puces et numérotées
- **Todos** : éléments de case à cocher (suivi des tâches)
- **Quotes** : citations en bloc
- **Callouts** : encadrés mis en évidence
- **Code** : blocs de code avec indication de langage
- **Toggles** : sections de contenu repliables
- **Dividers** : séparateurs de page

## Limitations

- N'accède qu'au contenu partagé avec l'intégration
- L'intégration doit se voir explicitement accorder l'accès aux pages/bases de données
- Les pages privées non partagées avec l'intégration ne sont pas accessibles
- La limitation de débit exige une utilisation prudente pour les grands espaces de travail
- Les contenus imbriqués complexes peuvent nécessiter plusieurs appels API

## Licence

BUSL 1.1

## Liens

- [Documentation de l'API Notion](https://developers.notion.com/)
- [Documentation Idiomark](https://docs.idiomark.org)
