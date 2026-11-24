# Démarrage rapide : authentification et chiffrement

**Version :** 1.0.0
**Dernière mise à jour :** 13/02/2025
**Temps de lecture :** ~10 minutes

---

## Vue d'ensemble

Idiomark implémente un **système d'authentification et de chiffrement personnalisé** avec ces fonctionnalités clés :

| Fonctionnalité | Implémentation |
|----------|----------------|
| **Mode invité** | Sessions Redis (TTL d'une heure) |
| **Authentification** | Hachage de mots de passe scrypt + tokens JWT |
| **Chiffrement** | AES-256-GCM (clés par utilisateur) |
| **MFA** | TOTP (RFC 6238) - compatible Google Authenticator |
| **Conformité** | Conforme RGPD, BIPA, CCPA dès la conception |

**Décision de conception clé :** le chiffrement par utilisateur signifie que **même nous ne pouvons pas lire les données des utilisateurs**.

---

## Installation en 5 minutes

### 1. Cloner et installer

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
pnpm install
```

### 2. Démarrer les services (Docker)

```bash
docker-compose up -d
# Starts PostgreSQL (port 5432) and Redis (port 6379)
```

### 3. Initialiser la base de données

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 4. Démarrer les serveurs de développement

```bash
# Terminal 1: API server (port 3000)
cd packages/api && pnpm dev

# Terminal 2: Web app (port 3001)
cd web && pnpm dev
```

### 5. Vérifier l'installation

```bash
# Check API health
curl http://localhost:3000/api/health

# Open web app
open http://localhost:3001
```

---

## Concepts clés (en 5 minutes)

### Flux invité

```
User uploads Idiomark file
    ↓
Guest session created (Redis, 1hr TTL)
    ↓
Personality extracted
    ↓
Results saved to guest session
    ↓
Prompt: "Create account to save"
    ↓
[User clicks signup → Migration]
```

Les **sessions invité** sont un stockage temporaire dans Redis. Lorsque les utilisateurs s'inscrivent, leurs données sont :
1. Migrées vers PostgreSQL
2. Chiffrées avec leur clé personnelle
3. La session invité est expirée

---

### Flux d'authentification

```
User enters email/password
    ↓
scrypt verification (N=16384)
    ↓
JWT token generated (30-day expiry)
    ↓
Token stored in httpOnly cookie
    ↓
Subsequent requests verified
```

**Points clés :**
- Mots de passe hachés avec **scrypt** (résistant à la mémoire et à la force brute)
- Tokens JWT stockés dans des **cookies httpOnly** (le XSS ne peut pas les voler)
- Les tokens expirent après **30 jours**

---

### Flux de chiffrement

```
User signup
    ↓
Unique 32-byte encryption key generated
    ↓
Key stored in user_encryption_keys table
    ↓
[User creates profile]
    ↓
Personality data encrypted with user's key
    ↓
Only ciphertext stored in database
    ↓
[User logs in later]
    ↓
Data decrypted with user's key
```

**Point critique :** chaque utilisateur possède sa propre clé. Même les administrateurs de la base de données ne peuvent pas lire les données de personnalité.

---

## Tâches courantes (copier-coller)

### Créer une session invité

```typescript
// packages/api/src/lib/session-store.ts
import { createGuestSession } from './session-store'

const session = await createGuestSession({
  idiomarkData: { ... },
  results: { ... },
})

// Response:
{
  "id": "guest_abc123...",
  "expiresAt": "2025-02-13T11:00:00.000Z"
}
```

**Point de terminaison API :** `POST /api/v1/guest-sessions`

---

### Inscrire un utilisateur

```bash
curl -X POST http://localhost:3000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123",
    "consents": {
      "dataProcessing": true,
      "marketing": false
    }
  }'
```

**Réponse :**
```json
{
  "userId": "550e8400-...",
  "sessionToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Transfert invité :** incluez `Cookie: guest_session_id=<id>` pour migrer les données invité.

---

### Connecter un utilisateur

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }'
```

**Réponse :** définit le cookie `session_token` (httpOnly)

---

### Créer un profil chiffré

```typescript
// packages/api/src/utils/aes-gcm.ts
import { encrypt, generateKey } from './aes-gcm'

// Get user's encryption key
const userKey = await getUserEncryptionKey(userId)

// Encrypt personality data
const encrypted = encrypt(personalityData, userKey)

