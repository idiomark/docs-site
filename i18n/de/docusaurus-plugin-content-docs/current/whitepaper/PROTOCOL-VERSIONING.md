---
title: Protocol Versioning Guide
sidebar_label: Versioning Guide
description: Wie Idiomark Protokollversionen und Erweiterungen verwaltet
---

# Protocol Versioning Guide

Dieses Dokument erläutert, wie Idiomark Versionen, Erweiterungen und Dokumentation verwaltet, um Klarheit, Stabilität und Erweiterbarkeit sicherzustellen.

## Übersicht

Idiomark folgt einem **Dual-Track-Versionierungsmodell**, inspiriert von Industriestandards wie IETF-RFCs, Python-PEPs und Ethereum-EIPs:

1. **Kernprotokoll-Versionen** - Die grundlegende Idiomark-Spezifikation (Semantic Versioning)
2. **Idiomark Enhancement Proposals (PEPs)** - Erweiterungen und Varianten des Kernprotokolls

## Kernprotokoll-Versionierung

### Semantic Versioning

Das Kern-Idiomark verwendet [Semantic Versioning 2.0.0](https://semver.org/):

```
MAJOR.MINOR.PATCH
```

- **MAJOR** (v1.0 → v2.0): Breaking Changes an der Kernspezifikation
- **MINOR** (v1.0 → v1.1): Abwärtskompatible Funktionszusätze
- **PATCH** (v1.0.0 → v1.0.1): Abwärtskompatible Bugfixes

### Versionslebenszyklus

Jede Major-/Minor-Version folgt diesem Lebenszyklus:

```
Draft → Review → Stable → Superseded → Deprecated
```

| Status         | Beschreibung                        | Support-Level       |
| -------------- | ---------------------------------- | ------------------- |
| **Draft**      | In aktiver Entwicklung           | Nur experimentell   |
| **Review**     | Funktionskomplett, sucht Feedback | Beta-Testing        |
| **Stable**     | Produktionsreif, empfohlen      | Voller Support        |
| **Superseded** | Ersetzt durch neuere Version          | Nur Wartung    |
| **Deprecated** | Ende der Lebensdauer angekündigt              | Nur Sicherheitsfixes |

### Aktuelle Versionen

| Version  | Status     | Veröffentlicht   | EOL-Datum   |
| -------- | ---------- | ---------- | ---------- |
| **v2.0** | Draft      | TBD        | -          |
| **v1.0** | Stable     | 2025-01-15 | TBD        |
| **v0.0** | Superseded | 2024-06-01 | 2026-06-01 |

## Idiomark Enhancement Proposals (PEPs)

### Was ist ein PEP?

Ein **PEP** ist ein Design-Dokument, das:

- Das Idiomark-Kernprotokoll für bestimmte Anwendungsfälle erweitert
- Die Abwärtskompatibilität mit der Kern-Spec wahrt
- Deklariert, welche Kernprotokoll-Version(en) es erfordert
- Seine eigene unabhängige Version und seinen eigenen Lebenszyklus besitzt

### PEP-Nummerierung

PEPs werden fortlaufend ab 0 nummeriert:

- **PEP-0**: Idiomark-Fun (Viral/Experimentell)
- **PEP-1**: IdiomarkD (Entwicklungs-Erweiterung)
- **PEP-2**: IdiomarkH (Healthcare-Erweiterung) [Draft]
- **PEP-3**: IdiomarkA (Analytics-Erweiterung) [Draft]

### PEP-Struktur

Jeder PEP folgt diesem Template:

```markdown
---
pep: <number>
title: <descriptive title>
status: Draft | Review | Final | Active | Withdrawn | Rejected
type: Standards Track | Informational | Process
created: <YYYY-MM-DD>
requires: Idiomark v<X.Y>+
replaces: <PEP number(s)> (optional)
superseded-by: <PEP number(s)> (optional)
---

# Abstract

Brief (200-word) summary of the proposal.

# Motivation

Why does this extension exist? What problem does it solve?

# Specification

Technical details of the extension.

# Rationale

Design decisions and alternatives considered.

# Backwards Compatibility

How does this interact with the core protocol?

# Reference Implementation

Link to working code demonstrating the extension.

# Security Considerations

Potential security implications.

# Copyright

License information.
```

### PEP-Status-Workflow

```
Draft → Review → Final → Active
  ↓       ↓
Withdrawn  Rejected
```

| Status        | Beschreibung                                          |
| ------------- | ---------------------------------------------------- |
| **Draft**     | In Arbeit, nicht review-reif               |
| **Review**    | Abgeschlossener Vorschlag, der Community-Feedback sucht         |
| **Final**     | Akzeptierte und finalisierte Spezifikation                 |
| **Active**    | Final + aktiv gepflegte Referenzimplementierung |
| **Withdrawn** | Autor hat den Vorschlag zurückgezogen                         |
| **Rejected**  | Community hat den Vorschlag abgelehnt                      |

### PEP-Typen

| Typ                | Zweck                     | Beispiel              |
| ------------------- | --------------------------- | -------------------- |
| **Standards Track** | Neue Funktionen/Erweiterungen     | IdiomarkD, IdiomarkH           |
| **Informational**   | Design-Muster, Leitlinien | Best-Practices-Guide |
| **Process**         | Änderungen an der Idiomark-Governance   | Der PEP-Prozess selbst   |

## Versionskontrollstrategie

### Für das Kernprotokoll

**Repository-Struktur:**

```
docs/whitepaper/
├── v0/                 # Genesis version (historical)
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
├── v1/                 # Current stable version
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
└── v2/                 # Future vision
    ├── index.md
    ├── specification.md
    ├── architecture.md
    └── examples.md
```

**Unveränderlichkeitsregel:**

- Sobald eine Version als **Stable** markiert ist, sind ihre Spezifikationsdateien **unveränderlich**
- Bugfixes landen in Errata-Dokumenten, nicht in der Original-Spec
- Breaking Changes erfordern eine neue Major-Version

### Für PEPs

**Repository-Struktur:**

```
docs/whitepaper/peps/
├── pep-0000.md         # PEP-0: Idiomark-Fun
├── pep-0001.md         # PEP-1: IdiomarkD
├── pep-0002.md         # PEP-2: IdiomarkH (Draft)
├── pep-0003.md         # PEP-3: IdiomarkA (Draft)
└── template.md         # PEP template for new proposals
```

**Versionierung:**

- Jeder PEP hat seine eigene Version (z. B. IdiomarkD v1.2)
- PEPs deklarieren Kompatibilität mit Kernprotokoll-Versionen
- Beispiel: `requires: Idiomark v1.0+` bedeutet „funktioniert mit v1.0 und später"

## Dokumentationsnavigation

### Docusaurus-Menüstruktur

```
📜 Idiomark Whitepaper
├── 📘 Core Protocol
│   ├── v0.0 (Genesis)
│   ├── v1.0 (Current) ⭐
│   └── v2.0 (Vision)
│
└── 🧩 Extensions (PEPs)
    ├── PEP-0: Idiomark-Fun (Viral)
    ├── PEP-1: IdiomarkD (Development)
    ├── PEP-2: IdiomarkH (Healthcare) [Draft]
    └── PEP-3: IdiomarkA (Analytics) [Draft]
```

### URL-Struktur

```
/docs/whitepaper/v1/                    # Core protocol v1.0
/docs/whitepaper/v2/                    # Core protocol v2.0
/docs/whitepaper/peps/pep-0000          # PEP-0: Idiomark-Fun
/docs/whitepaper/peps/pep-0001          # PEP-1: IdiomarkD
```

## Wie man eine neue Erweiterung vorschlägt {#how-to-propose-a-new-extension}

### 1. Bestehende PEPs prüfen

Bevor du einen neuen PEP erstellst, sieh dir bestehende Vorschläge an, um Duplikate zu vermeiden.

### 2. Deinen PEP entwerfen

Verwende das [PEP-Template](./peps/template.md), um deinen Vorschlag zu strukturieren.

### 3. Zur Review einreichen

Eröffne einen Pull Request mit deinem PEP-Entwurf in `docs/whitepaper/peps/`.

### 4. Community-Feedback

Setze dich mit Feedback auseinander und iteriere an deinem Vorschlag.

### 5. Finale Genehmigung

Sobald Konsens erreicht ist, wechselt der PEP in den Status **Final**.

## Beispiele aus der Praxis

### Ethereums Ansatz

- **Yellow Paper**: Kernprotokoll-Spezifikation
- **EIPs**: Erweiterungen und Verbesserungen
  - EIP-20: Token Standard
  - EIP-721: NFT Standard
  - EIP-1559: Fee Market

### Pythons Ansatz

- **Language Specification**: Kern-Python
- **PEPs**: Enhancement Proposals
  - PEP-8: Style Guide
  - PEP-484: Type Hints
  - PEP-3156: Async/Await

### HTTP-/IETF-Ansatz

- **Kern-RFCs**: HTTP/1.1 (RFC 2616), HTTP/2 (RFC 7540)
- **Erweiterungs-RFCs**: WebSockets (RFC 6455), CORS (RFC 6454)

## Vorteile dieses Modells

✅ **Ein kanonisches Whitepaper** - Keine Verwirrung darüber, „welches Idiomark-Whitepaper"
✅ **Klarer Erweiterungsmechanismus** - PEPs für Varianten und Anwendungsfälle
✅ **Professionelle Versionskontrolle** - Semantic Versioning für Stabilität
✅ **Skalierbarkeit** - Neue Erweiterungen lassen sich leicht hinzufügen, ohne die Kern-Docs zu überladen
✅ **Industrie-Ausrichtung** - Folgt bewährten Mustern großer Protokolle

## FAQ

### F: Ist IdiomarkD ein separates Protokoll?

**A:** Nein. IdiomarkD ist eine **Erweiterung** des Idiomark-Kernprotokolls (PEP-1). Sie fügt entwicklungsspezifische Funktionen hinzu und bleibt dabei vollständig kompatibel mit Idiomark v1.0.

### F: Kann ich Idiomark v1.0 und IdiomarkD zusammen verwenden?

**A:** Ja! IdiomarkD erfordert Idiomark v1.0+ und erweitert es. Du kannst Kern-Idiomark-Funktionen gemeinsam mit IdiomarkD-Funktionen nutzen.

### F: Was passiert, wenn Idiomark v2.0 veröffentlicht wird?

**A:** Idiomark v1.0 wechselt in den Status **Superseded**, bleibt aber unterstützt. Erweiterungen (PEPs) deklarieren ihre v2.0-Kompatibilität, sobald sie aktualisiert werden.

### F: Woher weiß ich, welche Version ich verwenden soll?

**A:** Verwende die neueste **Stable**-Version des Kernprotokolls (derzeit v1.0). Für Erweiterungen wähle PEPs, die zu deinem Anwendungsfall passen.

### F: Kann ich meinen eigenen PEP erstellen?

**A:** Unbedingt! Folge dem [PEP-Vorschlagsprozess](#how-to-propose-a-new-extension), um deine Erweiterung zur Community-Review einzureichen.

## Zugehörige Dokumentation

- [Kernprotokoll-Spezifikation](./v1/specification.md)
- [PEP-Template](./peps/template.md)
- [Contributing Guide](../contributing.md)
- [Roadmap](../roadmap.md)

---

**Zuletzt aktualisiert:** 2026-02-14  
**Status:** Living Document  
**Maintainer:** Idiomark Core Team
