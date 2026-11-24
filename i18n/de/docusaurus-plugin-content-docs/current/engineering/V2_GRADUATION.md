# Idiomark V2 Abschlusskriterien – Zeitplan

**Version**: 1.0.0 | **Last Updated**: 2026-02-11 | **Status**: Aktiv

---

## Kurzfassung

Dieses Dokument definiert die Kriterien, den Zeitplan und den Prozess für den Übergang experimenteller V2-Features in den stabilen V1-Kern. V2-Dimensionen müssen ihren Wert durch Daten beweisen, bevor sie Teil des stabilen Protokolls werden.

**Leitprinzip**: Der Abschluss ist datengesteuert, nicht meinungsbasiert. Features gehen über, wenn die Metriken klaren Wert zeigen.

---

## Abschlussrahmenwerk

### Die Abschluss-Pipeline

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    V2 TO V1 GRADUATION PIPELINE                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐          │
│  │ V2      │───▶│ COLLECT │───▶│ ANALYZE │───▶│ DECIDE  │          │
│  │ RELEASE │    │ DATA    │    │ METRICS│    │         │          │
│  └─────────┘    └────┬────┘    └────┬────┘    └────┬────┘          │
│                      │              │              │                      │
│                      ▼              ▼              ▼                      │
│                 ┌─────────┐   ┌─────────┐   ┌─────────┐             │
│                 │  1000+  │   │Stat Sig │   │GRADUATE│             │
│                 │extractions│   │p < 0.05│   │OR ITER │             │
│                 └─────────┘   └─────────┘   └─────────┘             │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Entscheidungsfluss beim Abschluss

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                         │
│  START: V2 dimension released in beta                                    │
│         │                                                               │
│         ▼                                                               │
│    ┌─────────────┐                                                       │
│    │ Collect for  │                                                       │
│    │ 30 days min │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│           ▼                                                              │
│    ┌─────────────┐     NO      ┌─────────────┐                           │
│    │ Minimum     │────────────▶│ Continue    │                           │
│    │ 1000        │             | collecting  │                           │
│    │ extractions?│             | for 30 more │                           │
│    └──────┬──────┘             | days       │                           │
│           │ YES                └─────────────┘                           │
│           ▼                                                              │
│    ┌─────────────┐                                                       │
│    │ Calculate   │                                                       │
│    │ metrics     │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│           ▼                                                              │
│    ┌─────────────┐                                                       │
│    │ All criteria │                                                       │
│    │ met?        │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│     ┌─────┴─────┐                                                        │
│     │ YES       │ NO                                                       │
│     ▼          ▼                                                          │
│ ┌────────┐ ┌────────┐                                                      │
│ │GRADUATE││ ITERATE│                                                      │
│ │ TO V1  ││ PROMPT │                                                      │
│ └────────┘ └────────┘                                                      │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Abschlusskriterien nach Dimension

### Dimension 1: Big Five (OCEAN)

**Wahrscheinlichkeit des Abschlusses**: HOCH | **Erwarteter Zeitplan**: Monat 3–4

| Kriterium | Schwelle | Gewicht | Status |
|-----------|-----------|---------|--------|
| **Extraktionserfolgsrate** | &gt; 98 % | 10 % | ⬜ |
| **Forschungsvalidierung** | Korrelation r &gt; 0,7 | 25 % | ⬜ |
| **Benutzerpräferenz** | &gt; 60 % bevorzugen V2-Ausgabe | 20 % | ⬜ |
| **Nutzung** | &gt; 1.000 Extraktionen | 15 % | ⬜ |
| **Performance** | &lt; 500 ms Overhead | 10 % | ⬜ |
| **Authentizitätsbewertung** | &gt; 4,0/5,0 | 20 % | ⬜ |
| **GESAMT** | Gewichteter Score &gt; 70 % | 100 % | ⬜ |

**Warum hohe Wahrscheinlichkeit**:
- Starke wissenschaftliche Grundlage (Big Five ist der Goldstandard)
- Klarer Validierungspfad (IPIP-NEO-Korrelation)
- Hohe Benutzernachfrage nach Persönlichkeitstiefe

