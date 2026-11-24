# Idiomark v1.0

## Le standard ouvert pour le contexte IA-humain

**Statut** : Stable | **Version** : 1.1.0 | **Date** : février 2026

*Ceci est la **spécification stable** d'Idiomark — ce qui est implémenté et fonctionnel aujourd'hui.*

---

## Résumé

Idiomark est le standard ouvert pour capturer, stocker et transmettre la personnalité humaine aux systèmes d'IA.

Idiomark permet des profils de personnalité durables et portables, qui peuvent être extraits de n'importe quelle empreinte numérique et injectés dans n'importe quel système d'IA. Avec plus de 60 adaptateurs de plateformes, une documentation multilingue et un écosystème en croissance, Idiomark est le socle des interactions IA qui sonnent authentiquement humaines.

---

## Table des matières

1. [Introduction](#1-introduction)
2. [Le standard Idiomark](#2-the-idiomark-standard)
3. [Spécification technique](#3-technical-specification)
4. [Modèle de personnalité](#4-personality-model)
5. [Architecture système](#5-system-architecture)
6. [Schémas d'implémentation](#6-implementation-patterns)
7. [Sécurité et confidentialité](#7-security-and-privacy)
8. [Cas d'usage](#8-use-cases)
9. [Démarrage rapide](#9-quick-start)

---

## 1. Introduction {#1-introduction}

### 1.1 Ce qu'est Idiomark

Idiomark est le standard ouvert pour la représentation de la personnalité dans les systèmes d'IA.

De même qu'OAuth a standardisé l'authentification et JSON a standardisé l'échange de données, Idiomark standardise la manière dont la personnalité humaine et le style de communication sont capturés, stockés et transmis à l'IA.

### 1.2 Pourquoi la personnalité compte

Les systèmes d'IA sont partout :
- **Service client** — cohérence de marque dans le support automatisé
- **Création de contenu** — voix authentique dans les contenus générés
- **Assistants personnels** — interactions familières et fiables
- **Plateformes sociales** — expériences engageantes et personnalisées
- **Jeux et mondes virtuels** — des PNJ aux personnalités distinctes
- **Équipes d'agents** — des travailleurs IA coordonnés avec une communication cohérente

Dans tous ces contextes, la capacité à représenter et injecter la personnalité est une **exigence fondamentale**, pas une fonctionnalité.

### 1.3 Vision d'Idiomark

> **« Le OAuth de la personnalité »** — un standard universel qui permet à tout système d'IA de communiquer avec une voix authentique et personnalisée.

Idiomark est le standard de facto pour l'injection de personnalité dans :
- les fournisseurs de modèles IA (OpenAI, Anthropic, Google, Meta)
- les plateformes applicatives (service client, outils de contenu, applis sociales)
- les frameworks de développeurs (SDK, API, middleware)

---

## 2. Le standard Idiomark {#2-the-idiomark-standard}

### 2.1 Principes de conception

| Principe | Description |
|-----------|-------------|
| **Agnostique du modèle** | Fonctionne avec tout fournisseur d'IA |
| **Universel entre plateformes** | Extrait de toute plateforme à contenu public |
| **Confidentialité d'abord** | Les fichiers sont contrôlés par l'utilisateur ; les données brutes ne sont jamais stockées |
| **Extensible** | Les nouvelles dimensions s'ajoutent sans casser la compatibilité |
| **Lisible par les humains** | Format JSON ; débogable et inspectable |
| **Open source** | Sous licence MIT ; gratuit pour tout usage |

### 2.2 Architecture haut niveau

```
┌─────────────────────────────────────────────────────────┐
│                   SOURCES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark EXTRACTOR                      │
│  • OAuth authentication                               │
│  • Content fetching                                  │
│  • Normalization to intermediate format         │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark ANALYZER                         │
│  • NLP processing (sentiment, tone)             │
│  • Statistical analysis (frequencies, patterns)    │
│  • Domain extraction (topics, expertise)           │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  .Idiomark FILE                      │
│ {                                                  │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                           │
│ }                                                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                INFERENCE INJECTION                     │
│  Idiomark + User Query → Enhanced System Prompt → AI    │
└─────────────────────────────────────────────────────┘
```

### 2.3 Portabilité de la personnalité

Extrait une fois, utilisez partout :

```typescript
// Extract once
const idiomark = await IdiomarkExtractor.extract({
  sources: ['twitter', 'github'],
  user: '@developer'
})

// Consume anywhere
await openai.generate('Write a blog post', { personality: idiomark })
await anthropic.generate('Review this PR', { personality: idiomark })
await llama.generate('Explain this concept', { personality: idiomark })
```

---

## 3. Spécification technique {#3-technical-specification}

### 3.1 Format de fichier

Un fichier `.idiomark` est un document JSON :

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-01-15T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-10-15T00:00:00Z",
        "to": "2025-01-15T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

### 3.2 Dimensions de personnalité

#### Voice

Comment une entité communique :

```json
{
  "voice": {
    "tone": {
      "primary": "casual",
      "secondary": "humorous",
      "confidence": 0.87
    },
    "formality": 0.3,
    "humor": 0.8,
    "sarcasm": 0.6,
    "enthusiasm": 0.7,
    "directness": 0.5
  }
}
```

#### Patterns

Motifs de communication statistiques :

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "emoji_usage": {
      "frequency": "high",
      "top_emojis": ["🚀", "💻", "🔥"],
      "position": "end"
    },
    "punctuation": {
      "exclamation_frequency": 0.12,
      "question_frequency": 0.08
    }
  }
}
```

#### Domains

Domaines d'expertise :

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    }
  ]
}
```

#### Values

Croyances et positions inférées :

```json
{
  "values": [
    {
      "name": "open_source",
      "sentiment": "positive",
      "confidence": 0.89
    }
  ]
}
```

#### Knowledge

Entités et concepts spécifiques :

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 3.3 Versionnage

| Version | Statut | Fonctionnalités |
|---------|--------|-----------|
| `1.x.x` | **Stable** | Dimensions de personnalité du cœur |
| `2.x.x-beta` | **Beta** | Dimensions étendues (Big Five, marqueurs linguistiques) |

**Principe** : ne jamais casser la compatibilité. Les nouvelles fonctionnalités sont des extensions optionnelles.

---

## 4. Modèle de personnalité {#4-personality-model}

### 4.1 Fondements théoriques

Le modèle de personnalité d'Idiomark s'appuie sur des cadres psychologiques établis :

| Cadre | Intégration |
|-----------|-------------|
| **Big Five (OCEAN)** | Dimension v2 optionnelle |
| **Catégories LIWC** | Analyse des marqueurs linguistiques |
| **Théorie de la communication** | Ton, formalité, franchise |
| **Expertise de domaine** | TF-IDF + topic modeling |

### 4.2 Plages des dimensions

Toutes les dimensions numériques utilisent **0.0 à 1.0** :

| Dimension | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **Formalité** | Très décontracté | Mixte | Très formel |
| **Humour** | Sérieux | Blagues occasionnelles | Humour constant |
| **Sarcasme** | Littéral | Un peu de sarcasme | Sarcasme prononcé |
| **Enthousiasme** | Plat | Énergie normale | Haute énergie |
| **Franchise** | Euphémique | Équilibrée | Directe |

---

## 5. Architecture système {#5-system-architecture}

### 5.1 Aperçu des composants

```
Idiomark (Monorepo)
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations
├── @idiomark/cli            # Command-line interface
├── @idiomark/web            # Web application
├── @idiomark/mobile-sdk-*   # Native mobile SDKs
```

### 5.2 Plateformes prises en charge

**Plus de 60 adaptateurs** dans 10 catégories :

| Catégorie | Nombre | Exemples |
|----------|-------|----------|
| Médias sociaux | 12+ | Twitter, Reddit, Mastodon, Bluesky |
| Développement | 7+ | GitHub, GitLab, DEV.to, LeetCode |
| Forums | 6+ | Stack Exchange, Hacker News, Quora |
| Chat | 5+ | Discord, Slack, Telegram |
| Contenu | 12+ | YouTube, Medium, Twitch, Spotify |
| Professionnel | 3+ | LinkedIn, Behance |
| Jeux | 7+ | Steam, Xbox, PlayStation |
| Santé | 4+ | Strava, Oura, Fitbit |
| E-mail | 2+ | Gmail, Outlook |
| Productivité | 1+ | Notion |

---

## 6. Schémas d'implémentation {#6-implementation-patterns}

### 6.1 Injection de personnalité

Convertir les données Idiomark en system prompts enrichis :

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality}
- Humor: ${voice.humor}
- Sarcasm: ${voice.sarcasm}
- Enthusiasm: ${voice.enthusiasm}
- Directness: ${voice.directness}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond following these personality characteristics. Stay in character.`
}
```

### 6.2 Compatibilité des modèles

| Modèle | Intégration | Statut |
|-------|-------------|--------|
| GPT-4/GPT-4o | System prompt | ✅ |
| Claude 3/3.5/3.6 | System prompt | ✅ |
| Llama 2/3 | Préfixe de prompt | ✅ |
| Mistral | Préfixe de prompt | ✅ |
| Gemini | Instructions système | ✅ |

---

## 7. Sécurité et confidentialité {#7-security-and-privacy}

### 7.1 Confidentialité dès la conception

| Exigence | Implémentation |
|-------------|----------------|
| **Consentement utilisateur** | Consentement explicite requis pour l'extraction |
| **Minimisation des données** | Ne collecter que les données nécessaires |
| **Droit à la suppression** | Les utilisateurs peuvent supprimer leurs fichiers Idiomark à tout moment |
| **Aucun stockage brut** | Les données brutes des plateformes ne sont pas stockées durablement |
| **Contrôle utilisateur** | Les fichiers sont portables et détenus par l'utilisateur |

### 7.2 Portées OAuth

| Plateforme | Portées requises |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read` |

---

## 8. Cas d'usage {#8-use-cases}

### 8.1 Service client
Extraire la personnalité de marque du contenu existant ; l'injecter dans les agents de support IA. Résultat : une voix de marque cohérente dans toutes les interactions automatisées.

### 8.2 Création de contenu
Les auteurs extraient leur personnalité ; ils s'en servent pour générer les premières ébauches dans leur voix. Résultat : temps d'édition réduit ; marque personnelle cohérente.

### 8.3 Gestion des médias sociaux
Un seul fichier Idiomark injecté dans la génération de contenu pour toutes les plateformes. Résultat : une présence cohérente partout.

### 8.4 Héritage numérique
Les fichiers Idiomark préservent le style de communication pour les générations futures. Résultat : une représentation authentique des voix pour les descendants.

### 8.5 Jeux et mondes virtuels
Les fichiers Idiomark définissent des personnalités distinctes pour chaque personnage. Résultat : des interactions PNJ riches et variées.

### 8.6 Équipes d'agents
Plusieurs travailleurs IA avec une communication coordonnée et cohérente. Résultat : des expériences d'équipe fluides.

---

## 9. Démarrage rapide {#9-quick-start}

### Installation

```bash
npm install -g @idiomark/cli
```

### Extraire la personnalité

```bash
# Extract from Twitter and GitHub
idiomark extract --twitter --github -o my-personality.idiomark.json

# Validate
idiomark validate my-personality.idiomark.json
```

### Discuter avec la personnalité

```bash
idiomark chat my-personality.idiomark.json
```

### Usage programmatique

```typescript
import { IdiomarkReader, loadIdiomarkFile } from '@idiomark/core'

const reader = await IdiomarkReader.fromFile('./profile.idiomark.json', {
  provider: 'anthropic',
  apiKey: process.env.ANTHROPIC_API_KEY
})

const response = await reader.respond("What's your opinion on React?")
console.log(response.content)
```

---

## Conclusion

Idiomark est le standard ouvert pour le contexte IA-humain :

- **Spécification ouverte** — sous licence MIT, gratuit pour tout usage
- **Agnostique du modèle** — fonctionne avec tout système d'IA
- **Confidentialité d'abord** — les fichiers sont contrôlés par l'utilisateur
- **Extensible** — les nouvelles dimensions s'ajoutent sans casser la compatibilité
- **Prêt pour la production** — plus de 60 adaptateurs, API stable, écosystème en croissance

**Rejoignez l'écosystème :**

| Rôle | Contribution |
|-------|-------------|
| **Développeurs** | Construire des adaptateurs, SDK, intégrations |
| **Chercheurs** | Valider les modèles de personnalité, publier les résultats |
| **Organisations** | Adopter Idiomark pour l'IA orientée client |
| **Individus** | Créer et partager vos fichiers Idiomark |

---

**Copyright © 2026 Contributeurs Idiomark**

**Licence** : MIT
