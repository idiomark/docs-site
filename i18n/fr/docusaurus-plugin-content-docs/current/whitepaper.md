# Livre blanc Idiomark
## Idiomark v1.0

**Statut** : Document vivant | **Version** : 1.1.0 | **Date** : Février 2026

*Ce livre blanc présente la vision et la spécification technique d'Idiomark. Pour l'état d'avancement actuel et les jalons détaillés, voir la [feuille de route](/roadmap).*

---

## Résumé

**L'interopérabilité intelligente** est la capacité des systèmes d'IA à échanger, interpréter et exploiter des données de personnalité et de comportement entre plateformes, sans enfermement propriétaire. Elle se situe entre l'identité (qui vous êtes) et l'application (ce que vous faites), et permet « l'effet Cheers » — partout où vous allez, tout vous connaît — sans céder vos données à des jardins clos.

Idiomark est **l'implémentation de référence** de l'interopérabilité intelligente — un standard ouvert pour représenter la personnalité et le style de communication humains dans un format structuré, lisible par les machines. Idiomark permet des profils de personnalité durables et portables, extractibles de **n'importe quelle** empreinte numérique et injectables dans **n'importe quel** système d'IA.

Notre vision est **la capture universelle de la personnalité** : la capacité de représenter le style de communication de n'importe quel humain avec assez d'authenticité pour que les interactions avec l'IA deviennent indiscernables d'une conversation avec la personne réelle. Idiomark répond au fossé croissant entre les capacités de l'IA et les attentes en matière de communication humaine, en offrant une approche standardisée pour capturer, stocker et consommer les caractéristiques de personnalité sur **une infinité** de plateformes et d'applications.

Ce document présente la spécification technique, l'architecture, les modèles d'implémentation et la vision ambitieuse d'Idiomark comme standard émergent de la représentation de la personnalité dans les systèmes d'IA — avec l'objectif de prendre en charge **toutes** les plateformes où les humains s'expriment.

---

## Table des matières

