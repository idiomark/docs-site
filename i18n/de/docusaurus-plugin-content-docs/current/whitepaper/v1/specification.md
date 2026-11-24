# Idiomark v1.0 Technical Specification

**Aktuell**: Produktion | **Version**: 1.0.0 | **Status**: Stabil

---

## Dateiformat

Eine `.idiomark`-Datei folgt dieser Struktur:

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

## Persönlichkeitsdimensionen

### Voice

Definiert, wie eine Entität kommuniziert:

| Feld | Typ | Bereich | Beschreibung |
|-------|------|-------|-------------|
| tone.primary | string | - | Beschreibung des primären Tons |
| tone.secondary | string | - | Beschreibung des sekundären Tons |
| tone.confidence | number | 0.0-1.0 | Konfidenz der Ton-Klassifikation |
| formality | number | 0.0-1.0 | 0.0=locker, 1.0=formell |
| humor | number | 0.0-1.0 | 0.0=ernst, 1.0=sehr humorvoll |
| sarcasm | number | 0.0-1.0 | 0.0=ernsthaft, 1.0=stark sarkastisch |
| enthusiasm | number | 0.0-1.0 | 0.0=flach, 1.0=hohe Energie |
| directness | number | 0.0-1.0 | 0.0=euphemistisch, 1.0=unverblümt |

### Patterns

Statistische Kommunikationsmuster:

| Feld | Typ | Beschreibung |
|-------|------|-------------|
| sentence_length.mean | number | Durchschnittliche Satzlänge in Wörtern |
| sentence_length.stddev | number | Standardabweichung vom Mittelwert |
| emoji_usage.frequency | string | „low", „medium", „high" |
| emoji_usage.top_emojis | array[] | Am häufigsten verwendete Emojis |
| emoji_usage.position | string | „start", „end", „mixed" |
| punctuation.exclamation_frequency | number | Verhältnis von Ausrufen zu Sätzen |
| punctuation.question_frequency | number | Verhältnis von Fragen zu Sätzen |
| punctuation.ellipsis_usage | string | „low", „medium", „high" |

### Domains

Fachgebiete:

| Feld | Typ | Beschreibung |
|-------|------|-------------|
| name | string | Domänenname (z. B. „javascript") |
| confidence | number | Konfidenzwert 0.0-1.0 |
| evidence | array[] | Arten der stützenden Belege |

### Values

Abgeleitete Überzeugungen und Positionen:

| Feld | Typ | Beschreibung |
|-------|------|-------------|
| name | string | Wertname (z. B. „open_source") |
| sentiment | string | „positive", „negative", „neutral" |
| confidence | number | Konfidenzwert 0.0-1.0 |

### Knowledge

Konkrete Entitäten und Konzepte:

| Feld | Typ | Beschreibung |
|-------|------|-------------|
| frequent_terms | array[] | Häufigste Fachbegriffe |
| mentions.people | array[] | Häufig erwähnte Personen |
| mentions.projects | array[] | Häufig erwähnte Projekte |
| mentions.organizations | array[] | Häufig erwähnte Organisationen |
| topics.primary | array[] | Primäre Diskussionsthemen |
| topics.secondary | array[] | Sekundäre Diskussionsthemen |

---

## Validierungsregeln

### Pflichtfelder

Alle Idiomark-Dateien MÜSSEN enthalten:
- `idiomark`-Versionsstring
- `id` eindeutige Kennung
- `created` ISO-8601-Zeitstempel
- `personality.voice`-Objekt mit mindestens `tone.primary`

### Schema-Validierung

```typescript
import { Validator } from '@idiomark/core'

const result = Validator.validate(idiomarkFile)

if (!result.valid) {
  console.error('Validation failed:', result.errors)
}
```

### Minimale Konfidenzschwelle

Persönlichkeitsdimensionen mit Konfidenz &lt; 0.5 sollten ausgeschlossen oder als experimentell markiert werden:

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

## Versionskompatibilität

| Version | Änderungen |
|---------|---------|
| 1.0.0 | Erste stabile Version |
| 1.1.0 | Array `metadata.entity.sources` hinzugefügt |
| 1.2.0 | `personality.knowledge.mentions.organizations` hinzugefügt |

---

**Copyright © 2026 Idiomark Contributors**

**Lizenz**: MIT
