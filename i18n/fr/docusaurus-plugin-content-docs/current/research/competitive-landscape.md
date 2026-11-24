# Idiomark : recherche sur le paysage concurrentiel
## Analyse de l'identité numérique et des plateformes de jeu — février 2026

**Objectif de la recherche :** identifier le paysage concurrentiel, les approches techniques et le positionnement stratégique d'Idiomark comme couche d'identité numérique universelle

---

## Résumé exécutif

| Catégorie | Constatation clé | Opportunité pour Idiomark |
|-----------|--------------|---------------------|
| **Identité gaming** | Fragmentée entre 5 grands jardins clos | **ÉLEVÉE** — couche unifiée de succès/profils |
| **Vérification d'identité** | Pilotée par la réglementation (KYC d'âge), spécifique aux plateformes | **ÉLEVÉE** — preuves ZK préservant la confidentialité |
| **Standards multiplateformes** | RCS, eIDAS émergents mais non centrés sur l'identité | **MOYENNE** — Idiomark comme « le JSON de l'identité » |
| **Solutions existantes** | PlayTracker, Raptr, TrueKey — fonctionnalités fragmentées | **MOYENNE** — UX supérieure avec partenariats de plateformes |

**LE VIDE :** aucune solution actuelle ne résout le problème de « l'identité portable universelle » à travers les contextes gaming, social, professionnel ET créatif simultanément.

---

## Partie 1 : systèmes d'identité des plateformes de jeu

### 1.1 État actuel — analyse des « jardins clos »

| Plateforme | Utilisateurs (est.) | Accès API | Capacité d'export | Multiplateforme | Portabilité d'identité |
|-----------|----------------|-------------|-------------------|----------------------|
| **Steam** | 450 M+ | ✅ API ouverte | ❌ Pas d'export officiel | ❌ | ❌ |
| **Xbox** | 100 M+ | ✅ Xbox Live API | ❌ Les succès ne se synchronisent pas | ❌ | ❌ |
| **PlayStation** | 50 M+ | ⚠️ API non officielles | ❌ Trophées isolés | ❌ | ❌ |
| **Nintendo** | 50 M+ (Switch) | ⚠️ Pas d'API publique | ❌ Codes amis uniquement | ❌ | ❌ |
| **Epic Games** | 80 M+ | ✅ Epic Games API | ✅ Synchronisation des succès | ❌ | ❌ |
| **Fortnite** | 400 M+ | Via Epic | ✅ Profil unifié | ✅ | ✅ |

**Insights clés :**
- **Epic Games est le plus progressiste** — offre des succès multiplateformes, un profil unifié, la liaison de comptes à travers Fortnite, Rocket League, Fall Guys
- **Steam/Xbox/PSN n'ont AUCUNE incitation** à s'interopérer — chaque plateforme veut le lock-in
- **Nintendo est le plus fermé** — les codes amis Switch sont manuels, pas d'API, aucune intention multiplateforme
- **La fragmentation des succès est le point de douleur** — un jeu à 100+ heures où les succès ne se transportent pas

### 1.2 Pression réglementaire (2026)

**Exigences de vérification d'âge :**
- **Royaume-Uni :** Xbox implémente la vérification d'âge (conformité à l'Online Safety Act)
- **États-Unis :** PlayStation devrait exiger la vérification d'identité d'ici 2026
- **UE :** intégration du portefeuille d'identité numérique eIDAS 2.0 obligatoire d'ici mai 2026

**Impact sur Idiomark :** la conformité réglementaire devient une fonctionnalité, pas un bug.
- Idiomark peut offrir **« l'identité vérifiée par l'âge »** avec des preuves ZK préservant la confidentialité
- Les intégrations de plateformes doivent prendre en charge la conformité régionale
- Opportunité de partenariat avec des services de vérification d'âge (Yoti, Veriff, Onfido)

### 1.3 Analyse des méthodes de vérification

| Méthode | Confidentialité | Vérifiabilité | Support des plateformes | Complexité d'implémentation |
|---------|-----------|----------------|---------------------|
| **OAuth de plateforme** | Faible | Élevée | Moyenne | OAuth + appel API pour vérifier |
| **Vérification par clé API** | Moyenne | Élevée | Faible | Stocker la clé, faire une requête signée |
| **Preuve cryptographique** | Élevée | Élevée | Élevée | ZK-SNARKs, verifiable credentials |
| **Récupération sociale** | Moyenne | Moyenne | Moyenne | Des contacts de confiance garantissent l'identité |
| **Biométrie** | Faible | Élevée | Très élevée | Intégration matérielle, enjeux de confidentialité |
| **Analyse statistique** | Élevée | Faible | Faible | Détection d'anomalies par ML |

**Recommandé pour Idiomark :** prendre en charge plusieurs méthodes, laisser les utilisateurs choisir leur arbitrage confidentialité vs commodité