**Abschluss-Checkliste**:
- [ ] Aus 1.000+ Profilen extrahiert
- [ ] Gegen das IPIP-NEO-Inventar validiert (n &gt; 50)
- [ ] Korrelation r &gt; 0,7 für alle 5 Traits
- [ ] Benutzerpräferenz &gt; 60 % in A/B-Tests
- [ ] Performance-Overhead &lt; 500 ms
- [ ] Dokumentation vollständig
- [ ] Migrationspfad getestet

**Zieldatum für den Abschluss**: 2026-05

---

### Dimension 2: Linguistic Markers

**Wahrscheinlichkeit des Abschlusses**: HOCH | **Erwarteter Zeitplan**: Monat 4–5

| Kriterium | Schwelle | Gewicht | Status |
|-----------|-----------|---------|--------|
| **Genauigkeit vs. LIWC** | &gt; 95 % Genauigkeit | 30 % | ⬜ |
| **Extraktionserfolgsrate** | &gt; 99 % (regelbasiert) | 15 % | ⬜ |
| **Performance** | &lt; 50 ms für 10k Wörter | 20 % | ⬜ |
| **Benutzerfeedback** | Positives Feedback &gt; 70 % | 15 % | ⬜ |
| **Nutzung** | &gt; 500 Extraktionen | 10 % | ⬜ |
| **Dokumentation** | Vollständige Beispiele | 10 % | ⬜ |
| **GESAMT** | Gewichteter Score &gt; 70 % | 100 % | ⬜ |

**Warum hohe Wahrscheinlichkeit**:
- Regelbasiert (keine LLM-Abhängigkeit)
- Schnelle Performance
- Gegen die LIWC-Forschung validiert

**Abschluss-Checkliste**:
- [ ] Gegen LIWC2015 an 100+ Texten getestet
- [ ] Genauigkeit &gt; 95 % bei Pronomenerkennung
- [ ] Genauigkeit &gt; 90 % bei Abschwächungs-/Absolutismuserkennung
- [ ] Performance &lt; 50 ms für 10.000 Wörter
- [ ] Positives Benutzerfeedback &gt; 70 %

**Zieldatum für den Abschluss**: 2026-06

---

### Dimension 3: Communication Style

**Wahrscheinlichkeit des Abschlusses**: MITTEL | **Erwarteter Zeitplan**: Monat 5–6

| Kriterium | Schwelle | Gewicht | Status |
|-----------|-----------|---------|--------|
| **Extraktionserfolgsrate** | &gt; 95 % | 15 % | ⬜ |
| **Benutzerpräferenz** | &gt; 55 % bevorzugen V2 | 25 % | ⬜ |
| **Nutzung** | &gt; 1.000 Extraktionen | 15 % | ⬜ |
| **A/B-Test-Signifikanz** | p &lt; 0,05 | 20 % | ⬜ |
| **Antwortqualität** | &gt; 4,0/5,0 | 15 % | ⬜ |
| **Dokumentation** | Vollständige Beispiele | 10 % | ⬜ |
| **GESAMT** | Gewichteter Score &gt; 70 % | 100 % | ⬜ |

**Warum mittlere Wahrscheinlichkeit**:
- Weniger Forschungsgrundlage als Big Five
- Subjektiver zu extrahieren
- Benutzerpräferenz kann je nach Anwendungsfall variieren

**Zieldatum für den Abschluss**: 2026-07

---

### Dimension 4: Cognitive Patterns

**Wahrscheinlichkeit des Abschlusses**: MITTEL | **Erwarteter Zeitplan**: Monat 6–8

