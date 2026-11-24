# Résumé d'implémentation d'Idiomark Cloud

**Date :** 2026-02-19
**Statut :** V1 terminée

---

## Aperçu

Idiomark Cloud fournit l'infrastructure d'identité auto-souveraine pour Idiomark. Les utilisateurs possèdent leurs clés cryptographiques et peuvent s'authentifier sur n'importe quelle plateforme IA avec une identité unique.

---

## Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │────▶│   PostgreSQL    │
│  (Next.js)      │     │   (Fastify)     │     │   Database      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │────▶│   Cabinet API   │
│   (Chrome/FF)   │     │   (Profile Sync)│
└─────────────────┘     └─────────────────┘
```

---

## Composants réalisés

### 1. API backend (`packages/api`)

| Composant | Fichier | Description |
|-----------|------|-------------|
| Identity Generation | `lib/identity.ts` | Génération de clés Ed25519, signature, vérification |
| Adapter Signup | `routes/api/auth/adapter-signup.ts` | Création de compte via OAuth |
| Challenge Auth | `routes/api/auth/challenge.ts` | Authentification par challenge-réponse |
| GitHub OAuth | `routes/api/auth/oauth-github.ts` | Flux OAuth GitHub réel |
| Profile Service | `services/profile.service.ts` | Opérations CRUD pour les profils |

### 2. Frontend web (`web/app/cloud`)

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/cloud` | Inscription par adaptateur avec statut de l'extension |
| Dashboard | `/cloud/dashboard` | Gestionnaire de callback OAuth |
| Profile | `/cloud/profile` | Consultation/édition du profil de personnalité |
| Account | `/cloud/account` | Gestion de l'identité et des adaptateurs |
| Layout | `layout.tsx` | Navigation partagée avec déconnexion |

### 3. Extension de navigateur (`packages/browser-extension`)

| Composant | Description |
|-----------|-------------|
| `cloud-api.ts` | Client API avec authentification par challenge-réponse |
| `background.ts` | Worker d'arrière-plan de l'extension |
| `idiomark-web.ts` | Content script pour la communication avec l'app web |

### 4. Documentation (`docs/cloud`)

| Document | Description |
|----------|-------------|
| `README.md` | Guide utilisateur |
| `API.md` | Intégration développeur |
| `DEVELOPER.md` | Implémentation technique |
| `SECURITY.md` | Mesures de sécurité |

---

## Fonctionnalités de sécurité

### Authentification

| Fonctionnalité | Implémentation |
|---------|---------------|
| Identité auto-souveraine | Clés Ed25519 générées côté client |
| Stockage de la clé privée | chrome.storage de l'extension navigateur |
| Challenge-réponse | Authentification sans mot de passe |
| Sessions JWT | expiration à 7 jours |
| Déconnexion | efface la session, redirige vers l'accueil |

### Mesures de protection

| Fonctionnalité | Implémentation |
|---------|---------------|
| Confirmation de suppression | doit taper « DELETE MY IDENTITY » |
| Bascule du JSON brut | masqué par défaut |
| Validation d'origine | seules les origines autorisées pour postMessage |
| Cookies de session | httpOnly, secure en production |

---

## Flux utilisateurs

### Inscription d'un nouvel utilisateur

```
1. User visits /cloud
2. Clicks GitHub adapter
3. Redirects to GitHub OAuth
4. Authorizes on GitHub
5. Redirects to /cloud/dashboard
6. Identity created, session stored
7. Extension receives identity via postMessage
```

### Utilisateur revenant

```
1. User visits /cloud
2. Extension detected, shows "connected" status
3. Extension auto-authenticates via challenge-response
4. Profile synced from Cabinet API
```

### Création de profil

```
1. User visits /cloud/profile (no profile)
2. Clicks "Create Profile"
3. Redirects to /extract
4. Selects platforms, authenticates
5. Personality extracted
6. Profile saved to cloud
```

---

## Variables d'environnement

### Backend (`packages/api/.env`)

```bash
# GitHub OAuth
GITHUB_CLIENT_ID=your-client-id
GITHUB_CLIENT_SECRET=your-client-secret

# URLs
FRONTEND_URL=http://localhost:3001

# Auth
JWT_SECRET=your-jwt-secret
COOKIE_SECRET=your-cookie-secret

# Database
DATABASE_URL=postgres://...
```

### Frontend (`web/.env.local`)

```bash
NEXT_PUBLIC_API_URL=http://localhost:3002
```

---

## Schéma de la base de données

