# Idiomark: Competitive Landscape Research
## Analyse digitaler Identität & Gaming-Plattformen - Februar 2026

**Forschungszweck:** Identifikation der Wettbewerbslandschaft, technischer Ansätze und strategischen Positionierung für Idiomark als universelle digitale Identitätsschicht

---

## Executive Summary

| Kategorie | Zentrale Erkenntnis | Chance für Idiomark |
|-----------|--------------|---------------------|
| **Gaming-Identität** | Fragmentiert über 5 große abgeschottete Gärten | **HOCH** - Vereinheitlichte Achievement-/Profil-Schicht |
| **Identitätsverifikation** | Regulatorisch getrieben (Alters-KYC), plattformspezifisch | **HOCH** - Privatsphäre-wahrende ZK-Proofs |
| **Plattformübergreifende Standards** | RCS, eIDAS im Entstehen, aber nicht identitätsfokussiert | **MITTEL** - Idiomark als „JSON für Identität" |
| **Bestehende Lösungen** | PlayTracker, Raptr, TrueKey - fragmentierte Funktionen | **MITTEL** - Überlegene UX mit Plattform-Partnerschaften |

**DIE LÜCKE:** Keine aktuelle Lösung löst das Problem der „universellen portablen Identität" über Gaming-, Social-, Berufs- UND Kreativ-Kontexte hinweg gleichzeitig.

---

## Teil 1: Gaming-Plattform-Identitätssysteme

### 1.1 Ist-Zustand - „Walled Gardens"-Analyse

| Plattform | Nutzer (geschätzt) | API-Zugang | Export-Fähigkeit | Plattformübergreifend | Identitätsportabilität |
|-----------|----------------|-------------|-------------------|----------------------|
| **Steam** | 450 Mio.+ | ✅ Open API | ❌ Kein offizieller Export | ❌ | ❌ |
| **Xbox** | 100 Mio.+ | ✅ Xbox Live API | ❌ Achievements synchronisieren nicht | ❌ | ❌ |
| **PlayStation** | 50 Mio.+ | ⚠️ Inoffizielle APIs | ❌ Trophäen isoliert | ❌ | ❌ |
| **Nintendo** | 50 Mio.+ (Switch) | ⚠️ Keine öffentliche API | ❌ Nur Friend Codes | ❌ | ❌ |
| **Epic Games** | 80 Mio.+ | ✅ Epic Games API | ✅ Achievements synchronisieren | ❌ | ❌ |
| **Fortnite** | 400 Mio.+ | Via Epic | ✅ Vereinheitlichtes Profil | ✅ | ✅ |

**Zentrale Erkenntnisse:**
- **Epic Games ist am progressivsten** - Bietet plattformübergreifende Achievements, vereinheitlichte Profile, Konto-Verknüpfung über Fortnite, Rocket League, Fall Guys hinweg
- **Steam/Xbox/PSN haben KEINEN Anreiz** zur Interoperabilität - jede Plattform will Lock-in
- **Nintendo ist am geschlossensten** - Switch-Friend-Codes sind manuell, keine API, keine plattformübergreifende Absicht
- **Achievement-Fragmentierung ist der Schmerzpunkt** - Ein 100+-Stunden-Spiel, dessen Achievements nicht übertragen werden

### 1.2 Regulatorischer Druck (2026)

**Anforderungen zur Altersverifikation:**
- **UK**: Xbox implementiert Altersverifikation (Compliance mit dem Online Safety Act)
- **USA**: PlayStation wird voraussichtlich bis 2026 eine ID-Verifikation verlangen
- **EU**: eIDAS-2.0-Digital-Identity-Wallet-Integration ab Mai 2026 verpflichtend

**Auswirkung auf Idiomark:** Regulatorische Compliance wird zum Feature, nicht zum Bug.
- Idiomark kann **„Age-Verified Identity"** mit privatsphäre-wahrenden ZK-Proofs anbieten
- Plattformintegrationen müssen regionale Compliance unterstützen
- Gelegenheit zur Partnerschaft mit Altersverifikationsdiensten (Yoti, Veriff, Onfido)

### 1.3 Analyse der Verifikationsmethoden