// Store in database
await pg.query(
  'INSERT INTO profiles (user_id, personality_encrypted, iv, tag) VALUES ($1, $2, $3, $4)',
  [userId, encrypted.ciphertext, encrypted.iv, encrypted.tag]
)
```

**Point de terminaison API :** `POST /api/v1/profiles` (authentification requise)

---

### Activer le MFA (TOTP)

```bash
# Step 1: Initiate setup
curl -X POST http://localhost:3000/api/v1/mfa/setup \
  -H "Cookie: session_token=<token>"

# Response: { "token": "verification_token_from_email" }

# Step 2: Complete setup (with TOTP code)
curl -X POST http://localhost:3000/api/v1/mfa/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: session_token=<token>" \
  -d '{
    "token": "verification_token_from_email",
    "code": "123456"
  }'
```

**Réponse :**
```json
{
  "secret": "encrypted_secret...",
  "uri": "otpauth://totp/...",
  "backupCodes": ["12345678", ...]
}
```

---

## Intégration frontend

### Utiliser le contexte d'authentification

```typescript
// web/app/page.tsx
'use client'

import { useAuth } from '@/app/providers/auth-provider'

export default function MyPage() {
  const { user, isAuthenticated, isLoading } = useAuth()

  if (isLoading) return <div>...</div>
  if (!isAuthenticated) return <div>Please sign in</div>

  return <div>Welcome, {user.email}</div>
}
```

### Bouton de sauvegarde sensible à l'authentification

```typescript
// web/components/playground/save-button.tsx
import { SaveButton } from '@/components/playground/save-button'

<SaveButton
  idiomarkData={myPersonalityData}
  filename="my-profile.idiomark.json"
/>
```

**Comportement :**
- **Invités :** invite de téléchargement + appel à l'action de création de compte
- **Connecté :** sauvegarde dans le stockage cloud chiffré

---

## Variables d'environnement

**Minimum pour le développement :**

```bash
# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=idiomark_protocol
POSTGRES_USER=idiomark_user
POSTGRES_PASSWORD=dev_password_123

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=dev_password_123
REDIS_DB=0

# API
API_PORT=3000
NODE_ENV=development
JWT_SECRET=dev_jwt_secret_minimum_32_characters

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**Générer des secrets :**

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database password (24+ bytes)
openssl rand -base64 24

# Redis password (24+ bytes)
openssl rand -base64 24
```

---

## Schéma de la base de données

### users

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  gdpr_consent_at TIMESTAMPTZ,
  marketing_consent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### user_encryption_keys

```sql
CREATE TABLE user_encryption_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key TEXT NOT NULL,          -- Base64-encoded 32-byte key
  algorithm VARCHAR(50) NOT NULL DEFAULT 'aes-256-gcm',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### profiles

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  cloud_id VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  idiomark_version VARCHAR(50) NOT NULL,
  personality_encrypted TEXT NOT NULL,  -- AES-256-GCM ciphertext
  iv VARCHAR(255) NOT NULL,               -- Initialization vector
  tag VARCHAR(255) NOT NULL,              -- Authentication tag
  encrypted_at TIMESTAMPTZ NOT NULL,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### user_mfa

