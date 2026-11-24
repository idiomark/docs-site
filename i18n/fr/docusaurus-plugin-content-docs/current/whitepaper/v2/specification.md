# Spécification technique Idiomark v2.0

**Statut** : Vision | **Version** : 2.0.0 | **Date** : février 2026

---

## Format de fichier étendu

Un fichier `.idiomark` v2.0 étend la v1.0 avec des dimensions v2 optionnelles :

```json
{
  "idiomark": "2.0.0",
  "id": "idiomark_universal_abc123",
  "created": "2026-02-13T00:00:00Z",
  "updated": "2026-02-13T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github", "reddit", "linkedin"]
    },
    "extraction": {
      "date": "2026-02-13T00:00:00Z",
      "sample_size": 10000,
      "timeframe": {
        "from": "2025-01-01T00:00:00Z",
        "to": "2026-02-13T00:00:00Z"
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
  "personality_v2": {
    "big_five": { ... },
    "linguistic_markers": { ... },
    "cognitive_patterns": { ... },
    "cultural_dimensions": { ... },
    "temporal_evolution": { ... }
  }
}
```

---

## Dimensions de personnalité v2

### Big Five (OCEAN)

Cadre psychologique standard :

| Champ | Type | Plage | Description |
|-------|------|-------|-------------|
| openness | number | 0.0-1.0 | Ouverture à l'expérience |
| conscientiousness | number | 0.0-1.0 | Organisation, fiabilité |
| extraversion | number | 0.0-1.0 | Sociabilité, assurance |
| agreeableness | number | 0.0-1.0 | Coopération, compassion |
| neuroticism | number | 0.0-1.0 | Stabilité émotionnelle |

### Marqueurs linguistiques

Motifs de langage statistiques :

| Champ | Type | Plage | Description |
|-------|------|-------|-------------|
| first_person_singular | number | 0.0-1.0 | Fréquence de « je », « me », « my » |
| first_person_plural | number | 0.0-1.0 | Fréquence de « we », « us », « our » |
| second_person | number | 0.0-1.0 | Fréquence de « you », « your » |
| third_person | number | 0.0-1.0 | Fréquence de « he », « she », « they » |
| impersonal_pronouns | number | 0.0-1.0 | Fréquence de « one », « people », « it » |
| articles | number | 0.0-1.0 | Fréquence de « a », « an », « the » |
| prepositions | number | 0.0-1.0 | Fréquence de « in », « on », « at » |
| conjunctions | number | 0.0-1.0 | Fréquence de « and », « but », « or » |

### Schémas cognitifs

Motifs de pensée et de raisonnement :

| Champ | Type | Valeurs | Description |
|-------|------|--------|-------------|
| analytical_thinking | number | 0.0-1.0 | Raisonnement logique et systématique |
| concrete_thinking | number | 0.0-1.0 | Focus pratique et spécifique |
| abstract_thinking | number | 0.0-1.0 | Focus conceptuel et théorique |
| narrative_structure | string | linear, circular, examples | Style de narration |
| reasoning_style | string | evidence_based, intuitive, emotional | Base de décision |

### Dimensions culturelles

Communication spécifique à la culture :

| Champ | Type | Valeurs | Description |
|-------|------|--------|-------------|
| target_culture | string | en, jp, de, fr, etc. | Code de culture principal |
| formality_level | string | casual, neutral, formal, high | Formalité du registre |
| context_style | string | low, high | Direct vs indirect |
| individualism | number | 0.0-1.0 | Focus individuel vs collectif |

### Évolution temporelle

Personnalité dans le temps :

```json
{
  "temporal_evolution": {
    "2024-Q1": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-Q2": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-Q1": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## Spécification de l'adaptateur universel

### Interface d'adaptateur

```typescript
interface UniversalAdapter {
  register(): Promise<void>
  fetchContent(user: string): Promise<UniversalContent[]>
  normalizeContent(raw: any): UniversalNormalizedContent
}
```

### Format intermédiaire

Tous les adaptateurs produisent le format intermédiaire Idiomark :

```json
{
  "platform": "platform_name",
  "user": "username_or_id",
  "content": [
    {
      "id": "content_id",
      "text": "Content text",
      "timestamp": "2026-02-13T00:00:00Z",
      "metadata": { ... }
    }
  ]
}
```

### Métriques de qualité

| Métrique | Seuil | Description |
|--------|-----------|-------------|
| extraction_rate | > 90 % | Contenu récupéré avec succès |
| parsing_accuracy | > 95 % | Correctement analysé |
| privacy_compliance | 100 % | Uniquement des données publiques |

---

## Compatibilité ascendante

Les fichiers v2.0 DOIVENT être compatibles v1.0 :

| Exigence | Spécification |
|------------|---------------|
| Champs v1 | Tous les champs v1.0 requis |
| Champs v2 | Optionnels, extensions uniquement |
| Validation | Doit passer la validation du schéma v1.0 |
| Migration | Les lecteurs v1.0 ignorent les champs v2.0 |

---

## Migration de version

### Script de migration v1.0 → v2.0

```javascript
function migrateToV2(v1File) {
  return {
    idiomark: "2.0.0",
    id: v1File.id,
    created: v1File.created,
    updated: new Date().toISOString(),
    metadata: v1File.metadata,
    personality: v1File.personality,
    personality_v2: {
      big_five: extractBigFive(v1File),
      linguistc_markers: extractLinguisticMarkers(v1File),
      cognitive_patterns: extractCognitivePatterns(v1File),
      cultural_dimensions: extractCulturalDimensions(v1File),
      temporal_evolution: initializeTemporalTracking()
    }
  };
}
```

---

## Règles de validation

### Champs v1 requis

Tous les fichiers v2.0 DOIVENT contenir des champs v1.0 valides :
- la chaîne de version `idiomark`
- l'identifiant unique `id`
- l'horodatage ISO 8601 `created`
- l'objet `personality.voice` avec au moins `tone.primary`

### Champs v2 optionnels

Les dimensions v2.0 sont OPTIONNELLES :
- `personality_v2.big_five`
- `personality_v2.linguistic_markers`
- `personality_v2.cognitive_patterns`
- `personality_v2.cultural_dimensions`
- `personality_v2.temporal_evolution`

### Marquage des champs expérimentaux

Les dimensions v2.0 sans confiance suffisante doivent être marquées :

```json
{
  "personality_v2": {
    "big_five": {
      "_experimental": true,
      "_confidence": 0.42
    }
  }
}
```

---

**Copyright © 2026 Contributeurs Idiomark**

**Licence** : MIT
