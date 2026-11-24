# Architecture d'authentification et de chiffrement

**Version :** 1.0.0
**Dernière mise à jour :** 13/02/2025
**Statut :** Prêt pour la production

## Vue d'ensemble

Ce document décrit l'**architecture d'authentification et de chiffrement personnalisée** d'Idiomark. Nous avons choisi de tout construire de zéro plutôt que de recourir à des services gérés (Clerk, NextAuth.js, Auth0) pour un contrôle maximal, la conformité en matière de sécurité et l'indépendance à long terme.

### Décisions de conception clés

| Décision | Justification |
|----------|------------|
| **NextAuth.js v5 personnalisé** | Contrôle total sur la gestion des sessions, l'implémentation JWT et les points d'intégration OAuth |
| **Chiffrement AES-256-GCM** | Chiffrement authentifié conforme aux standards du secteur ; compatible avec le module crypto natif de Node.js (aucun problème de dépendance libsodium) |
| **Clés de chiffrement par utilisateur** | Même nous ne pouvons pas lire les données des utilisateurs ; conforme RGPD/BIPA dès la conception |
| **Migration invité → utilisateur** | Lancement sans friction : les utilisateurs extraient leur personnalité en tant qu'invités, puis migrent vers un compte payant en toute fluidité |
| **Redis pour les sessions invité** | Sessions rapides basées sur TTL avec expiration automatique ; compatible avec la limitation de débit |
| **PostgreSQL pour les données persistantes** | Conformité ACID, support JSON, écosystème mature |

---

## Architecture du système

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   Next.js     │  │   Next.js     │  │   Next.js     │       │
│  │   Web App     │  │   Web App     │  │   Web App     │       │
│  │   (Playground) │  │   (Signup)    │  │   (Account)    │       │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘       │
│          │                     │                     │                     │
│          │ useAuth() Hook      │ authConfig          │ useAuth() Hook      │
│          │                     │                     │                     │
└──────────┼─────────────────────┼─────────────────────┼─────────────────────┘
           │                     │                     │
           ▼                     ▼                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        API GATEWAY                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │   Fastify     │  │   Fastify     │  │   Fastify     │  │  Fastify │  │