```sql
CREATE TABLE user_mfa (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  secret_encrypted TEXT NOT NULL,     -- TOTP secret (encrypted)
  uri_encrypted TEXT NOT NULL,        -- otpauth:// URI (encrypted)
  backup_codes_encrypted TEXT,       -- Backup codes (encrypted)
  iv VARCHAR(255) NOT NULL,
  tag VARCHAR(255) NOT NULL,
  verified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## Référence rapide des points de terminaison API

### Sessions invité

| Méthode | Point de terminaison | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/v1/guest-sessions | ❌ | Créer une session invité |
| GET | /api/v1/guest-sessions/:id | ❌ | Obtenir une session invité |
| PATCH | /api/v1/guest-sessions/:id | ❌ | Mettre à jour une session invité |
| DELETE | /api/v1/guest-sessions/:id | ❌ | Expirer une session invité |

### Authentification

| Méthode | Point de terminaison | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/v1/auth/signup | ❌ | Créer un compte |
| POST | /api/v1/auth/login | ❌ | Se connecter |
| POST | /api/v1/auth/logout | ❌ | Se déconnecter |

### Profils

| Méthode | Point de terminaison | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/v1/profiles | ✅ | Lister les profils |
| GET | /api/v1/profiles/:id | ✅ | Obtenir un profil (déchiffre) |
| POST | /api/v1/profiles | ✅ | Créer un profil (chiffre) |
| PUT | /api/v1/profiles/:id | ✅ | Mettre à jour un profil |
| DELETE | /api/v1/profiles/:id | ✅ | Supprimer un profil |
| POST | /api/v1/profiles/:id/share | ✅ | Générer un token de partage |
| GET | /api/v1/profiles/import/:token | ✅ | Importer un profil partagé |

### MFA

| Méthode | Point de terminaison | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/v1/mfa/status | ✅ | Vérifier si le MFA est activé |
| POST | /api/v1/mfa/setup | ✅ | Démarrer la configuration du MFA |
| POST | /api/v1/mfa/enable | ✅ | Terminer la configuration du MFA |
| POST | /api/v1/mfa/disable | ✅ | Désactiver le MFA |
| POST | /api/v1/mfa/verify | ✅ | Vérifier un code TOTP |

---

## Limites de débit

| Point de terminaison | Limite | Fenêtre | Portée |
|----------|-------|--------|-------|
| POST /auth/signup | 5/heure | 1 heure | Adresse IP |
| POST /auth/login | 20/heure | 1 heure | Adresse IP |
| POST /guest-sessions | 5/heure | 1 heure | Adresse IP |
| PATCH /guest-sessions/:id | 20/heure | 1 heure | Adresse IP |

**En-têtes de réponse (en cas de limitation) :**
```http
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 3
X-RateLimit-Reset: 1739462400
```

---

## Liste de contrôle sécurité

### Développement

- [ ] Variables d'environnement définies (utilisez `.env` en local)
- [ ] Le mot de passe PostgreSQL n'est PAS `dev_password_123` (générez-en un nouveau)
- [ ] Le mot de passe Redis n'est PAS `dev_password_123` (générez-en un nouveau)
- [ ] JWT_SECRET n'est PAS `dev_jwt_secret_...` (générez-en un nouveau)
- [ ] `NODE_ENV=development` (empêche les flags de production)

### Production

- [ ] `NODE_ENV=production`
- [ ] Mot de passe de la base de données : 24+ octets aléatoires
- [ ] Mot de passe Redis : 24+ octets aléatoires
- [ ] JWT_SECRET : 32+ octets aléatoires
- [ ] HTTPS activé (certificat SSL/TLS)
- [ ] Pare-feu configuré (UFW ou fournisseur cloud)
- [ ] Sauvegardes automatisées (quotidiennes)
- [ ] Supervision configurée (Datadog/NewRelic)
- [ ] fail2ban installé (protection contre la force brute)
- [ ] En-têtes CSP configurés
- [ ] Accès à la base de données restreint (liste blanche d'IP)

---

## Dépannage

### Erreur « Module not found »

**Cause :** dépendances circulaires

**Solution :** utilisez un import dynamique
```typescript
// Before
import { encrypt } from './utils/aes-gcm'

// After
const { encrypt } = await import('./utils/aes-gcm')
```

---

### « Rate limit exceeded » pendant les tests

**Cause :** Redis non vidé entre les tests

**Solution :**
```typescript
afterEach(async () => {
  await redis.flushall() // Clear all keys
})
```

---

### Erreur « Guest session not found »

**Cause :** session expirée (TTL d'une heure) ou ID invalide

**Débogage :**
```bash
redis-cli
> GET guest:abc123...
(nil)  # Session doesn't exist
```

---

### Erreur « Authentication tag mismatch »

**Cause :** falsification des données OU mauvaise clé de chiffrement

**Débogage :**
```typescript
// Verify key retrieval
const userKey = await getUserEncryptionKey(userId)
console.log('Key found:', !!userKey)

// Verify IV format
const ivBuffer = Buffer.from(encrypted.iv, 'base64')
console.log('IV length:', ivBuffer.length) // Should be 12
```

---

## Étapes suivantes

1. **Lire l'architecture** - [Documentation d'architecture complète](./architecture)
2. **Consulter l'API** - Référence API (pas encore publiée)
3. **Comprendre la sécurité** - [Documentation sécurité](/SECURITY)
4. **Déployer** - [Guide de déploiement](./deployment)
5. **Contribuer** - [Directives développeur](./developer)

---

## Support

- 📧 **Problèmes :** [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- 💬 **Discord :** canal `#idiomark`
- 📧 **E-mail :** dev@pcol.org

---

## Journal des modifications

| Version | Date | Modifications |
|---------|------|---------|
| 1.0.0 | 13/02/2025 | Guide de démarrage rapide initial |
