# Idiomark Identity Verification Service
## Implementierungsspezifikation - ZK-Proof-System für datenschutzwahrende Identitätsverifizierung

**Status:** READY FOR IMPLEMENTATION
**Priorität:** P0 (Kritische Grundlage)
**Geschätzter Aufwand:** 3-4 Wochen
**Abhängigkeiten:** Keine (neues Paket)

---

## 1. Überblick

### Zweck

Einen datenschutzwahrenden Identitätsverifizierungsdienst bauen, der:
- Zero-Knowledge-Proofs (ZK-SNARKs) für Identitäts-Claims generiert
- Plattform-Attestierung durchführt (Steam, Xbox, Epic usw.)
- Verifizierungsmetadaten mit Confidence-Scoring speichert
- Eine Claim-Validierungs-API für andere Dienste bereitstellt

### Warum das wichtig ist

- **Vertrauensschicht**: Nutzer müssen beweisen können „Das ist mein Steam-Konto", ohne sensible Daten preiszugeben
- **Anti-Imitation**: ZK-Proofs verhindern Fake-Konten und Bots
- **Privacy First**: Aussagen beweisen, ohne zugrunde liegende Informationen offenzulegen
- **Plattform-Partnerschaften**: Gaming-Plattformen brauchen Verifizierung, um Idiomark-Claims zu integrieren

---

## 2. Systemarchitektur {#system-architecture}

### Komponentendiagramm

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         IDENTITY VERIFICATION SERVICE                 │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  VERIFICATION ENGINE                          │       │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ ZK PROOFS   │  │ OPTIMISTIC    │  │ PROVING      │  │      │
│  │  │ (Privacy)   │  │ (Research)  │  │              │  │      │
│  │  │              │  │              │  │  │              │  │      │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                          │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  PROOF STORAGE                          │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Encrypted at Rest  │  │ In-Memory     │  │      │
│  │  │              │  │              │  │  │              │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  CLAIM VALIDATION                    │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Input      │  │ Storage     │  │              │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  PLATFORM ATTESTATION                │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Steam API  │  │ Xbox API    │  │ Epic API     │  │ Future   │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Kernkomponenten

### 3.1 ZK-Proof-Engine

**Zweck:** Zero-Knowledge-Proofs generieren, ohne zugrunde liegende Daten offenzulegen

```typescript
interface ZKProofEngine {
  // Generate ZK-SNARK for identity claim
  generateProof(claim: IdentityClaim): Promise<IdentityProof>

  // Verify proof structure
  verifyProof(proof: IdentityProof): Promise<boolean>

  // Get proving circuit parameters
  getProvingCircuit(claimType: string): CircuitConfig
}

interface CircuitConfig {
  circuitType: 'groth16' | 'plonk' | 'babyjub'
  proverAddress: string
}
```

**Zentrale Entscheidungen:**
| Entscheidung | Option | Begründung |
|-----------|---------|----------|
| **ZK-Schaltungstyp** | Groth16 | Bewährt, erprobt, effizientes Proving |
| **Proving-Backend** | Zunächst getrennt halten | Später kann ein Proving-Dienst genutzt werden |
| **Trusted Setup** | Zunächst Ceremony-Dienst nutzen | Über Zeit zur Selbst-Proving migrieren |

### 3.2 Claim-Speicher

**Zweck:** Identitäts-Claims mit Metadaten speichern und abrufen

```typescript
interface ClaimStorage {
  // Store claim with generated ZK proof
  storeClaim(claim: IdentityClaim): Promise<string>

  // Retrieve claims for user/profile
  getClaims(userId: string, filter?: ClaimFilter): Promise<IdentityClaim[]>

  // Revoke claim (emergency)
  revokeClaim(claimId: string): Promise<void>

  // Search claims across users/platforms
  searchClaims(query: string): Promise<IdentityClaim[]>
}
```

