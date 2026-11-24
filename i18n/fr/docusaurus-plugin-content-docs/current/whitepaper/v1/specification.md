# Spécification technique Idiomark v1.0

**Actuel** : Production | **Version** : 1.0.0 | **Statut** : Stable

---

## Format de fichier

Un fichier `.idiomark` suit cette structure :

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

---

## Dimensions de personnalité

### Voice

Définit comment une entité communique :

| Champ | Type | Plage | Description |
|-------|------|-------|-------------|
| tone.primary | string | - | Descripteur du ton principal |
| tone.secondary | string | - | Descripteur du ton secondaire |
| tone.confidence | number | 0.0-1.0 | Confiance dans la classification du ton |
| formality | number | 0.0-1.0 | 0.0=casual, 1.0=formal |
| humor | number | 0.0-1.0 | 0.0=sérieux, 1.0=très humoristique |
| sarcasm | number | 0.0-1.0 | 0.0=sincère, 1.0=lourdement sarcastique |
| enthusiasm | number | 0.0-1.0 | 0.0=plat, 1.0=haute énergie |
| directness | number | 0.0-1.0 | 0.0=euphémique, 1.0=direct |

### Patterns

Motifs de communication statistiques :

| Champ | Type | Description |
|-------|------|-------------|
| sentence_length.mean | number | Longueur moyenne des phrases en mots |
| sentence_length.stddev | number | Écart-type par rapport à la moyenne |
| emoji_usage.frequency | string | « low », « medium », « high » |
| emoji_usage.top_emojis | array[] | Emojis les plus fréquemment utilisés |
| emoji_usage.position | string | « start », « end », « mixed » |
| punctuation.exclamation_frequency | number | Ratio d'exclamations par phrase |
| punctuation.question_frequency | number | Ratio de questions par phrase |
| punctuation.ellipsis_usage | string | « low », « medium », « high » |

### Domains

Domaines d'expertise :

| Champ | Type | Description |
|-------|------|-------------|
| name | string | Nom du domaine (par ex. « javascript ») |
| confidence | number | Score de confiance 0.0-1.0 |
| evidence | array[] | Types de preuves à l'appui |

### Values

Croyances et positions inférées :

| Champ | Type | Description |
|-------|------|-------------|
| name | string | Nom de la valeur (par ex. « open_source ») |
| sentiment | string | « positive », « negative », « neutral » |
| confidence | number | Score de confiance 0.0-1.0 |

### Knowledge

Entités et concepts spécifiques :

| Champ | Type | Description |
|-------|------|-------------|
| frequent_terms | array[] | Termes techniques les plus courants |
| mentions.people | array[] | Personnes fréquemment mentionnées |
| mentions.projects | array[] | Projets fréquemment mentionnés |
| mentions.organizations | array[] | Organisations fréquemment mentionnées |
| topics.primary | array[] | Sujets de discussion principaux |
| topics.secondary | array[] | Sujets de discussion secondaires |

---

## Règles de validation

### Champs requis

Tous les fichiers Idiomark DOIVENT contenir :
- la chaîne de version `idiomark`
- l'identifiant unique `id`
- l'horodatage ISO 8601 `created`
- l'objet `personality.voice` avec au moins `tone.primary`

### Validation de schéma

```typescript
import { Validator } from '@idiomark/core'

const result = Validator.validate(idiomarkFile)

if (!result.valid) {
  console.error('Validation failed:', result.errors)
}
```

### Seuil minimal de confiance

Les dimensions de personnalité dont la confiance est &lt; 0,5 doivent être exclues ou marquées comme expérimentales :

```json
{
  "domains": [
    {
      "name": "rust",
      "confidence": 0.42,
      "_experimental": true
    }
  ]
}
```

---

## Compatibilité des versions

| Version | Changements |
|---------|---------|
| 1.0.0 | Première publication stable |
| 1.1.0 | Ajout du tableau `metadata.entity.sources` |
| 1.2.0 | Ajout de `personality.knowledge.mentions.organizations` |

---

**Copyright © 2026 Contributeurs Idiomark**

**Licence** : MIT