| Kriterium | Schwelle | Gewicht | Status |
|-----------|-----------|---------|--------|
| **Extraktionserfolgsrate** | &gt; 90 % | 15 % | ⬜ |
| **Expertenvalidierung** | &gt; 70 % Übereinstimmung | 30 % | ⬜ |
| **Benutzerpräferenz** | &gt; 55 % bevorzugen V2 | 25 % | ⬜ |
| **Nutzung** | &gt; 500 Extraktionen | 10 % | ⬜ |
| **Dokumentation** | Vollständige Beispiele | 10 % | ⬜ |
| **Fallstudien** | 3+ dokumentierte Beispiele | 10 % | ⬜ |
| **GESAMT** | Gewichteter Score &gt; 70 % | 100 % | ⬜ |

**Warum mittlere/niedrigere Wahrscheinlichkeit**:
- Schwer objektiv zu validieren
- Abstrakter als andere Dimensionen
- Verallgemeinert möglicherweise nicht über Anwendungsfälle hinweg

**Zieldatum für den Abschluss**: 2026-08

---

### Dimension 5: Emotional Patterns

**Wahrscheinlichkeit des Abschlusses**: MITTEL | **Erwarteter Zeitplan**: Monat 7–9

| Kriterium | Schwelle | Gewicht | Status |
|-----------|-----------|---------|--------|
| **Extraktionserfolgsrate** | &gt; 90 % | 15 % | ⬜ |
| **Benutzerpräferenz** | &gt; 55 % bevorzugen V2 | 30 % | ⬜ |
| **Nutzung** | &gt; 500 Extraktionen | 15 % | ⬜ |
| **Antwortqualität** | &gt; 3,8/5,0 | 20 % | ⬜ |
| **Anwendungsfall-Klarheit** | Klare Anwendungen | 10 % | ⬜ |
| **Dokumentation** | Vollständige Beispiele | 10 % | ⬜ |
| **GESAMT** | Gewichteter Score &gt; 70 % | 100 % | ⬜ |

**Zieldatum für den Abschluss**: 2026-09

---

### Dimension 6: Social Dynamics

**Wahrscheinlichkeit des Abschlusses**: NIEDRIG/MITTEL | **Erwarteter Zeitplan**: Monat 8–10

| Kriterium | Schwelle | Gewicht | Status |
|-----------|-----------|---------|--------|
| **Extraktionserfolgsrate** | &gt; 85 % | 15 % | ⬜ |
| **Benutzerpräferenz** | &gt; 50 % bevorzugen V2 | 25 % | ⬜ |
| **Nutzung** | &gt; 300 Extraktionen | 15 % | ⬜ |
| **Expertenvalidierung** | &gt; 60 % Übereinstimmung | 25 % | ⬜ |
| **Anwendungsfall-Klarheit** | Klare Anwendungen | 10 % | ⬜ |
| **Dokumentation** | Vollständige Beispiele | 10 % | ⬜ |
| **GESAMT** | Gewichteter Score &gt; 70 % | 100 % | ⬜ |

**Warum niedrigere Wahrscheinlichkeit**:
- Abstrakteste Dimension
- Schwer zu validieren
- Gilt möglicherweise nicht für alle Anwendungsfälle

**Zieldatum für den Abschluss**: 2026-10

---

## Zeitplan-Zusammenfassung

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      GRADUATION TIMELINE                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  2026-05           2026-06           2026-07           2026-08       │
│  │                  │                  │                  │               │
│  ▼                  ▼                  ▼                  ▼               │
│  ┌────────┐        ┌────────┐        ┌────────┐        ┌────────┐      │
│  │BIG FIVE│────────▶│LINGUISTIC│────────▶│COMM     │────────▶│COGNITIVE│      │
│  │V1.1    │        │MARKERS  │        │STYLE    │        │PATTERNS │      │
│  │         │        │V1.1      │        │V1.1     │        │V1.1     │      │
│  └────────┘        └────────┘        └────────┘        └────────┘      │
│                                                                         │
│  2026-09           2026-10                                            │
│  │                  │                                                  │
│  ▼                  ▼                                                  │
│  ┌────────┐        ┌────────┐                                            │
│  │EMOTIONAL│────────▶│SOCIAL   │                                            │
│  │PATTERNS │        │DYNAMICS │                                            │
│  │V1.1?    │        │V1.1?    │                                            │
│  └────────┘        └────────┘                                            │
│                                                                         │
│  Legend:                                                                  │
│    ───────  Expected graduation                                           │
│    ─ ─ ─ ─  Possible graduation (data dependent)                            │
│    ?        Uncertain (may not graduate)                                    │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Abschlussprozess

