# Idiomark v0: Die Genesis-Reise

**Status**: Historisch | **Version**: 0.x.0 | **Datum**: Februar 2026

*Dieses Dokument hält die experimentellen Ursprünge von Idiomark fest. Für die aktuelle stabile Spezifikation siehe [v1.0](/whitepaper/v1). Für die Zukunftsvision siehe [v2.0](/whitepaper/v2).*

---

## Abstract

Jedes Protokoll hat eine Entstehungsgeschichte. Idiomark v0 dokumentiert die Reise von einer einfachen Frage — *„Könnten wir erfassen, wie ein Mensch kommuniziert, sie in einer Datei speichern und eine KI wie diese Person klingen lassen?"* — bis zum stabilen Idiomark, das es heute gibt.

Dieses Whitepaper bewahrt das experimentelle Denken, die gescheiterten Ansätze und die Design-Entscheidungen, die Idiomark geprägt haben. Es existiert nicht als zu implementierende Spezifikation, sondern als Kontext, um zu verstehen, warum Idiomark so gestaltet ist, wie es gestaltet ist.

---

## Inhaltsverzeichnis

1. [Die ursprüngliche Frage](#1-the-original-question)
2. [Proof-of-Concept-Phase](#2-proof-of-concept-phase)
3. [Frühe Experimente](#3-early-experiments)
4. [Evolution der Design-Philosophie](#4-design-philosophy-evolution)
5. [Was wir gelernt haben](#5-what-we-learned)
6. [Der v0.1-Prototyp](#6-the-v01-prototype)
7. [Von v0 zu v1](#7-from-v0-to-v1)

---

## 1. Die ursprüngliche Frage {#1-the-original-question}

### 1.1 Der Funke

**Datum**: Anfang 2025
**Kontext**: Beobachtung, wie KI-Assistenten zunehmend generische Antworten erzeugen

Die Frage entstand aus einer einfachen Beobachtung:

> *„Warum klingt jede KI wie derselbe Corporate-Praktikant?"*

- Dasselbe höfliche Absichern
- Dieselbe generische Struktur
- Dieselbe Weigerung, Positionen zu beziehen
- Derselbe flache, mechanische Ton

### 1.2 Die Entdeckung der Lücke

Während die **KI-Fähigkeiten** explodierten (besseres Reasoning, mehr Wissen, schnellere Antworten, stärkeres Coding), blieb die **KI-Persönlichkeit** stagnierend:

- Eine generische Stimme
- Keine Anpassung an den Nutzer
- Keine Konsistenz über Sessions hinweg
- Kein Weg, „Du-igkeit" einzuspeisen

### 1.3 Die Frage, die alles ins Rollen brachte

> **„Könnten wir erfassen, wie ein Mensch kommuniziert, sie in einer Datei speichern und eine KI wie diese Person klingen lassen?"**

Diese einfache Frage löste monatelange Experimente, gescheiterte Prototypen, Sackgassen-Designs aus — und schließlich: das Idiomark.

---

## 2. Proof-of-Concept-Phase {#2-proof-of-concept-phase}

### 2.1 Initiale Hypothese

> Wenn wir genug Text aus dem öffentlichen digitalen Fußabdruck einer Person extrahieren, können wir einen System-Prompt generieren, der eine KI wie diese Person klingen lässt.

**Annahmen**:
- Öffentliche Inhalte enthalten Persönlichkeitssignal
- KI-Modelle können mit Persönlichkeitsmerkmalen gepromptt werden
- Das JSON-Dateiformat reicht für die Speicherung aus
- Manuelles Prompt-Engineering ist machbar

### 2.2 Erste Experimente

**Experiment 1: GitHub-Commit-Analyzer**
- **Eingabe**: 500 Commit-Messages
- **Prozess**: Manuelles Prompt-Engineering
- **Ergebnis**: Sarkasmus erkannt, aber inkonsistent
- **Fazit**: Signal existiert, Extraktion braucht Automatisierung

**Experiment 2: Twitter-Ton-Klassifikator**
- **Eingabe**: 1000 Tweets
- **Prozess**: Sentiment-Analyse + Mustererkennung
- **Ergebnis**: 70 % Genauigkeit bei casual vs. formal
- **Fazit**: Machbar, aber die Features sind zu einfach

**Experiment 3: System-Prompt-Injektion**
- **Eingabe**: Manuell erstelltes Persönlichkeitsprofil
- **Prozess**: Injektion in den GPT-4-System-Prompt
- **Ergebnis**: Deutlicher Persönlichkeitsunterschied
- **Fazit**: Kernkonzept validiert

### 2.3 Proof-of-Concept-Fazit

Nach 3 Monaten Experimente:

**Validiert**:
- Öffentliche Daten enthalten Persönlichkeitssignal
- KI-Modelle reagieren auf Persönlichkeits-Prompting
- Das JSON-Dateiformat eignet sich für die Speicherung

**Ungenügend**:
- Kein Standardformat
- Keine Extraktionsautomatisierung
- Keine Validierungsschicht
- Keine plattformübergreifende Kompatibilität

**Nächster Schritt**: v0.1-Prototyp bauen.

---

## 3. Frühe Experimente {#3-early-experiments}

### 3.1 Ansätze zur Merkmalsextraktion

**Ansatz A: Bag-of-Words** — Zu einfach, verpasste Nuancen

**Ansatz B: NLP-Pipeline** — Besser, aber langsam (30 s+ pro Extraktion)

**Ansatz C: LLM-Analyse** (übernommen) — Schnell, genau, erweiterbar

### 3.2 Formatevolution

**Format v0-alpha**: Flaches JSON (kein Versions-Tracking, keine Metadaten)

**Format v0-beta**: Strukturiert, aber starr (schwer erweiterbar)

**Format v0.1**: Verschachtelte Dimensionen (übernommen)
- Klare Trennung (voice vs. patterns)
- Erweiterbare Struktur
- Statistische Daten erhalten

---

## 4. Evolution der Design-Philosophie {#4-design-philosophy-evolution}

### 4.1 Kernprinzipien, die sich herauskristallisierten

1. **Modellagnostisch** — Funktioniert mit jedem KI-Anbieter
2. **Plattform-universell** — Extraktion von jeder Plattform mit öffentlichen Inhalten
3. **Privacy First** — Rohdaten verlassen nie die Nutzerkontrolle
4. **Erweiterbar** — Neue Dimensionen kommen hinzu, ohne die Kompatibilität zu brechen
5. **Menschenlesbar** — JSON-Format; debuggbar und inspizierbar

### 4.2 Prinzipien-Verfeinerungen

| Fehler | Korrektur |
|---------|------------|
| Zu minimal → verpasste Signale | Dimension „domains" hinzufügen |
| Modellspezifische Prompts | Abstraktion zu anbieteragnostischem Format |
| Keine Validierung → kaputte Dateien | JSON-Schema und Validierungsschicht hinzufügen |

---

## 5. Was wir gelernt haben {#5-what-we-learned}

### 5.1 Technische Lektionen

| Lektion | Quelle | Auswirkung auf v1.0 |
|--------|--------|----------------|
| Binärformate verlieren Nuancen | Binär-Experiment | Kontinuierliche Skalen verwenden (0.0-1.0) |
| Templates skalieren nicht | Template-Experiment | Prompts generieren, nicht vorab schreiben |
| Einzelne Dimension ungenügend | Ein-Dimension-Experiment | Mindestens fünf Kern-Dimensionen |
| Confidence zählt | v0.1 ohne Confidence | Confidence zu allen Metriken hinzufügen |

### 5.2 Design-Lektionen

| Lektion | Quelle | Auswirkung auf v1.0 |
|--------|--------|----------------|
| Privacy first | Gegenwind beim Echtzeit-Lernen | Keine Datenspeicherung ohne Einwilligung |
| Nutzerkontrolle | Tester-Feedback | Exportierbare, editierbare Dateien |
| Plattformunabhängigkeit | GitHub-only-Einschränkung | Adapter-Framework ab v1.0 |
| Validierung verhindert Brüche | Berichte über kaputte Dateien | Schema + Validierungsschicht |

### 5.3 Philosophische Lektionen

**v0-Lehre**:
> *„Beginne mit Fragen, nicht mit Antworten."*

Experimente sollen der Spezifikation vorausgehen. Proof of Concept vor Standardisierung.

**v1.0-Manifestation**:
> *„Stabilität ermöglicht Innovation."*

Ein stabiler Kern erlaubt experimentelle Erweiterungen, ohne bestehende Nutzer zu brechen.

---

## 6. Der v0.1-Prototyp {#6-the-v01-prototype}

### 6.1 Was v0.1 konnte

**Veröffentlicht**: April 2025
**Nutzer**: ~50 Beta-Tester

**Fähigkeiten**:
- Extraktion nur von GitHub (einzelner Adapter)
- System-Prompt-Generierung (keine direkte KI-Integration)
- Manuelle Validierung

**Einschränkungen**:
- Einzelne Plattform
- Keine direkte KI-Integration
- Keine Confidence-Metriken
- Keine Domänen-/Werte-Analyse

### 6.2 v0.1-Dateiformat

```json
{
  "version": "0.1.0",
  "extracted_at": "2025-04-15T00:00:00Z",
  "source": "github",
  "username": "developer",
  "personality": {
    "tone_primary": "casual",
    "tone_secondary": "humorous",
    "formality_score": 0.3,
    "patterns": {
      "avg_sentence_length": 12.4
    }
  }
}
```

Dieses Format beeinflusste das Design von v1.0, ist aber nicht mit den aktuellen Idiomark-Tools kompatibel.

---

## 7. Von v0 zu v1 {#7-from-v0-to-v1}

### 7.1 Was sich änderte

| Bereich | v0.1 | v1.0 |
|------|------|------|
| **Dateiversion** | `version: "0.1.0"` | `idiomark: "1.0.0"` |
| **Metadaten** | Inline | Verschachteltes `metadata`-Objekt |
| **Voice** | `tone_primary`-String | `tone: { primary, confidence }` |
| **Patterns** | Einzelner Durchschnitt | Mean + stddev |
| **Domains** | Fehlend | Array mit confidence |
| **Values** | Fehlend | Array mit sentiment |
| **Knowledge** | Fehlend | Häufige Begriffe, Mentions, Themen |

### 7.2 Das v1.0-Release

Nachdem der v0.1-Prototyp das Kernkonzept validiert hatte, verbrachte das Team mehrere Monate mit:

1. **Adapter-Ausbau** — Von 1 auf 60+ Plattformen
2. **Dimensionen-Verfeinerung** — Domänen, Werte, Wissen hinzugefügt
3. **Tooling-Aufbau** — CLI, SDK, Weboberfläche
4. **Dokumentation schreiben** — Mehrsprachige Docs

Das Ergebnis: Idiomark v1.0, das stabile Protokoll, das das Ökosystem heute antreibt.

---

## Fazit

Idiomark v0 repräsentiert die **experimentelle Genesis-Phase** — die Reise von einer einfachen Frage zu einem funktionierenden Protokoll:

1. **v0-alpha**: Frage → Initiale Hypothese
2. **v0-beta**: Gescheiterte Experimente → Neuentworfene Ansätze
3. **v0.1**: Funktionierender Prototyp → Validierung in der Praxis
4. **v1.0**: Stabile Spezifikation → Produktionsreif

Die Reise von *„Warum klingt jede KI gleich?"* zu einem standardisierten Persönlichkeitsprotokoll verlief nicht geradlinig — aber jede Sackgasse, jedes gescheiterte Experiment und jeder Neuentwurf lehrte uns etwas.

**v0 ist der Ort, an dem Ideen sich beweisen mussten.**

Für die aktuelle stabile Spezifikation siehe [Idiomark v1.0](/whitepaper/v1).

---

**Copyright © 2026 Idiomark Contributors**

**Lizenz**: MIT