1. [Introduction](#1-introduction)
2. [Énoncé du problème](#2-problem-statement)
3. [Aperçu de la solution](#3-solution-overview)
4. [Spécification technique](#4-technical-specification)
5. [Architecture système](#5-system-architecture)
6. [Modèle de personnalité](#6-personality-model)
7. [Modèles d'implémentation](#7-implementation-patterns)
8. [Sécurité et confidentialité](#8-security-and-privacy)
9. [Cas d'usage](#9-use-cases)
10. [Feuille de route](#10-roadmap-toward-universal-personality-capture)
11. [Conclusion](#11-conclusion)

---

## 1. Introduction {#1-introduction}

### 1.1 Le standard manquant

Le paysage de l'IA a établi des standards pour de nombreux aspects de l'interaction humain-machine :

| Domaine | Standard | Objectif |
|---------|-----------|---------|
| Authentification | OAuth 2.0, OpenID Connect | Vérification d'identité |
| Échange de données | JSON:API, GraphQL | Transfert de données structuré |
| Messagerie | ActivityPub, Matrix | Communication fédérée |
| Paiements | ISO 8583, EMV | Transactions financières |

**La représentation de la personnalité n'a pas de standard équivalent.**

### 1.2 Pourquoi la personnalité compte

À mesure que les systèmes d'IA s'intègrent dans :
- **Le service client** : cohérence de marque dans le support automatisé
- **La création de contenu** : voix authentique dans les contenus générés
- **Les assistants personnels** : interactions familières et fiables
- **Les plateformes sociales** : expériences engageantes et personnalisées

La capacité de représenter et d'injecter la personnalité devient une exigence fondamentale, pas une fonctionnalité.

### 1.3 Vision d'Idiomark

> **« L'implémentation de référence de l'interopérabilité intelligente »** — un standard universel permettant à n'importe quel système d'IA de communiquer avec une voix authentique et personnalisée.

La pile de protocoles pour l'identité IA :

| Couche | Protocole | Objectif |
|-------|----------|---------|
| **Qui vous êtes** | OAuth | Vérification d'identité |
| **Ce que vous pouvez faire** | MCP | Accès aux outils/actions |
| **Qui vous êtes en tant que personne** | Idiomark | Données de personnalité/comportement |

Idiomark vise à devenir le standard de facto de l'injection de personnalité auprès de :
- Fournisseurs de modèles IA (OpenAI, Anthropic, Meta, etc.)
- Plateformes applicatives (service client, outils de contenu, apps sociales)
- Frameworks développeurs (SDKs, APIs, middleware)

---

## 2. Énoncé du problème {#2-problem-statement}

### 2.1 Le problème de l'IA générique

Les systèmes d'IA actuels adoptent par défaut une persona générique et corporate, caractérisée par :
- Politesse excessive et verbiage attentatoire
- Absence d'opinion ou de position
- Réponses incohérentes entre les sessions
- Aucune reconnaissance des préférences ou du contexte de l'utilisateur

**Résultat** : des interactions transactionnelles, impersonnelles et mécaniques.

### 2.2 Limites des solutions existantes

| Approche | Limites |
|-----------|-------------|
| **Prompting manuel** | Non passable à l'échelle, incohérent, nécessite une expertise |
| **Fine-tuning** | Coûteux, spécifique à la plateforme, itération lente |
| **Systèmes propriétaires** | Enfermement propriétaire, pas de portabilité, écosystèmes fermés |
| **Bibliothèques de modèles** | Statiques, rigides, ne capturent pas la personnalité authentique |

### 2.3 Manque du marché

**Il n'existe aucun format standardisé et portable pour :**
1. Extraire la personnalité de contenus numériques existants
2. Stocker des profils de personnalité dans un format structuré
3. Injecter la personnalité dans n'importe quel système d'IA
4. Maintenir la cohérence de la personnalité entre les plateformes

Idiomark comble ce manque avec un protocole ouvert et extensible.

---

## 3. Aperçu de la solution {#3-solution-overview}

### 3.1 Principes de conception d'Idiomark

| Principe | Description |
|-----------|-------------|
| **Agnostique au modèle** | Fonctionne avec n'importe quel fournisseur IA (OpenAI, Anthropic, open source) |
| **Universel aux plateformes** | Extraire de n'importe quelle plateforme avec du contenu public/publié |
| **Confidentialité d'abord** | Les données brutes ne quittent jamais le contrôle de l'utilisateur ; les fichiers Idiomark sont contrôlés par leur propriétaire |
| **Extensible** | De nouvelles dimensions de personnalité s'ajoutent sans casser la compatibilité |
| **Lisible par l'humain** | Format JSON ; débogable et inspectable |

### 3.2 Architecture de haut niveau

```
┌─────────────────────────────────────────────────────────────┐
│                   SOURCES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  Idiomark EXTRACTOR                        │
│  • OAuth authentication                                │
│  • Content fetching                                   │
│  • Normalization to intermediate format                 │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                   Idiomark ANALYZER                         │
│  • NLP processing (sentiment, tone)                   │
│  • Statistical analysis (frequencies, patterns)          │
│  • Domain extraction (topics, expertise)                 │
│  • Value inference (beliefs, positions)                │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  .Idiomark FILE OUTPUT                      │
│  {                                                 │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                             │
│  }                                                  │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                INFERENCE INJECTION                     │
│  Idiomark + User Query → Enhanced System Prompt → AI        │
└─────────────────────────────────────────────────────────────┘
```

### 3.3 Innovation clé : la personnalité portable

Idiomark permet **la portabilité de la personnalité** :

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

## 4. Spécification technique {#4-technical-specification}

### 4.1 Format de fichier

Un fichier `.idiomark` est un document JSON avec la structure suivante :

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-02-12T00:00:00Z",
  "updated": "2025-02-12T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-02-12T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-11-12T00:00:00Z",
        "to": "2025-02-12T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  },
  "signature": "sha256:..."
}
```

### 4.2 Dimensions de personnalité

#### Voix
Définit *comment* une entité communique :

```json
{
  "voice": {
    "tone": {
      "primary": "casual",
      "secondary": "humorous",
      "confidence": 0.87
    },
    "formality": 0.3,      // 0.0 = casual, 1.0 = formal
    "humor": 0.8,         // 0.0 = serious, 1.0 = very humorous
    "sarcasm": 0.6,        // 0.0 = sincere, 1.0 = heavily sarcastic
    "enthusiasm": 0.7,     // 0.0 = flat, 1.0 = high energy
    "directness": 0.5       // 0.0 = euphemistic, 1.0 = blunt
  }
}
```

#### Schémas
Schémas de communication statistiques :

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
      "question_frequency": 0.08,
      "ellipsis_usage": "low"
    }
  }
}
```

#### Domaines
Domaines d'expertise :

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    },
    {
      "name": "web3",
      "confidence": 0.78
    }
  ]
}
```

#### Valeurs
Croyances et positions inférées :

```json
{
  "values": [
    {
      "name": "open_source",
      "sentiment": "positive",
      "confidence": 0.89
    },
    {
      "name": "privacy",
      "sentiment": "positive",
      "confidence": 0.85
    }
  ]
}
```

#### Connaissances
Entités et concepts spécifiques :

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov", "@sebastienlorber"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel", "facebook"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 4.3 Stratégie de versionnage

Idiomark suit **le développement parallèle façon Meta** :

| Version | Statut | Fonctionnalités |
|----------|----------|-----------|
| `1.x.x` | Stable | Dimensions de personnalité cœur (voix, schémas, domaines, valeurs, connaissances) |
| `2.x.x-beta` | Bêta | Dimensions expérimentales (Big Five, marqueurs linguistiques, schémas cognitifs) |
| `1.1.x` | Diplômées | Fonctionnalités V2 éprouvées promues en stable |

**Principe clé** : ne jamais casser la compatibilité. Les nouvelles fonctionnalités sont des extensions facultatives.

---

## 5. Architecture système {#5-system-architecture}

### 5.1 Aperçu des composants

```
Idiomark (Monorepo)
│
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations (Twitter, GitHub, etc.)
├── @idiomark/storage        # Multi-provider cloud storage
├── @idiomark/sync          # Real-time WebSocket synchronization
├── @idiomark/identity       # Privacy-preserving identity verification
├── @idiomark/teams         # Team collaboration with RBAC
├── @idiomark/cli            # Command-line interface
├── @idiomark/mobile-sdk-ios # Native iOS SDK
├── @idiomark/mobile-sdk-android # Native Android SDK
└── @idiomark/web           # Web application
```

### 5.2 Pipeline d'extraction

```mermaid
sequenceDiagram
    participant User
    participant CLI
    participant Adapter
    participant Analyzer
    participant Output

    User->>CLI: idiomark extract --twitter --github
    CLI->>Adapter: OAuth authorization
    Adapter-->>CLI: Access token
    CLI->>Adapter: Fetch recent content
    Adapter-->>CLI: Raw data (posts, comments)
    CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### 5.3 Couverture universelle des plateformes

**Notre vision** : prendre en charge **toutes les plateformes où les humains s'expriment**.

Idiomark est conçu avec une architecture d'adaptateurs enfichables permettant une couverture illimitée des plateformes. Notre objectif n'est pas de prendre en charge un ensemble fixe de plateformes, mais de fournir un framework dans lequel toute plateforme à contenu généré par les utilisateurs peut avoir un adaptateur Idiomark.

#### Couverture actuelle

En février 2026, Idiomark prend en charge **plus de 60 adaptateurs** dans 10 catégories :

| Catégorie | Adaptateurs | Exemples |
|----------|----------|----------|
| **Réseaux sociaux** | 12+ | Twitter, Reddit, Mastodon, Bluesky, Threads, TikTok, Snapchat, Facebook |
| **Développement** | 7+ | GitHub, GitLab, Bitbucket, Codeberg, Stack Overflow, DEV.to |
| **Chat et messagerie** | 5+ | Discord, Slack, Telegram, WhatsApp, Signal |
| **Plateformes de contenu** | 12+ | YouTube, Twitch, Spotify, Medium, WordPress, Substack |
| **Professionnel** | 3+ | LinkedIn, Behance, Yelp |
| **Gaming** | 7+ | Steam, Xbox, PlayStation, Roblox, Minecraft, VRChat |
| **Santé et fitness** | 4+ | Strava, Oura, Whoop, Fitbit |
| **E-mail** | 2+ | Gmail, Outlook |
| **Forums** | 6+ | Hacker News, Discourse, phpBB, XenForo, Quora |
| **Productivité** | 1+ | Notion |

#### Le framework d'adaptateurs

N'importe quel développeur peut construire un adaptateur Idiomark pour n'importe quelle plateforme :

```typescript
// @idiomark/adapter-yourplatform
import { PlatformAdapter } from '@idiomark/adapters'

export default class YourPlatformAdapter extends PlatformAdapter {
  async fetchContent(user: string): Promise<Content[]> {
    // Fetch from any API, scrape any site, parse any export
  }

  normalizeContent(raw: any): NormalizedContent {
    // Convert to Idiomark intermediate format
  }
}
```

**→ L'accès universel signifie la capture universelle de la personnalité.**

---

## 6. Modèle de personnalité {#6-personality-model}

### 6.1 Fondements théoriques

Le modèle de personnalité d'Idiomark s'appuie sur des cadres psychologiques établis :

| Cadre | Intégration |
|-----------|-------------|
| **Big Five (OCEAN)** | Dimension V2 facultative |
| **Catégories LIWC** | Analyse des marqueurs linguistiques |
| **Théorie de la communication** | Ton, formalité, franchise |
| **Expertise de domaine** | TF-IDF + modélisation de sujets |

### 6.2 Plages des dimensions

Toutes les dimensions numériques utilisent la plage **0.0 à 1.0** :

| Dimension | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **Formalité** | Très décontracté (argot, pas de ponctuation) | Mixte (professionnel mais accessible) | Très formel (phrases complètes, grammaire correcte) |
| **Humour** | Sérieux/sans humour | Blagues occasionnelles | Humour constant, blagues, jeux de mots |
| **Sarcasme** | Littéral, sincère | Un peu de sarcasme | Sarcasme lourd, ironie |
| **Enthousiasme** | Plat, impassible | Énergie normale | Haute énergie, points d'exclamation |
| **Franchise** | Indirect, euphémique | Équilibré | Franc, direct |

### 6.3 Algorithmes d'analyse

| Composant | Méthode | Validation |
|-----------|---------|-------------|
| **Classification du ton** | Sentiment basé sur des transformers + correspondance de schémas | Corpus de réseaux sociaux avec tons étiquetés |
| **Extraction de schémas** | Analyse statistique des n-grammes, ponctuation, emojis | Moyenne mobile dans le temps |
| **Extraction de domaines** | TF-IDF + modélisation de sujets (LDA/BERTopic) | Recoupement avec des vocabulaires connus |

---

## 7. Modèles d'implémentation {#7-implementation-patterns}

### 7.1 Injection de personnalité

L'innovation fondamentale est la conversion des données Idiomark en prompts système enrichis :

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality} (0.0=casual, 1.0=formal)
- Humor: ${voice.humor} (0.0=serious, 1.0=very humorous)
- Directness: ${voice.directness} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: ${patterns.emoji_usage.frequency}
- Sentence length: ~${patterns.sentence_length.mean} words
- Exclamation frequency: ${patterns.punctuation.exclamation_frequency}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: ${userQuery}`
}
```

### 7.2 Compatibilité des modèles

| Modèle | Méthode d'intégration | Statut |
|-------|-------------------|--------|
| GPT-4/GPT-4o | Prompt système | ✅ Pris en charge |
| GPT-3.5 | Prompt système | ✅ Pris en charge |
| Claude 3/3.5/3.6 | Prompt système | ✅ Pris en charge |
| Llama 2/3 | Préfixe de prompt | ✅ Pris en charge |
| Mistral | Préfixe de prompt | ✅ Pris en charge |
| Gemini | Instructions système | ✅ Pris en charge |

### 7.3 Métriques de qualité

```typescript
interface QualityMetrics {
  tone_match: number          // 0.0 - 1.0
  pattern_match: number       // 0.0 - 1.0
  vocabulary_match: number    // 0.0 - 1.0
  overall_score: number       // 0.0 - 1.0
}
```

---

## 8. Sécurité et confidentialité {#8-security-and-privacy}

### 8.1 Exigences de confidentialité

| Exigence | Implémentation |
|-------------|----------------|
| **Consentement de l'utilisateur** | Consentement explicite requis pour l'extraction |
| **Minimisation des données** | Ne collecter que les données nécessaires |
| **Droit à la suppression** | Les utilisateurs peuvent supprimer leurs fichiers Idiomark |
| **Pas de stockage brut** | Les données brutes des plateformes ne sont pas stockées de façon permanente |
| **Chiffrement côté client** | AES-256-GCM avant téléversement |

### 8.2 Intégrité du fichier

Les fichiers Idiomark prennent en charge des signatures cryptographiques facultatives :

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

### 8.3 Scopes OAuth

| Plateforme | Scopes requis |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### 8.4 Limites de débit

Toute extraction respecte les limites de débit des plateformes :

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## 9. Cas d'usage {#9-use-cases}

### 9.1 Service client

**Problème** : les réponses de support génériques nuisent à la perception de la marque.

**Solution** : extraire la personnalité de la marque du contenu existant ; l'injecter dans les agents de support IA.

**Résultat** : une voix de marque cohérente sur toutes les interactions automatisées.

### 9.2 Création de contenu

**Problème** : le contenu généré par l'IA manque de voix authentique.

**Solution** : les auteurs extraient leur personnalité ; l'utilisent pour générer des premiers brouillons dans leur voix.

**Résultat** : temps d'édition réduit ; marque personnelle cohérente.

### 9.3 Gestion des réseaux sociaux

**Problème** : maintenir une voix cohérente entre plateformes à grande échelle.

**Solution** : un seul fichier Idiomark injecté dans la génération de contenu pour toutes les plateformes.

**Résultat** : une présence personnelle/de marque cohérente partout.

### 9.4 Héritage numérique

**Problème** : perte de la voix personnelle au décès des créateurs.

**Solution** : les fichiers Idiomark préservent le style de communication pour les générations futures.

**Résultat** : une représentation authentique des voix disparues.

### 9.5 Jeux et mondes virtuels

**Problème** : les dialogues de PNJ génériques cassent l'immersion.

**Solution** : les fichiers Idiomark définissent des personnalités distinctes pour chaque personnage.

**Résultat** : des interactions riches et variées dans les mondes de jeu.

---

## 10. Feuille de route : vers la capture universelle de la personnalité {#10-roadmap-toward-universal-personality-capture}

**Remarque** : pour des jalons détaillés et à jour ainsi que le suivi d'avancement, voir le [document de feuille de route principal](/roadmap).

### 10.1 La vision asymptotique

L'objectif ultime d'Idiomark est **la capture universelle de la personnalité** — la capacité d'extraire la personnalité de n'importe quelle source de communication humaine.

```
                    Platform Coverage
                            │
                            │
              ┌─────────────┴─────────────┐
              │                           │
         Current                  Our Vision
         (60+ adapters)          (∞ adapters)
              │                           │
              ▼                           ▼
    ┌─────────────────┐         ┌─────────────────┐
    │  Major Platforms │  →  │  Every Platform  │
    │  Social, Dev,   │         │  with Human     │
    │  Content, Chat  │         │  Expression     │
    └─────────────────┘         └─────────────────┘
```

### 10.2 Stratégie de versions

| Version | Focus | Cible |
|---------|-------|--------|
| **1.0** | Fondations | Protocole, CLI, adaptateurs initiaux ✅ |
| **1.1** | Expansion | OAuth, SDKs supplémentaires, hébergement |
| **1.2** | Intelligence | Analyse avancée, suivi temporel |
| **2.0** | Écosystème | Registre, place de marché, entreprise |
| **3.0** | Standardisation | RFC, ISO, adoption universelle |

### 10.3 Adaptabilité infinie

Le framework d'adaptateurs est conçu pour **une expansion infinie portée par la communauté** :

```bash
# Anyone can build an adapter
idiomark adapter create my-platform

# Contribute to the registry
# Automatic discovery and usage
```

**Objectif** : toute plateforme disposant d'une API publique ou d'un format d'export devrait avoir un adaptateur Idiomark.

### 10.4 Métriques de succès

Notre progression vers la capture universelle de la personnalité :

| Métrique | v1.0 | v1.1 | v2.0 | Long terme |
|--------|------|------|------|-----------|
| Adaptateurs de plateforme | 60 | 100+ | 500+ | ∞ |
| SDKs par langage | 1 | 5 | 15+ | Tous les principaux |
| Modèles IA pris en charge | 5+ | Tous les principaux | Universel | Natif |
| Utilisateurs mensuels | - | 1K+ | 100K+ | Des millions |

**Le plafond n'existe pas.**

---

## 11. Conclusion {#11-conclusion}

### 11.1 Résumé

Idiomark répond à un manque fondamental du paysage de l'IA : l'absence d'un format standardisé pour la représentation de la personnalité. En fournissant :

1. **Une spécification ouverte** - libre d'implémentation pour tous
2. **Agnostique au modèle** - fonctionne avec n'importe quel système d'IA
3. **Préservation de la confidentialité** - données contrôlées par l'utilisateur
4. **Extensible** - évolue avec les besoins de la communauté

Idiomark permet un futur où les interactions avec l'IA semblent authentiques, personnalisées et humaines.

### 11.2 Appel à l'action

Nous invitons à participer à la construction du futur de la personnalité IA :

| Rôle | Contribution |
|-------|-------------|
| **Développeurs** | Construire des adaptateurs, SDKs, intégrations |
| **Chercheurs** | Valider les modèles de personnalité, publier les résultats |
| **Organisations** | Adopter Idiomark pour l'IA face au client |
| **Individus** | Créer et partager vos fichiers Idiomark |

### 11.3 Métriques de succès : le chemin vers l'infini

| Métrique | v1.0 (actuel) | v1.1 | v2.0 | Long terme |
|--------|----------------|------|------|-----------|
| Adaptateurs de plateforme | 60 | 100+ | 500+ | **∞** |
| SDKs par langage | 1 | 5 | 15+ | Tous les principaux |
| Utilisateurs actifs mensuels | - | 1K+ | 100K+ | Des millions |
| Intégrations de modèles | 5+ | Tous les principaux | Universel | Standard natif |
| Langues de documentation | 8 | 15+ | 30+ | Universel |

**L'objectif n'est pas un nombre — c'est l'ubiquité.** Toutes les plateformes, toutes les langues, tous les systèmes d'IA.

---

## Références

- **Dépôt GitHub** : [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)
- **Paquet npm** : [@idiomark/core](https://www.npmjs.com/package/@idiomark/core)
- **Documentation** : [docs.idiomark.org](https://docs.idiomark.org)

---

## Annexe A : démarrage rapide

### Installation

```bash
npm install -g @idiomark/cli
```

### Extraire la personnalité

```bash
idiomark extract --twitter --github -o my-personality.idiomark.json
```

### Valider

```bash
idiomark validate my-personality.idiomark.json
```

### Discuter avec la personnalité

```bash
idiomark chat my-personality.idiomark.json
```

### Utilisation par programmation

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

**Copyright © 2025 contributeurs Idiomark**

**Licence** : MIT
