# Idiomark-Spezifikation v1.0

**Status**: Entwurf | **Version**: 1.0.0-draft | **Datum**: 2026-02-10

---

## Abstract

**Idiomark** definiert ein standardisiertes Format zur Repräsentation menschlicher Persönlichkeit und Kommunikationsstil für KI-Anwendungen. Diese Spezifikation umfasst:

1. Datenextraktion von Social-Media-Plattformen
2. Persönlichkeitsanalyse und -quantifizierung
3. Dateiformat-Spezifikation (.idiomark)
4. Inference-Integrationsmuster
5. Sicherheits- und Datenschutzaspekte

---

## Inhaltsverzeichnis

1. [Überblick](#overview)
2. [Terminologie](#terminology)
3. [Das Idiomark-Dateiformat](#the-idiomark-file-format)
4. [Extraktionsprozess](#extraction-process)
5. [Persönlichkeitsmodell](#personality-model)
6. [Inference-Integration](#inference-integration)
7. [Sicherheitsaspekte](#security-considerations)
8. [Implementierungsleitfaden](#implementation-guide)

---

## Überblick {#overview}

### Designprinzipien

1. **Modellagnostisch** – Idiomark funktioniert mit jedem KI-Modell (GPT, Claude, Llama usw.)
2. **Plattformuniversell** – Extraktion von jeder Plattform mit öffentlichen/veröffentlichten Inhalten
3. **Privacy First** – Rohdaten verlassen niemals die Kontrolle der Nutzerin/des Nutzers
4. **Erweiterbar** – Neue Persönlichkeitsdimensionen können hinzugefügt werden, ohne die Kompatibilität zu brechen
5. **Menschenlesbar** – Idiomark-Dateien sind JSON, lesbar und debuggbar

### Systemarchitektur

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

| Begriff | Definition |
|------|------------|
| **Entity** | Die Person, Marke oder der Charakter, der repräsentiert wird |
| **Source** | Eine Plattform oder ein Dienst, auf dem die Entität Inhalte veröffentlicht hat (Twitter, GitHub usw.) |
| **Extraction** | Der Prozess des Abrufens von Daten aus Quellen |
| **Analysis** | Der Prozess der Umwandlung roher Daten in Persönlichkeitsmetriken |
| **Blueprint** | Die strukturierte Persönlichkeitsausgabe im Idiomark-Format |
| **Injection** | Die Anwendung eines Idiomark-Blueprints auf einen KI-Inference-Aufruf |

---

## Das Idiomark-Dateiformat {#the-idiomark-file-format}

### Dateistruktur

Eine `.idiomark`-Datei ist ein JSON-Dokument mit folgender Struktur:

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

### Personality-Objekt

#### Voice

Definiert, wie die Entität kommuniziert:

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

**Wertebereiche**: 0,0 bis 1,0

**Tone-Optionen**: `casual`, `formal`, `professional`, `friendly`, `sarcastic`, `dry`, `enthusiastic`, `technical`, `poetic`, `abrupt`

#### Patterns

Statistische Muster in der Kommunikation:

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

#### Domains

Wissens- und Fachgebiete:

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

#### Values

Abgeleitete Überzeugungen und Positionen:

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

#### Knowledge

Spezifische Entitäten und Konzepte, die häufig referenziert werden:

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

## Extraktionsprozess {#extraction-process}

### Unterstützte Quellen

| Plattform | Datentypen | Authentifizierung | Status |
|----------|------------|----------------|--------|
| Twitter | Tweets, Antworten, Likes | OAuth 2.0 | ✅ Geplant |
| GitHub | Issues, PRs, Kommentare, Repos | OAuth/Token | ✅ Geplant |
| Reddit | Beiträge, Kommentare, Upvotes | OAuth | ✅ Geplant |
| LinkedIn | Beiträge, Kommentare | OAuth 2.0 | 🔄 Roadmap |
| Mastodon | Beiträge, Boosts | OAuth 2.0 | 🔄 Roadmap |
| YouTube | Kommentare, Transkripte | OAuth 2.0 | 🔄 Roadmap |
| Discord | Nachrichten | Bot-Token | 🔄 Roadmap |
| Generisch | RSS-, Atom-, JSON-Feeds | N/A | ✅ Geplant |

### Extraktionsablauf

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

### Anforderungen an die Stichprobengröße

| Mindestinhalt | Empfohlen | Optimal |
|-----------------|-------------|---------|
| 500 Wörter | 2.500 Wörter | 10.000+ Wörter |
| ~50 Beiträge | ~250 Beiträge | ~1.000+ Beiträge |
| 1 Monat | 6 Monate | 12+ Monate |

---

## Persönlichkeitsmodell {#personality-model}

### Dimensionsdefinitionen

#### Formality (0,0–1,0)
- **0,0**: Sehr locker (Slang, Abkürzungen, keine Interpunktion)
- **0,5**: Gemischt (professionell, aber zugänglich)
- **1,0**: Sehr formell (vollständige Sätze, korrekte Grammatik, höflich)

#### Humor (0,0–1,0)
- **0,0**: Ernst/kein Humor
- **0,5**: Gelegentliche Scherze
- **1,0**: Dauerhafter Humor, Witze, Wortspiele

#### Sarcasm (0,0–1,0)
- **0,0**: Wörtlich, aufrichtig
- **0,5**: Etwas Sarkasmus
- **1,0**: Starker Sarkasmus, Ironie

#### Enthusiasm (0,0–1,0)
- **0,0**: Flach, deadpan, gedämpft
- **0,5**: Normale Energie
- **1,0**: Hohe Energie, Ausrufezeichen, Hype

#### Directness (0,0–1,0)
- **0,0**: Indirekt, euphemistisch, höflich
- **0,5**: Ausgewogene Direktheit
- **1,0**: Schroff, unkompliziert, ungefiltert

### Analysealgorithmen

#### Tone-Klassifikation
- **Methode**: Transformer-basierte Sentimentanalyse + Mustererkennung
- **Training**: Social-Media-Korpus mit gelabelten Tones
- **Confidence**: Konfidenzwert des Modells

#### Musterextraktion
- **Methode**: Statistische Analyse von n-Grammen, Interpunktion, Emoji-Verwendung
- **Glättung**: Gleitender Mittelwert über die Zeit, um Entwicklung abzubilden

#### Domain-Extraktion
- **Methode**: TF-IDF + Topic Modeling (LDA/BERTopic)
- **Validierung**: Abgleich mit bekannten Domänen-Vokabularen

---

## Inference-Integration {#inference-integration}

### Prompt-Vorlage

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

### Modellkompatibilität

| Modell | Integrationsmethode | Getestet |
|-------|-------------------|--------|
| GPT-4 | System-Prompt | ✅ |
| GPT-3.5 | System-Prompt | ✅ |
| Claude 3 | System-Prompt | ✅ |
| Llama 2 | Prompt-Präfix | 🔄 |
| Mistral | Prompt-Präfix | 🔄 |

### Qualitätsmetriken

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

## Sicherheitsaspekte {#security-considerations}

### Datenschutzanforderungen

1. **Nutzereinwilligung**: Ausdrückliche Einwilligung für die Extraktion erforderlich
2. **Datenminimierung**: Nur notwendige Daten erfassen
3. **Recht auf Löschung**: Nutzerinnen und Nutzer können ihre Idiomark-Dateien löschen
4. **Keine Rohdatenspeicherung**: Rohdaten der Plattform sollten nicht dauerhaft gespeichert werden

### Dateiintegrität

```json
"signature": {
  "algorithm": "sha256",
  "hash": "<hash-of-content>",
  "signed_by": "optional-identity"
}
```

### OAuth-Scopes

| Plattform | Erforderliche Scopes |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### Rate Limiting

Jede Extraktion muss die Rate-Limits der Plattform respektieren:

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## Implementierungsleitfaden {#implementation-guide}

### Referenzimplementierung

Die offizielle Idiomark-Implementierung wird gepflegt unter:

```
github.com/idiomark
```

### Einen Idiomark-Extractor erstellen

```typescript
import { IdiomarkExtractor, PlatformAdapter } from '@idiomark/sdk'

class TwitterAdapter implements PlatformAdapter {
  async authenticate(credentials: OAuthCredentials): Promise<string> {
    // OAuth flow
  }

  async fetchData(token: string, options: FetchOptions): Promise<RawContent[]> {
    // Fetch tweets, replies
  }

  normalize(raw: RawContent): NormalizedContent {
    // Convert to Idiomark intermediate format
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

### Eine Idiomark-Datei validieren

```bash
idiomark validate me.idiomark
# ✓ Valid Idiomark file v1.0.0
# ✓ All required fields present
# ✓ Signature valid
```

---

## Versionierung

Idiomark verwendet Semantic Versioning. Hauptversionen kennzeichnen Breaking Changes am Dateiformat.

### Migrationsstrategie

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

## Mitwirken

Änderungen an der Spezifikation erfordern:
1. Einen Vorschlag per RFC
2. Community-Diskussion
3. Eine Referenzimplementierung
4. Eine Testsuite

Details siehe [contributing.md](./contributing.md).

---

## Lizenz

Die Idiomark-Spezifikation ist unter MIT lizenziert. Implementierungen können andere Lizenzen verwenden.

---

**Copyright © 2026 Idiomark contributors**
