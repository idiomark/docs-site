# Service de vérification d'identité Idiomark
## Spécification d'implémentation — Système de preuves ZK pour vérification d'identité préservant la confidentialité

**Statut :** PRÊT POUR IMPLÉMENTATION
**Priorité :** P0 (fondation critique)
**Effort estimé :** 3-4 semaines
**Dépendances :** aucune (nouveau paquet)

---

## 1. Vue d'ensemble

### Objectif
Construire un service de vérification d'identité préservant la confidentialité qui :
- Génère des preuves à divulgation nulle (ZK-SNARKs) pour les claims d'identité
- Réalise l'attestation de plateforme (Steam, Xbox, Epic, etc.)
- Stocke les métadonnées de vérification avec scoring de confiance
- Fournit une API de validation de claims pour les autres services

### Pourquoi c'est important
- **Couche de confiance** : les utilisateurs doivent prouver « ceci est mon compte Steam » sans révéler de données sensibles
- **Anti-usurpation** : les preuves ZK préviennent les faux comptes et les bots
- **Confidentialité d'abord** : prouver des affirmations sans révéler les informations sous-jacentes
- **Partenariats de plateformes** : les plateformes de jeu ont besoin de vérification pour intégrer les claims Idiomark

---

## 2. Architecture du système

### Diagramme de composants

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

## 3. Composants cœur

### 3.1 Moteur de preuves ZK

**Objectif :** générer des preuves à divulgation nulle sans révéler les données sous-jacentes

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

**Décisions clés :**
| Décision | Option | Justification |
|-----------|---------|----------|
| **Type de circuit ZK** | Groth16 | Éprouvé, éprouvé sur le terrain, génération de preuves efficace |
| **Backend de preuve** | Séparé au départ | Possibilité d'utiliser un service de preuve plus tard |
| **Trusted setup** | Service de cérémonie au départ | Migration vers l'auto-preuve au fil du temps |

### 3.2 Stockage des claims

**Objectif :** stocker et récupérer les claims d'identité avec métadonnées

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

**Options de stockage :**
- PostgreSQL (production) - requêtes relationnelles, transactions ACID
- Redis (couche de cache) - données à chaud, état de session
- S3 (stockage d'objets) - fichiers de preuves volumineux

### 3.3 Attestation de plateforme

**Objectif :** vérifier les claims d'identité auprès des API officielles des plateformes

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

**Priorité d'implémentation :**
1. **Steam** - OAuth + Web API (la mieux documentée)
2. **Xbox** - OAuth + API Xbox Live
3. **Epic Games** - OAuth (400 M utilisateurs à conquérir !)
4. **PlayStation** - API communautaires + suivi des trophées

---

## 4. Spécification API

### 4.1 Points d'entrée REST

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

### 4.2 Modèles de données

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

## 5. Feuille de route d'implémentation

### Semaines 1-2 : fondations

| Tâche | Statut | Livrable |
|-------|--------|------------|
| **Moteur de preuves ZK** | ⏳ TODO | Circuits de génération de preuves, intégration Groth16 |
| **API de stockage des claims** | ⏳ TODO | Opérations CRUD, couche de cache |
| **Attestation de plateforme** | ⏳ TODO | Client OAuth Steam, client Xbox |
| **Paquet de types cœur** | ⏳ TODO | Définir toutes les interfaces |

**Semaines 3-4 : service MVP**

| Tâche | Statut | Livrable |
|-------|--------|------------|
| **Service de preuves ZK** | 🔨 IN PROGRESS | Génération de preuves basique, backend de stockage |
| **API de stockage des claims** | 🚧 TODO | Points d'entrée REST avec PostgreSQL |
| **Attestation Steam** | 🚧 TODO | Flux OAuth, import de profil |
| **Framework du serveur API** | 🚧 TODO | Configuration Express, middleware |

**Semaines 5-6 : intégration**

| Tâche | Statut | Livrable |
|-------|--------|------------|
| **Attestation Xbox** | 🚧 TODO | Client OAuth |
| **Attestation Epic Games** | 🚧 TODO | Client OAuth |
| **Support PlayStation** | 🚧 TODO | Intégration API communautaire |

**Semaines 7-8 : tests et lancement**

| Tâche | Statut | Livrable |
|-------|--------|------------|
| **Audit de sécurité** | ⏳ TODO | Revue par un tiers |
| **Bêta privée** | 🚧 TODO | 100 utilisateurs, infrastructure prête |
| **Documentation** | ⏳ TODO | Documentation API, guides d'intégration |

---

## 6. Exigences techniques

### 6.1 Exigences des preuves ZK

| Exigence | Spécification |
|-------------|--------------|
| **Confidentialité** | Preuves à divulgation nulle — ne révèle RIEN des données sous-jacentes |
| **Solidité** | La preuve doit être cryptographiquement sûre et infalsifiable |
| **Efficacité** | Génération de preuve < 2 secondes par claim |
| **Récursivité** | Support de la vérification et de la mise à jour des preuves |

### 6.2 Performance de l'API

| Métrique | Cible |
|---------|--------|
| **Latence** | < 100 ms (p95) |
| **Débit** | 1000+ vérifications/seconde |
| **Disponibilité** | 99,9 % |
| **Taux d'erreur** | < 0,1 % |

---

## 7. Considérations de sécurité

### 7.1 Modèle de menaces

| Menace | Atténuation |
|---------|--------------|
| **Falsification de preuves** | Les paramètres ZK préviennent la manipulation |
| **Bourrage de claims** | Limites de débit par utilisateur/plateforme |
| **Attaques par rejeu** | Nonce + horodatages sur les preuves |
| **Ingénierie sociale** | Scoring de confiance progressif, preuves à l'appui requises |

### 7.2 Conformité

| Exigence | Implémentation |
|-------------|--------------|
| **GDPR** | Consentement utilisateur, droit à la suppression, export des données |
| **KYC** | Vérification de l'âge avant attestation de plateforme |
| **SOC 2** | Audit de sécurité annuel, tests d'intrusion |

---

## 8. Critères de succès

### 8.1 Fonctionnels

- [ ] Générer une preuve ZK-SNARK valide pour un claim de test
- [ ] Stocker un claim avec métadonnées de vérification
- [ ] Vérifier une identité Steam via l'API
- [ ] Vérifier une identité Xbox via l'API
- [ ] Compléter la vérification de preuve en moins de 2 secondes

### 8.2 Qualité

- [ ] Toutes les preuves passent la validation cryptographique
- [ ] Les scores de confiance de vérification sont exacts (±5 %)
- [ ] Les attestations de plateforme correspondent aux résultats attendus
- [ ] Taux de faux positifs < 0,01 %

---

**Prochaines étapes :**
1. Implémenter le moteur de preuves ZK (utiliser snarkjs ou similaire)
2. Construire l'API de stockage des claims avec PostgreSQL
3. Créer le client d'attestation Steam
4. Configurer le serveur Express avec middleware

**Achèvement estimé :** semaine 6-7

---

*Préparé par : Claude (Anthropic)*
*Pour : implémentation Idiomark Universal Identity*
*Statut : PRÊT POUR DÉVELOPPEMENT*