### 1.4 Solutions multiplateformes existantes (concurrents)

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

**Avantage concurrentiel Idiomark :**
- ✅ vérification d'identité intégrée
- ✅ structures de données de succès natives au gaming
- ✅ couche de personnalité pour la génération IA (unique)
- ✅ extension navigateur + mobile + API
- ✅ optimisation de prompt spécifique aux plateformes

### 1.5 L'étude de cas « Epic Games » — champion caché

**Pourquoi Epic pourrait être le coin :**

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

**Pourquoi cela compte pour Idiomark :**
- les 400 M d'utilisateurs d'Epic ont déjà une identité unifiée
- le jeu multiplateforme de Fortnite prouve la demande
- Rocket League et Fall Guys partagent le même système de compte
- **Idiomark pourrait s'intégrer à Epic comme principal fournisseur d'identité gaming**
- aucun concurrent n'a cette position de coin

---

## Partie 2 : infrastructure de vérification d'identité

### 2.1 Standards émergents (2026)

**eIDAS 2.0 (portefeuille d'identité numérique européen)**
- **Obligatoire :** tous les États membres de l'UE doivent offrir le portefeuille d'identité numérique UE d'ici 2026
- **Capacité :** stocker et partager des identifiants d'identité (comme des cartes d'identité numériques)
- **Pertinence :** les revendications d'identité d'Idiomark pourraient être stockées comme verifiable credentials
- **Opportunité d'intégration :** construire un wallet compatible eIDAS pour les utilisateurs européens

**OpenID for Verifiable Credentials**
- **Février 2026 :** l'OpenID Foundation lance les tests de conformité
- **Standard :** identifiants d'identité numérique interopérables
- **Cas d'usage :** vérification d'âge, preuve d'identité, portabilité de compte
- **Application Idiomark :** chaque revendication d'identité devient une verifiable credential

**Decentralized Identifiers (DID)**
- **Standard W3C :** les identifiants décentralisés deviennent prêts pour la production
- **Préservant la confidentialité :** preuves zero-knowledge sans révéler les données sous-jacentes
- **Cas d'usage :** vérification anonyme que l'utilisateur peut révéler de manière sélective

**mDocs (permis de conduire mobile)**
- **Standardisation :** standard mondial pour les permis de conduire mobiles
- **Pertinence :** vérification d'âge gaming, vérification d'identité
- **Application Idiomark :** stocker le permis/ID gaming comme verifiable credential

### 2.2 Architecture technique pour la vérification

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

**Hiérarchie de vérification :**
1. **Cryptographique** (confiance maximale) — attestations signées par les plateformes
2. **OAuth + API de plateforme** (confiance élevée) — vérification directe par API
3. **Récupération sociale** (confiance moyenne) — garanties de contacts de confiance
4. **Statistique** (confiance faible) — détection de fraude par ML

---

## Partie 3 : opportunités de standards et protocoles

### 3.1 Où Idiomark s'insère dans le paysage des standards

| Standard | Focus | Adéquation Idiomark | Opportunité |
|-----------|---------|-----------|------------|
| **eIDAS 2.0** | Portefeuille d'identité numérique UE | ✅ Stocker les revendications comme verifiable credentials |
| **OpenID** | Verifiable credentials | ✅ Format standard de revendication d'identité |
| **W3C DID** | Identifiants décentralisés | ✅ DID comme URI d'identité utilisateur |
| **mDocs** | Identité mobile | ✅ Vérification d'âge/ID gaming |
| **RCS** | Communication enrichie | ❌ Pas directement pertinent |
| **ActivityPub** | Fediverse | ⚠️ Futur — graphe social décentralisé |
| **OAuth 2.0** | Autorisation | ✅ Déjà utilisé pour l'auth de plateforme |

**Positionnement stratégique :**
- **« La personnalité comme identité »** — présenter Idiomark comme protocole d'identité, pas seulement des prompts IA
- **« Identité vérifiée »** — chaque revendication a une option de preuve cryptographique
- **« Identifiants portables »** — exporter comme VC standard (Verifiable Credential)
- **« Confidentialité d'abord »** — l'utilisateur contrôle les données partagées

### 3.2 Stratégie d'extension du protocole

**Extension du schéma Idiomark actuel :**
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

## Partie 4 : recommandations stratégiques

### 4.1 Priorités go-to-market

**Phase 1 : coin gaming (mois 1-6)**
1. **Intégration Epic Games** (priorité maximale)
   - partenariat OAuth pour une identité gaming unifiée
   - synchronisation des succès comme preuve d'identité
   - gestion multiplateforme de la liste d'amis
   - 400 M d'utilisateurs existants à embarquer

