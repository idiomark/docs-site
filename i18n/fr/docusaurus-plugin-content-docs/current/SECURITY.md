# Documentation de sécurité Idiomark

**Version** : 1.0.0 | **Dernière mise à jour** : 2026-02-10

Ce document présente les considérations de sécurité, les bonnes pratiques et les recommandations de mise en œuvre pour Idiomark.

---

## Table des matières

1. [Vue d'ensemble](#overview)
2. [Confidentialité des données](#data-privacy)
3. [Sécurité OAuth](#oauth-security)
4. [Sécurité des fichiers](#file-security)
5. [Sécurité des API](#api-security)
6. [Bonnes pratiques de confidentialité](#privacy-best-practices)
7. [Liste de contrôle d'audit de sécurité](#security-audit-checklist)
8. [Signalement des vulnérabilités](#vulnerability-reporting)

---

## Vue d'ensemble {#overview}

Idiomark repose sur une architecture **privacy-first**. Le protocole privilégie le contrôle par l'utilisateur, la minimisation des données et un traitement transparent des données tout au long du cycle d'extraction, d'analyse et d'inférence.

### Principes de sécurité

1. **Contrôle utilisateur** : les utilisateurs sont propriétaires de leurs données et de leurs profils de personnalité
2. **Minimisation des données** : seules les données nécessaires sont collectées et traitées
3. **Transparence** : toute collecte et tout traitement de données sont explicités
4. **Pas de stockage brut permanent** : les données des plateformes sont traitées, non archivées
5. **Sécurisé par défaut** : toutes les implémentations suivent les bonnes pratiques de sécurité

---

## Confidentialité des données {#data-privacy}

### Quelles données sont collectées

Idiomark collecte des **données de personnalité dérivées** à partir de contenus de plateformes publics ou détenus par l'utilisateur. Le protocole ne conserve pas de manière permanente le contenu brut des plateformes.

| Type de données | Source | Durée de stockage | Politique de conservation |
|-----------|--------|------------------|------------------|
| **Contenu public** | Twitter, GitHub, Reddit | Transitoire (traité immédiatement) | Non conservé |
| **Métadonnées utilisateur** | API des plateformes | Session uniquement | Effacées à la fin |
| **Jetons OAuth** | Autorisation de la plateforme | Stockage sécurisé uniquement | Révocables |
| **Fichiers Idiomark** | Analyse générée | Contrôle utilisateur | Gérées par l'utilisateur |

### Classification des données

```
┌─────────────────────────────────────────────────────────────┐
│                  CLASSIFICATION DES DONNÉES                  │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  DONNÉES PUBLIQUES    ← tweets, issues, commentaires (publics) │
│       ↓                                                    │
│  DONNÉES DÉRIVÉES     ← métriques de personnalité (agrégées)  │
│       ↓                                                    │
│  DONNÉES SENSIBLES    ← jetons OAuth, identifiants (protégés)│
│       ↓                                                    │
│  DONNÉES PERSONNELLES ← identité, préférences (privées)       │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Recommandations de stockage des données

#### Données brutes des plateformes

Elles ne **DOIVENT PAS** être stockées de manière permanente. Le contenu brut des plateformes (tweets, issues, commentaires) doit :

1. Être récupéré et traité en mémoire
2. Être converti immédiatement en format normalisé
3. Être supprimé après l'extraction de la personnalité

```typescript
// BAD : stockage des données brutes de la plateforme
const rawTweets = await fetchTweets()
await db.save('raw_tweets', rawTweets) // ❌ Violation de la vie privée

// GOOD : traiter puis supprimer
const rawTweets = await fetchTweets()
const normalized = rawTweets.map(t => normalize(t))
const personality = await analyze(normalized)
// rawTweets est libéré par le garbage collector ✅
```

#### Stockage des fichiers Idiomark

Les fichiers Idiomark contiennent des **métriques de personnalité dérivées**, pas de contenu brut. Lors du stockage de fichiers Idiomark :

1. Utilisez un stockage contrôlé par l'utilisateur (système de fichiers local, cloud fourni par l'utilisateur)
2. Implémentez un chiffrement optionnel pour les déploiements sensibles
3. Incluez un horodatage de métadonnées pour la traçabilité

```typescript
// Stockage recommandé des fichiers Idiomark
interface IdiomarkStorage {
  save(file: IdiomarkFile, options: {
    encrypt?: boolean,
    key?: string,
    location: 'local' | 'user-cloud'
  }): Promise<void>
}
```

### Politique de conservation

| Type de données | Durée de conservation | Mécanisme de suppression |
|-----------|------------------|--------------------|
| Contenu brut de plateforme | 0 seconde | Immédiate après traitement |
| Données de session | 24 heures | Nettoyage automatique de session |
| Jetons OAuth | Jusqu'à révocation | Révocation initiée par l'utilisateur |
| Fichiers Idiomark | Indéfinie | Suppression contrôlée par l'utilisateur |
| Résultats de tâches | 7 jours | Nettoyage automatique |

---

## Sécurité OAuth {#oauth-security}

### Flux PKCE (recommandé)

Les implémentations d'Idiomark DOIVENT utiliser **PKCE (Proof Key for Code Exchange)** pour tous les flux OAuth 2.0 qui le prennent en charge.

#### Exemple d'implémentation

```typescript
// Génération du code verifier et du code challenge
async function generatePKCE() {
  // 1. Créer le code verifier (aléatoire cryptographique)
  const codeVerifier = generateRandomString(43)

  // 2. Créer le code challenge (hachage SHA-256)
  const encoder = new TextEncoder()
  const data = encoder.encode(codeVerifier)
  const digest = await crypto.subtle.digest('SHA-256', data)
  const codeChallenge = base64URLEncode(digest)

  return { codeVerifier, codeChallenge }
}

// Requête d'autorisation
const authUrl = `https://platform.com/oauth/authorize?` + new URLSearchParams({
  response_type: 'code',
  client_id: CLIENT_ID,
  redirect_uri: REDIRECT_URI,
  scope: 'tweet.read users.read',
  state: generateState(),
  code_challenge: codeChallenge,
  code_challenge_method: 'S256'
})
```

### Gestion des jetons

#### Stockage sécurisé

Les jetons OAuth DOIVENT être stockés de manière sécurisée :

```typescript
// Configuration basée sur l'environnement
const oauthConfig = {
  clientId: process.env.PLATFORM_CLIENT_ID,
  clientSecret: process.env.PLATFORM_CLIENT_SECRET, // Côté serveur uniquement
  redirectUri: process.env.PLATFORM_REDIRECT_URI
}

// Stockage des jetons (jamais exposé au client)
interface TokenStorage {
  getToken(userId: string): Promise<string | null>
  setToken(userId: string, token: string): Promise<void>
  deleteToken(userId: string): Promise<void>
}
```

#### Cycle de vie des jetons

```typescript
// Rafraîchissement de jeton avec gestion des erreurs
async function refreshAccessToken(refreshToken: string) {
  try {
    const response = await fetch(tokenEndpoint, {
      method: 'POST',
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
        client_id: clientId,
        client_secret: clientSecret
      })
    })

    if (!response.ok) {
      // Révoquer le jeton en cas d'échec du rafraîchissement
      await revokeToken(refreshToken)
      throw new Error('Token refresh failed')
    }

    return await response.json()
  } catch (error) {
    // Effacer le stockage local des jetons
    await tokenStorage.delete(userId)
    throw error
  }
}
```

### Limitation des scopes

Les implémentations d'Idiomark DOIVENT demander les **scopes strictement nécessaires** :

| Plateforme | Scopes requis | Finalité |
|----------|-----------------|---------|
| Twitter | `tweet.read`, `users.read` | Lire les tweets et le profil utilisateur |
| GitHub | `read:user`, `repo` (statut uniquement) | Lire le profil utilisateur et les métadonnées de dépôt |
| Reddit | `history`, `read` | Lire l'historique des publications de l'utilisateur |

```typescript
// Configuration des scopes par plateforme
const SCOPE_LIMITS = {
  twitter: ['tweet.read', 'users.read', 'like.read'],
  github: ['read:user', 'read:org', 'public_repo'],
  reddit: ['history', 'read', 'subscribe']
}

function validateScopes(platform: string, scopes: string[]) {
  const allowed = SCOPE_LIMITS[platform]
  const invalid = scopes.filter(s => !allowed.includes(s))

  if (invalid.length > 0) {
    throw new Error(`Invalid scopes for ${platform}: ${invalid.join(', ')}`)
  }
}
```

### Sécurité du paramètre state

Utilisez toujours un paramètre state sécurisé et imprévisible :

```typescript
// Génération d'un state cryptographiquement sécurisé
function generateState(): string {
  const array = new Uint8Array(16)
  crypto.getRandomValues(array)
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

// Stocker le state côté serveur pour vérification
interface StateStore {
  set(state: string, timestamp: number): void
  get(state: string): { timestamp: number } | null
  delete(state: string): void
}

// Vérifier le state dans le callback
async function handleCallback(code: string, state: string, redirectUri: string) {
  const stored = stateStore.get(state)

  if (!stored) {
    throw new Error('Invalid state parameter')
  }

  // Vérifier l'âge du state (rejet après 10 minutes)
  if (Date.now() - stored.timestamp > 10 * 60 * 1000) {
    stateStore.delete(state)
    throw new Error('State expired')
  }

  stateStore.delete(state)

  // Poursuivre l'échange de jetons...
}
```

---

## Sécurité des fichiers {#file-security}

### Structure du fichier Idiomark

Le format de fichier `.idiomark` est conçu pour être **autoporteur** et **sûr** :

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 1250,
      "timeframe": {
        "from": "2023-01-01T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": {},
    "patterns": {},
    "domains": [],
    "values": [],
    "knowledge": {}
  },
  "signature": "<hash>"
}
```

### Intégrité des fichiers

Les fichiers Idiomark DEVRAIENT inclure une signature pour la vérification d'intégrité :

```typescript
// Génération de la signature
import { createHash } from 'crypto'

function signIdiomarkFile(idiomarkData: IdiomarkFile): string {
  // Exclure le champ signature du hachage
  const { signature, ...dataToSign } = idiomarkData

  // Trier les clés pour un hachage cohérent
  const normalized = JSON.stringify(dataToSign, Object.keys(dataToSign).sort())

  // Créer le hachage SHA-256
  return createHash('sha256').update(normalized).digest('hex')
}

// Vérification de la signature
function verifyIdiomarkFile(idiomarkData: IdiomarkFile): boolean {
  const { signature } = idiomarkData

  if (!signature) {
    return false // Les fichiers non signés ne sont pas approuvés
  }

  const computed = signIdiomarkFile(idiomarkData)
  return computed === signature
}
```

### Traitement des données sensibles

Les fichiers Idiomark NE DEVRAIENT PAS contenir :

- **Du contenu brut de plateforme** (tweets, publications, commentaires verbatim)
- **Des identifiants privés** (clés API, jetons)
- **Des données personnelles identifiables** (PII) au-delà des métadonnées nécessaires
- **Du contenu de tiers** (contenu d'utilisateurs autres que l'entité)

```typescript
// Assainissement du contenu avant génération du Idiomark
function sanitizeContent(content: NormalizedContent[]): SanitizedContent[] {
  return content.map(item => ({
    id: item.id,
    text: item.text,
    // Supprimer les données brutes de la plateforme
    timestamp: item.timestamp,
    metrics: item.metrics,
    metadata: {
      language: item.metadata?.language,
      // Supprimer les métadonnées sensibles
      hashtags: item.metadata?.hashtags,
      mentions: item.metadata?.mentions
    }
  }))
}
```

### Chiffrement des fichiers (optionnel)

Pour les déploiements sensibles, les fichiers Idiomark peuvent être chiffrés :

```typescript
// Chiffrement optionnel AES-256-GCM
import { createCipheriv, createDecipheriv, randomBytes, scrypt } from 'crypto'

async function encryptIdiomarkFile(
  idiomarkData: IdiomarkFile,
  password: string
): Promise<{ data: Buffer; iv: Buffer; salt: Buffer }> {
  const salt = randomBytes(16)
  const iv = randomBytes(16)

  // Dériver la clé du mot de passe
  const key = await scrypt(password, salt, 32) as Buffer

  // Chiffrer les données
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const plaintext = JSON.stringify(idiomarkData)
  const encrypted = Buffer.concat([
    cipher.update(plaintext, 'utf8'),
    cipher.final()
  ])
  const authTag = cipher.getAuthTag()

  return {
    data: Buffer.concat([encrypted, authTag]),
    iv,
    salt
  }
}
```

---

## Sécurité des API {#api-security}

### Limitation de débit

Tous les adaptateurs de plateforme DOIVENT respecter les limites de débit des plateformes :

```typescript
// Limitation de débit Twitter (300 requêtes par 3 heures)
interface RateLimiter {
  requests: number
  maxRequests: number
  windowStart: number
  windowDuration: number
}

async function checkRateLimit(limiter: RateLimiter): Promise<void> {
  const now = Date.now()
  const windowElapsed = now - limiter.windowStart

  // Réinitialiser la fenêtre si expirée
  if (windowElapsed > limiter.windowDuration) {
    limiter.requests = 0
    limiter.windowStart = now
  }

  // Attendre si la limite est atteinte
  if (limiter.requests >= limiter.maxRequests) {
    const waitTime = limiter.windowDuration - windowElapsed
    await sleep(waitTime)
    limiter.requests = 0
    limiter.windowStart = Date.now()
  }

  limiter.requests++
}
```

#### Limites spécifiques aux plateformes

| Plateforme | Limite de débit | Implémentation |
|----------|-----------|----------------|
| Twitter | 300 req / 3 h | Fenêtre glissante |
| GitHub | 5000 req / h | Basée sur les en-têtes |
| Reddit | 60 req / min | Fenêtre fixe |

### Validation des entrées

Toutes les entrées d'API DOIVENT être validées :

```typescript
// Validation des plateformes
const SUPPORTED_PLATFORMS = ['twitter', 'github', 'reddit'] as const

function validatePlatforms(platforms: string[]): ValidationResult {
  if (!platforms || platforms.length === 0) {
    return { valid: false, error: 'At least one platform required' }
  }

  const invalid = platforms.filter(p => !SUPPORTED_PLATFORMS.includes(p as any))
  if (invalid.length > 0) {
    return { valid: false, error: `Invalid platforms: ${invalid.join(', ')}` }
  }

  return { valid: true }
}

// Validation de la taille d'échantillon
function validateSampleSize(size: number): ValidationResult {
  if (size < 10) return { valid: false, error: 'Minimum 10 items required' }
  if (size > 10000) return { valid: false, error: 'Maximum 10000 items allowed' }
  return { valid: true }
}

// Validation des noms de fichiers
function validateFilename(filename: string): ValidationResult {
  if (!filename || filename.length === 0 || filename.length > 255) {
    return { valid: false, error: 'Filename must be 1-255 characters' }
  }

  // Empêcher la traversée de chemins
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    return { valid: false, error: 'Invalid filename characters' }
  }

  // Empêcher les extensions exécutables
  if (/\.(exe|sh|bat|cmd|ps1)$/i.test(filename)) {
    return { valid: false, error: 'Executable files not allowed' }
  }

  return { valid: true }
}
```

### Authentification

Pour les déploiements en production, implémentez une authentification d'API :

```typescript
// Middleware d'authentification par clé API
interface APIKey {
  key: string
  userId: string
  rateLimit: number
  scopes: string[]
}

async function authenticateAPI(request: Request): Promise<APIKey | null> {
  const apiKey = request.headers.get('X-API-Key')

  if (!apiKey) {
    return null
  }

  // Recherche de la clé en base de données
  const key = await db.apiKeys.findUnique({ where: { key: apiKey } })

  if (!key || key.revoked) {
    return null
  }

  // Vérifier la limite de débit
  const usage = await db.apiUsage.count({
    where: { apiKeyId: key.id, timestamp: { gte: Date.now() - 3600000 } }
  })

  if (usage >= key.rateLimit) {
    throw new Error('Rate limit exceeded')
  }

  return key
}
```

### Gestion des erreurs

N'exposez jamais d'informations sensibles dans les messages d'erreur :

```typescript
// BAD : exposition de détails internes
return NextResponse.json({
  error: 'Database connection failed: Connection refused at localhost:5432'
}, { status: 500 })

// GOOD : message d'erreur générique
return NextResponse.json({
  error: 'Internal server error',
  code: 'INTERNAL_ERROR'
}, { status: 500 })

// En développement, utiliser une journalisation verbeuse côté serveur
console.error('Database error:', {
  message: error.message,
  stack: error.stack,
  timestamp: new Date().toISOString()
})
```

---

## Bonnes pratiques de confidentialité {#privacy-best-practices}

### Consentement utilisateur

Un consentement explicite DOIT être obtenu avant toute extraction de données :

```typescript
interface ConsentRecord {
  userId: string
  platforms: string[]
  timestamp: number
  ipAddress: string
  userAgent: string
}

// Suivi du consentement
async function recordConsent(
  userId: string,
  platforms: string[],
  request: Request
): Promise<void> {
  const consent: ConsentRecord = {
    userId,
    platforms,
    timestamp: Date.now(),
    ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
    userAgent: request.headers.get('user-agent') || 'unknown'
  }

  await db.consents.create({ data: consent })
}

// Vérification du consentement
async function checkConsent(userId: string, platform: string): Promise<boolean> {
  const consent = await db.consents.findFirst({
    where: {
      userId,
      platforms: { has: platform }
    }
  })

  return !!consent
}
```

### Droit à la suppression

Les utilisateurs DOIVENT pouvoir supprimer leurs données :

```typescript
// Conformité GDPR/CCPA
async function deleteUserData(userId: string): Promise<void> {
  // Supprimer les fichiers Idiomark
  await db.idiomarkFiles.deleteMany({ where: { userId } })

  // Supprimer les enregistrements de consentement
  await db.consents.deleteMany({ where: { userId } })

  // Supprimer les jetons OAuth
  await db.oauthTokens.deleteMany({ where: { userId } })

  // Supprimer l'historique des tâches
  await db.extractionJobs.deleteMany({ where: { userId } })

  // Journaliser la suppression pour audit
  await db.auditLog.create({
    data: {
      action: 'DELETE_USER_DATA',
      userId,
      timestamp: Date.now(),
      reason: 'User request'
    }
  })
}
```

### Portabilité des données

Les utilisateurs DOIVENT pouvoir exporter leurs données :

```typescript
// Fonctionnalité d'export des données
async function exportUserData(userId: string): Promise<DataExport> {
  const [idiomarkFiles, consents, jobs] = await Promise.all([
    db.idiomarkFiles.findMany({ where: { userId } }),
    db.consents.findMany({ where: { userId } }),
    db.extractionJobs.findMany({ where: { userId } })
  ])

  return {
    format: 'idiomark-export',
    version: '1.0',
    exportedAt: new Date().toISOString(),
    data: {
      idiomarkFiles,
      consents,
      jobs
    }
  }
}
```

### Analyse préservant la confidentialité

Utilisez l'agrégation et l'anonymisation :

```typescript
// Métriques anonymisées
interface AnonymizedMetrics {
  sampleSize: number
  timeframe: { from: string; to: string }
  platform: string
  // Aucun identifiant utilisateur
}

// Confidentialité différentielle pour les métriques
function addNoise(value: number, epsilon: number = 0.1): number {
  // Ajouter un bruit de Laplace pour la confidentialité différentielle
  const scale = 1 / epsilon
  const u = Math.random() - 0.5
  return value + -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u))
}
```

---

## Liste de contrôle d'audit de sécurité {#security-audit-checklist}

### Revue d'implémentation

- [ ] OAuth 2.0 avec PKCE implémenté
- [ ] Validation du paramètre state
- [ ] Stockage des jetons sécurisé (jamais exposé au client)
- [ ] Limitation de débit implémentée par plateforme
- [ ] Validation des entrées sur tous les points d'entrée API
- [ ] Encodage des sorties pour prévenir le XSS
- [ ] Prévention des injections SQL (requêtes paramétrées)
- [ ] Protection CSRF pour les opérations modifiant l'état

### Protection des données

- [ ] Données brutes de plateforme non stockées de manière permanente
- [ ] Fichiers Idiomark sans contenu brut
- [ ] Consentement utilisateur obtenu avant extraction
- [ ] Droit à la suppression implémenté
- [ ] Fonctionnalité d'export des données disponible
- [ ] Options de chiffrement disponibles pour les déploiements sensibles
- [ ] Journalisation d'audit des événements de sécurité

### Sécurité des API

- [ ] Authentification par clé API en production
- [ ] Limitation de débit par clé API
- [ ] Limites de taille des requêtes
- [ ] Configurations de délai d'attente
- [ ] Messages d'erreur sans détails internes
- [ ] En-têtes de sécurité (CORS, CSP, etc.)
- [ ] HTTPS uniquement en production

### Adaptateurs de plateforme

- [ ] Scopes minimaux demandés
- [ ] Limites de débit des plateformes respectées
- [ ] Rafraîchissement des jetons implémenté
- [ ] Gestion des erreurs pour les échecs d'API
- [ ] Support de pagination pour les grands jeux de données
- [ ] Gestion des délais d'attente réseau

### Conformité

- [ ] Conformité GDPR (utilisateurs UE)
- [ ] Conformité CCPA (utilisateurs californiens)
- [ ] Politique de confidentialité publiée
- [ ] Conditions d'utilisation publiées
- [ ] Politique de cookies (le cas échéant)
- [ ] Accord de traitement des données disponible

---

## Signalement des vulnérabilités {#vulnerability-reporting}

### Divulgation responsable

Si vous découvrez une vulnérabilité de sécurité, merci de la signaler de manière responsable.

### Processus de signalement

1. **E-mail** : envoyez les détails à `security@idiomark.org`
2. **À inclure** : description, étapes de reproduction, évaluation d'impact
3. **Délai** : nous visons une réponse sous 48 heures
4. **Divulgation** : divulgation coordonnée après déploiement du correctif

### Politique de sécurité

- Nous étudions toutes les vulnérabilités signalées
- Nous créditons les chercheurs dans nos avis de sécurité
- Nous travaillons avec les chercheurs pour comprendre et corriger les problèmes
- Nous préservons la confidentialité pendant le processus de correction

### Bug bounty

Nous n'avons actuellement pas de programme formel de bug bounty. Cependant, nous reconnaissons la divulgation responsable et pouvons offrir des récompenses pour les vulnérabilités critiques, à notre discrétion.

### Avis de sécurité

Les avis de sécurité passés seront publiés à l'adresse :
```
https://github.com/idiomark/security-advisories
```

---

## Ressources supplémentaires

### Documentation associée

- [Spécification Idiomark](./spec.md) — Spécification complète du protocole
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [PKCE RFC 7636](https://datatracker.ietf.org/doc/html/rfc7636)

### Standards de sécurité

- **OWASP Top 10** : risques de sécurité des applications web
- **OWASP ASVS** : standard de vérification de la sécurité applicative
- **GDPR** : Règlement général sur la protection des données
- **CCPA** : California Consumer Privacy Act

### Contact

Pour toute question ou préoccupation de sécurité :
- E-mail : `security@idiomark.org`
- Clé PGP : disponible sur le serveur de clés

---

**Copyright (C) 2026 Contributeurs Idiomark. Sous licence BUSL 1.1.**
