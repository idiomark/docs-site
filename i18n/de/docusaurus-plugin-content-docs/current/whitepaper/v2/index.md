# Idiomark v2: Die Zukunft der Persönlichkeitserfassung

**Status**: Vision | **Version**: 2.0.0 | **Datum**: Februar 2026

*Dieses Dokument hält die Zukunftsvision für Idiomark fest. Für die aktuelle stabile Spezifikation siehe [v1.0](/whitepaper/v1).*

---

## Abstract

Idiomark v2 führt das Protokoll in Richtung **universeller Persönlichkeitserfassung** — mit einer Ausweitung der Plattformunterstützung durch Community-getriebene Adapter und einer Vertiefung der Persönlichkeitsanalyse durch etablierte psychologische Frameworks.

Dieses Dokument beschreibt die Roadmap für die Evolution von Idiomark: von 60+ Adaptern zu unendlicher Plattformunterstützung und von Kern-Persönlichkeitsdimensionen zu umfassender psychologischer Modellierung.

---

## Inhaltsverzeichnis

1. [Universelle Vision](#1-universal-vision)
2. [Erweiterte Persönlichkeitsdimensionen](#2-extended-personality-dimensions)
3. [Universelles Adapter-Framework](#3-universal-adapter-framework)
4. [Plattformübergreifende Knowledge Graphs](#4-cross-platform-knowledge-graphs)
5. [Kulturelle Adaptation](#5-cultural-adaptation)
6. [Zeitliche Persönlichkeitsevolution](#6-temporal-personality-evolution)
7. [Binärformat](#7-binary-format)
8. [Roadmap](#8-roadmap)

---

## 1. Universelle Vision {#1-universal-vision}

### 1.1 Von Vielen zu Unendlich

Idiomark v2 führt ein **Community-Adapter-Framework** ein, in dem jeder Entwickler Adapter für jede Plattform bauen kann.

Dies ermöglicht:
- **Jede Plattform** — Entwickler erstellen Adapter für Plattformen mit öffentlichen Inhalten
- **Zukunftssicher** — Neue Plattformen werden unterstützt, sobald die Community Adapter baut
- **Globale Skala** — Lokale Plattformen, regionale Netzwerke, Nischen-Communities

### 1.2 Universelle Persönlichkeitserfassung

Über die aktuellen Dimensionen hinaus (voice, patterns, domains, values, knowledge) führt v2 ein:

| Kategorie | Status |
|----------|--------|
| **Kern-Dimensionen** | ✅ Voice, patterns, domains, values, knowledge |
| **Big Five** | 🔄 Openness, conscientiousness, extraversion, agreeableness, neuroticism |
| **Linguistische Marker** | 🔄 Ich-/Er-Person-Nutzung, Pronomen-Muster, Artikel-Ratios |
| **Kognitive Muster** | 🔄 Analytisches/konkretes Denken, narrative Struktur |
| **Kulturelle Dimensionen** | ⏳ Kommunikationsstil je Kultur |
| **Zeitliche Evolution** | ⏳ Persönlichkeitsveränderungen über die Zeit |

---

## 2. Erweiterte Persönlichkeitsdimensionen {#2-extended-personality-dimensions}

### 2.1 Big-Five-Integration

```json
{
  "personality_v2": {
    "big_five": {
      "openness": 0.92,
      "conscientiousness": 0.78,
      "extraversion": 0.65,
      "agreeableness": 0.71,
      "neuroticism": 0.34
    }
  }
}
```

### 2.2 Linguistische Marker-Analyse

```json
{
  "personality_v2": {
    "linguistic_markers": {
      "first_person_singular": 0.08,
      "first_person_plural": 0.03,
      "second_person": 0.12,
      "third_person": 0.04,
      "articles": 0.15,
      "prepositions": 0.11
    }
  }
}
```

### 2.3 Erkennung kognitiver Muster

```json
{
  "personality_v2": {
    "cognitive_patterns": {
      "analytical_thinking": 0.87,
      "concrete_thinking": 0.45,
      "abstract_thinking": 0.82,
      "narrative_structure": "linear_with_examples",
      "reasoning_style": "evidence_based"
    }
  }
}
```

---

## 3. Universelles Adapter-Framework {#3-universal-adapter-framework}

### 3.1 Community-Adapter-Registry

Jeder Entwickler kann Adapter beitragen:

```typescript
import { UniversalAdapter } from '@idiomark/adapters'

export default class MyPlatformAdapter implements UniversalAdapter {
  async register(): Promise<void> {
    // Register with community registry
  }

  async fetchContent(user: string): Promise<UniversalContent[]> {
    // Fetch from your platform
  }

  normalizeContent(raw: any): UniversalNormalizedContent {
    // Normalize to Idiomark intermediate format
  }
}
```

### 3.2 Adapter-Anforderungen

- **Schema-Konformität** — Muss das Idiomark-Zwischenformat ausgeben
- **Privatsphäre** — Nur öffentliche Daten, keine privaten Inhalte
- **Rate Limits** — Plattform-Rate-Limits respektieren
- **Testing** — Muss eine Test-Suite enthalten

### 3.3 Plattformkategorien

| Kategorie | Aktuell | Vision |
|----------|---------|--------|
| Social Media | 12+ | ∞ |
| Entwicklung | 7+ | ∞ |
| Foren | 6+ | ∞ |
| Content | 12+ | ∞ |
| Beruf | 3+ | ∞ |
| Gaming | 7+ | ∞ |
| Gesundheit | 4+ | ∞ |
| E-Mail | 2+ | ∞ |
| **GESAMT** | 60 | ∞ |

---

## 4. Plattformübergreifende Knowledge Graphs {#4-cross-platform-knowledge-graphs}

Expertise extrahieren, die aus Inhalten über mehrere Plattformen hinweg entsteht:

```json
{
  "personality_universal": {
    "domains_unlimited": [
      {
        "name": "cross_platform_development",
        "confidence": 0.94,
        "sources": ["github", "stackoverflow", "devto", "reddit"],
        "evidence_count": 847
      }
    ]
  }
}
```

---

## 5. Kulturelle Adaptation {#5-cultural-adaptation}

V2 ermöglicht KI-Antworten, die sich an den kulturellen Kontext anpassen:

```typescript
const culturalResponse = await reader.respond(
  "Explain this concept",
  {
    targetCulture: "jp",
    formality: "high",
    indirectness: 0.8
  }
)
```

---

## 6. Zeitliche Persönlichkeitsevolution {#6-temporal-personality-evolution}

Nachverfolgen, wie sich Persönlichkeit über die Zeit entwickelt:

```json
{
  "temporal_evolution": {
    "2024-01": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-06": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-01": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## 7. Binärformat {#7-binary-format}

V2 führt `.idiomarkb`-Binärdateien ein für:
- Effiziente Speicherung und schnelles Parsen
- Unterstützung zusätzlicher Datentypen
- Berechtigungen auf Abschnittsebene
- Kompression und Verschlüsselung

---

## 8. Roadmap {#8-roadmap}

### Phase 1: Fundament ✅
- Kern-Idiomark-Format
- 60+ Adapter
- CLI, SDK, Web
- Mehrsprachige Dokumentation

### Phase 2: Erweiterte Dimensionen 🔄
- Big-Five-Integration
- Linguistische Marker
- Kognitive Muster
- Universelles Adapter-Framework

### Phase 3: Universelle Plattform ⏳
- Kulturelle Adaptation
- Zeitliche Evolution
- Community-Adapter-Marketplace
- Unendliche Plattformunterstützung
- Binärformat

---

## Fazit

Idiomark v2 repräsentiert die Zukunft der Persönlichkeitserfassung:

- **Unendliche Plattformunterstützung** — Jede Plattform durch Community-Adapter
- **Erweiterte Dimensionen** — Big Five, linguistische Marker, kognitive Muster
- **Kulturelle Adaptation** — Persönlichkeit variiert je nach kulturellem Kontext
- **Zeitliche Evolution** — Persönlichkeit über die Zeit nachverfolgt
- **Binärformat** — Effizient, verschlüsselt, mit Berechtigungen

Diese Vision baut auf dem stabilen Fundament von Idiomark v1 auf, um KI zu ermöglichen, die sich über jede Plattform, Kultur und jeden Kontext hinweg authentisch menschlich anfühlt.

---

**Copyright © 2026 Idiomark Contributors**

**Lizenz**: MIT
