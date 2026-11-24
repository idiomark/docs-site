# Idiomark – Product Requirements Document

**Version**: 1.0.0
**Status**: Entwurf
**Zuletzt aktualisiert**: 2026-02-11
**Product Owner**: Idiomark Team

---

## Zusammenfassung

**Idiomark** ist ein offenes Protokoll zum Extrahieren, Strukturieren und Standardisieren menschlicher Persönlichkeit und Kommunikationsstil für KI-Anwendungen. Es positioniert sich als der „fehlende Standard" für die Post-Inference-Persönlichkeitsschicht — eine Marktlücke, die sich auftut, während KI-Inference zur Ware wird.

### Vision

> Das De-facto-Standard für Persönlichkeitsrepräsentation in KI-Anwendungen werden — damit KI-Systeme mit authentischer, personalisierter Stimme kommunizieren statt mit generischen Konzernantworten.

### Marktchance

```
Current State:                          With Idiomark:
User → AI Model → Generic Response       User → AI Model → Idiomark Layer → "You-like" Response
```

**Kernerkenntnis**: KI-Inference wird rasant zur Ware (OpenRouter usw.). Die **Post-Inference-Persönlichkeitsschicht** ist ein offener Markt ohne etablierten Standard.

---

## Inhaltsverzeichnis

