# Spécification Idiomark v1.0

**Statut** : Brouillon | **Version** : 1.0.0-draft | **Date** : 2026-02-10

---

## Résumé

**Idiomark** définit un format standardisé pour représenter la personnalité et le style de communication humains pour les applications d'IA. Cette spécification couvre :

1. L'extraction de données des plateformes sociales
2. L'analyse et la quantification de la personnalité
3. La spécification du format de fichier (.idiomark)
4. Les modèles d'intégration à l'inférence
5. Les considérations de sécurité et de confidentialité

---

## Table des matières

1. [Aperçu](#overview)
2. [Terminologie](#terminology)
3. [Le format de fichier Idiomark](#the-idiomark-file-format)
4. [Processus d'extraction](#extraction-process)
5. [Modèle de personnalité](#personality-model)
6. [Intégration à l'inférence](#inference-integration)
7. [Considérations de sécurité](#security-considerations)
8. [Guide d'implémentation](#implementation-guide)

---

## Aperçu {#overview}

### Principes de conception {#design-principles}

1. **Agnostique au modèle** - Idiomark fonctionne avec n'importe quel modèle d'IA (GPT, Claude, Llama, etc.)
2. **Universel aux plateformes** - Extraire de n'importe quelle plateforme avec du contenu public/publié
3. **Confidentialité d'abord** - Les données brutes ne quittent jamais le contrôle de l'utilisateur
4. **Extensible** - De nouvelles dimensions de personnalité peuvent être ajoutées sans casser la compatibilité
5. **Lisible par l'humain** - Les fichiers Idiomark sont en JSON, lisibles et débogables

### Architecture système {#system-architecture}

```
┌─────────────────────────────────────────────────────────────┐
│                        USER LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Mastodon │ ...     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                     Idiomark EXTRACTOR                           │
├─────────────────────────────────────────────────────────────┤
│  • OAuth authentication                                      │
│  • Data fetching (posts, comments, reactions)                │
│  • Normalization to intermediate format                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   Idiomark ANALYZER                               │
├─────────────────────────────────────────────────────────────┤
│  • NLP processing (sentiment, tone patterns)                │
│  • Statistical analysis (frequencies, distributions)        │
│  • Domain extraction (topics, expertise)                    │
│  • Value inference (beliefs, positions)                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    .Idiomark FILE OUTPUT                          │
├─────────────────────────────────────────────────────────────┤
│  Structured JSON personality blueprint                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   INFERENCE LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Idiomark + User Query → Enhanced System Prompt → AI Response   │
└─────────────────────────────────────────────────────────────┘
```

---

## Terminologie {#terminology}

| Terme | Définition |
|------|------------|
| **Entité** | La personne, la marque ou le personnage représenté |
| **Source** | Une plateforme ou un service où l'entité a publié du contenu (Twitter, GitHub, etc.) |
| **Extraction** | Le processus de récupération des données depuis les sources |
| **Analyse** | Le processus de conversion des données brutes en métriques de personnalité |
| **Blueprint** | La sortie de personnalité structurée au format Idiomark |
| **Injection** | L'application d'un blueprint Idiomark à un appel d'inférence IA |

---

## Le format de fichier Idiomark {#the-idiomark-file-format}

### Structure du fichier

Un fichier `.idiomark` est un document JSON avec la structure suivante :

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 1250,
      "timeframe": {
        "from": "2023-01-01T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  },
  "personality": {
    "voice": {},
    "patterns": {},
    "domains": [],
    "values": [],
    "knowledge": {}
  },
  "signature": "<hash>"
}
```

### Objet Personnalité

#### Voix

Définit comment l'entité communique :

```json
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
```

**Plages de valeurs** : 0.0 à 1.0

**Options de ton** : `casual`, `formal`, `professional`, `friendly`, `sarcastic`, `dry`, `enthusiastic`, `technical`, `poetic`, `abrupt`

#### Schémas

Schémas statistiques de communication :

```json
"patterns": {
  "sentence_length": {
    "mean": 12.4,
    "stddev": 5.2,
    "distribution": "normal"
  },
  "paragraph_length": {
    "mean": 2.1,
    "stddev": 1.3
  },
  "emoji_usage": {
    "frequency": "high",
    "top_emojis": ["🚀", "💻", "🔥", "👀"],
    "position": "end"
  },
  "punctuation": {
    "exclamation_frequency": 0.12,
    "question_frequency": 0.08,
    "ellipsis_usage": "low"
  },
  "capitalization": {
    "all_caps_frequency": 0.02,
    "random_caps": false
  }
}
```

#### Domaines

Domaines de connaissance et d'expertise :

```json
"domains": [
  {
    "name": "javascript",
    "confidence": 0.92,
    "evidence": ["technical_terms", "code_blocks", "project_mentions"]
  },
  {
    "name": "crypto",
    "confidence": 0.78,
    "evidence": ["terminology", "community_engagement"]
  }
]
```

#### Valeurs

Croyances et positions inférées :

```json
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
  },
  {
    "name": "centralization",
    "sentiment": "negative",
    "confidence": 0.72
  }
]
```

#### Connaissances

Entités et concepts spécifiques fréquemment référencés :

```json
"knowledge": {
  "frequent_terms": ["react", "typescript", "web3", "github"],
  "mentions": {
    "people": ["@dan_abramov", "@sebastienlorber"],
    "projects": ["react", "nextjs", "tailwindcss"],
    "organizations": ["vercel", "facebook", "openai"]
  },
  "topics": {
    "primary": ["frontend", "web_development"],
    "secondary": ["ai", "crypto", "gaming"]
  }
}
```

---

## Processus d'extraction {#extraction-process}

### Sources prises en charge

| Plateforme | Types de données | Authentification | Statut |
|----------|------------|----------------|--------|
| Twitter | Tweets, réponses, likes | OAuth 2.0 | ✅ Prévu |
| GitHub | Issues, PRs, commentaires, dépôts | OAuth/Token | ✅ Prévu |
| Reddit | Posts, commentaires, upvotes | OAuth | ✅ Prévu |
| LinkedIn | Posts, commentaires | OAuth 2.0 | 🔄 Feuille de route |
| Mastodon | Posts, boosts | OAuth 2.0 | 🔄 Feuille de route |
| YouTube | Commentaires, transcriptions | OAuth 2.0 | 🔄 Feuille de route |
| Discord | Messages | Token de bot | 🔄 Feuille de route |
| Générique | Flux RSS, Atom, JSON | N/A | ✅ Prévu |

### Flux d'extraction

```mermaid
sequenceDiagram
    participant User
    participant Idiomark_CLI
    participant Source
    participant Analyzer
    participant Output

    User->>Idiomark_CLI: idiomark extract --twitter --github
    Idiomark_CLI->>Source: OAuth authorization
    Source-->>Idiomark_CLI: Access token
    Idiomark_CLI->>Source: Fetch recent content
    Source-->>Idiomark_CLI: Raw data (posts, comments)
    Idiomark_CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### Exigences de taille d'échantillon

| Contenu minimum | Recommandé | Optimal |
|-----------------|-------------|---------|
| 500 mots | 2 500 mots | 10 000+ mots |
| ~50 posts | ~250 posts | ~1 000+ posts |
| 1 mois | 6 mois | 12+ mois |

---

## Modèle de personnalité {#personality-model}

### Définitions des dimensions

#### Formalité (0.0 - 1.0)
- **0.0** : très décontracté (argot, abréviations, pas de ponctuation)
- **0.5** : mixte (professionnel mais accessible)
- **1.0** : très formel (phrases complètes, grammaire correcte, poli)

#### Humour (0.0 - 1.0)
- **0.0** : sérieux/sans humour
- **0.5** : blagues occasionnelles
- **1.0** : humour constant, blagues, jeux de mots

#### Sarcasme (0.0 - 1.0)
- **0.0** : littéral, sincère
- **0.5** : un peu de sarcasme
- **1.0** : sarcasme lourd, ironie

#### Enthousiasme (0.0 - 1.0)
- **0.0** : plat, impassible, contenu
- **0.5** : énergie normale
- **1.0** : haute énergie, points d'exclamation, hype

#### Franchise (0.0 - 1.0)
- **0.0** : indirect, euphémique, poli
- **0.5** : franchise équilibrée
- **1.0** : franc, direct, sans filtre

### Algorithmes d'analyse

#### Classification du ton
- **Méthode** : analyse de sentiment basée sur des transformers + correspondance de schémas
- **Entraînement** : corpus de réseaux sociaux avec tons étiquetés
- **Confiance** : score de certitude du modèle

#### Extraction de schémas
- **Méthode** : analyse statistique des n-grammes, ponctuation, usage des emojis
- **Lissage** : moyenne mobile dans le temps pour tenir compte de l'évolution

#### Extraction de domaines
- **Méthode** : TF-IDF + modélisation de sujets (LDA/BERTopic)
- **Validation** : recoupement avec des vocabulaires de domaines connus

---

## Intégration à l'inférence {#inference-integration}

### Modèle de prompt

```python
def generate_idiomark_prompt(user_query: str, idiomark_data: dict) -> str:
    """Generate a system prompt with Idiomark personality injection."""

    voice = idiomark_data['personality']['voice']
    patterns = idiomark_data['personality']['patterns']

    prompt = f"""You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: {voice['tone']['primary']} (confidence: {voice['tone']['confidence']})
- Formality: {voice['formality']} (0.0=casual, 1.0=formal)
- Humor: {voice['humor']} (0.0=serious, 1.0=very humorous)
- Sarcasm: {voice['sarcasm']} (0.0=sincere, 1.0=heavily sarcastic)
- Enthusiasm: {voice['enthusiasm']} (0.0=flat, 1.0=high energy)
- Directness: {voice['directness']} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: {patterns['emoji_usage']['frequency']}
- Typical sentence length: {patterns['sentence_length']['mean']} words
- Exclamation frequency: {patterns['punctuation']['exclamation_frequency']}

DOMAINS: {', '.join([d['name'] for d in idiomark_data['personality']['domains']])}

VALUES: {', '.join([v['name'] for v in idiomark_data['personality']['values']])}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: {user_query}
"""

    return prompt
```

### Compatibilité des modèles

| Modèle | Méthode d'intégration | Testé |
|-------|-------------------|--------|
| GPT-4 | Prompt système | ✅ |
| GPT-3.5 | Prompt système | ✅ |
| Claude 3 | Prompt système | ✅ |
| Llama 2 | Préfixe de prompt | 🔄 |
| Mistral | Préfixe de prompt | 🔄 |

### Métriques de qualité

```python
def evaluate_response_quality(response: str, idiomark_data: dict) -> dict:
    """Evaluate how well a response matches the Idiomark personality."""

    return {
        "tone_match": compare_tone(response, idiomark_data),
        "pattern_match": compare_patterns(response, idiomark_data),
        "vocabulary_match": compare_vocabulary(response, idiomark_data),
        "overall_score": 0.0  # 0.0 to 1.0
    }
```

---

## Considérations de sécurité {#security-considerations}

### Exigences de confidentialité

1. **Consentement de l'utilisateur** : consentement explicite requis pour l'extraction
2. **Minimisation des données** : ne collecter que les données nécessaires
3. **Droit à la suppression** : les utilisateurs peuvent supprimer leurs fichiers Idiomark
4. **Pas de stockage brut** : les données brutes des plateformes ne doivent pas être stockées de façon permanente

### Intégrité du fichier

```json
"signature": {
  "algorithm": "sha256",
  "hash": "<hash-of-content>",
  "signed_by": "optional-identity"
}
```

### Scopes OAuth

| Plateforme | Scopes requis |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### Limites de débit

Toute extraction doit respecter les limites de débit des plateformes :

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## Guide d'implémentation {#implementation-guide}

### Implémentation de référence

L'implémentation officielle d'Idiomark est maintenue à :

```
github.com/idiomark
```

### Créer un extracteur Idiomark

```typescript
import { IdiomarkExtractor, PlatformAdapter } from '@idiomark/sdk'

class TwitterAdapter implements PlatformAdapter {
  async authenticate(credentials: OAuthCredentials): Promise<string> {
    // Flux OAuth
  }

  async fetchData(token: string, options: FetchOptions): Promise<RawContent[]> {
    // Récupérer les tweets, réponses
  }

  normalize(raw: RawContent): NormalizedContent {
    // Convertir au format intermédiaire Idiomark
  }
}

const extractor = new IdiomarkExtractor()
extractor.registerAdapter('twitter', new TwitterAdapter())

const idiomarkFile = await extractor.extract({
  sources: ['twitter', 'github'],
  options: { sampleSize: 1000 }
})

await idiomarkFile.save('me.idiomark')
```

### Valider un fichier Idiomark

```bash
idiomark validate me.idiomark
# ✓ Valid Idiomark file v1.0.0
# ✓ All required fields present
# ✓ Signature valid
```

---

## Gestion des versions

Idiomark utilise la gestion sémantique de versions. Les versions majeures indiquent des changements rupture du format de fichier.

### Stratégie de migration

```json
{
  "idiomark": "2.0.0",
  "compatibility": {
    "can_read": ["1.0.0"],
    "migration": "automatic"
  }
}
```

---

## Contribuer

Les changements de spécification nécessitent :
1. Une proposition via RFC
2. Une discussion communautaire
3. Une implémentation de référence
4. Une suite de tests

Voir [contributing.md](./contributing.md) pour les détails.

---

## Licence

La spécification Idiomark est sous licence MIT. Les implémentations peuvent avoir des licences différentes.

---

**Copyright © 2026 contributeurs Idiomark**
