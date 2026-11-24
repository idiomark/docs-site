---
title: Behance
sidebar_label: Behance
---

# @idiomark/adapter-behance

Adaptateur Behance pour l'extraction Idiomark via web scraping.

## Note importante

**Behance ne dispose pas d'API publique.** Cet adaptateur utilise le web scraping pour extraire les signaux de personnalité pertinents depuis les profils Behance publics. L'adaptateur :

- utilise une limitation de débit conservatrice pour éviter les blocages
- implémente un cache intelligent pour minimiser les requêtes
- gère l'analyse HTML avec solutions de repli en cas de changements de structure
- respecte robots.txt et les bonnes pratiques

Utilisez-le de manière responsable et sachez que le scraping peut violer les conditions d'utilisation de Behance. Cet adaptateur est destiné à des fins éducatives et de recherche uniquement.

## Fonctionnalités

- **User Profile** : nom affiché, bio, localisation, compétences, informations professionnelles
- **Projects** : créations avec descriptions, tags, outils, domaines et styles
- **Comments** : retours et discussions sur les projets
- **Collections** : collections de projets organisées par thèmes
- **Engagement Metrics** : vues, appréciations, commentaires, abonnés
- **Creative Signals** : préférences de couleurs, usage des outils, schémas de style
- **Collaboration Data** : analyse des projets d'équipe vs travail en solo

## Authentification

L'adaptateur Behance utilise une authentification par nom d'utilisateur (profils publics uniquement).

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'behance_username'
  // Optional: sessionCookie for authenticated requests
})
```

## Limites de débit

Behance n'ayant pas d'API officielle, l'adaptateur implémente une limitation de débit conservatrice :

- **Par défaut** : 30 requêtes par minute
- **Configurable** : ajustable via l'option `requestsPerMinute`
- **Attente automatique** : pause à l'approche des limites
- **Respect des réponses 429** : attend et réessaie en cas d'erreur de limite de débit

**Avertissement** : un scraping agressif peut entraîner des bannissements d'IP ou des restrictions de compte. Utilisez toujours le débit minimal nécessaire.

## Utilisation

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'creative_user'
}, {
  requestsPerMinute: 20, // Conservative limit
  cacheEnabled: true,
  respectRateLimit: true
})

// Authenticate (verifies profile exists)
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

// Extract personality signals specifically from Behance data
const signals = await adapter.extractPersonalitySignals()
console.log(signals.creativity)
console.log(signals.skills)
console.log(signals.collaboration)
```

## Options de configuration

```typescript
interface BehanceAdapterConfig {
  maxRetries?: number        // Default: 3
  retryDelay?: number        // Default: 1000ms
  requestTimeout?: number    // Default: 30000ms
  userAgent?: string        // Custom user agent
  respectRateLimit?: boolean // Default: true
  requestsPerMinute?: number // Default: 30
  cacheEnabled?: boolean     // Default: true
}
```

## Types de données

| Type | Description |
|------|-------------|
| `profile` | Informations de profil utilisateur, bio, compétences |
| `project` | Projets créatifs avec descriptions et métadonnées |
| `comment` | Commentaires et discussions sur les projets |
| `collection` | Collections de projets organisées |

## Signaux de personnalité

L'adaptateur extrait des signaux de personnalité spécifiques aux professionnels créatifs :

### Indicateurs de créativité
- **Tags & Fields** : domaines d'expertise (UI/UX, illustration, branding, etc.)
- **Tools** : maîtrise logicielle (Photoshop, Illustrator, Figma, etc.)
- **Styles** : préférences de style visuel
- **Color Preferences** : couleurs dominantes dans le travail

### Style de travail
- **Freelance vs. Company** : préférence d'emploi
- **Collaboration Ratio** : projets d'équipe vs solo
- **Project Volume** : fréquence de production
- **Engagement** : réaction du public au travail

### Analyse des compétences
- **Primary Skills** : principaux domaines d'expertise
- **Tool Proficiency** : expertise logicielle
- **Creative Domains** : spécialisations sectorielles

### Présence sociale
- **Follower Count** : taille de l'audience
- **Engagement Rate** : vues/appréciations par projet
- **Comment Activity** : interaction communautaire

## Méthodes API

### Méthodes principales
- `authenticate()` - Vérifie que le profil existe et est accessible
- `fetchData(options)` - Récupère toutes les données pertinentes pour l'analyse de personnalité
- `normalize(raw)` - Normalise le contenu brut au format standard