| Methode | Privatsphäre | Verifizierbarkeit | Plattform-Support | Implementierungskomplexität |
|---------|-----------|----------------|---------------------|
| **Plattform-OAuth** | Niedrig | Hoch | Mittel | OAuth + API-Aufruf zur Verifikation |
| **API-Key-Verifikation** | Mittel | Hoch | Niedrig | Key speichern, signierte Anfrage stellen |
| **Kryptografischer Beweis** | Hoch | Hoch | Hoch | ZK-SNARKs, verifiable credentials |
| **Social Recovery** | Mittel | Mittel | Mittel | Vertrauenskontakte bürgen für Identität |
| **Biometrie** | Niedrig | Hoch | Sehr hoch | Hardware-Integration, Datenschutzbedenken |
| **Statistische Analyse** | Hoch | Niedrig | Niedrig | ML-basierte Anomalieerkennung |

**Empfehlung für Idiomark:** Mehrere Methoden unterstützen; Nutzer wählen die Abwägung Privatsphäre vs. Bequemlichkeit selbst

### 1.4 Bestehende plattformübergreifende Lösungen (Wettbewerber)

**PlayTracker (playtracker.net)**
```
Features: Cross-platform game tracking, unified profile
Platforms: 50+ including Steam, Xbox, PS, Nintendo, Epic
Limitations: No identity verification, basic achievements only
Strength: Comprehensive platform coverage
Weakness: No verification layer, not a "standard"
Revenue Model: Freemium + advertising
```

**Raptr (exophase.com)**
```
Features: Cross-platform achievement tracking, statistics
Platforms: Steam, Xbox, PlayStation, Nintendo, Epic, Stadia, Riot
Strengths: Detailed stats, historical tracking
Weakness: Read-only (no write capability), complex UI
```

**TrueKey (McAfee)**
```
Features: Password manager, secure storage, digital wallet
Platforms: Chrome extension, mobile apps, desktop apps
Strengths: Encrypted storage, brand recognition
Weakness: Not an identity layer, no personality/social portability
```

**Idiomark-Wettbewerbsvorteile:**
- ✅ Eingebaute Identitätsverifikation
- ✅ Gaming-native Achievement-Datenstrukturen
- ✅ Persönlichkeitsschicht für KI-Generierung (einzigartig)
- ✅ Browser-Erweiterung + Mobile + API
- ✅ Plattformspezifische Prompt-Optimierung

### 1.5 Die „Epic Games"-Fallstudie - Versteckter Champion

**Warum Epic der Keil sein könnte:**

```
┌─────────────────────────────────────────────────────────────────┐
│                  FORTNITE DATA FLOW                          │
│                                                                      │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐     │
│  │ Epic Account │  │ Console A │  │ Console B │     │
│  │ (400M users)  │  │ (PS5)     │  │ (Xbox)        │     │
│  └────────────────┘  └────────────────┘  └────────────────┘     │
│                                                                      │
│         │ All Unified via Epic Account                            │
│         │                                                           │
│   Single Identity:                                              │
│   - Username (portable)                                        │
│   - Friends list (portable)                                    │
│   - Achievements (portable)                                    │
│   - Stats (portable)                                          │
│   - In-game purchases (portable)                                 │
│         │                                                           │
│   ┌──────────────────────────────────────────────────────────────┐     │
│   │              CROSS-PLATFORM IDENTITY LAYER             │     │
│   │                                                           │
│   │  If Idiomark exists here:                                   │     │
│   │  - Gaming identity claims automatically populated                  │     │
│   │  - Achievements from all platforms unified                    │     │
│   │  - Personality-based matchmaking recommendations                 │     │
│   │  - Verified identity (no doxxing, real proof)                │     │
│   │                                                           │
│   └──────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
```

**Warum dies für Idiomark zählt:**
- Epics 400 Mio. Nutzer haben bereits eine vereinheitlichte Identität
- Fortnites plattformübergreifendes Spielen ist der Beweis der Nachfrage
- Rocket League und Fall Guys teilen dasselbe Kontosystem
- **Idiomark könnte sich als primärer Gaming-Identity-Provider in Epic integrieren**
- Kein Wettbewerber hat diese Keil-Position

---

## Teil 2: Identitätsverifikations-Infrastruktur

### 2.1 Entstehende Standards (2026)

