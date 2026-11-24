# Idiomark V2 Umsetzungs-Roadmap

**Version**: 1.0.0 | **Last Updated**: 2026-02-11 | **Status**: Aktive Planung

---

## Kurzfassung

Dieses Dokument skizziert die konkrete Umsetzungs-Roadmap für die experimentellen Features von Idiomark V2. Anders als die hochrangige Produkt-Roadmap konzentriert sich dieses Dokument auf **technische Meilensteine**, **Feature-Auslieferung** und **Datensammlung** zur Validierung der V2-Persönlichkeitsdimensionen.

**Leitprinzip**: V2-Features laufen parallel zum stabilen V1. Erfolg wird an Daten gemessen, nicht an Auslieferung.

---

## Zeitplan-Überblick

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         V2 IMPLEMENTATION TIMELINE                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Q1 2026                    Q2 2026                    Q3 2026           │
│  │                            │                            │              │
│  ▼                            ▼                            ▼              │
│  ┌─────────┐    ┌─────────────┐    ┌───────────────┐    ┌─────────┐   │
│  │  Phase  │───▶│   Phase 2  │───▶│   Phase 3    │───▶│ Phase 4 │   │
│  │    1    │    │ (Data &    │    │ (Validation & │    │(Graduate│   │
│  │          │    │  Collect)  │    │  Refinement)  │    │   V1.1) │   │
│  └─────────┘    └─────────────┘    └───────────────┘    └─────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Phase 1: Grundlagen (Wochen 1–4) | 2026-02

**Ziel**: V2-Infrastruktur aufbauen und parallele Extraktion ermöglichen

### 1.1 Core-Typsystem (Woche 1)

**Verantwortlich**: Core Team | **Priorität**: P0

```typescript
// packages/core/src/types-v2.ts
export interface PersonalityV2 {
  big_five?: BigFivePersonality
  linguistic_markers?: LinguisticMarkers
  communication_style?: CommunicationStyle
  cognitive_patterns?: CognitivePatterns
  emotional_patterns?: EmotionalPatterns
  social_dynamics?: SocialDynamics
}

export interface IdiomarkFileV2 extends IdiomarkFile {
  personality_v2?: PersonalityV2
}
```

**Ergebnisse**:
- [ ] `types-v2.ts` mit allen V2-Interfaces
- [ ] Kompatibilität mit TypeScript Strict Mode
- [ ] JSDoc-Dokumentation für alle Felder
- [ ] Unit-Tests für die Typvalidierung

**Erfolgskriterien**:
- Typdefinitionen kompilieren ohne Fehler
- Alle V2-Felder sind ordentlich dokumentiert
- Abwärtskompatibilität mit V1-IdiomarkFile

---

### 1.2 Extraktionspipeline V2 (Wochen 2–3)

**Verantwortlich**: Core Team | **Priorität**: P0

**Architektur**:

```
                          ┌──────────────────────┐
                          │   PersonalityAnalyzer  │
                          │   (V1 + V2 Mode)     │
                          └──────────┬───────────┘
                                     │
                    ┌────────────────┴────────────────┐
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Analyzer     │             │  V2 Analyzer    │
           │  (Stable)        │             │  (Experimental) │
           └────────┬─────────┘�             └────────┬────────┘
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Prompt       │             │  V2 Prompt      │
           │  Builder         │             │  Builder         │
           └──────────────────┘             └─────────────────┘
```

**Ergebnisse**:
- [ ] V2-Analyzer-Klasse mit optionaler Aktivierung
- [ ] `analyzeText()` unterstützt das Flag `enableV2: boolean`
- [ ] V2-Prompt-Builder (`buildResponsePromptV2`)
- [ ] Automatische Fallback-Logik (V2 → V1)
- [ ] Integrationstests für Fallback-Szenarien

**Codebeispiel**:

```typescript
// packages/core/src/analyzer.ts
export class PersonalityAnalyzer {
  constructor(options: {
    provider: LLMProvider
    apiKey: string
    enableV2?: boolean  // NEW: V2 opt-in
  }) {
    this.enableV2 = options.enableV2 ?? false
  }

  async analyze(textSamples: string[]): Promise<AnalysisResult> {
    const v1Result = await this.analyzeV1(textSamples)

    if (!this.enableV2) {
      return v1Result
    }

    // Run V2 analysis in parallel
    const v2Result = await this.analyzeV2(textSamples)

    return {
      ...v1Result,
      personality_v2: v2Result.personality
    }
  }
}
```

