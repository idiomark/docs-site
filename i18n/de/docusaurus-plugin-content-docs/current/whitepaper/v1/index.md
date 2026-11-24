# Idiomark v1.0

## Der offene Standard für KI-Mensch-Kontext

**Status**: Stabil | **Version**: 1.1.0 | **Datum**: Februar 2026

*Dies ist die **stabile Spezifikation** für Idiomark — was heute implementiert und funktionstüchtig ist.*

---

## Abstract

Idiomark ist der offene Standard zum Erfassen, Speichern und Übertragen menschlicher Persönlichkeit an KI-Systeme.

Idiomark ermöglicht langlebige, portable Persönlichkeitsprofile, die aus jedem digitalen Fußabdruck extrahiert und in jedes KI-System injiziert werden können. Mit 60+ Plattform-Adaptern, mehrsprachiger Dokumentation und einem wachsenden Ökosystem ist Idiomark die Grundlage für KI-Interaktionen, die sich authentisch menschlich anfühlen.

---

## Inhaltsverzeichnis

1. [Einführung](#1-introduction)
2. [Der Idiomark-Standard](#2-the-idiomark-standard)
3. [Technische Spezifikation](#3-technical-specification)
4. [Persönlichkeitsmodell](#4-personality-model)
5. [Systemarchitektur](#5-system-architecture)
6. [Implementierungsmuster](#6-implementation-patterns)
7. [Sicherheit und Privatsphäre](#7-security-and-privacy)
8. [Anwendungsfälle](#8-use-cases)
9. [Schnellstart](#9-quick-start)

---

## 1. Einführung {#1-introduction}

### 1.1 Was Idiomark ist

Idiomark ist der offene Standard für die Darstellung von Persönlichkeit in KI-Systemen.

So wie OAuth die Authentifizierung standardisierte und JSON den Datenaustausch, standardisiert Idiomark, wie menschliche Persönlichkeit und Kommunikationsstil erfasst, gespeichert und an KI übertragen werden.

### 1.2 Warum Persönlichkeit zählt

KI-Systeme sind überall:
- **Customer Service** — Markenkonsistenz über automatisierten Support hinweg
- **Content-Erstellung** — Authentische Stimme in generierten Materialien
- **Persönliche Assistenten** — Vertraute, vertrauenswürdige Interaktionen
- **Soziale Plattformen** — Ansprechende, personalisierte Erlebnisse
- **Gaming und virtuelle Welten** — NPCs mit ausgeprägten Persönlichkeiten
- **Agenten-Teams** — Koordinierte KI-Worker mit konsistenter Kommunikation

In all diesen Kontexten ist die Fähigkeit, Persönlichkeit darzustellen und zu injizieren, eine **Grundvoraussetzung**, kein Feature.

### 1.3 Idiomark-Vision

> **„OAuth für Persönlichkeit"** — ein universeller Standard, der es jedem KI-System ermöglicht, mit einer authentischen, personalisierten Stimme zu kommunizieren.

Idiomark ist der De-facto-Standard für Persönlichkeitsinjektion bei:
- KI-Modellanbietern (OpenAI, Anthropic, Google, Meta)
- Anwendungsplattformen (Customer Service, Content-Tools, Social Apps)
- Entwickler-Frameworks (SDKs, APIs, Middleware)

---

## 2. Der Idiomark-Standard {#2-the-idiomark-standard}

### 2.1 Design-Prinzipien

| Prinzip | Beschreibung |
|-----------|-------------|
| **Modellagnostisch** | Funktioniert mit jedem KI-Anbieter |
| **Plattform-universell** | Extraktion von jeder Plattform mit öffentlichen Inhalten |
| **Privacy First** | Dateien stehen unter Nutzerkontrolle; Rohdaten werden nie gespeichert |
| **Erweiterbar** | Neue Dimensionen kommen hinzu, ohne die Kompatibilität zu brechen |
| **Menschenlesbar** | JSON-Format; debuggbar und inspizierbar |
| **Open Source** | MIT-lizenziert; frei für jede Nutzung |

### 2.2 High-Level-Architektur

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

### 2.3 Persönlichkeitsportabilität

Einmal extrahieren, überall verwenden:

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

## 3. Technische Spezifikation {#3-technical-specification}

### 3.1 Dateiformat

Eine `.idiomark`-Datei ist ein JSON-Dokument:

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

### 3.2 Persönlichkeitsdimensionen

#### Voice

Wie eine Entität kommuniziert:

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

Statistische Kommunikationsmuster:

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

Fachgebiete:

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

Abgeleitete Überzeugungen und Positionen:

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

Konkrete Entitäten und Konzepte:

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

### 3.3 Versionierung

| Version | Status | Funktionen |
|---------|--------|-----------|
| `1.x.x` | **Stabil** | Kern-Persönlichkeitsdimensionen |
| `2.x.x-beta` | **Beta** | Erweiterte Dimensionen (Big Five, linguistische Marker) |

**Prinzip**: Kompatibilität nie brechen. Neue Funktionen sind optionale Erweiterungen.

---

## 4. Persönlichkeitsmodell {#4-personality-model}

### 4.1 Theoretische Grundlagen

Das Persönlichkeitsmodell von Idiomark stützt sich auf etablierte psychologische Frameworks:

| Framework | Integration |
|-----------|-------------|
| **Big Five (OCEAN)** | Optionale v2-Dimension |
| **LIWC-Kategorien** | Linguistische Marker-Analyse |
| **Kommunikationstheorie** | Ton, Formalität, Direktheit |
| **Domänen-Expertise** | TF-IDF + Topic Modeling |

### 4.2 Dimensionsbereiche

Alle numerischen Dimensionen verwenden **0.0 bis 1.0**:

| Dimension | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **Formality** | Sehr locker | Gemischt | Sehr formell |
| **Humor** | Ernst | Gelegentliche Witze | Dauerhafter Humor |
| **Sarcasm** | Wörtlich | Etwas Sarkasmus | Starker Sarkasmus |
| **Enthusiasm** | Flach | Normale Energie | Hohe Energie |
| **Directness** | Euphemistisch | Ausgewogen | Unverblümt |

---

## 5. Systemarchitektur {#5-system-architecture}

### 5.1 Komponentenübersicht

```
Idiomark (Monorepo)
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations
├── @idiomark/cli            # Command-line interface
├── @idiomark/web            # Web application
├── @idiomark/mobile-sdk-*   # Native mobile SDKs
```

### 5.2 Unterstützte Plattformen

**60+ Adapter** in 10 Kategorien:

| Kategorie | Anzahl | Beispiele |
|----------|-------|----------|
| Social Media | 12+ | Twitter, Reddit, Mastodon, Bluesky |
| Entwicklung | 7+ | GitHub, GitLab, DEV.to, LeetCode |
| Foren | 6+ | Stack Exchange, Hacker News, Quora |
| Chat | 5+ | Discord, Slack, Telegram |
| Content | 12+ | YouTube, Medium, Twitch, Spotify |
| Beruf | 3+ | LinkedIn, Behance |
| Gaming | 7+ | Steam, Xbox, PlayStation |
| Gesundheit | 4+ | Strava, Oura, Fitbit |
| E-Mail | 2+ | Gmail, Outlook |
| Produktivität | 1+ | Notion |

---

## 6. Implementierungsmuster {#6-implementation-patterns}

### 6.1 Persönlichkeitsinjektion

Idiomark-Daten in erweiterte System-Prompts umwandeln:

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

### 6.2 Modellkompatibilität

| Modell | Integration | Status |
|-------|-------------|--------|
| GPT-4/GPT-4o | System-Prompt | ✅ |
| Claude 3/3.5/3.6 | System-Prompt | ✅ |
| Llama 2/3 | Prompt-Präfix | ✅ |
| Mistral | Prompt-Präfix | ✅ |
| Gemini | System Instructions | ✅ |

---

## 7. Sicherheit und Privatsphäre {#7-security-and-privacy}

### 7.1 Privacy by Design

| Anforderung | Implementierung |
|-------------|----------------|
| **Nutzer-Einwilligung** | Ausdrückliche Einwilligung für Extraktion erforderlich |
| **Datenminimierung** | Nur notwendige Daten erheben |
| **Recht auf Löschung** | Nutzer können Idiomark-Dateien jederzeit löschen |
| **Keine Rohdatenspeicherung** | Rohdaten von Plattformen werden nicht dauerhaft gespeichert |
| **Nutzerkontrolle** | Dateien sind portabel und nutzer-eigen |

### 7.2 OAuth-Scopes

| Plattform | Erforderliche Scopes |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read` |

---

## 8. Anwendungsfälle {#8-use-cases}

### 8.1 Customer Service
Markenpersönlichkeit aus bestehenden Inhalten extrahieren; in KI-Support-Agenten injizieren. Ergebnis: konsistente Markenstimme über alle automatisierten Interaktionen hinweg.

### 8.2 Content-Erstellung
Autoren extrahieren ihre Persönlichkeit; genutzt, um erste Entwürfe in ihrer Stimme zu generieren. Ergebnis: kürzere Bearbeitungszeit; konsistente persönliche Marke.

### 8.3 Social-Media-Management
Einzelne Idiomark-Datei, injiziert in die Content-Generierung für alle Plattformen. Ergebnis: kohärente Präsenz überall.

### 8.4 Digitales Erbe
Idiomark-Dateien bewahren den Kommunikationsstil für künftige Generationen. Ergebnis: authentische Darstellung von Stimmen für Nachfahren.

### 8.5 Gaming und virtuelle Welten
Idiomark-Dateien definieren ausgeprägte Persönlichkeiten für jede Figur. Ergebnis: reichhaltige, vielfältige NPC-Interaktionen.

### 8.6 Agenten-Teams
Mehrere KI-Worker mit koordinierter, konsistenter Kommunikation. Ergebnis: nahtlose Team-Erlebnisse.

---

## 9. Schnellstart {#9-quick-start}

### Installation

```bash
npm install -g @idiomark/cli
```

### Persönlichkeit extrahieren

```bash
# Extract from Twitter and GitHub
idiomark extract --twitter --github -o my-personality.idiomark.json

# Validate
idiomark validate my-personality.idiomark.json
```

### Mit der Persönlichkeit chatten

```bash
idiomark chat my-personality.idiomark.json
```

### Programmatische Nutzung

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

## Fazit

Idiomark ist der offene Standard für KI-Mensch-Kontext:

- **Offene Spezifikation** — MIT-lizenziert, frei für jede Nutzung
- **Modellagnostisch** — Funktioniert mit jedem KI-System
- **Privacy first** — Dateien stehen unter Nutzerkontrolle
- **Erweiterbar** — Neue Dimensionen kommen hinzu, ohne die Kompatibilität zu brechen
- **Produktionsreif** — 60+ Adapter, stabile API, wachsendes Ökosystem

**Werde Teil des Ökosystems:**

| Rolle | Beitrag |
|-------|-------------|
| **Entwickler** | Adapter, SDKs, Integrationen bauen |
| **Forschende** | Persönlichkeitsmodelle validieren, Erkenntnisse veröffentlichen |
| **Organisationen** | Idiomark für kundengerichtete KI übernehmen |
| **Einzelpersonen** | Deine Idiomark-Dateien erstellen und teilen |

---

**Copyright © 2026 Idiomark Contributors**

**Lizenz**: MIT