### users
```sql
id              UUID PRIMARY KEY
github_id       TEXT UNIQUE
username        TEXT
email           TEXT
avatar_url      TEXT
created_at      TIMESTAMP
```

### profiles
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
name            TEXT
personality     JSONB
public_key      TEXT UNIQUE
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

### refresh_tokens
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
token           TEXT UNIQUE
expires_at      TIMESTAMP
created_at      TIMESTAMP
```

---

## Endpoints de l'API

### Authentification

| Méthode | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/adapter-signup` | Créer un compte via OAuth |
| POST | `/api/v1/auth/challenge` | Obtenir un challenge à signer |
| POST | `/api/v1/auth/verify-challenge` | Vérifier le challenge signé |
| GET | `/api/v1/auth/me` | Obtenir l'utilisateur courant |
| POST | `/api/v1/auth/logout` | Terminer la session |
| GET | `/api/v1/auth/oauth/github` | Initier l'OAuth GitHub |
| GET | `/api/v1/auth/oauth/github/callback` | Callback OAuth |

### Profils

| Méthode | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/profiles` | Lister les profils de l'utilisateur |
| POST | `/api/v1/profiles` | Créer un profil |
| GET | `/api/v1/profiles/:id` | Obtenir un profil |
| PUT | `/api/v1/profiles/:id` | Mettre à jour un profil |
| DELETE | `/api/v1/profiles/:id` | Supprimer un profil |
| POST | `/api/v1/profiles/:id/share` | Générer un jeton de partage |

---

## Communication avec l'extension

### Types de messages

| Type | Direction | Description |
|------|-----------|-------------|
| `Idiomark_CHECK_EXTENSION` | Web → Extension | Vérifier si l'extension est installée |
| `Idiomark_EXTENSION_READY` | Extension → Web | Statut de l'extension |
| `Idiomark_IDENTITY_TRANSFER` | Web → Extension | Envoyer l'identité après OAuth |
| `Idiomark_IDENTITY_TRANSFER_RESULT` | Extension → Web | Résultat du transfert |
| `Idiomark_REQUEST_SYNC` | Web → Extension | Déclencher la synchronisation du profil |
| `Idiomark_SYNC_RESULT` | Extension → Web | Résultat de la synchronisation |

---

## Limitations connues

| Limitation | Statut | Plan |
|------------|--------|------|
| OAuth GitHub uniquement | Actuel | Ajouter Twitter, Discord, etc. |
| Pas de limitation de débit | À faire | Ajouter avant la production |
| Stockage des challenges en mémoire | Actuel | Remplacer par Redis |
| Pas de 2FA | Futur | T2 2026 |
| Pas d'interface de gestion des sessions | Futur | Afficher/révoquer les sessions |

---

## Tests

### Tests unitaires

```bash
cd packages/api && pnpm test
```

### Tests E2E

```bash
cd web && pnpm e2e cloud
```

### Tests manuels

1. Démarrez l'API : `cd packages/api && pnpm dev`
2. Démarrez le web : `cd web && pnpm dev`
3. Visitez : http://localhost:3001/cloud
4. Cliquez sur GitHub → complétez l'OAuth
5. Vérifiez que le tableau de bord affiche les informations utilisateur

---

## Liste de vérification de déploiement

- [ ] Configurer l'application OAuth GitHub
- [ ] Définir les variables d'environnement
- [ ] Exécuter les migrations de base de données
- [ ] Activer HTTPS
- [ ] Configurer les origines CORS
- [ ] Mettre en place Redis pour les challenges
- [ ] Ajouter la limitation de débit
- [ ] Configurer la journalisation

---

## Historique des commits

| SHA | Description |
|-----|-------------|
| `437d131` | Challenge-based authentication |
| `55e5d5a` | Cloud nav link |
| `a4cb3ad` | Cloud dashboard page |
| `c0788f0` | Extension identity storage |
| `e726621` | Simplified popup UI |
| `982517f` | Integration tests |
| `4d4eb92` | Match main site aesthetic |
| `9097814` | Raw JSON toggle |
| `e5ab0c2` | Logout + delete confirmation |
| `cf5d8c0` | Frontend redesign |

---

## Prochaines étapes

1. **OAuth réel** - Ajouter Twitter, Discord, Bluesky
2. **Limitation de débit** - Protéger les endpoints d'authentification
3. **Redis** - Remplacer le stockage des challenges en mémoire
4. **2FA** - Authentification à deux facteurs
5. **Gestion des sessions** - Afficher/révoquer les sessions
6. **Journal d'audit** - Suivi des événements de sécurité
