# Idiomark V2 Dokumentationsindex

**Version**: 1.0.0 | **Last Updated**: 2026-02-11

---

## Überblick

Dieses Verzeichnis enthält umfassende Dokumentation für die experimentellen Features von Idiomark V2. V2 führt psycholinguistikbasierte Persönlichkeitsdimensionen ein, die parallel zum stabilen V1 laufen.

**Schnelllinks**:

- [Schnellstart-Leitfaden](../v2-usage.md) – Benutzerorientierter V2-Leitfaden
- [Strategieüberblick](./v2-strategy.md) – Meta-artige Entwicklungsphilosophie

---

## Kern-V2-Dokumentation

### Für Benutzer

| Dokument                       | Beschreibung              | Zielgruppe              |
| ----------------------------- | ---------------------- | --------------------- |
| [V2_USAGE.md](../v2-usage.md) | Wie man V2-Features nutzt | Endbenutzer, Entwickler |
| FAQ                           | Häufige V2-Fragen       | Alle Benutzer         |

### Für Entwickler

| Dokument                             | Beschreibung             | Zielgruppe                   |
| ------------------------------------ | ----------------------- | -------------------------- |
| [V2_MIGRATION.md](./V2_MIGRATION.md) | API/SDK-Migrationsleitfaden | Entwickler, die Idiomark integrieren |
| [API.md](./api.md)                   | Vollständige API-Referenz  | API-Nutzer                  |

---

## Engineering-Dokumentation

### Strategische Dokumente

| Dokument                               | Beschreibung                                | Status      |
| -------------------------------------- | ------------------------------------------ | ----------- |
| [V2_STRATEGY.md](./v2-strategy.md)     | Meta-artige Parallel-Entwicklungsphilosophie | ✅ Fertig |
| [V2_ROADMAP.md](./V2_ROADMAP.md)       | Umsetzungs-Zeitplan und Meilensteine       | ✅ Fertig |
| [V2_GRADUATION.md](./V2_GRADUATION.md) | Kriterien für den Übergang V2→V1              | ✅ Fertig |

### Implementierungsdokumente

| Dokument                                       | Beschreibung                             | Status      |
| ---------------------------------------------- | --------------------------------------- | ----------- |
| [V2_RESEARCH_MAP.md](./V2_RESEARCH_MAP.md)     | Forschungsgrundlagen für jede Dimension | ✅ Fertig |
| [V2_TESTING.md](./V2_TESTING.md)               | Test- und Validierungsstrategie         | ✅ Fertig |
| [V2_PERFORMANCE.md](./V2_PERFORMANCE.md)       | Performance-Budgets und Benchmarks      | ✅ Fertig |
| [V2_ERROR_HANDLING.md](./V2_ERROR_HANDLING.md) | Fehlerszenarien und Fallbacks           | ✅ Fertig |

---

## V2-Persönlichkeitsdimensionen

| Dimension               | Forschungsgrundlage                    | Status | Ziel-Abschluss |
| ----------------------- | -------------------------------------- | ------ | ----------------- |
| **Big Five (OCEAN)**    | Costa & McCrae (1992)                  | Beta   | 2026-05           |
| **Linguistic Markers**  | LIWC (Pennebaker 2015)                 | Beta   | 2026-06           |
| **Communication Style** | Norton (1983), Forschung zum Fragestellen | Beta   | 2026-07           |
| **Cognitive Patterns**  | Literatur zu kognitiven Stilen         | Beta   | 2026-08           |
| **Emotional Patterns**  | Forschung zu emotionaler Intelligenz   | Beta   | 2026-09           |
| **Social Dynamics**     | Forschung zur Sozialpsychologie        | Beta   | 2026-10           |

---

## Beziehungen der Dokumente

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         V2 DOCUMENTATION MAP                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ STRATEGY LAYER                                                    │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │V2_STRATEGY   │───▶│V2_ROADMAP   │───▶│V2_GRADUATION│      │   │
│  │  │              │    │              │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                              │                                         │
│                              ▼                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ IMPLEMENTATION LAYER                                              │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │RESEARCH_MAP  │───▶│TESTING       │───▶│PERFORMANCE   │      │   │
│  │  │              │    │              │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  │                                                                  │   │
│  │  ┌──────────────────────────────────────────────────────┐           │   │
│  │  │ERROR_HANDLING                                      │           │   │
│  │  └──────────────────────────────────────────────────────┘           │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                              │                                         │
│                              ▼                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ USAGE LAYER                                                      │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │V2_USAGE      │    │V2_MIGRATION │    │API Reference │      │   │
│  │  │(Users)       │    │(Developers)  │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Kurzreferenz

### Einstieg in V2

**Für Benutzer**:

1. [V2_USAGE.md](../v2-usage.md) lesen
2. Das Flag `--experimental` in der CLI ausprobieren
3. [V2_STRATEGY.md](./v2-strategy.md) für die Philosophie ansehen

**Für Entwickler**:

1. [V2_MIGRATION.md](./V2_MIGRATION.md) lesen
2. [API.md](./api.md) als Referenz prüfen
3. [V2_ERROR_HANDLING.md](./V2_ERROR_HANDLING.md) für Best Practices ansehen

**Für Beitragende**:

1. Mit [V2_STRATEGY.md](./v2-strategy.md) beginnen
2. [V2_ROADMAP.md](./V2_ROADMAP.md) für den Zeitplan ansehen
3. [V2_TESTING.md](./V2_TESTING.md) für die Validierung prüfen

---

## Dokumentationsstatus

| Dokument             | Zuletzt aktualisiert | Review-Status |
| -------------------- | ------------ | ------------- |
| V2_STRATEGY.md       | 2026-02-11   | ✅ Genehmigt   |
| V2_ROADMAP.md        | 2026-02-11   | ✅ Genehmigt   |
| V2_RESEARCH_MAP.md   | 2026-02-11   | ✅ Genehmigt   |
| V2_TESTING.md        | 2026-02-11   | ✅ Genehmigt   |
| V2_PERFORMANCE.md    | 2026-02-11   | ✅ Genehmigt   |
| V2_MIGRATION.md      | 2026-02-11   | ✅ Genehmigt   |
| V2_GRADUATION.md     | 2026-02-11   | ✅ Genehmigt   |
| V2_ERROR_HANDLING.md | 2026-02-11   | ✅ Genehmigt   |
| V2_INDEX.md          | 2026-02-11   | ✅ Genehmigt   |

---

## An der V2-Dokumentation mitwirken

Beim Aktualisieren der V2-Dokumentation:

1. **Dokumente synchron halten** – Bei Implementierungsänderungen alle zugehörigen Dokumente aktualisieren
2. **Versionskontrolle** – Versionsnummer und Datum in jedem Dokument ergänzen
3. **Querverweise** – Zwischen verwandten Dokumenten verlinken
4. **Beispiele** – Codebeispiele für alle API-Änderungen aufnehmen
5. **Review-Zyklus** – Dokumente werden während der V2-Entwicklung zweiwöchentlich reviewed

---

## Kontakt

- **Dokumentations-Issues**: [GitHub Issues](https://github.com/idiomark/issues)
- **Dokumentations-PRs**: [GitHub PRs](https://github.com/idiomark/pulls)
- **Fragen**: [Discord](https://discord.gg/idiomark)

---

**Index-Maintainer**: Idiomark Documentation Team
**Last Updated**: 2026-02-11
**Next Review**: 2026-03-11
