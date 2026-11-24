# Format de fichier Idiomark

Guide complet de la structure du fichier .idiomark.

## Vue d'ensemble {#overview}

Un fichier `.idiomark` est un document JSON qui représente le blueprint d'une personnalité. Il suit la [Spécification Idiomark](spec.md).

## Structure du fichier

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": { ... },
  "personality": { ... },
  "signature": "sha256:..."
}
```

## Champs de premier niveau

| Champ | Type | Requis | Description |
|-------|------|----------|-------------|
| `idiomark` | `string` | Oui | Version du protocole (semver) |
| `id` | `string` | Oui | Identifiant unique (doit commencer par `idiomark_`) |
| `created` | `string` | Oui | Horodatage de création ISO 8601 |
| `updated` | `string` | Oui | Horodatage de dernière mise à jour ISO 8601 |
| `metadata` | `object` | Oui | Métadonnées sur l'entité et l'extraction |
| `personality` | `object` | Oui | Données de personnalité |
| `signature` | `string` | Non | Signature cryptographique pour vérification |

## Objet Metadata

```json
{
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2025-11-10T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  }
}
```

### Métadonnées d'entité

| Champ | Type | Requis | Description |
|-------|------|----------|-------------|
| `name` | `string` | Non | Nom lisible par l'humain |
| `type` | `string` | Oui | Type d'entité |
| `sources` | `array` | Oui | Plateformes d'où proviennent les données |

**Types d'entités :**
- `human` - Personne réelle
- `brand` - Entreprise/organisation
- `bot` - Compte automatisé
- `fictional` - Personnage fictif

### Métadonnées d'extraction

| Champ | Type | Requis | Description |
|-------|------|----------|-------------|
| `date` | `string` | Oui | Date de l'extraction |
| `sample_size` | `number` | Oui | Nombre de publications analysées |
| `timeframe.from` | `string` | Oui | Début de la plage de données |
| `timeframe.to` | `string` | Oui | Fin de la plage de données |

## Objet Personality

```json
{
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

### Voice

Définit comment l'entité communique.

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

| Champ | Type | Plage | Description |
|-------|------|-------|-------------|
| `tone.primary` | `string` | - | Ton de communication principal |
| `tone.secondary` | `string` | - | Ton secondaire (optionnel) |
| `tone.confidence` | `number` | 0-1 | Confiance dans la classification du ton |
| `formality` | `number` | 0-1 | 0=décontracté, 1=formel |
| `humor` | `number` | 0-1 | 0=sérieux, 1=très humoristique |
| `sarcasm` | `number` | 0-1 | 0=sincère, 1=très sarcastique |
| `enthusiasm` | `number` | 0-1 | 0=plat, 1=grande énergie |
| `directness` | `number` | 0-1 | 0=euphémique, 1=franc |

**Options de ton :**
- `casual` - Informel, détendu
- `formal` - Professionnel, soigné
- `professional` - Adapté au travail
- `friendly` - Chaleureux, accessible
- `sarcastic` - Ironique, moqueur
- `dry` - impassible, littéral
- `enthusiastic` - Enthousiaste, énergique
- `technical` - Précis, détaillé
- `poetic` - Artistique, expressif
- `abrupt` - Bref, concis

### Patterns

Motifs statistiques de communication.

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "paragraph_length": {
      "mean": 2.1,
      "stddev": 1.3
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
    },
    "capitalization": {
      "all_caps_frequency": 0.02,
      "random_caps": false
    }
  }
}
```

| Champ | Type | Valeurs | Description |
|-------|------|--------|-------------|
| `emoji_usage.frequency` | `string` | `none|low|medium|high` | Fréquence d'usage des emojis |
| `emoji_usage.position` | `string` | `start|end|mixed` | Position des emojis |
| `ellipsis_usage` | `string` | `none|low|medium|high` | Usage des « ... » |

### Domains

Domaines de connaissances et d'expertise.

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks", "project_mentions"]
    }
  ]
}
```

| Champ | Type | Description |
|-------|------|-------------|
| `name` | `string` | Nom du domaine/sujet |
| `confidence` | `number` | Score de confiance 0-1 |
| `evidence` | `array` | Pourquoi ce domaine a été détecté (optionnel) |

### Values

Croyances et positions inférées.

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

| Champ | Type | Valeurs | Description |
|-------|------|--------|-------------|
| `name` | `string` | - | Nom de la valeur/croyance |
| `sentiment` | `string` | `positive|negative|neutral` | Position vis-à-vis de la valeur |
| `confidence` | `number` | 0-1 | Confiance dans la classification |

### Knowledge

Entités et concepts spécifiques référencés.

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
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
}
```

## Signature (optionnel)

Pour la vérification de l'intégrité du fichier.

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

## Exemple de fichier complet

Voir [`examples/demo.idiomark`](https://github.com/idiomark/idiomarkengine/blob/main/examples/demo.idiomark) pour un exemple complet.

## Validation

Utilisez la CLI pour valider les fichiers :

```bash
idiomark validate file.idiomark
idiomark validate file.idiomark --strict
```

Ou par programmation :

```typescript
import { IdiomarkValidator } from '@idiomark/core'

const validator = new IdiomarkValidator({ strict: true })
const result = await validator.validate(data)

if (result.valid) {
  console.log('Valid!')
} else {
  console.log('Errors:', result.errors)
}
```

## Bonnes pratiques

1. **Champs requis uniquement** - N'ajoutez pas de champs personnalisés sans mise à jour du schéma
2. **Validation des plages** - Tous les scores 0-1 doivent être dans la plage
3. **Format des horodatages** - Utilisez toujours ISO 8601
4. **Format d'ID** - Doit commencer par `idiomark_`
5. **Versionnage** - Faites correspondre le champ `idiomark` à la version de la spécification

## Points d'extension

Les versions futures pourraient ajouter :

- Dimensions de personnalité personnalisées
- Métadonnées spécifiques aux plateformes
- Support multilingue
- Évolution temporelle de la personnalité

Voir [spec.md](spec.md) pour la politique de versionnage.
