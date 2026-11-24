# Idiomark-Dateiformat

Vollständiger Leitfaden zur .idiomark-Dateistruktur.

## Überblick {#overview}

Eine `.idiomark`-Datei ist ein JSON-Dokument, das einen Persönlichkeits-Bauplan repräsentiert. Sie folgt der [Idiomark-Spezifikation](spec.md).

## Dateistruktur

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

## Felder auf oberster Ebene

| Feld | Typ | Erforderlich | Beschreibung |
|-------|------|----------|-------------|
| `idiomark` | `string` | Ja | Protokollversion (SemVer) |
| `id` | `string` | Ja | Eindeutiger Bezeichner (muss mit `idiomark_` beginnen) |
| `created` | `string` | Ja | ISO-8601-Erstellungszeitstempel |
| `updated` | `string` | Ja | ISO-8601-Zeitstempel der letzten Aktualisierung |
| `metadata` | `object` | Ja | Metadaten zur Entität und Extraktion |
| `personality` | `object` | Ja | Persönlichkeitsdaten |
| `signature` | `string` | Nein | Kryptografische Signatur zur Verifizierung |

## Metadaten-Objekt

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

### Entitäts-Metadaten

| Feld | Typ | Erforderlich | Beschreibung |
|-------|------|----------|-------------|
| `name` | `string` | Nein | Menschlich lesbarer Name |
| `type` | `string` | Ja | Entitätstyp |
| `sources` | `array` | Ja | Plattformen, aus denen Daten extrahiert wurden |

**Entitätstypen:**
- `human` - Echte Person
- `brand` - Unternehmen/Organisation
- `bot` - Automatisiertes Konto
- `fictional` - Fiktive Figur

### Extraktions-Metadaten

| Feld | Typ | Erforderlich | Beschreibung |
|-------|------|----------|-------------|
| `date` | `string` | Ja | Wann die Extraktion stattfand |
| `sample_size` | `number` | Ja | Anzahl analysierter Posts |
| `timeframe.from` | `string` | Ja | Beginn des Datenzeitraums |
| `timeframe.to` | `string` | Ja | Ende des Datenzeitraums |

## Persönlichkeits-Objekt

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

Definiert, wie die Entität kommuniziert.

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

| Feld | Typ | Bereich | Beschreibung |
|-------|------|-------|-------------|
| `tone.primary` | `string` | - | Hauptkommunikationston |
| `tone.secondary` | `string` | - | Sekundärer Ton (optional) |
| `tone.confidence` | `number` | 0-1 | Confidence der Ton-Klassifikation |
| `formality` | `number` | 0-1 | 0=locker, 1=formell |
| `humor` | `number` | 0-1 | 0=ernst, 1=sehr humorvoll |
| `sarcasm` | `number` | 0-1 | 0=ernsthaft, 1=stark sarkastisch |
| `enthusiasm` | `number` | 0-1 | 0=flach, 1=hohes Energieniveau |
| `directness` | `number` | 0-1 | 0=beschönigend, 1=kompromisslos direkt |

**Ton-Optionen:**
- `casual` - Informell, entspannt
- `formal` - Professionell, korrekt
- `professional` - Arbeitsangemessen
- `friendly` - Warm, zugänglich
- `sarcastic` - Ironisch, spöttisch
- `dry` - Knockout-trocken, wörtlich
- `enthusiastic` - Begeistert, energiegeladen
- `technical` - Präzise, detailliert
- `poetic` - Künstlerisch, ausdrucksstark
- `abrupt` - Kurz, auf den Punkt

### Patterns

Statistische Muster in der Kommunikation.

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

| Feld | Typ | Werte | Beschreibung |
|-------|------|--------|-------------|
| `emoji_usage.frequency` | `string` | `none|low|medium|high` | Wie oft Emojis verwendet werden |
| `emoji_usage.position` | `string` | `start|end|mixed` | Wo Emojis erscheinen |
| `ellipsis_usage` | `string` | `none|low|medium|high` | Verwendung von „..." |

### Domains

Wissens- und Expertisegebiete.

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

| Feld | Typ | Beschreibung |
|-------|------|-------------|
| `name` | `string` | Domänen-/Themenname |
| `confidence` | `number` | Confidence-Wert 0-1 |
| `evidence` | `array` | Warum diese Domäne erkannt wurde (optional) |

### Values

Abgeleitete Überzeugungen und Positionen.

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

| Feld | Typ | Werte | Beschreibung |
|-------|------|--------|-------------|
| `name` | `string` | - | Name des Werts/der Überzeugung |
| `sentiment` | `string` | `positive|negative|neutral` | Haltung zum Wert |
| `confidence` | `number` | 0-1 | Confidence der Klassifikation |

### Knowledge

Spezifische referenzierte Entitäten und Konzepte.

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

## Signatur (optional)

Zur Verifizierung der Dateiintegrität.

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

## Beispiel einer vollständigen Datei

Siehe [`examples/demo.idiomark`](https://github.com/idiomark/idiomarkengine/blob/main/examples/demo.idiomark) für ein vollständiges Beispiel.

## Validierung

Die CLI zum Validieren von Dateien verwenden:

```bash
idiomark validate file.idiomark
idiomark validate file.idiomark --strict
```

Oder programmatisch:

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

## Bewährte Praktiken

1. **Nur Pflichtfelder** - Keine eigenen Felder ohne Schema-Update ergänzen
2. **Bereichsvalidierung** - Alle 0-1-Werte müssen im Bereich liegen
3. **Zeitstempelformat** - Immer ISO 8601 verwenden
4. **ID-Format** - Muss mit `idiomark_` beginnen
5. **Versionierung** - Das `idiomark`-Feld an die Spec-Version anpassen

## Erweiterungspunkte

Zukünftige Versionen können ergänzen:

- Eigene Persönlichkeitsdimensionen
- Plattformspezifische Metadaten
- Mehrsprachige Unterstützung
- Temporale Persönlichkeitsevolution

Siehe [spec.md](spec.md) für die Versionierungsrichtlinie.
