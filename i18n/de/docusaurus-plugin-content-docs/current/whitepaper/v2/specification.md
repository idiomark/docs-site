# Idiomark v2.0 Technical Specification

**Status**: Vision | **Version**: 2.0.0 | **Datum**: Februar 2026

---

## Erweitertes Dateiformat

Eine `.idiomark`-Datei v2.0 erweitert v1.0 um optionale v2-Dimensionen:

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

## v2-Persönlichkeitsdimensionen

### Big Five (OCEAN)

Standard-psychologisches Framework:

| Feld | Typ | Bereich | Beschreibung |
|-------|------|-------|-------------|
| openness | number | 0.0-1.0 | Offenheit für Erfahrung |
| conscientiousness | number | 0.0-1.0 | Organisation, Verlässlichkeit |
| extraversion | number | 0.0-1.0 | Geselligkeit, Durchsetzungsvermögen |
| agreeableness | number | 0.0-1.0 | Kooperation, Mitgefühl |
| neuroticism | number | 0.0-1.0 | Emotionale Stabilität |

### Linguistische Marker

Statistische Sprachmuster:

| Feld | Typ | Bereich | Beschreibung |
|-------|------|-------|-------------|
| first_person_singular | number | 0.0-1.0 | Häufigkeit von „I", „me", „my" |
| first_person_plural | number | 0.0-1.0 | Häufigkeit von „we", „us", „our" |
| second_person | number | 0.0-1.0 | Häufigkeit von „you", „your" |
| third_person | number | 0.0-1.0 | Häufigkeit von „he", „she", „they" |
| impersonal_pronouns | number | 0.0-1.0 | Häufigkeit von „one", „people", „it" |
| articles | number | 0.0-1.0 | Häufigkeit von „a", „an", „the" |
| prepositions | number | 0.0-1.0 | Häufigkeit von „in", „on", „at" |
| conjunctions | number | 0.0-1.0 | Häufigkeit von „and", „but", „or" |

### Kognitive Muster

Denk- und Reasoning-Muster:

| Feld | Typ | Werte | Beschreibung |
|-------|------|--------|-------------|
| analytical_thinking | number | 0.0-1.0 | Logisches, systematisches Reasoning |
| concrete_thinking | number | 0.0-1.0 | Praktischer, spezifischer Fokus |
| abstract_thinking | number | 0.0-1.0 | Konzeptioneller, theoretischer Fokus |
| narrative_structure | string | linear, circular, examples | Erzählstil |
| reasoning_style | string | evidence_based, intuitive, emotional | Entscheidungsgrundlage |

### Kulturelle Dimensionen

Kulturspezifische Kommunikation:

| Feld | Typ | Werte | Beschreibung |
|-------|------|--------|-------------|
| target_culture | string | en, jp, de, fr, usw. | Primärer Kulturcode |
| formality_level | string | casual, neutral, formal, high | Register-Formalität |
| context_style | string | low, high | Direkt vs. indirekt |
| individualism | number | 0.0-1.0 | Individueller vs. kollektiver Fokus |

### Zeitliche Evolution

Persönlichkeit über die Zeit:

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

## Universelle Adapter-Spezifikation

### Adapter-Interface

```typescript
interface UniversalAdapter {
  register(): Promise<void>
  fetchContent(user: string): Promise<UniversalContent[]>
  normalizeContent(raw: any): UniversalNormalizedContent
}
```

### Zwischenformat

Alle Adapter geben das Idiomark-Zwischenformat aus:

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

### Qualitätsmetriken

| Metrik | Schwelle | Beschreibung |
|--------|-----------|-------------|
| extraction_rate | > 90% | Inhalte erfolgreich abgerufen |
| parsing_accuracy | > 95% | Korrekt geparst |
| privacy_compliance | 100% | Nur öffentliche Daten |

---

## Abwärtskompatibilität

v2.0-Dateien MÜSSEN v1.0-kompatibel sein:

| Anforderung | Spezifikation |
|------------|---------------|
| v1-Felder | Alle v1.0-Felder erforderlich |
| v2-Felder | Optional, nur Erweiterungen |
| Validierung | Muss die v1.0-Schema-Validierung bestehen |
| Migration | v1.0-Reader ignorieren v2.0-Felder |

---

## Versionsmigration

### v1.0 → v2.0 Migrationsskript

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

## Validierungsregeln

### Erforderliche v1-Felder

Alle v2.0-Dateien MÜSSEN gültige v1.0-Felder enthalten:
- `idiomark`-Versionsstring
- `id` eindeutige Kennung
- `created` ISO-8601-Zeitstempel
- `personality.voice`-Objekt mit mindestens `tone.primary`

### Optionale v2-Felder

v2.0-Dimensionen sind OPTIONAL:
- `personality_v2.big_five`
- `personality_v2.linguistic_markers`
- `personality_v2.cognitive_patterns`
- `personality_v2.cultural_dimensions`
- `personality_v2.temporal_evolution`

### Markierung experimenteller Felder

v2.0-Dimensionen ohne ausreichende Konfidenz sollten markiert werden:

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

**Copyright © 2026 Idiomark Contributors**

**Lizenz**: MIT
