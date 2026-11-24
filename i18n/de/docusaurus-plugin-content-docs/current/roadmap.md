# Idiomark Roadmap

**Version**: 1.1.0 | **Zuletzt aktualisiert**: 2026-02-12

---

## Vision

Idiomark möchte der universelle Standard für die Darstellung von KI-Persönlichkeit werden – das „OAuth für Persönlichkeit", das es KI-Systemen ermöglicht, auf authentische und personalisierte Weise zu kommunizieren. Unser Ziel ist es, dass sich jede KI-Interaktion wie ein Gespräch mit einem echten Menschen anfühlt – nicht wie ein generischer Unternehmensassistent.

**Langfristiges Ziel**: Idiomark wird zum De-facto-Standard für Persönlichkeitsinjektion auf allen KI-Plattformen, Modell-Anbietern und in allen Anwendungen.

---

## Version 1.0 - Fundament ✅ (Abgeschlossen)

**Status**: Veröffentlicht | **Veröffentlichung**: 2026-02

### Abgeschlossen

- [x] Protokollspezifikation (docs/spec.md)
- [x] Zentrale Extraktions-Engine
- [x] Idiomark-Dateiformat v1.0
- [x] **60 Plattform-Adapter** in 10 Kategorien:
  - **Soziale Medien** (12): Twitter, Reddit, Mastodon, Bluesky, Pinterest, Instagram, TikTok, Threads, Tumblr, Snapchat, Facebook, Ask.fm
  - **Entwicklung** (7): GitHub, GitLab, Bitbucket, Codeberg, DEV.to, Codewars, LeetCode
  - **Foren** (6): Stack Exchange, Hacker News, Discourse, phpBB, XenForo, Quora
  - **Chat & Messaging** (5): Discord, Telegram, Slack, WhatsApp, Signal
  - **Content-Plattformen** (12): YouTube, Flickr, Medium, Twitch, Vimeo, SoundCloud, Spotify, WordPress, Substack, Goodreads, Letterboxd, TripAdvisor
  - **Beruflich** (3): LinkedIn, Behance, Yelp
  - **Gaming** (7): Minecraft, Roblox, VRChat, Fortnite, Steam, Xbox, Epic Games
  - **E-Mail** (2): Gmail, Outlook
  - **Gesundheit & Fitness** (4): Strava, Oura Ring, Whoop, Fitbit
  - **Produktivität** (1): Notion
- [x] CLI-Tool mit Befehlen:
  - [x] `idiomark extract` - Persönlichkeit von Plattformen extrahieren
  - [x] `idiomark validate` - Idiomark-Dateien validieren
  - [x] `idiomark serve` - Lokaler Inferenz-Server
  - [x] `idiomark info` - Idiomark-Dateiinformationen anzeigen
  - [x] `idiomark chat` - Interaktiver Persönlichkeits-Chat
  - [x] `idiomark apply` - Persönlichkeit auf Prompts anwenden
- [x] Entwickler-SDK (TypeScript)
- [x] Weboberfläche mit Demo-Ergebnisseite
- [x] Prompt-Templates für Persönlichkeitsinferenz
- [x] Mehrsprachige Dokumentations-Website (8 Sprachen)
- [x] Adapter-Registry mit OAuth/Bot/API-Key-Unterstützung
- [x] V2-Persönlichkeitsformat mit erweiterten Merkmalen

### In Bearbeitung

- [ ] Abschluss des OAuth-Authentifizierungsflusses (einige Adapter)
- [ ] Verbesserte NLP-Analyse-Pipeline
- [ ] Umfassende Testsuite
- [ ] Browser-Erweiterung
- [ ] Mobile SDKs (iOS/Android)

### Bekannte Einschränkungen

- Manuelle Authentifizierungseinrichtung für die meisten Plattformen erforderlich
- OAuth-Fluss benötigt UI/UX-Feinschliff
- Noch kein gehosteter Dienst verfügbar
- Erweiterte Persönlichkeitsanalyse (Sentiment/Kontext) in Entwicklung

---

## Version 1.1 - Plattformexpansion (Aktuell)

**Status**: Beta | **Zielveröffentlichung**: 2026-05

### Plattformexpansion (größtenteils abgeschlossen ✅)

Mit bereits 60 implementierten Adaptern wurde unser Plattform-Abdeckungsziel bei weitem übertroffen. Verbleibende Arbeiten:

- [ ] Generischer RSS/Atom-Feed-Adapter
- [ ] Weitere Nischenplattformen (Community-Anfragen)
- [ ] Adapter-Template-Generator für schnelles Hinzufügen von Plattformen

### OAuth & Authentifizierung