**Speicheroptionen:**
- PostgreSQL (Produktion) - Relationale Queries, ACID-Transaktionen
- Redis (Caching-Schicht) - Heiße Daten, Sitzungszustand
- S3 (Blob-Storage) - Große Proof-Dateien

### 3.3 Plattform-Attestierung

**Zweck:** Identitäts-Claims gegen offizielle Plattform-APIs verifizieren

```typescript
interface PlatformAttestation {
  // Verify Steam ID
  verifySteamClaim(steamId: string): Promise<VerificationMetadata>

  // Verify Xbox gamertag
  verifyXboxClaim(xboxId: string): Promise<VerificationMetadata>

  // Verify PlayStation trophies (unofficial)
  verifyPlayStationClaim(psnId: string): Promise<VerificationMetadata>

  // Verify Epic Games account
  verifyEpicClaim(epicId: string): Promise<VerificationMetadata>
}
```

**Implementierungspriorität:**
1. **Steam** - OAuth + Web API (am besten dokumentiert)
2. **Xbox** - OAuth + Xbox-Live-API
3. **Epic Games** - OAuth (400-Mio.-Nutzer-Hebel!)
4. **PlayStation** - Community-APIs + Trophy-Tracking

---

## 4. API-Spezifikation

### 4.1 REST-Endpunkte

```
POST   /verify
Body: {
  "claim": {
    "type": "gaming",
    "platform": "steam",
    "identifier": "765611980123456"
  }
}
Response: {
  "proof_id": "proof_abc123",
  "verification_metadata": {
    "verified": true,
    "method": "oauth",
    "verified_at": "2026-02-11T12:00:00Z",
    "confidence": 0.95,
    "verifier": "steam-api"
  },
  "proof": {
    "type": "zk_snark",
    "value": "base64encodedproof...",
    "created_at": "2026-02-11T12:00:00Z"
  }
}

POST   /claims/{claimId}/revoke
Response: { success: true }

GET   /claims?userId={userId}&platform={platform}&verified={boolean}
Response: {
  "claims": [...],
  "page": 1,
  "total_pages": 10
}
```

### 4.2 Datenmodelle

```typescript
// Extended Idiomark File with identity layer
interface ExtendedIdiomarkFile {
  // ...existing fields...

  // Identity Layer
  identity_claims: IdentityClaim[]

  // Verification metadata
  verification?: {
    self_verified: boolean
    platform_verified: Record<string, VerificationMetadata>
    proof_cache: Map<string, IdentityProof>
  }
}

// New claim structure
interface IdentityClaim {
  id: string                    // Unique claim ID
  type: ClaimType            // gaming | social | professional | creative
  platform: string              // steam | xbox | playstation | etc.
  identifier: string            // Platform-specific ID
  verified?: boolean           // Has this been verified?
  proof?: IdentityProof         // Cryptographic proof
  created_at: string           // ISO timestamp
  confidence: number            // 0.0 - 1.0
  metadata?: VerificationMetadata  // Verification details
}
```

---

## 5. Implementierungs-Roadmap

### Woche 1-2: Grundlage

| Aufgabe | Status | Ergebnis |
|-------|--------|------------|
| **ZK-Proof-Engine** | ⏳ TODO | Proof-Generierungsschaltungen, Groth16-Integration |
| **Claim-Storage-API** | ⏳ TODO | CRUD-Operationen, Caching-Schicht |
| **Plattform-Attestierung** | ⏳ TODO | Steam-OAuth-Client, Xbox-Client |
| **Core-Types-Paket** | ⏳ TODO | Alle Interfaces definieren |

**Woche 3-4: MVP-Dienst**

| Aufgabe | Status | Ergebnis |
|-------|--------|------------|
| **ZK-Proof-Dienst** | 🔨 IN PROGRESS | Grundlegende Proof-Generierung, Storage-Backend |
| **Claim-Storage-API** | 🚧 TODO | REST-Endpunkte mit PostgreSQL |
| **Steam-Attestierung** | 🚧 TODO | OAuth-Flow, Profilimport |
| **API-Server-Framework** | 🚧 TODO | Express-Setup, Middleware |