**eIDAS 2.0 (European Digital Identity Wallet)**
- **Verpflichtend**: Alle EU-Mitgliedstaaten müssen bis 2026 die EU Digital Identity Wallet anbieten
- **Fähigkeit**: Identitäts-Credentials speichern und teilen (wie digitale Ausweise)
- **Relevanz**: Idiomarks Identity-Claims könnten als verifiable credentials gespeichert werden
- **Integrationsgelegenheit**: eIDAS-kompatible Wallet für EU-Nutzer bauen

**OpenID for Verifiable Credentials**
- **Februar 2026**: OpenID Foundation startet Conformance-Testing
- **Standard**: Interoperable digitale Identitäts-Credentials
- **Anwendungsfall**: Altersverifikation, Identitätsnachweis, Konto-Portabilität
- **Idiomark-Anwendung**: Jeder Identity-Claim wird zu einer verifiable credential

**Decentralized Identifiers (DIDs)**
- **W3C-Standard**: Dezentrale Identifikatoren werden produktionsreif
- **Privatsphäre-wahrend**: Zero-Knowledge-Proofs ohne Preisgabe der zugrunde liegenden Daten
- **Anwendungsfall**: Anonyme Verifikation, die der Nutzer selektiv offenlegen kann

**mDocs (Mobile Driving License)**
- **Standardisierung**: Globaler Standard für mobile Führerscheine
- **Relevanz**: Gaming-Altersverifikation, ID-Verifikation
- **Idiomark-Anwendung**: Gaming-Lizenz/ID als verifiable credential speichern