- [ ] Vollständige OAuth-2.0-Flussimplementierung mit UI
- [ ] Sichere Token-Speicherung und -Erneuerung (verschlüsselter lokaler Speicher)
- [ ] Multi-User-Sitzungsverwaltung
- [ ] Behandlung von Widerrufen
- [ ] OAuth-Callback-Server für die lokale Entwicklung

### Entwicklererfahrung

- [ ] Python-SDK (Alpha)
- [ ] Go-SDK (geplant)
- [ ] Rust-SDK (Community-Interesse)
- [ ] Interaktiver Web-Playground
- [ ] Adapter-Entwicklungs-CLI (`idiomark adapter:create`)

### Hosting-Infrastruktur

- [ ] Cloud-Bereitstellung (Vercel/AWS)
- [ ] Verwalteter Extraktionsdienst-API
- [ ] Rate Limiting und Quotenverwaltung
- [ ] Basis-Analytics-Dashboard
- [ ] Selbst gehostete Docker-Bereitstellungsoption

---

## Version 1.2 - Intelligenzschicht (3-6 Monate)

**Zielveröffentlichung**: 2026-08

### KI-Modell-Partnerschaften

- [ ] OpenRouter-Integration
- [ ] Anthropic Claude API
- [ ] OpenAI GPT-4/GPT-5
- [ ] Open-Source-Modellunterstützung (Llama, Mistral)
- [ ] Benutzerdefinierte Fine-Tuning-Endpunkte

### Erweiterte Analyse

- [ ] Zeitliche Verfolgung der Persönlichkeitsentwicklung
- [ ] Kontextbewusste Tonerkennung
- [ ] Mehrsprachige Unterstützung
- [ ] Sarkasmus- und Ironieerkennung
- [ ] Klassifikation des Humorstils
- [ ] Extraktion der Wertehierarchie

### Qualitätsmetriken

- [ ] Bewertung der Persönlichkeitsübereinstimmung
- [ ] Bewertung der Antwortqualität
- [ ] A/B-Test-Framework
- [ ] Sammlung von Nutzerfeedback

### Mobile & Browser

- [ ] iOS-App (Persönlichkeitsvorschau)
- [ ] Android-App
- [ ] Browser-Erweiterung (Chrome, Firefox)
- [ ] Persönlichkeitsinjektion mit einem Klick

---

## Version 2.0 - Ökosystem (6-12 Monate)

**Zielveröffentlichung**: 2026-11 - 2027-02

### Enterprise-Funktionen

- [ ] Marken-Persönlichkeitsextraktion
- [ ] Team- und Organisations-Personas
- [ ] White-Label-Bereitstellungsoptionen
- [ ] SLA und Priority-Support
- [ ] Benutzerdefiniertes Modell-Fine-Tuning
- [ ] On-Premise-Bereitstellung

### Idiomark-Registry

- [ ] Öffentliche Persönlichkeits-Registry (im GitHub-Stil)
- [ ] Verifizierte Persönlichkeitsprofile
- [ ] Community-Persönlichkeits-Templates
- [ ] Fork und Remix von Persönlichkeiten
- [ ] Versionshistorie und Diffs

### Analytics-Plattform

- [ ] Dashboard zur Persönlichkeitsentwicklung
- [ ] Analyse des Publikumssentiments
- [ ] Metriken zur Content-Performance
- [ ] A/B-Testergebnisse
- [ ] Export und Reporting

### Marketplace

- [ ] Persönlichkeits-Templates
- [ ] Benutzerdefinierte Domänen-Extraktoren
- [ ] Premium-Analyse-Plugins
- [ ] Beratungsleistungen
- [ ] Umsatzbeteiligung für Creator

### Erweiterte Funktionen

- [ ] Persönlichkeitsupdates in Echtzeit
- [ ] Plattformübergreifende Persönlichkeitsfusion
- [ ] Datenschutzfreundliche Extraktion
- [ ] Verschlüsselte Idiomark-Dateien
- [ ] Integration dezentraler Identität

---

## Version 3.0 - Standardisierung (12+ Monate)

**Zielveröffentlichung**: 2027+

### Protokollstandardisierung

- [ ] RFC-Veröffentlichung
- [ ] W3C-Arbeitsgruppenvorschlag
- [ ] ISO/IEC-Standardeinreichung
- [ ] Herstellerübergreifende Kompatibilität

### Ökosystem-Integration

- [ ] Unterstützung der wichtigsten KI-Modellanbieter
- [ ] Integration mit beliebten KI-Plattformen
- [ ] Zertifizierungen von Drittanbieter-Tools
- [ ] Entwickler-Zertifizierungsprogramm

### Forschungsinitiativen

- [ ] Akademische Forschungspartnerschaften
- [ ] Validierung durch Persönlichkeitspsychologie
- [ ] Längsschnittstudien
- [ ] Richtlinien für ethische KI

---