1. [Problemstellung](#problem-statement)
2. [Produktübersicht](#product-overview)
3. [Zielgruppe](#target-audience)
4. [Produktanforderungen](#product-requirements)
5. [Technische Architektur](#technical-architecture)
6. [Go-to-Market-Strategie](#go-to-market-strategy)
7. [Geschäftsmodell](#business-model)
8. [Erfolgsmetriken](#success-metrics)
9. [Roadmap](#roadmap)
10. [Risiken & Gegenmaßnahmen](#risks--mitigations)

---

## Problemstellung {#problem-statement}

### Aktuelle Marktschmerzpunkte

| Schmerzpunkt | Beschreibung | Auswirkung |
|------------|-------------|--------|
| **Generische KI-Antworten** | Alle KI-Assistenten klingen gleich — korporativ, neutral, persönlichkeitsfrei | Schlechte Nutzererfahrung, fehlende Personalisierung |
| **Kein Persönlichkeitsstandard** | Jede App baut eigene Persönlichkeitssysteme | Fragmentierter Markt, keine Interoperabilität |
| **Schwere Integration** | Persönlichkeit in KI zu bringen erfordert umfangreiches Prompt-Engineering | Hohe Entwicklungskosten |
| **Keine Portabilität** | Persönlichkeiten können nicht zwischen Anwendungen/Modellen wechseln | Vendor-Lock-in |
| **Datenschutzbedenken** | Nutzerdaten verstreut über Plattformen ohne Kontrolle | Sicherheits- und Compliancerisiken |

### Vorgeschlagene Lösung

**Idiomark** — ein offener Standard, der:
1. Persönlichkeit aus bestehenden digitalen Fußabdrücken **extrahiert** (Twitter, GitHub, Reddit usw.)
2. Persönlichkeit in ein portables `.idiomark`-Dateiformat **standardisiert**
3. Sich per einfacher Prompt-Injection in jedes KI-Modell **integriert**
4. Die Privatsphäre der Nutzer **schützt** — mit Local-First-Extraktion und optionaler verschlüsselter Speicherung

---

## Produktübersicht {#product-overview}

### Kernwertversprechen

**„Deine Persönlichkeit, portabel. KI, die klingt wie du."**

### Produktpositionierung

| Dimension | Positionierung |
|-----------|-------------|
| **Kategorie** | KI-Infrastruktur / Entwicklerwerkzeug |
| **Primäre Analogie** | „OAuth für Persönlichkeit" / „RSS für Persönlichkeitsfeeds" |
| **Open-Source-Strategie** | Red-Hat-+-Docker-Spielbuch — offenes Protokoll, proprietäre Infrastruktur |
| **Wettbewerbsvorteil** | Netzeffekte durch Standard-Adoption |

### Kernunterscheidungsmerkmale

| Feature | Idiomark | Wettbewerber |
|---------|-----|-------------|
| Offenes Protokoll | ✅ | ❌ |
| Multi-Plattform-Extraktion | ✅ | Begrenzt |
| Modellagnostisch | ✅ | Vendorspezifisch |
| Portables Format | ✅ | ❌ |
| Privacy-first | ✅ | Uneinheitlich |
| Community-Adapter | ✅ | ❌ |

---

## Zielgruppe {#target-audience}

### Primäre Segmente

#### 1. Individuelle Entwickler (40 %)
- **Persona**: Indie-Hacker, Solo-Gründer, KI-Enthusiasten
- **Bedürfnisse**: Einfache Integration, kostenlose/günstige Tools
- **Anwendungsfälle**: Persönliche KI-Assistenten, Nebenprojekte, Experimente

#### 2. KMU (35 %)
- **Persona**: Startups, kleine Tech-Unternehmen, Marketingagenturen
- **Bedürfnisse**: Konsistente Markenstimme, KI für Kundensupport
- **Anwendungsfälle**: Markenpersönlichkeits-Extraktion, Kundenservice-Bots, Content-Generierung

#### 3. Enterprise (20 %)
- **Persona**: Große Unternehmen, Agenturen, Plattformen
- **Bedürfnisse**: Compliance, Sicherheit, Skalierbarkeit, White-Label-Optionen
- **Anwendungsfälle**: Enterprise-Wissensbasen, Markenmonitoring, Customer Experience

#### 4. Adapter-Beitragende (5 %)
- **Persona**: Open-Source-Entwickler, Bounty-Jäger
- **Bedürfnisse**: Klare Dokumentation, faire Vergütung
- **Anwendungsfälle**: Plattform-Adapter bauen, zum Protokoll beitragen

### Nutzer-Personas

#### Persona 1: „Alex, der Indie-Entwickler"
- Alter: 28
- Rolle: Solo-Gründer, baut KI-Apps
- Ziele: Schnell Persönlichkeit in Apps ergänzen, minimaler Setup-Aufwand
- Schmerzpunkte: Begrenzte Ressourcen, braucht schnelle Erfolge
- Idiomark-Lösung: CLI-Tool + kostenloser Tarif

#### Persona 2: „Sarah, die Marketing-Leads"
- Alter: 34
- Rolle: Marketing bei einem mittelgroßen SaaS-Unternehmen
- Ziele: Konsistente Markenstimme über alle KI-Kontaktpunkte sicherstellen
- Schmerzpunkte: Mehrere KI-Tools mit inkonsistenten Ergebnissen
- Idiomark-Lösung: Markenpersönlichkeits-Extraktion + Web-Dashboard

#### Persona 3: „Jordan, der Plattform-Ingenieur"
- Alter: 41
- Rolle: Engineering-Manager im Enterprise
- Ziele: Persönlichkeit in bestehende KI-Infrastruktur integrieren
- Schmerzpunkte: Sicherheit, Compliance, Skalierung
- Idiomark-Lösung: Self-Hosted-Option + Enterprise-SLA

---

## Produktanforderungen {#product-requirements}

### Funktionale Anforderungen

#### FR1: Persönlichkeits-Extraktion
| ID | Anforderung | Priorität | Status |
|----|-------------|----------|--------|
| FR1.1 | Extraktion von Twitter (Tweets, Antworten) | P0 | Geplant |
| FR1.2 | Extraktion von GitHub (Issues, PRs, Kommentare) | P0 | Geplant |
| FR1.3 | Extraktion von Reddit (Beiträge, Kommentare) | P0 | Geplant |
| FR1.4 | OAuth-Authentifizierung für alle Plattformen | P0 | Geplant |
| FR1.5 | Konfigurierbare Stichprobengröße (500–10.000+ Wörter) | P1 | Geplant |
| FR1.6 | Inkrementelle Extraktion (bestehendes Idiomark aktualisieren) | P2 | Geplant |
| FR1.7 | Unterstützung für manuelle Eingabe/Upload | P2 | Roadmap |

#### FR2: Persönlichkeitsanalyse
| ID | Anforderung | Priorität | Status |
|----|-------------|----------|--------|
| FR2.1 | Voice-Analyse (Tone, Formality, Humor, Sarcasm) | P0 | Geplant |
| FR2.2 | Musterextraktion (Satzlänge, Emoji-Verwendung) | P0 | Geplant |
| FR2.3 | Domänen-Expertise-Erkennung | P0 | Geplant |
| FR2.4 | Wert-/Überzeugungs-Inferenz | P1 | Geplant |
| FR2.5 | Wissensbasis-Extraktion (Entitäten, Themen) | P1 | Geplant |
| FR2.6 | Konfidenz-Scoring für alle Metriken | P1 | Geplant |

#### FR3: Dateiformat & Speicherung
| ID | Anforderung | Priorität | Status |
|----|-------------|----------|--------|
| FR3.1 | JSON-basiertes .idiomark-Dateiformat | P0 | Spezifikation fertig |
| FR3.2 | Versionierung und Abwärtskompatibilität | P0 | Spezifikation fertig |
| FR3.3 | Digitale Signatur für Integrität | P1 | Geplant |
| FR3.4 | Verschlüsselungsunterstützung für sensible Profile | P1 | Roadmap |
| FR3.5 | Validierungs-Tooling | P1 | Geplant |

#### FR4: Inference-Integration
| ID | Anforderung | Priorität | Status |
|----|-------------|----------|--------|
| FR4.1 | CLI-Tool für lokale Inference | P0 | Geplant |
| FR4.2 | SDKs (JavaScript, Python) | P0 | Geplant |
| FR4.3 | System-Prompt-Generierung | P0 | Spezifikation fertig |
| FR4.4 | Modellagnostische Kompatibilität | P0 | Spezifikation fertig |
| FR4.5 | Metriken zur Antwortqualität | P2 | Roadmap |
| FR4.6 | Streaming-Inference-Unterstützung | P2 | Roadmap |

#### FR5: Developer Experience
| ID | Anforderung | Priorität | Status |
|----|-------------|----------|--------|
| FR5.1 | CLI mit extract/validate/serve-Befehlen | P0 | Geplant |
| FR5.2 | Web-Dashboard (No-Code-Extraktion) | P1 | In Arbeit |
| FR5.3 | Adapter-Framework für Beitragende | P0 | Spezifikation fertig |
| FR5.4 | Umfassende Dokumentation | P0 | In Arbeit |
| FR5.5 | Beispielprofile und Anwendungsfälle | P1 | Geplant |

### Nicht-funktionale Anforderungen

#### NFR1: Performance
| Anforderung | Ziel | Messung |
|-------------|--------|-------------|
| Extraktionszeit | < 5 Min für 1.000 Beiträge | Zeit bis zur .idiomark-Datei |
| Analysezeit | < 30 Sek pro Profil | NLP-Verarbeitungszeit |
| Dateigröße | < 100 KB typisch | Komprimiertes JSON |
| API-Latenz | < 500ms p95 | Inference-Endpunkt |

#### NFR2: Sicherheit & Datenschutz
| Anforderung | Spezifikation |
|-------------|---------------|
| Nutzereinwilligung | Explizites Opt-in für Extraktion |
| Datenminimierung | Nur notwendige Daten erfassen |
| Keine Rohdatenspeicherung | Rohdaten der Plattform nicht dauerhaft speichern |
| Recht auf Löschung | Nutzerinnen und Nutzer können Idiomark-Dateien löschen |
| OAuth-Scopes | Minimal erforderliche Berechtigungen |
| Verschlüsselung | Optional für gespeicherte Profile |
| Compliance | GDPR-, CCPA-kompatibel |

#### NFR3: Kompatibilität
| Anforderung | Spezifikation |
|-------------|---------------|
| Node.js | >= 18.0.0 |
| Paketmanager | pnpm >= 9.0.0 |
| Browser | Moderne Browser (Chrome, Firefox, Safari, Edge) |
| KI-Modelle | GPT-4, Claude, Llama, Mistral (getestet) |

#### NFR4: Zuverlässigkeit
| Anforderung | Ziel |
|-------------|--------|
| Verfügbarkeit (gehostete Dienste) | 99,5 % |
| Datenverlust | 0 % |
| Wiederherstellungszeit | < 1 Stunde |

---

## Technische Architektur {#technical-architecture}

### Systemkomponenten

```
┌─────────────────────────────────────────────────────────────┐
│                    Idiomark ECOSYSTEM                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │   Idiomark-CLI    │    │   Idiomark-API    │    │   Idiomark-REG    │  │
│  │   (Extract)  │───▶│   (Inference)│───▶│  (Registry)  │  │
│  │    Free      │    │     Paid     │    │    Freemium  │  │
│  └──────────────┘    └──────────────┘    └──────────────┘  │
│         ↓                    ↓                    ↓         │
│                                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              OPEN SOURCE PROTOCOL                   │   │
│  │     (Spec + Reference Implementation)               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Paketstruktur (Monorepo)

```
idiomark/
├── packages/
│   ├── core/          # Extraction, analysis, validation logic
│   ├── cli/           # Command-line interface
│   ├── sdk/           # Developer SDKs (JS, Python)
│   ├── adapters/      # Platform adapters (Twitter, GitHub, etc.)
│   ├── inference/     # Inference integration layer
│   └── web/           # Web dashboard (Next.js)
├── docs/              # Protocol specification
├── examples/          # Example .idiomark files
└── scripts/           # Build and deployment scripts
```

### Datenfluss

```mermaid
sequenceDiagram
    participant User
    participant CLI as Idiomark CLI
    participant Adapter as Platform Adapter
    participant Analyzer as Personality Analyzer
    participant Output as .Idiomark File

    User->>CLI: idiomark extract --twitter
    CLI->>Adapter: OAuth authentication
    Adapter-->>CLI: Access token
    CLI->>Adapter: Fetch content (N posts)
    Adapter-->>CLI: Raw data (JSON)
    CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer->>Analyzer: Pattern extraction
    Analyzer->>Analyzer: Domain detection
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

---

## Go-to-Market-Strategie {#go-to-market-strategy}

### Phase 1: Fundament (Monate 1–3)

**Ziel**: Das Protokoll als glaubwürdigen Standard etablieren

| Taktik | Beschreibung | Verantwortlich | Metrik |
|--------|-------------|--------|--------|
| Dokumentation | Vollständige Spezifikation, Guides, Beispiele | Tech | 10+ Doku-Seiten |
| CLI v1 | Basis-Extraktion (Twitter, GitHub) | Eng | Funktionierende CLI |
| Adapter-Bounties | Bounty-Programm starten | Com | 5 Adapter |
| Community-Aufbau | GitHub, Twitter, Bluesky | Growth | 500 Mitglieder |

### Phase 2: Ökosystem (Monate 4–9)

**Ziel**: Adoption über Developer Experience vorantreiben

| Taktik | Beschreibung | Verantwortlich | Metrik |
|--------|-------------|--------|--------|
| Web-Dashboard | No-Code-Persönlichkeits-Extraktion | Product | 1.000 Nutzer |
| Idiomark Registry | Persönlichkeiten teilen und entdecken | Product | 500 Profile |
| SDK-Launch | JavaScript- und Python-SDKs | Eng | 100 npm-Installationen/Woche |
| Integrationsvorlagen | Fertig einsetzbare Beispiele | DevRel | 10 Vorlagen |
| Content-Marketing | Blogbeiträge, Tutorials, Videos | Growth | 20K Aufrufe |

### Phase 3: Wachstum (Monate 10–18)

**Ziel**: Auf Mainstream-Adoption skalieren

| Taktik | Beschreibung | Verantwortlich | Metrik |
|--------|-------------|--------|--------|
| Enterprise-Features | White-Label, SSO, Analytics | Product | 10 Enterprise-Kunden |
| Inference-API | Gemanagte Persönlichkeits-Inference | Eng | 10K Anfragen/Tag |
| Partnerschaften | Integration mit KI-Plattformen | BizDev | 5 Partnerschaften |
| Markenpersönlichkeit | Fokus auf Enterprise-Anwendungsfälle | Marketing | 100 Fallstudien |

### Kanalstrategie

| Kanal | Typ | Investition | Erwarteter ROI |
|---------|------|------------|--------------|
| GitHub (organisch) | Open Source | Hoch (Zeit) | Hoch (Glaubwürdigkeit) |
| Dev-Communities | Reddit, HN, Bluesky | Mittel | Mittel (Early Adopters) |
| Content-Marketing | Blog, YouTube, X | Mittel | Hoch (Bekanntheit) |
| Developer Relations | Konferenzen, Workshops | Mittel | Hoch (Adoption) |
| Bezahlte Werbung | Google, Dev-Seiten | Niedrig | Niedrig (Nische) |
| Partnerschaften | KI-Plattformen | Niedrig | Hoch (Distribution) |

---

## Geschäftsmodell {#business-model}

### Umsatzströme

#### 1. Managed Services (primär – 60 %)
**Idiomark Cloud** – gehostete Persönlichkeits-Extraktion und Inference

| Tarif | Features | Preis | Zielgruppe |
|------|----------|-------|--------|
| Free | Nur CLI, lokale Extraktion | 0 $ | Individuelle Entwickler |
| Pro | Web-Dashboard, 100 Extraktionen/Monat | 29 $/Monat | KMU, Profis |
| Business | 1.000 Extraktionen/Monat, API-Zugriff | 299 $/Monat | Startups, Agenturen |
| Enterprise | Unbegrenzt, White-Label, SSO | Auf Anfrage | Große Unternehmen |

#### 2. Idiomark Registry (sekundär – 25 %)
**Persönlichkeits-Marktplatz** – Persönlichkeiten teilen, entdecken und lizenzieren

| Modell | Beschreibung | Umsatz |
|-------|-------------|---------|
| Kostenloses Hosting | Öffentliche Persönlichkeiten | 0 $ |
| Privates Hosting | Verschlüsselter Persönlichkeitsspeicher | 5 $/Monat |
| Lizenzierung | Markenpersönlichkeits-Marktplatz | 20 % Gebühr |

#### 3. Inference-API (tertiär – 10 %)
**Personality-as-a-Service** – Persönlichkeiten auf jedes KI-Modell anwenden

| Preis | Beschreibung |
|---------|-------------|
| 0,001 $/Anfrage | Abrechnung pro Inference |
| Volumenrabatte | Enterprise-Tarife |

#### 4. Enterprise-Services (quaternär – 5 %)
**Professionelle Dienstleistungen** – individuelle Implementierungen

| Service | Preis |
|----------|-------|
| Individuelle Adapter-Entwicklung | 5.000 $+ |
| On-Premise-Deployment | 25.000 $+ |
| Schulung und Support | 200 $/Stunde |

### Unit Economics

| Metrik | Ziel |
|--------|--------|
| CAC (Pro-Tarif) | 50 $ |
| LTV (Pro-Tarif) | 350 $ |
| Amortisationszeit | < 2 Monate |
| Bruttomarge | 80 %+ |

### Preisphilosophie

1. **Freemium-Trichter** – kostenlose CLI → bezahltes Dashboard/API
2. **Offenes Protokoll** – kein Vendor-Lock-in, keine Wechselkosten
3. **Wertbasierte Preisgestaltung** – für Komfort berechnen, nicht für das Protokoll
4. **Wettbewerbsfähig gegenüber Eigenbau** – günstiger als Inhouse-Entwicklung

---

## Erfolgsmetriken {#success-metrics}

### North-Star-Metrik

**„Monatlich aktive Idiomark-Extraktionen"** – misst die aktive Nutzung des Protokolls

### Produktmetriken

| Metrik | Monat 3 | Monat 6 | Monat 12 | Monat 18 |
|--------|---------|---------|----------|----------|
| MAU (Extraktionen) | 100 | 1.000 | 10.000 | 50.000 |
| GitHub Stars | 500 | 2.000 | 5.000 | 10.000 |
| NPM wöchentliche Downloads | 50 | 500 | 5.000 | 25.000 |
| Plattform-Adapter | 5 | 10 | 20 | 50 |
| Bezahlende Nutzer | 0 | 50 | 500 | 5.000 |
| MRR | 0 $ | 1.500 $ | 15.000 $ | 150.000 $ |

### Qualitätsmetriken

| Metrik | Ziel |
|--------|--------|
| Persönlichkeitsgenauigkeit (Human Eval) | > 80 % |
| Übereinstimmung der Antwortqualität | > 75 % |
| API-Verfügbarkeit | > 99,5 % |
| Zeit bis zur Bugfix | < 48 Stunden |
| Dokumentationsabdeckung | > 90 % |

### Community-Metriken

| Metrik | Ziel |
|--------|--------|
| GitHub Stars | 500 (M3), 2.000 (M6), 5.000 (M12) |
| Aktive Beitragende | 10 (M6), 25 (M12), 50 (M18) |
| Adapter-PRs/Monat | 5 (M6), 10 (M12), 20 (M18) |

---

## Roadmap {#roadmap}

### Phase 1: Fundament (Monate 1–3) – ✅ In Arbeit

**Lieferergebnisse**:
- [x] Protokollspezifikation v1.0
- [ ] CLI-Tool (extract, validate, serve)
- [ ] Kernadapter (Twitter, GitHub, Reddit)
- [ ] Basis-Weboberfläche
- [ ] Adapter-Bounty-Programm
- [ ] Erste Dokumentation

**Erfolgskriterien**: Funktionierende CLI mit 3 Plattform-Adaptern

### Phase 2: Ökosystem (Monate 4–9)

**Lieferergebnisse**:
- [ ] Web-Dashboard (No-Code-Extraktion)
- [ ] Idiomark Registry (Persönlichkeiten teilen)
- [ ] JavaScript SDK v1.0
- [ ] Python SDK v1.0
- [ ] Inference-API (managed service)
- [ ] 10+ Plattform-Adapter
- [ ] Integrationsvorlagen

**Erfolgskriterien**: 1.000 aktive Nutzer, 500 Persönlichkeiten in der Registry

### Phase 3: Enterprise (Monate 10–18)

**Lieferergebnisse**:
- [ ] Markenpersönlichkeits-Features
- [ ] White-Label-Deployments
- [ ] Analytics-Dashboard
- [ ] Team-/Persona-Management
- [ ] Enterprise-SSO
- [ ] On-Premise-Option
- [ ] SLAs und Support

**Erfolgskriterien**: 10 Enterprise-Kunden, 150K $ MRR

### Phase 4: Standardisierung (Monat 19+)

**Lieferergebnisse**:
- [ ] RFC-Prozess für Protokolländerungen
- [ ] Governance-Modell
- [ ] Zertifizierungsprogramm
- [ ] Industrie-Partnerschaften
- [ ] Integration akademischer Forschung

**Erfolgskriterien**: Anerkannter Industriestandard

---

## Risiken & Gegenmaßnahmen {#risks--mitigations}

### Technische Risiken

| Risiko | Auswirkung | Wahrscheinlichkeit | Gegenmaßnahme |
|------|--------|-------------|-----------|
| Geringe Extraktionsgenauigkeit | Hoch | Mittel | Kontinuierliche ML-Verbesserung, Human Eval |
| Plattform-API-Änderungen | Mittel | Hoch | Adapter-Abstraktion, Community-Pflege |
| Skalierungsherausforderungen | Mittel | Mittel | Serverless-Architektur, Rate Limiting |
| Modellkompatibilität | Niedrig | Niedrig | Modellagnostisches Design |

### Marktrisiken

| Risiko | Auswirkung | Wahrscheinlichkeit | Gegenmaßnahme |
|------|--------|-------------|-----------|
| Konkurrierender Standard | Hoch | Mittel | First Mover, Open Source, Community |
| KI-Anbieter ergänzen native Persönlichkeit | Hoch | Niedrig | Partnerschaft, Integration, Mehrwert |
| Geringe Developer-Adoption | Hoch | Mittel | Ausgezeichnete DX, Bounties, Content |
| Datenschutz-Gegenschlag | Mittel | Niedrig | Privacy-first-Design, Transparenz |

### Geschäftsrisiken

| Risiko | Auswirkung | Wahrscheinlichkeit | Gegenmaßnahme |
|------|--------|-------------|-----------|
| Monetarisierungshürden | Mittel | Mittel | Freemium, Enterprise-Fokus |
| Hohe Infrastrukturkosten | Mittel | Niedrig | Serverless, Edge Compute, Caching |
| Talentgewinnung | Mittel | Mittel | Remote-first, wettbewerbsfähige Bezahlung |
| Regulatorische Änderungen | Niedrig | Niedrig | Compliance by Design, rechtliche Prüfung |

### Umsetzungsrisiken

| Risiko | Auswirkung | Wahrscheinlichkeit | Gegenmaßnahme |
|------|--------|-------------|-----------|
| Scope Creep | Mittel | Hoch | Strikte Roadmap, phasenweise Auslieferung |
| Burnout | Hoch | Mittel | Nachhaltiges Tempo, Einstellungen |
| Community-Management | Mittel | Mittel | Verhaltenskodex, Moderatorinnen und Moderatoren |
| Sicherheitsschwachstellen | Hoch | Niedrig | Sicherheitsaudits, Bug-Bounties |

---

## Anhang

### A. Wettbewerbsanalyse

| Wettbewerber | Stärken | Schwächen | Idiomark-Unterscheidungsmerkmal |
|------------|-----------|------------|-------------------|
| Individuelles Prompt-Engineering | Volle Kontrolle | Hoher Aufwand, keine Portabilität | Standardformat |
| Character.AI | Großartige UX | Geschlossene Plattform, Consumer-fokussiert | Developer-first, offen |
| Siloa | Fine-Tuning-Ansatz | Teuer, modellspezifisch | Modellagnostisch |
| (Kein direkter Wettbewerber für offenes Protokoll) | – | – | First-Mover-Vorteil |

### B. Kernannahmen

1. KI-Inference wird sich weiter zur Ware entwickeln
2. Die Nachfrage nach personalisierter KI wird wachsen
3. Entwickler bevorzugen offene Standards gegenüber Vendor-Lock-in
4. Plattform-APIs bleiben zugänglich
5. Datenschutzbedenken nehmen mit der Zeit zu

### C. Offene Fragen

1. **Rechtlich**: Ist Persönlichkeitsdata urheberrechtlich schützbar?
2. **Technisch**: Wie geht man mit sich entwickelnden Persönlichkeiten um?
3. **Markt**: Was ist die optimale Freemium-Konversion?
4. **Community**: Wie wird das Protokoll langfristig geregelt?

### D. Definition of Done

Ein Feature ist „fertig", wenn:
- [ ] Der Code peer-reviewt und gemerged wurde
- [ ] Tests >80 % Abdeckung haben
- [ ] Die Dokumentation vollständig ist
- [ ] Beispiele bereitgestellt wurden
- [ ] Das Security-Review bestanden wurde
- [ ] Performance-Benchmarks erfüllt sind

---

## Dokumentenkontrolle

| Version | Datum | Autor | Änderungen |
|---------|------|--------|---------|
| 1.0.0 | 2026-02-11 | Idiomark Team | Initiales PRD |

**Nächste Überprüfung**: 2026-03-11 (monatlicher Review-Rhythmus)

---

*Dieses PRD ist ein lebendes Dokument. Es wird sich weiterentwickeln, je mehr wir von Nutzerinnen und Nutzern, vom Markt und von unserer eigenen Umsetzung lernen.*