### Schritt 1: Datensammlung (mindestens 30 Tage)

- Extraktionserfolgsrate verfolgen
- Nutzungsstatistiken überwachen
- Benutzerfeedback einsammeln
- A/B-Tests durchführen

### Schritt 2: Metrikberechnung (Woche 1 nach der Sammlung)

```typescript
interface GraduationMetrics {
  dimension: string
  collectionPeriod: {
    start: Date
    end: Date
    extractions: number
  }

  performance: {
    successRate: number
    avgDuration: number
    overheadMs: number
  }

  quality: {
    userPreference: number  // % prefer V2
    avgRating: number
    statisticallySignificant: boolean
  }

  validation: {
    researchCorrelation?: number  // For Big Five
    liwcAccuracy?: number        // For Linguistic Markers
    expertAgreement?: number     // For subjective dimensions
  }

  summary: {
    weightedScore: number
    passesThreshold: boolean
    recommendation: 'GRADUATE' | 'ITERATE' | 'EXTEND' | 'DEPRECATE'
  }
}
```

### Schritt 3: Abschluss-Review (zweiwöchentliches Meeting)

**Teilnehmer**:
- Core-Team-Leitung
- Datenanalyst
- Qualitätssicherung
- Dokumentation (falls ein Abschluss ansteht)

**Agenda**:
1. Metriken für jede Dimension reviewen
2. Benutzerfeedback diskutieren
3. Forschungsvalidierung bewerten
4. Abschlussentscheidung treffen
5. Nächste Schritte planen

### Schritt 4: Abschluss ausführen (falls genehmigt)

#### 4.1 Typen aktualisieren

```typescript
// packages/core/src/types-v1.1.ts
export interface PersonalityV1_1 extends Personality {
  // V1 core (unchanged)
  voice: Voice
  patterns: Patterns
  domains: Domain[]
  values: Value[]
  knowledge: Knowledge

  // Graduated V2 features
  big_five?: BigFivePersonality  // Graduated from V2
  linguistic_markers?: LinguisticMarkers  // Graduated from V2
}
```

#### 4.2 Prompts aktualisieren

```typescript
// V1.1 prompt now includes graduated dimensions
export function buildResponsePromptV1_1(
  personality: PersonalityV1_1,
  message: string,
  options: PromptOptions
): string {
  let prompt = buildV1Core(personality, message, options)

  // Add graduated dimensions if present
  if (personality.big_five) {
    prompt += buildBigFivePrompt(personality.big_five)
  }

  if (personality.linguistic_markers) {
    prompt += buildLinguisticMarkersPrompt(personality.linguistic_markers)
  }

  return prompt
}
```

#### 4.3 Migrationsleitfaden

```typescript
// packages/core/src/migration/v1-to-v1.1.ts
export function migrateV1ToV1_1(idiomarkV1: IdiomarkFile): IdiomarkFileV1_1 {
  // If file already has personality_v2, copy graduated fields
  if ('personality_v2' in idiomarkV1 && idiomarkV1.personality_v2) {
    return {
      ...idiomarkV1,
      idiomark: '1.1.0',
      personality: {
        ...idiomarkV1.personality,
        big_five: idiomarkV1.personality_v2.big_five,
        linguistic_markers: idiomarkV1.personality_v2.linguistic_markers
      },
      personality_v2: undefined  // Clean up
    }
  }

  // Otherwise, just update version
  return {
    ...idiomarkV1,
    idiomark: '1.1.0'
  }
}
```

#### 4.4 Release Notes