### 2.2 Technische Architektur für Verifikation

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    Idiomark IDENTITY VERIFICATION SERVICE              │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────────────┐      │
│  │  VERIFICATION ENGINE                                        │      │
│  │  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ Platform    │  │ Third-Party   │  │ Cryptographic │  │      │
│  │  │ Verification│  │ Attestation    │  │ ZK Proofs    │  │      │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                          │      │
│  ┌──────────────────────────────────────────────────────────────┐      │
│  │              VERIFICATION METHODS                            │      │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │      │
│  │  │ OAuth +       │  │ API Key         │  │ Social        │  │      │
│  │  │ API Call      │  │ Signed Request   │  │ Recovery      │  │      │
│  │  └─────────────────┘  └─────────────────┘  └──────────────┘  │      │
│  │                                                          │      │
│  Supported Platforms:                                          │      │
│  ┌──────────────────────────────────────────────────────────────┐      │
│  │  STEAM │ XBOX │ PLAYSTATION │ EPIC │ NINTENDO │       │      │
│  │ ✅       │ ✅   │ ⚠️           │ ✅    │  🚧    │      │
│  │ OAuth   │ OAuth │ Unofficial     │ OAuth  │ Manual    │       │      │
│  └──────────────────────────────────────────────────────────────┘      │      │
│                                                                 │
│  User Chooses Verification Method Per-Platform                   │
└─────────────────────────────────────────────────────────────────────────┘
```

**Verifikationshierarchie:**
1. **Kryptografisch** (höchstes Vertrauen) - Plattform-signierte Attestations
2. **OAuth + Plattform-API** (hohes Vertrauen) - Direkte API-Verifikation
3. **Social Recovery** (mittleres Vertrauen) - Bürgschaften von vertrauenswürdigen Kontakten
4. **Statistisch** (niedriges Vertrauen) - ML-basierte Betrugserkennung

---

## Teil 3: Standard- und Protokollchancen

### 3.1 Wo Idiomark in die Standards-Landschaft passt

| Standard | Fokus | Idiomark-Passung | Gelegenheit |
|-----------|---------|-----------|------------|
| **eIDAS 2.0** | EU Digital Identity Wallet | ✅ Claims als verifiable credentials speichern |
| **OpenID** | Verifiable Credentials | ✅ Standard-Identity-Claim-Format |
| **W3C DID** | Dezentrale Identifikatoren | ✅ DID als Identitäts-URI des Nutzers |
| **mDocs** | Mobile Identität | ✅ Gaming-Alters-/ID-Verifikation |
| **RCS** | Rich Communication | ❌ Nicht direkt relevant |
| **ActivityPub** | Fediverse | ⚠️ Zukunft - dezentraler Social Graph |
| **OAuth 2.0** | Autorisierung | ✅ Bereits für Plattform-Auth in Nutzung |

**Strategische Positionierung:**
- **„Persönlichkeit als Identität"** - Idiomark als Identitätsprotokoll rahmen, nicht nur als KI-Prompts
- **„Verifizierte Identität"** - Jeder Claim hat eine kryptografische Beweisoption
- **„Portable Credentials"** - Export als standardmäßige VC (Verifiable Credential)
- **„Privacy-First"** - Nutzer kontrolliert, welche Daten geteilt werden

### 3.2 Protokoll-Erweiterungsstrategie

**Aktuelle Idiomark-Schema-Erweiterung:**
```json
{
  "idiomark": "2.0.0",

  // Existing
  "personality": { ... },
  "personality_v2": { ... },

  // NEW: Identity Layer
  "identity": {
    "claims": [
      {
        "type": "gaming",
        "platform": "steam",
        "identifier": "765611980123456",
        "verified": false,
        "proof": null,
        "confidence": 0.95,
        "source": "user_provided"
      },
      {
        "type": "gaming",
        "platform": "xbox",
        "identifier": "NeonRider42",
        "verified": true,
        "proof": {
          "method": "oauth_xbox_live",
          "signature": "base64...",
          "timestamp": "2026-02-11T12:00:00Z"
        },
        "confidence": 1.0,
        "source": "platform_verified"
      }
    ],

    // Verification metadata
    "verification_methods": {
      "steam": ["oauth", "api_key"],
      "xbox": ["oauth"],
      "playstation": ["api_key", "third_party"],
      "nintendo": ["manual", "friend_code"],
      "epic": ["oauth"]
    },

    // Privacy controls
    "privacy": {
      "share_with": ["public", "friends", "team"],
      "selective_disclosure": {
        "gaming_achievements": true,
        "gaming_friends": true,
        "social_posts": true,
        "professional_history": true
      }
    }
  }
}
```

---

## Teil 4: Strategische Empfehlungen

### 4.1 Go-to-Market-Prioritäten

**Phase 1: Gaming-Keil (Monate 1-6)**
1. **Epic-Games-Integration** (höchste Priorität)
   - OAuth-Partnerschaft für vereinheitlichte Gaming-Identität
   - Achievement-Sync als Identitätsnachweis
   - Plattformübergreifendes Freundeslisten-Management
   - 400 Mio. bestehende Nutzer für das Onboarding

2. **Steam-Adapter** (hohe Priorität)
   - Weitestgenutzte PC-Gaming-Plattform
   - Offizielle API-Dokumentation verfügbar
   - Badge: „Steam Verified"

3. **Xbox-Live-Integration** (mittlere Priorität)
   - Anforderungen an Altersverifikation nehmen 2026 zu
   - Offizielle APIs verfügbar
   - Gamertag als portabler Identifikator

4. **PlayStation-Community** (mittlere Priorität)
   - Bestehende Community-APIs nutzen (psn-api, psnawp)
   - Trophy-Sync auch ohne offiziellen Support
   - Community-getriebenes Trophy-Tracking

**Phase 2: Identitätsverifikationsschicht (Monate 4-9)**
1. **ZK-Proof-System** (F&E)
   - zk-SNARKs für privatsphäre-wahrende Verifikation implementieren
   - Unterstützung von Bulletproofs, Groth16, PLONK
   - Forschung: Welches Protokoll passt am besten zur Gaming-Identität?

2. **OAuth-Verifikationsdienst**
   - Plattform-Authentifizierungsserver
   - Token-Management und -Erneuerung
   - Ausstellung verifizierter Credentials

3. **Social-Recovery-Netzwerk**
   - Vertrauensnetzwerk verifizierter Nutzer
   - Bürgschaftssystem für Identity-Claims
   - Sybil-Resistenz durch den Social Graph

**Phase 3: Standards-Compliance (Monate 10-12)**
1. **eIDAS-Integration**
   - Unterstützung der EU Digital Identity Wallet
   - Altersverifikation als verifiable credential speichern
   - Compliance mit der EU-Mandatsvorgabe 2026

2. **OpenID Foundation**
   - OpenID Connect für Authentifizierung implementieren
   - Interoperabler Identity-Provider-Support

---

### 4.2 Statement zur Wettbewerbspositionierung

**Idiomark ist NICHT:**
- ❌ Nur eine weitere KI-Persönlichkeits-Prompt-Bibliothek
- ❌ Ein einfaches Adapter-Framework
- ❌ Ein Entwickler-Tool zur Profilgenerierung

**Idiomark IST:**
- ✅ Der fehlende Standard für portable digitale Identität
- ✅ Vereinheitlichte Gaming-Identität über alle Plattformen
- ✅ Privatsphäre-wahrende Verifikation mit ZK-Proofs
- ✅ KI-Persönlichkeitsinjektion mit verifizierbaren Identity-Claims
- ✅ Plattformübergreifende Achievement- und Freundes-Synchronisation
- ✅ Browser-Erweiterung + Mobile-SDK + Cloud-Sync + API

**Unique Value Proposition:**
> "Your complete digital identity - personality, achievements, social connections, and verification - in one portable file that works everywhere you play, create, and communicate."

---

## Teil 5: Implementierungsrisiken

### 5.1 Technische Risiken

| Risiko | Wahrscheinlichkeit | Auswirkung | Gegenmaßnahme |
|-------|--------------|--------|--------------|
| **Plattform-API-Änderungen** | HOCH | Nutzer verlieren Verifikation | Multi-Adapter-Fallback-Strategie |
| **ZK-Proof-Schwachstellen** | MITTEL | Identitäts-Fälschung | Audits durch erfahrene Kryptografen |
| **Social-Recovery-Exploits** | MITTEL | Gefälschte Bürgschaften | Gestaffelter Rollout, Rate Limiting |
| **OAuth-Token-Diebstahl** | NIEDRIG | Identity-Claim | Kurzlebige Tokens, Refresh-Rotation |
| **Schlüsselverlust** | KRITISCH | Identität verloren | Social Recovery, Hardware-Keys, Threshold Signing |

### 5.2 Geschäftsrisiken

| Risiko | Wahrscheinlichkeit | Auswirkung | Gegenmaßnahme |
|-------|--------------|--------|--------------|
| **Epic-Games-Absage** | MITTEL | Blockiert auf wichtiger Gaming-Plattform | Alternative: Mit anderen Plattformen starten, Wert bieten |
| **Plattform-ToS-Verstöße** | MITTEL | Adapter verboten | ToS-Monitoring, graceful degradation |
| **Regulatorische Änderungen** | NIEDRIG | Compliance-Bürde | Rechtliches Monitoring, anpassbare Architektur |
| **Nutzeradoption** | HOCH | Nutzer wechseln nicht | Free-Tier-Wert, Netzwerkeffekte |

---

## Teil 6: Erfolgsmetriken & KPIs

### 6.1 Erreichte Wettbewerbsvorteile

| Vorteil | Messmethode |
|-----------|----------------|--------------|
| **Erste portable Identität** | Idiomark-Dateien erstellt + exportiert | Anzahl der Idiomark-Dateien mit Identity-Claims |
| **Erste Gaming-Verifikation** | Plattformen mit Verifikation integriert | Steam-/Xbox-/Epic-verifizierte Nutzer |
| **Plattformübergreifender Sync** | Nutzer synchronisieren geräteübergreifend | % der Nutzer mit 2+ Geräten |
| **Identitäts-Interoperabilität** | Erfolgreiche Plattform-zu-Plattform-Übertragungen | Anzahl der aufgelösten plattformübergreifenden Identity-Claims |

### 6.2 Differenzierungsmetriken

| Metrik | Ziel (6 Monate) | Ziel (12 Monate) |
|----------|----------------|------------------|
| **Verifizierte Gaming-Identitäten** | 10K | 50K |
| **Plattformintegrationen mit Verifikation** | 3 | 6 |
| **Browser-Erweiterung MAU** | 5K | 25K |
| **Mobile-SDK-Installationen** | 2K | 15K |
| **Enterprise-Verträge** | 5 | 25 |
| **Developer-Adoption** | 100 | 500 |
| **Via ZK verifizierte Identity-Claims** | N/A | 1K+ |

---

## Teil 7: First-Mover-Advantage-Analyse

### 7.1 Zeitfenster der Gelegenheit

**Schließt Dezember 2026 - Anfang 2027:**
- eIDAS-2.0-Compliance-Deadline naht
- OpenID für verifiable credentials geht in Produktion
- Gaming-Plattformen fahren Altersverifikation hoch
- EU-Digital-Identity-Wallet-Rollouts

**Warum Idiomark jetzt handeln muss:**
1. **Standards-Schlachten kommen** - Andere WERDEN Identitätsprotokolle schaffen
2. **Plattform-Partnerschaften** - Epic, Steam, Xbox warten nicht auf einen „Standard"
3. **Regulatorischer Rückenwind** - Altersverifikation wird verpflichtend
4. **Nutzererwartungen steigen** - „Warum kann ich meine Steam-ID nicht überall verwenden?"

### 7.2 Empfohlene unmittelbare Maßnahmen

| Priorität | Maßnahme | Verantwortlich | Zeitplan |
|-----------|--------|---------|--------------|
| **P0** | Vorläufiges Patent auf „System for portable digital identity" anmelden | Woche 1 | Legal-Review |
| **P0** | Auf Epic Games für strategische Partnerschaft zugehen | Woche 2 | Business-Deck |
| **P0** | Steam-/Xbox-Adapter-Entwicklung beginnen | Woche 2 | Engineering-Ressourcen |
| **P1** | Basis-ZK-Proof-System implementieren | Woche 4 | F&E |
| **P1** | Closed Beta der Idiomark Identity Cloud starten | Woche 6 | 100 Nutzer |
| **P1** | OpenID-/eIDAS-Integrations-Roadmap veröffentlichen | Woche 6 | Öffentliche Positionierung |
| **P2** | Erkundung der PlayStation-Community-API beginnen | Woche 8 | Community-Aufbau |

---

## Fazit

**Die Gelegenheit:**
Gaming-Plattformen sind fragmentierte, abgeschottete Gärten mit KEINEM Anreiz zur Interoperabilität. Idiomark als „universelle Identitätsschicht" gibt ihnen:
- Vereinheitlichtes Achievement-/Trophy-Tracking (Nutzen für Nutzer)
- Verifizierte Identität, die plattformübergreifend funktioniert (reduziert Cheating)
- Persönlichkeitsbasiertes Matchmaking (besseres Erlebnis)
- Portables Gaming-Profil (reist mit dem Nutzer)

**Das Risiko des Nichthandelns:**
- Epic Games könnte ein eigenes vereinheitlichtes System launchen
- Steam/Xbox könnten Identitätsfeatures nachrüsten
- Neue Standards (eIDAS, OpenID) könnten Idiomark ausschließen
- Regulatorische Anforderungen schaffen Compliance-Bürden

**Der Weg nach vorn:**
1. **Gaming-First-Keil** - Idiomark ZUERST als Gaming-Identity-Schicht etablieren
2. **Plattform-Partnerschaften** - Epic Games, Steam, Xbox für offizielle Integrationen
3. **Privatsphäre-wahrende Verifikation** - ZK-Proofs als Differenzierungsmarker gegenüber Wettbewerbern
4. **Standards-Partizipation** - eIDAS- und OpenID-Foundation-Arbeitsgruppen beitreten
5. **Regulatorische Compliance** - Alters-/ID-Verifikation für die Anforderungen 2026-2027 aufbauen

**Idiomark wird: „Das TCP/IP der digitalen Identität" - das Standardprotokoll für portable, verifizierbare, vereinheitlichte digitale Persönlichkeit und Identität.

---

*Quellen:*
- [Steam Web API Documentation](https://steamcommunity.com/dev)
- [Xbox Live API Documentation](https://learn.microsoft.com/en-us/gaming/gdk/docs/reference/live/rest/uri/achievements/uri/achievementsusersxuidachievementsgetv2?view=gdk-2510)
- [PlayStation Trophies API (Community)](https://github.com/andshrew/PlayStation-Trophies)
- [Epic Games](https://www.epicgames.com)
- [eIDAS Specification](https://ec.europa.eu/digital-building-blocks/sites/spaces/eudigital-identity-wallet/pages/694487738/eu-digital-identity-wallet-home)
- [OpenID Foundation](https://openid.net/openid-for-verifiable-credential-self-certification-to-launch-feb-2026/)
- [zk-SNARK research](https://medium.com/@rocketmeupcybersecurity/zero-knowledge-proofs-zkps-for-privacy-preserving-digital-identity-in-decentralized-systems-69ab615473f6)