2. **Adaptateur Steam** (haute priorité)
   - plateforme PC gaming la plus utilisée
   - documentation API officielle disponible
   - badge : « Steam Verified »

3. **Intégration Xbox Live** (priorité moyenne)
   - exigences de vérification d'âge croissantes en 2026
   - API officielles disponibles
   - le gamertag comme identifiant portable

4. **Communauté PlayStation** (priorité moyenne)
   - exploiter les API communautaires existantes (psn-api, psnawp)
   - synchronisation des trophées même sans support officiel
   - suivi de trophées généré par les utilisateurs

**Phase 2 : couche de vérification d'identité (mois 4-9)**
1. **Système de preuves ZK** (R&D)
   - implémenter les zk-SNARKs pour une vérification préservant la confidentialité
   - prendre en charge Bulletproofs, Groth16, PLONK
   - recherche : quel protocole convient le mieux à l'identité gaming ?

2. **Service de vérification OAuth**
   - serveur d'authentification de plateforme
   - gestion et renouvellement des tokens
   - émission d'identifiants vérifiés

3. **Réseau de récupération sociale**
   - réseau de confiance d'utilisateurs vérifiés
   - système de garanties pour les revendications d'identité
   - résistance Sybil via le graphe social

**Phase 3 : conformité aux standards (mois 10-12)**
1. **Intégration eIDAS**
   - prendre en charge le portefeuille d'identité numérique UE
   - stocker la vérification d'âge comme verifiable credential
   - conformité au mandat UE 2026

2. **OpenID Foundation**
   - implémenter OpenID Connect pour l'authentification
   - support de fournisseurs d'identité interopérables

---

### 4.2 Déclaration de positionnement concurrentiel

**Idiomark n'est PAS :**
- ❌ une simple autre bibliothèque de prompts de personnalité IA
- ❌ un simple framework d'adaptateurs
- ❌ un outil de développeur pour générer des profils

**Idiomark EST :**
- ✅ le standard manquant pour l'identité numérique portable
- ✅ l'identité gaming unifiée sur toutes les plateformes
- ✅ la vérification préservant la confidentialité avec des preuves ZK
- ✅ l'injection de personnalité IA avec des revendications d'identité vérifiables
- ✅ la synchronisation multiplateforme des succès et des amis
- ✅ extension navigateur + SDK mobile + sync cloud + API

**Proposition de valeur unique :**
> « Votre identité numérique complète — personnalité, succès, connexions sociales et vérification — dans un seul fichier portable qui fonctionne partout où vous jouez, créez et communiquez. »

---

## Partie 5 : risques d'implémentation

### 5.1 Risques techniques

| Risque | Probabilité | Impact | Atténuation |
|-------|--------------|--------|--------------|
| **Changements d'API des plateformes** | ÉLEVÉE | Les utilisateurs perdent la vérification | Stratégie de repli multi-adaptateurs |
| **Vulnérabilités des preuves ZK** | MOYENNE | Usurpation d'identité | Audits par cryptographes experts |
| **Exploits de la récupération sociale** | MOYENNE | Fausses garanties | Déploiement graduel, rate limiting |
| **Vol de tokens OAuth** | FAIBLE | Revendication d'identité | Tokens à durée courte, rotation des refresh |
| **Perte de clé** | CRITIQUE | Identité perdue | Récupération sociale, clés matérielles, signature à seuil |

### 5.2 Risques métier

| Risque | Probabilité | Impact | Atténuation |
|-------|--------------|--------|--------------|
| **Rejet d'Epic Games** | MOYENNE | Bloqué sur une plateforme gaming clé | Alternative : commencer par d'autres plateformes, offrir de la valeur |
| **Violations des ToS des plateformes** | MOYENNE | Adaptateur banni | Surveillance des ToS, dégradation gracieuse |
| **Changements réglementaires** | FAIBLE | Charge de conformité | Veille juridique, architecture adaptable |
| **Adoption utilisateur** | ÉLEVÉE | Les utilisateurs ne migrent pas | Valeur du palier gratuit, effets de réseau |

---

## Partie 6 : métriques de succès et KPIs

### 6.1 Avantages concurrentiels atteints

| Avantage | Comment mesurer |
|-----------|----------------|--------------|
| **Première identité portable** | Fichiers Idiomark créés + exportés | Nombre de fichiers Idiomark avec revendications d'identité |
| **Première vérification gaming** | Plateformes intégrées avec vérification | Utilisateurs Steam/Xbox/Epic vérifiés |
| **Synchronisation multiplateforme** | Utilisateurs synchronisant sur plusieurs appareils | % d'utilisateurs avec 2+ appareils |
| **Interopérabilité d'identité** | Transferts plateforme-à-plateforme réussis | Nombre de revendications d'identité multiplateformes résolues |

### 6.2 Métriques de différenciation