│  │   /guest/*    │  │   /auth/*     │  │   /profiles/*  │  │  /mfa   │  │
│  │   Routes      │  │   Routes       │  │   Routes       │  │ Routes  │  │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘  └───┬────┘  │
│          │                     │                     │              │        │
│          ▼                     ▼                     ▼              ▼        │
└──────────┼─────────────────────┼─────────────────────┼──────────────┼────────┘
           │                     │                     │              │
           │              ┌─────────────────────────┐       │              │
           │              │  MIDDLEWARE LAYER         │       │              │
           │              │  ┌───────────────────┐ │       │              │
           │              │  │  authenticateToken   │ │       │              │
           │              │  │  guestRateLimit    │ │       │              │
           │              │  └───────────────────┘ │       │              │
           │              └─────────────────────────┘       │              │
           │                                        │              │
┌─────────────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │  PostgreSQL   │  │    Redis      │  │    Redis      │  │PostgreSQL │  │
│  │  - users       │  │ - guest:*    │  │ - rate:*     │  │ - profiles │  │
│  │  - user_mfa    │  │ Sessions     │  │ Rate Limiting │  │ - user_*  │  │
│  │  - profiles    │  │ (1hr TTL)   │  │ (1hr window)  │  │ Tables   │  │
│  └───────────────┘  └──────────────┘  └──────────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Flux de données

### Flux invité (non authentifié)

```
User Uploads Idiomark File
    │
    ▼
┌───────────────────┐
│  Web Playground    │
│  - Guest Session    │
│  - localStorage     │
└────────┬───────────┘
         │
         ▼ POST /api/v1/guest-sessions
┌─────────────────────────────┐
│  Guest Session Middleware     │
│  - Rate Limit Check          │
│  - Create Redis Entry          │
└────────┬────────────────────┘
         │
         ▼ Personality Extraction API
┌──────────────────────────────────┐
│  Core Package                   │
│  - Extract Personality            │
│  - Generate Results             │
└────────┬─────────────────────────┘
         │
         ▼ Save to Guest Session (Redis)
         │
         ▼ Show "Create Account" Prompt
         │
         ▼ User Clicks Signup → Migration Flow
```

### Flux d'inscription (transfert invité)

```
User Submits Signup Form
    │
    ▼ POST /api/v1/auth/signup
┌────────────────────────────────┐
│  Signup Handler                 │
│  1. Validate Email/Password     │
│  2. Hash Password (scrypt)       │
│  3. Create User Record           │
│  4. Generate Encryption Key      │
│  ┌─────────────────────────┐    │
│  │  GUEST SESSION HANDOFF  │    │
│  │  5. Check guest_session  │    │
│  │     cookie              │    │
│  │  6. Get guest data from  │    │
│  │     Redis              │    │
│  │  7. Encrypt with user's │    │
│  │     key               │    │
│  │  8. Create profile      │    │
│  │  9. Expire guest sess  │    │
│  └─────────────────────────┘    │
│  10. Generate JWT Token          │
│  11. Set session_cookie          │
└────────┬───────────────────────┘
         │
         ▼ 201 Created + Redirect to /account
```

### Flux utilisateur authentifié

```
User Logs In
    │
    ▼ POST /api/v1/auth/login
┌────────────────────────────┐
│  Login Handler               │
│  1. scrypt Verify           │
│  2. Generate JWT Token        │
│  3. Set session_cookie        │
└────────┬────────────────────┘
         │
         ▼ Redirect to /account
         │
    ┌──┴─────────────────────────┐
    │  Authenticated User Session  │
    │  - JWT in httpOnly cookie  │
    │  - /account Settings         │
    │  - /account Billing          │
    │  - Cloud Save Button         │
    └──┬─────────────────────────┘
         │
         ▼ POST /api/v1/profiles (Save to Cloud)
┌───────────────────────────────────────┐
│  Profile Service                          │
│  1. authenticateToken Middleware          │
│  2. Get user's encryption key           │
│  3. AES-256-GCM encrypt personality      │
│  4. Store in PostgreSQL                  │
└─────────────────────────────────────────────┘
```

---

## Couches de sécurité

### Couche 1 : Sécurité réseau
- **Limitation de débit** : basée sur l'IP, spécifique par point de terminaison (Redis INCR)
- **CORS** : configuré pour le domaine de production
- **Cookies HTTPonly** : les tokens de session ne sont pas accessibles via XSS
- **Flag Secure** : cookies envoyés uniquement via HTTPS (production)

### Couche 2 : Authentification
- **Hachage des mots de passe** : scrypt avec N=16384, sortie de 64 octets
- **Tokens JWT** : expiration de 30 jours, renouvellement glissant toutes les 24 heures
- **Gestion des sessions** : validation côté serveur, httpOnly uniquement
- **Support MFA** : TOTP (RFC 6238) pour la double authentification

### Couche 3 : Chiffrement
- **Algorithme** : AES-256-GCM (chiffrement authentifié)
- **Gestion des clés** : clés par utilisateur (32 octets, aléatoires)
- **IV/Nonce** : IV aléatoire de 96 bits pour chaque chiffrement
- **Tag d'authentification** : tag d'authentification de 128 bits (détection de falsification)
- **Stockage des clés** : clés chiffrées dans PostgreSQL (table user_encryption_keys)

### Couche 4 : Protection des données
- **Conformité RGPD** : données utilisateur chiffrées, exportables, supprimables
- **Conformité BIPA** : données biométriques chiffrées, consentement tracé
- **Privacy by Design** : même le serveur ne peut pas lire les données de personnalité
- **Droit à l'oubli** : DELETE /api/v1/profiles/:id supprime toutes les données

---

## Modèle de menaces

| Menace | Atténuation |
|--------|------------|
| **Force brute sur les mots de passe** | Hachage scrypt (lent), limitation de débit (5/heure) |
| **Détournement de session** | Cookies httpOnly, SameSite=lax, validation JWT |
| **Vol de session par XSS** | httpOnly empêche l'accès via JavaScript, expiration courte des tokens |
| **Attaques CSRF** | Attribut de cookie SameSite, validation du token sur les changements d'état |
| **Injection SQL** | Requêtes paramétrées (PostgreSQL $1, $2, etc.) |
| **Fuite de données** | Chiffrement AES-256-GCM par utilisateur (une base volée = inutilisable) |
| **Menace interne** | Clés par utilisateur ; même les administrateurs ne peuvent pas déchiffrer les données |
| **Attaques par rejeu** | Expiration JWT, vérification TOTP avec fenêtre temporelle |
| **Attaques MITM** | HTTPS uniquement, certificate pinning (production) |

---

## Stack technique

### Frontend
- **Framework** : Next.js 15+ (App Router)
- **UI** : Tailwind CSS + composants shadcn/ui
- **État** : React Context (hook useAuth)
- **Stockage** : localStorage (sessions invité)

### Backend
- **Runtime** : Node.js 20+
- **Framework** : Fastify 4+
- **Base de données** : PostgreSQL 16+ (via @fastify/postgres)
- **Cache** : Redis 7+ (via ioredis)
- **Crypto** : module crypto natif de Node.js (aucune dépendance externe)

### Bibliothèques
```json
{
  "dependencies": {
    "fastify": "^4.0.0",
    "@fastify/jwt": "^7.0.0",
    "@fastify/postgres": "^5.0.0",
    "ioredis": "^5.0.0",
    "next": "^15.0.0",
    "react": "^19.0.0"
  }
}
```

---

## Conformité

### RGPD (Règlement général sur la protection des données)
- ✅ **Base légale** : consentement explicite à l'inscription (case obligatoire)
- ✅ **Minimisation des données** : seules les données de personnalité sont stockées
- ✅ **Droit d'accès** : GET /api/v1/profiles renvoie les données de l'utilisateur
- ✅ **Droit à la portabilité** : téléchargement du fichier .idiomark à tout moment
- ✅ **Droit à l'effacement** : DELETE /api/v1/profiles/:id supprime toutes les données
- ✅ **Traçabilité du consentement** : horodatages gdpr_consent_at, marketing_consent_at
- ✅ **Chiffrement** : AES-256-GCM fournit des mesures de sécurité appropriées

### BIPA (Biometric Information Privacy Act - Illinois)
- ✅ **Consentement écrit** : case explicite à l'inscription
- ✅ **Conservation des données** : l'utilisateur peut supprimer à tout moment
- ✅ **Chiffrement** : données biométriques chiffrées au repos
- ✅ **Aucune vente** : consentement marketing optionnel, suivi séparément
- ✅ **Aucune divulgation** : le flag is_public vaut false par défaut

### CCPA (California Consumer Privacy Act)
- ✅ **Droit de savoir** : la page /account affiche toutes les données stockées
- ✅ **Droit de suppression** : option de suppression du compte
- ✅ **Droit d'opposition** : case de consentement marketing
- ✅ **Aucune vente** : les données ne sont jamais vendues à des tiers

---

## Documentation associée

- **Référence API** - Tous les points de terminaison et schémas
- [Documentation sécurité](/SECURITY) - Analyse de sécurité détaillée
- [Guide de déploiement](./deployment) - Installation et configuration
- [Guide du développeur](./developer) - Contribution et extension

---

## Journal des modifications

| Version | Date | Modifications |
|---------|------|---------|
| 1.0.0 | 13/02/2025 | Implémentation initiale de l'authentification personnalisée |