**Erfolgskriterien**:
- V1 und V2 können unabhängig laufen
- Die V2-Analyse erzeugt gültige `PersonalityV2`-Ausgabe
- Fallback auf V1 funktioniert, wenn V2 fehlschlägt
- Performance-Overhead &lt; 200 ms pro Analyse

---

### 1.3 CLI-V2-Unterstützung (Woche 4)

**Verantwortlich**: CLI Team | **Priorität**: P1

**Ergebnisse**:
- [ ] Flag `--experimental` für `idiomark extract`
- [ ] `idiomark info` zeigt V2-Daten, wenn vorhanden
- [ ] `idiomark chat` nutzt V2-Prompts automatisch
- [ ] `idiomark validate` prüft das V2-Schema

**Nutzungsbeispiele**:

```bash
# Extract with V2 dimensions
idiomark extract --twitter --output me.idiomark.json --experimental

# View V2 data
idiomark info me.idiomark.json
# → Shows both V1 and V2 personality sections

# Chat with V2 personality
idiomark chat me.idiomark.json
# → Automatically detects and uses V2 if available
```

**Erfolgskriterien**:
- Alle CLI-Befehle behandeln V2-Daten ordnungsgemäß
- Das Flag `--experimental` ist klar dokumentiert
- Fehlermeldungen leiten Benutzer, wenn die V2-Extraktion fehlschlägt

---

## Phase 2: Datensammlung & Validierung (Wochen 5–12) | 2026-03 – 2026-04

**Ziel**: Nutzungsdaten sammeln und V2-Dimensionen validieren

### 2.1 Big-Five-Implementierung (Wochen 5–6)

**Verantwortlich**: Core Team | **Priorität**: P0