**Woche 5-6: Integration**

| Aufgabe | Status | Ergebnis |
|-------|--------|------------|
| **Xbox-Attestierung** | 🚧 TODO | OAuth-Client |
| **Epic-Games-Attestierung** | 🚧 TODO | OAuth-Client |
| **PlayStation-Unterstützung** | 🚧 TODO | Community-API-Integration |

**Woche 7-8: Testing & Launch**

| Aufgabe | Status | Ergebnis |
|-------|--------|------------|
| **Sicherheits-Audit** | ⏳ TODO | Externes Review |
| **Private Beta** | 🚧 TODO | 100 Nutzer, Infrastruktur bereit |
| **Dokumentation** | ⏳ TODO | API-Dokumentation, Integrationsleitfäden |

---

## 6. Technische Anforderungen

### 6.1 ZK-Proof-Anforderungen

| Anforderung | Spezifikation |
|-------------|--------------|
| **Datenschutz** | Zero-Knowledge-Proofs - geben NICHTS über die zugrunde liegenden Daten preis |
| **Soundness** | Proof muss kryptografisch sicher und nicht fälschbar sein |
| **Effizienz** | Proof-Generierung < 2 Sekunden pro Claim |
| **Rekursion** | Unterstützung von Proof-Verifizierung und -Updates |

### 6.2 API-Leistung

| Metrik | Ziel |
|---------|--------|
| **Latenz** | < 100 ms (p95) |
| **Durchsatz** | 1000+ Verifizierungen/Sekunde |
| **Verfügbarkeit** | 99,9 % |
| **Fehlerrate** | < 0,1 % |

---

## 7. Sicherheitsaspekte

### 7.1 Bedrohungsmodell

| Bedrohung | Gegenmaßnahme |
|---------|--------------|
| **Proof-Fälschung** | ZK-Parameter verhindern Manipulation |
| **Claim Stuffing** | Rate-Limits pro Nutzer/Plattform |
| **Replay-Angriffe** | Nonce + Zeitstempel auf Proofs |
| **Social Engineering** | Graduelles Confidence-Scoring, Stützbeweise erforderlich |

### 7.2 Compliance

| Anforderung | Implementierung |
|-------------|--------------|
| **DSGVO** | Nutzereinwilligung, Recht auf Löschung, Datenexport |
| **KYC** | Altersverifizierung vor der Plattform-Attestierung |
| **SOC 2** | Jährliches Sicherheitsaudit, Penetrationstests |

---

## 8. Erfolgskriterien

### 8.1 Funktional

- [ ] Einen gültigen ZK-SNARK-Proof für einen Test-Claim generieren
- [ ] Claim mit Verifizierungsmetadaten speichern
- [ ] Steam-Identität über die API verifizieren
- [ ] Xbox-Identität über die API verifizieren
- [ ] Proof-Verifizierung innerhalb von 2 Sekunden abschließen

### 8.2 Qualität

- [ ] Alle Proofs bestehen die kryptografische Validierung
- [ ] Confidence-Werte der Verifizierung sind genau (±5 %)
- [ ] Plattform-Attestierungen entsprechen den erwarteten Ergebnissen
- [ ] False-Positive-Rate < 0,01 %

---

**Nächste Schritte:**
1. ZK-Proof-Engine implementieren (snarkjs o. ä. verwenden)
2. Claim-Storage-API mit PostgreSQL bauen
3. Steam-Attestierungs-Client erstellen
4. Express-Server mit Middleware einrichten

**Geschätzte Fertigstellung:** Woche 6-7

---

*Erstellt von: Claude (Anthropic)*
*Für: Idiomark Universal Identity Implementation*
*Status: READY FOR DEVELOPMENT*