## Community & Governance

### So tragen Sie bei

Wir begrüßen Beiträge in den folgenden Bereichen:

1. **Plattform-Adapter** - Unterstützung für neue Plattformen hinzufügen
2. **Sprach-SDKs** - SDKs in Ihrer bevorzugten Sprache erstellen
3. **Analyseverbesserungen** - Persönlichkeitsextraktion verbessern
4. **Dokumentation** - Leitfäden und Beispiele verbessern
5. **Fehlerberichte** - Helfen Sie uns, Probleme zu finden und zu beheben

Detaillierte Richtlinien finden Sie in [contributing.md](./contributing.md).

### Governance-Modell

**Aktuelle Phase**: Wohlwollende Diktatur

Mit der Reife des Projekts planen wir die Umstellung auf:

1. **Technisches Komitee** - Kern-Maintainer mit Stimmrecht
2. **Arbeitsgruppen** - Fokussierte Teams (Adapter, SDKs, Docs)
3. **RFC-Prozess** - Community-getriebene Spezifikationsänderungen
4. **Stiftung** - Gemeinnützige Aufsicht (langfristig)

### Entscheidungsfindung

- **Spezifikationsänderungen**: Erfordern RFC + TC-Freigabe
- **Implementierungsänderungen**: Maintainer-PR-Review
- **Fehlerbehebungen**: Jeder genehmigte Contributor
- **Dokumentation**: Community-Bearbeitung via PR

### Community-Plattformen

- **GitHub**: [github.com/idiomark](https://github.com/idiomark)
- **Discord**: [demnächst]
- **Blog**: [blog.idiomark.org](https://blog.idiomark.org)

---

## Meilenstein-Zusammenfassung

| Meilenstein | Status | Kernlieferungen |
|-----------|--------|------------------|
| **v1.0** | ✅ Abgeschlossen (Feb. 2026) | Fundament, CLI, 60 Plattform-Adapter, mehrsprachige Docs |
| **v1.1** | 🚧 In Bearbeitung (Mai 2026) | OAuth UI, Python SDK, Hosting, Playground |
| **v1.2** | 📋 Geplant (Aug. 2026) | KI-Partnerschaften, mobile Apps, erweiterte Analyse |
| **v2.0** | 📋 Geplant (Nov. 2026) | Enterprise, Registry, Analytics, Marketplace |
| **v3.0** | 📋 Geplant (2027+) | Standardisierung, Ökosystem, Forschung |

---

## Erfolgsmetriken

Wir verfolgen die folgenden Metriken, um den Fortschritt zu messen:

| Metrik | Aktuell (v1.0) | v1.1-Ziel | v2.0-Ziel |
|--------|----------------|-------------|-------------|
| Plattform-Adapter | 60 | 65 | 75+ |
| Sprach-SDKs | 1 (TypeScript) | 3 | 8+ |
| Monatlich aktive Nutzer | - | 100 | 10.000+ |
| Registrierte Persönlichkeiten | - | - | 100.000+ |
| Modell-Integrationen | OpenRouter | 4+ | Alle großen |
| Dokumentationssprachen | 8 | 10 | 15+ |

---

## Risiken & Herausforderungen

### Technisch

- **Plattform-API-Änderungen**: Laufende Wartung erforderlich, da Plattformen ihre APIs aktualisieren
- **Rate Limiting**: Extraktionsgeschwindigkeit durch Plattformkontingente begrenzt
- **Datenschutzbedenken**: Umgang mit Nutzerdaten muss transparent und sicher sein

### Business

- **Adoptionsbarrieren**: Kritische Masse an Nutzern und Plattformen erforderlich
- **Wettbewerb**: Große Tech-Unternehmen könnten proprietäre Lösungen bauen
- **Monetarisierung**: Offenes Protokoll mit nachhaltigem Geschäft in Einklang bringen

### Regulatorisch

- **Datenschutz**: GDPR-, CCPA-Compliance-Anforderungen
- **KI-Regulierung**: Entstehende KI-Governance-Frameworks
- **Plattformbedingungen**: OAuth- und API-Nutzungsbeschränkungen

---

## Machen Sie mit

Bereit, bei der Zukunft der KI-Persönlichkeit mitzuhelpfen?

1. **Repo mit Stern versehen** - Zeigen Sie Ihre Unterstützung
2. **Discord beitreten** - Vernetzen Sie sich mit der Community
3. **Adapter bauen** - Fügen Sie Ihre Lieblingsplattform hinzu
4. **Idiomark teilen** - Helfen Sie uns, uns zu verbessern
5. **Weitererzählen** - Sagen Sie es Ihren Freunden

---

**Mit Leidenschaft von der Idiomark-Community erstellt**

*Zuletzt aktualisiert: 2026-02-12*