**Forschungsgrundlage**: [Big Five personality traits](https://en.wikipedia.org/wiki/Big_Five_personality_traits)

**Implementierung**:

```typescript
// packages/core/src/prompts.ts
const BIG_FIVE_EXTRACTION_PROMPT = `
Analyze the following text and extract Big Five personality traits (OCEAN):

For each trait, provide:
1. Score (0.0 - 1.0)
2. Confidence (0.0 - 1.0)
3. Evidence (2-3 quotes supporting score)

Traits:
- Openness: Curiosity, creativity, preference for variety
- Conscientiousness: Organization, discipline, reliability
- Extraversion: Social energy, assertiveness, enthusiasm
- Agreeableness: Empathy, cooperation, trust in others
- Neuroticism: Emotional stability (LOW score = stable)

Text to analyze:
{text_samples}

Output JSON:
{
  "big_five": {
    "openness": {"score": 0.75, "confidence": 0.85, "evidence": ["..."]},
    "conscientiousness": {...},
    "extraversion": {...},
    "agreeableness": {...},
    "neuroticism": {...}
  }
}
`
```

**Ergebnisse**:
- [ ] Big-Five-Extraktionsprompt
- [ ] LLM-Provider-Integration
- [ ] Unit-Tests mit Beispielpersönlichkeiten
- [ ] Validierung gegen bekannte Persönlichkeiten

**Erfolgskriterien**:
- Extraktion erzeugt gültige OCEAN-Scores
- Konfidenz-Scores korrelieren mit der Textqualität
- Kann zwischen bekannten Persönlichkeitstypen unterscheiden

---

### 2.2 Linguistic Markers (Wochen 7–8)

**Verantwortlich**: Core Team | **Priorität**: P1

**Forschungsgrundlage**: [Linguistic Inquiry and Word Count (LIWC)](https://liwc.wpengine.com/)

**Implementierungsansatz**:

```typescript
// packages/core/src/analyzers/linguistic-markers.ts
export class LinguisticMarkerAnalyzer {
  private pronounPatterns = {
    firstPersonSingular: /\b(I|me|my|mine|myself)\b/gi,
    firstPersonPlural: /\b(we|us|our|ours|ourselves)\b/gi,
    secondPerson: /\b(you|your|yours|yourself|yourselves)\b/gi
  }

  private hedgeWords = [
    'maybe', 'perhaps', 'possibly', 'might', 'could',
    'sort of', 'kind of', 'somewhat', 'rather'
  ]

  private absolutistWords = [
    'always', 'never', 'every', 'all', 'none', 'impossible',
    'absolutely', 'completely', 'totally', 'entirely'
  ]

  analyze(text: string): LinguisticMarkers {
    const wordCount = text.split(/\s+/).length

    // Count pronouns
    const firstSingular = (text.match(this.pronounPatterns.firstPersonSingular) || []).length
    const firstPlural = (text.match(this.pronounPatterns.firstPersonPlural) || []).length
    const second = (text.match(this.pronounPatterns.secondPerson) || []).length

    // Count hedging
    const hedgeCount = this.hedgeWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    // Count absolutist language
    const absolutistCount = this.absolutistWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    return {
      pronouns: {
        first_person_singular: firstSingular / wordCount,
        first_person_plural: firstPlural / wordCount,
        second_person: second / wordCount
      },
      hedging: {
        frequency: this.classifyFrequency(hedgeCount / wordCount),
        common_hedges: this.extractCommonHedges(text)
      },
      absolutist_language: {
        frequency: absolutistCount / wordCount,
        common_absolutes: this.extractCommonAbsolutes(text)
      }
    }
  }

  private classifyFrequency(ratio: number): 'low' | 'medium' | 'high' {
    if (ratio < 0.02) return 'low'
    if (ratio < 0.05) return 'medium'
    return 'high'
  }
}
```

**Ergebnisse**:
- [ ] LinguisticMarkerAnalyzer-Klasse
- [ ] Unit-Tests für das Mustermatching
- [ ] Validierung gegen die LIWC-Forschung
- [ ] Performance-Benchmarks (Ziel: &lt; 50 ms für 1000 Wörter)

**Erfolgskriterien**:
- Genaues Pronomen-Zählen
- Abschwächungs-/Absolutismuserkennung &gt; 90 % Präzision
- Performance-Ziel erreicht
- Gegen Forschungsdatensätze validiert

---

### 2.3 Communication Style (Wochen 9–10)

**Verantwortlich**: Core Team | **Priorität**: P1

**Implementierung**:

```typescript
// packages/core/src/analyzers/communication-style.ts
const COMMUNICATION_STYLE_PROMPT = `
Analyze communication style from the following text:

Metrics to extract:
1. Question Frequency: % of sentences that are questions
2. Self-Disclosure: Amount of personal information shared (0-1)
3. Task vs Social: -1 (purely task-focused) to 1 (purely social)
4. Conflict Approach: direct | diplomatic | avoidant | collaborative
5. Explanation Style: terse | concise | balanced | detailed

Text:
{text_samples}

Output JSON:
{
  "communication_style": {
    "question_frequency": 0.25,
    "self_disclosure": 0.4,
    "task_vs_social": -0.2,
    "conflict_approach": "diplomatic",
    "explanation_style": "detailed",
    "confidence": 0.78
  }
}
`
```

**Ergebnisse**:
- [ ] Extraktionsprompt für den Kommunikationsstil
- [ ] LLM-Integration
- [ ] Klassifikationslogik
- [ ] Testfälle für verschiedene Stile

---

### 2.4 Kognitive & emotionale Muster (Wochen 11–12)

**Verantwortlich**: Core Team | **Priorität**: P2

**Ergebnisse**:
- [ ] Analyzer für kognitive Muster
- [ ] Analyzer für emotionale Muster
- [ ] Kombinierte Extraktionspipeline
- [ ] Validierungsframework

---

## Phase 3: Validierung & Verfeinerung (Wochen 13–20) | 2026-05 – 2026-06

**Ziel**: Qualität messen und anhand von Daten iterieren

### 3.1 A/B-Test-Framework (Wochen 13–14)

**Verantwortlich**: Data Team | **Priorität**: P0

**Architektur**:

```typescript
// packages/core/src/testing/ab-test.ts
export interface ABTestConfig {
  name: string
  description: string
  variants: {
    control: { prompt: string }  // V1 prompt
    treatment: { prompt: string }  // V2 prompt
  }
  metrics: ['preference' | 'quality' | 'accuracy']
}

export class ABTestRunner {
  async runTest(
    personality: PersonalityV2,
    testCases: TestCase[]
  ): Promise<ABTestResults> {
    // Generate responses with both V1 and V2 prompts
    // Collect human evaluations
    // Calculate statistical significance
  }
}
```

**Ergebnisse**:
- [ ] A/B-Test-Framework
- [ ] Bewertungskriterien
- [ ] Rechner für statistische Signifikanz
- [ ] Ergebnis-Dashboard

**Erfolgskriterien**:
- Kann 100+ Testfälle pro Tag ausführen
- Statistische Konfidenz &gt; 95 % für signifikante Unterschiede
- Klare Visualisierung der Ergebnisse

---

### 3.2 Qualitätsmetriken-Dashboard (Wochen 15–16)

**Verantwortlich**: Data Team | **Priorität**: P1

**Zu verfolgende Metriken**:

| Metrik | Beschreibung | Ziel |
|--------|-------------|--------|
| **Extraktionserfolgsrate** | % der abgeschlossenen Extraktionen | &gt; 98 % |
| **V2-Datenabdeckung** | % der Extraktionen mit V2-Daten | &gt; 80 % |
| **Benutzerpräferenz** | V2- vs. V1-Präferenz in Blindtests | &gt; 60 % |
| **Antwortqualität** | Von Menschen bewertete Antwortqualität | &gt; 4/5 |
| **Konfidenz-Kalibrierung** | Konfidenz vs. tatsächliche Genauigkeit | ± 10 % |
| **Performance-Overhead** | Zusätzliche Zeit für die V2-Analyse | &lt; 200 ms |

**Ergebnisse**:
- [ ] Metriksammlungs-Pipeline
- [ ] Dashboard-UI (Web)
- [ ] Automatisiertes Reporting
- [ ] Alarmsystem für Anomalien

---

### 3.3 Iterationszyklen (Wochen 17–20)

**Verantwortlich**: Core Team | **Priorität**: P0

**Zyklusprozess**:

```
┌─────────────────────────────────────────────────────────────┐
│                    VALIDATION CYCLE                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. COLLECT     →  Gather A/B test data                    │
│  2. ANALYZE     →  Identify underperforming dimensions       │
│  3. REFACTOR    →  Improve prompts/algorithms               │
│  4. RETEST      →  Validate improvements                    │
│  5. DECIDE      →  Graduate, iterate, or deprecate         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Ergebnisse**:
- [ ] Wöchentliche Analyseberichte
- [ ] Prompt-Verbesserungen auf Basis der Daten
- [ ] Algorithmusverfeinerungen
- [ ] Abschluss-Empfehlungen

---

## Phase 4: Übergang zu V1 (Wochen 21–24) | 2026-07

**Ziel**: Validierte V2-Features in den stabilen V1-Kern überführen

### 4.1 Abschlusskriterien-Checkliste

Für jede V2-Dimension, vor dem Abschluss zu erfüllen:

| Kriterium | Schwelle | Status |
|-----------|-----------|--------|
| **Extraktionsqualität** | &gt; 80 % von Menschen bewertete Genauigkeit | ⬜ |
| **Benutzerpräferenz** | &gt; 60 % bevorzugen V2-Ausgabe | ⬜ |
| **Nutzung** | &gt; 1.000 Extraktionen in 30 Tagen | ⬜ |
| **Performance** | &lt; 200 ms Overhead | ⬜ |
| **Dokumentation** | Vollständiger Leitfaden und Beispiele | ⬜ |
| **Tests** | &gt; 90 % Codeabdeckung | ⬜ |
| **Stabilität** | &lt; 1 % Fehlerrate | ⬜ |

---

### 4.2 V1.1.0-Release-Plan

**Verantwortlich**: Release Manager | **Priorität**: P0

**Dateiformatänderung**:

```typescript
// Idiomark 1.1.0 - V1 core + graduated V2 features
export interface IdiomarkFileV1_1 extends IdiomarkFile {
  idiomark: "1.1.0"

  // V1 core (unchanged)
  personality: Personality

  // Graduated V2 features now in core
  personality_extended?: {
    // Dimensions that graduated from V2
    big_five?: BigFivePersonality  // Likely first graduate
    linguistic_markers?: LinguisticMarkers  // Likely second
  }
}
```

**Migrationsleitfaden**:

```typescript
// Automatic migration for existing files
export function migrateV2ToV1_1(idiomarkV2: IdiomarkFileV2): IdiomarkFileV1_1 {
  return {
    ...idiomarkV2,
    idiomark: "1.1.0",
    personality_extended: {
      big_five: idiomarkV2.personality_v2?.big_five,
      linguistic_markers: idiomarkV2.personality_v2?.linguistic_markers
    }
  }
}
```

**Ergebnisse**:
- [ ] Migrationswerkzeug
- [ ] Abwärtskompatibilitäts-Shim
- [ ] Dokumentationsaktualisierungen
- [ ] Release Notes
- [ ] Changelog

**Erfolgskriterien**:
- Alle bestehenden Idiomark-Dateien sind lesbar
- Migration ohne Datenverlust abgeschlossen
- Klarer Upgrade-Pfad für Benutzer

---

## Risikomanagement

### Technische Risiken

| Risiko | Auswirkung | Minderung | Verantwortlich |
|------|--------|------------|--------|
| **V2-Extraktion schlägt fehl** | Hoch | Freundlicher Fallback auf V1 | Core |
| **Schlechte V2-Qualität** | Hoch | A/B-Tests vor dem Release | Data |
| **Performance-Verschlechterung** | Mittel | Caching, Lazy Loading | Core |
| **Typverwechslung** | Mittel | Strikt TypeScript, Laufzeitvalidierung | Core |

### Operationale Risiken

| Risiko | Auswirkung | Minderung | Verantwortlich |
|------|--------|------------|--------|
| **Geringe Adoption** | Mittel | Klare Dokumentation, Beispiele | Docs |
| **Support-Last** | Mittel | Selbstbedienungs-Diagnostik | Core |
| **Irreführende Daten** | Hoch | Konfidenz-Scores, Disclaimer | Data |

---

## Ressourcenanforderungen

### Engineering-Aufwand

| Phase | Dauer | Engineers | Wochen gesamt |
|-------|----------|------------|-------------|
| Phase 1 | 4 Wochen | 2 | 8 |
| Phase 2 | 8 Wochen | 2 | 16 |
| Phase 3 | 8 Wochen | 1 | 8 |
| Phase 4 | 4 Wochen | 2 | 8 |
| **Gesamt** | **24 Wochen** | **~2 FTE** | **40 Wochen** |

### Infrastruktur

- [ ] A/B-Testspeicher (PostgreSQL)
- [ ] Metriken-Datenbank (TimescaleDB)
- [ ] Ergebnis-Dashboard (Next.js)
- [ ] Bewertungspipeline (Python-Skripte)

---

## Meilensteine & Abhängigkeiten

```
┌───────────────────────────────────────────────────────────────────────────┐
│                      MILESTONE TIMELINE                                │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  WK 4                   WK 12                   WK 24                 │
│  │                         │                       │                    │
│  ▼                         ▼                       ▼                    │
│  ┌──────────┐        ┌──────────┐         ┌──────────┐             │
│  │V1+V2 CLI │        │All V2    │         │V1.1      │             │
│  │Working   │────────▶│Dimensions │────────▶│Release   │             │
│  │          │        │Extracting │         │          │             │
│  └──────────┘        └──────────┘         └──────────┘             │
│                                                                       │
└───────────────────────────────────────────────────────────────────────────┘
```

**Kritischer Pfad**:
1. Typen → Extraktionspipeline → CLI (Phase 1)
2. Big Five → Linguistic Markers → Communication (Phase 2)
3. A/B-Framework → Datensammlung → Analyse (Phase 3)
4. Abschluss → Migration → V1.1-Release (Phase 4)

---

## Erfolgsmetriken

### Erfolg Phase 1
- [ ] 100 % der CLI-Befehle behandeln V2-Daten
- [ ] V2-Extraktion erzeugt gültige Ergebnisse
- [ ] Fallback auf V1 funktioniert in 100 % der Fehlerfälle

### Erfolg Phase 2
- [ ] Alle 6 V2-Dimensionen implementiert
- [ ] &gt; 500 Testextraktionen abgeschlossen
- [ ] &gt; 70 % Extraktionserfolgsrate

### Erfolg Phase 3
- [ ] &gt; 1.000 A/B-Test-Bewertungen
- [ ] Statistische Signifikanz für &gt; 2 Dimensionen erreicht
- [ ] Klare Abschluss-Empfehlungen

### Erfolg Phase 4
- [ ] ≥ 2 V2-Dimensionen gehen zu V1 über
- [ ] V1.1.0-Release mit Abwärtskompatibilität
- [ ] &gt; 90 % der Benutzer migrieren erfolgreich

---

## Nächste Schritte

1. **Sofort (diese Woche)**:
   - [ ] Diese Roadmap reviewen und genehmigen
   - [ ] Phase-1-Tickets zuweisen
   - [ ] Projekttracking einrichten

2. **Kurzfristig (nächste 2 Wochen)**:
   - [ ] types-v2.ts fertigstellen
   - [ ] Extraktionspipeline implementieren
   - [ ] CLI-Flag --experimental ergänzen

3. **Mittelfristig (nächste 8 Wochen)**:
   - [ ] Alle V2-Dimensionen fertigstellen
   - [ ] A/B-Test-Framework starten
   - [ ] Datensammlung beginnen

---

**Dokumentverantwortlicher**: Idiomark Core Team
**Review-Takt**: wöchentlich in Phase 1–2, zweiwöchentlich in Phase 3–4
**Last Updated**: 2026-02-11
**Next Review**: 2026-02-18