| Métrique | Cible (6 mois) | Cible (12 mois) |
|----------|----------------|------------------|
| **Identités gaming vérifiées** | 10 K | 50 K |
| **Intégrations de plateformes avec vérification** | 3 | 6 |
| **MAU de l'extension navigateur** | 5 K | 25 K |
| **Installations du SDK mobile** | 2 K | 15 K |
| **Contrats entreprise** | 5 | 25 |
| **Adoption développeurs** | 100 | 500 |
| **Revendications d'identité vérifiées via ZK** | N/A | 1 K+ |

---

## Partie 7 : analyse de l'avantage du premier entrant

### 7.1 Fenêtre d'opportunité

**Fermeture décembre 2026 — début 2027 :**
- échéance de conformité eIDAS 2.0 qui approche
- OpenID for Verifiable Credentials entrant en production
- plateformes gaming intensifiant la vérification d'âge
- déploiements du portefeuille d'identité numérique UE

**Pourquoi Idiomark doit agir maintenant :**
1. **Des batailles de standards arrivent** — d'autres CRÉERONT des protocoles d'identité
2. **Partenariats de plateformes** — Epic, Steam, Xbox n'attendront pas « le standard »
3. **Vents favorables réglementaires** — la vérification d'âge devient obligatoire
4. **Attentes utilisateurs croissantes** — « pourquoi ne puis-je pas utiliser mon Steam ID partout ? »

### 7.2 Actions immédiates recommandées

| Priorité | Action | Responsable | Échéancier |
|-----------|--------|---------|--------------|
| **P0** | Déposer un brevet provisionnel sur « système d'identité numérique portable » | Semaine 1 | Revue juridique |
| **P0** | Contacter Epic Games pour un partenariat stratégique | Semaine 2 | Deck business |
| **P0** | Commencer le développement des adaptateurs Steam/Xbox | Semaine 2 | Ressources d'ingénierie |
| **P1** | Implémenter un système de preuves ZK basique | Semaine 4 | R&D |
| **P1** | Lancer la bêta fermée de l'Idiomark Identity Cloud | Semaine 6 | 100 utilisateurs |
| **P1** | Publier la feuille de route d'intégration OpenID/eIDAS | Semaine 6 | Positionnement public |
| **P2** | Commencer l'exploration des API communautaires PlayStation | Semaine 8 | Construction communautaire |

---

## Conclusion

**L'opportunité :**  
les plateformes de jeu sont des jardins clos fragmentés sans AUCUNE incitation à s'interopérer. Idiomark comme « couche d'identité universelle » leur offre :
- un suivi unifié des succès/trophées (bénéfice pour les utilisateurs)
- une identité vérifiée qui fonctionne sur toutes les plateformes (réduit la triche)
- un matchmaking basé sur la personnalité (meilleure expérience)
- un profil gaming portable (voyage avec l'utilisateur)

**Le risque de l'inaction :**
- Epic Games pourrait lancer son propre système unifié
- Steam/Xbox pourraient ajouter des fonctionnalités d'identité
- les nouveaux standards (eIDAS, OpenID) pourraient exclure Idiomark
- les exigences réglementaires créeront des charges de conformité

**Le chemin à suivre :**
1. **Coin gaming d'abord** — établir Idiomark comme couche d'identité gaming EN PREMIER
2. **Partenariats de plateformes** — Epic Games, Steam, Xbox pour des intégrations officielles
3. **Vérification préservant la confidentialité** — preuves ZK comme différenciateur face aux concurrents
4. **Participation aux standards** — rejoindre les groupes de travail eIDAS, OpenID Foundation
5. **Conformité réglementaire** — construire la vérification d'âge/ID pour répondre aux exigences 2026-2027

**Idiomark devient : « le TCP/IP de l'identité numérique » — le protocole standard pour une personnalité et une identité numériques portables, vérifiables et unifiées.**

---

*Sources :*
- [Documentation Steam Web API](https://steamcommunity.com/dev)
- [Documentation Xbox Live API](https://learn.microsoft.com/en-us/gaming/gdk/docs/reference/live/rest/uri/achievements/uri/achievementsusersxuidachievementsgetv2?view=gdk-2510)
- [API des trophées PlayStation (communauté)](https://github.com/andshrew/PlayStation-Trophies)
- [Epic Games](https://www.epicgames.com)
- [Spécification eIDAS](https://ec.europa.eu/digital-building-blocks/sites/spaces/eudigital-identity-wallet/pages/694487738/eu-digital-identity-wallet-home)
- [OpenID Foundation](https://openid.net/openid-for-verifiable-credential-self-certification-to-launch-feb-2026/)
- [Recherche zk-SNARK](https://medium.com/@rocketmeupcybersecurity/zero-knowledge-proofs-zkps-for-privacy-preserving-digital-identity-in-decentralized-systems-69ab615473f6)