### Récupération de données
- `fetchUserProfile()` - Récupère les informations de profil utilisateur
- `fetchProjects(options)` - Récupère les projets créatifs de l'utilisateur
- `fetchProjectComments(options)` - Récupère les commentaires sur les projets
- `fetchCollections(options)` - Récupère les collections organisées
- `extractPersonalitySignals()` - Extrait les données de personnalité spécifiques à Behance

### Utilitaires
- `extractRawText(options)` - Extrait le texte brut pour l'analyse
- `healthCheck()` - Vérifie l'accessibilité du profil
- `reset()` - Vide le cache et réinitialise l'état
- `getMetrics()` - Obtient les statistiques de requêtes/cache
- `dispose()` - Libère les ressources

## Limitations

1. **Pas d'API officielle** : toutes les données sont extraites des pages publiques
2. **Sensible au débit** : peut être bloqué en cas d'usage agressif
3. **Changements de structure** : les changements de structure HTML peuvent casser le scraping
4. **Contenu authentifié** : contenu privé/reservé aux adultes inaccessible
5. **Contenu dynamique** : certains contenus se chargent via JavaScript et peuvent être manqués

## Bonnes pratiques

1. **Utilisez des limites conservatrices** : commencez avec 10-20 requêtes par minute
2. **Activez le cache** : réduisez les requêtes en doublon
3. **Gérez les erreurs avec soin** : les profils peuvent être privés ou supprimés
4. **Surveillez les blocages** : guettez les réponses 429 ou 403
5. **Respectez la vie privée** : ne scrapez que les profils publics
6. **Ajoutez des délais** : espacez les requêtes dans le temps

## Mentions légales

Le web scraping peut violer les conditions d'utilisation de Behance. Cet adaptateur est fourni pour :

- des fins éducatives
- la recherche sur des données publiquement accessibles
- un usage personnel sur votre propre profil

**Toujours :**
- vérifier les ToS de Behance avant usage
- respecter robots.txt
- utiliser les limites de débit minimales nécessaires
- privilégier les API officielles lorsqu'elles existent

## Exemple : workflow complet

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

async function analyzeBehanceUser(username: string) {
  const adapter = new BehanceAdapter(
    { username },
    { requestsPerMinute: 15 }
  )

  // Check accessibility
  const health = await adapter.healthCheck()
  if (!health.healthy) {
    throw new Error('Profile not accessible')
  }

  // Extract personality signals
  const signals = await adapter.extractPersonalitySignals()
  if (!signals) {
    throw new Error('Could not extract signals')
  }

  // Analyze creative style
  console.log('Primary Domains:', signals.skills.domains)
  console.log('Work Style:', signals.workStyle)
  console.log('Collaboration Ratio:', signals.collaboration)

  // Fetch detailed content
  const projects = await adapter.fetchProjects({ limit: 50 })
  console.log(`Analyzed ${projects.length} projects`)

  // Extract text for NLP analysis
  const textData = await adapter.extractRawText({ limit: 100 })
  console.log(`Extracted ${textData.rawContent.length} text samples`)

  return signals
}
```

## Confidentialité des données

Cet adaptateur n'accède qu'à :
- aux informations de profil publiques
- aux projets partagés publiquement
- aux commentaires et discussions publics

Aucun contenu privé ou authentifié n'est consulté.

## Dépannage

### Profil introuvable
- Vérifiez que le nom d'utilisateur est correct
- Vérifiez que le profil est public
- Confirmez que le compte est actif

### Limitation de débit
- Réduisez `requestsPerMinute`
- Activez le cache
- Ajoutez des délais entre les lots

### Données manquantes
- Certains contenus se chargent dynamiquement (JavaScript)
- Contenu réservé aux adultes/privé inaccessible
- La structure HTML a peut-être changé

### Problèmes de build
```bash
cd packages/adapters/behance
npm install
npm run build
```

## Licence

BUSL 1.1

## Contribution

Lors de la modification de cet adaptateur :

1. Testez le comportement de limitation de débit
2. Vérifiez l'analyse HTML avec plusieurs profils
3. Ajoutez des solutions de repli pour les changements de structure
4. Mettez à jour la documentation pour les nouvelles fonctionnalités
5. Testez avec des profils actifs et inactifs

## Ressources

- [Behance](https://www.behance.net/)
- [Conditions Adobe Behance](https://www.behance.net/terms)
- [Docs Idiomark](/)

## Adaptateurs liés

- `@idiomark/adapter-dribbble` - Plateforme créative similaire
- `@idiomark/adapter-github` - Pour les portfolios de développeurs
- `@idiomark/adapter-linkedin` - Pour les profils professionnels