```markdown
# Idiomark 1.1.0 Release Notes

## Graduated Features

### Big Five (OCEAN) Personality
- Graduated from experimental V2 to stable V1
- Based on Costa & McCrae Five Factor Model
- Validated against IPIP-NEO inventory (r > 0.7)

### Linguistic Markers
- Graduated from experimental V2 to stable V1
- Based on LIWC2015 research
- Pronoun usage, hedging, absolutist language detection

## Migration

Existing Idiomark files work unchanged. To use new features:
- Re-extract with `--include-v1.1` flag
- Or run migration tool on existing V2 files

## API Changes

```typescript
// New V1.1 personality interface
import type { PersonalityV1_1 } from '@idiomark/core'

const personality: PersonalityV1_1 = {
  // V1 fields
  voice: { ... },
  // NEW: Graduated V2 fields
  big_five: { ... },
  linguistic_markers: { ... }
}
```
```

---

## Ergebnisse ohne Abschluss

### ITERATE: Verbessern und erneut testen

**Wann**:
- Die Metriken sind knapp, aber noch nicht ganz da
- Ein klarer Verbesserungspfad ist identifiziert

**Aktion**:
- Extraktions-Prompts verfeinern
- Algorithmen anpassen
- Sammlungszeitraum um 30 Tage verlängern
- Neu bewerten

### EXTEND: Sammlungszeitraum verlängern

**Wann**:
- Zu wenig Daten gesammelt
- Nutzung wächst, aber liegt noch nicht an der Schwelle

**Aktion**:
- Weitere 30 Tage sammeln
- Metriken wöchentlich überwachen
- Am Ende der Verlängerung neu bewerten

### DEPRECATE: Aus V2 entfernen

**Wann**:
- Durchgängig schlechte Metriken
- Geringes Benutzerinteresse
- Bessere Alternativen existieren

**Aktion**:
- In V2 als veraltet markieren
- Aus der Dokumentation entfernen
- Aus der nächsten V2-Version entfernen

---

## Governance

### Abschlusskomitee

**Mitglieder**:
- Technical Lead (Vorsitz)
- Datenanalyst
- Qualitätssicherung
- Benutzeranwalt (optional)

**Befugnisse**:
- Kann einen Abschluss mit ≥ 3/4 Stimmen genehmigen
- Kann einstimmig zusätzliche Daten anfordern
- Der Technical Lead hat Vetorecht

### Beschwerdeverfahren

Wenn eine Dimension nicht abgeschlossen wird:
1. Das Komitee liefert eine schriftliche Begründung
2. Die Community kann mit Daten Einspruch erheben
3. Das Komitee bewertet innerhalb von 2 Wochen neu

---

## Tracking-Dashboard

```typescript
// Public dashboard at https://idiomark.org/v2/progress
interface GraduationDashboard {
  dimensions: Array<{
    name: string
    status: 'BETA' | 'IN_REVIEW' | 'GRADUATED' | 'DEPRECATED'
    metrics: GraduationMetrics
    targetDate: Date
    progress: number  // % to graduation threshold
  }>

  summary: {
    totalGraduated: number
    inBeta: number
    underReview: number
    deprecated: number
  }
}
```

---

## Zusammenfassung

| Dimension | Zielmonat | Wahrscheinlichkeit | Status |
|-----------|--------------|-------------|--------|
| Big Five | 2026-05 | HOCH | Beta |
| Linguistic Markers | 2026-06 | HOCH | Beta |
| Communication Style | 2026-07 | MITTEL | Beta |
| Cognitive Patterns | 2026-08 | MITTEL | Beta |
| Emotional Patterns | 2026-09 | MITTEL | Beta |
| Social Dynamics | 2026-10 | NIEDRIG/MITTEL | Beta |

**Nächster Meilenstein**: Erstes Dimensions-Abschluss-Review im Mai 2026

---

**Dokumentverantwortlicher**: Idiomark Graduation Committee
**Review-Takt**: zweiwöchentlich
**Last Updated**: 2026-02-11
**Next Review**: 2026-03-01
