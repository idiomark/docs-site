# Stratégie de stockage des tokens

**Date :** 2026-02-12
**Statut :** Spécification technique
**Concerne :** Idiomark Connect, adaptateurs, applications web

## Résumé exécutif

Ce document définit la stratégie de stockage des tokens pour les applications Idiomark. L'approche recommandée est un **modèle hybride** : un stockage sécurisé côté backend avec des tokens de session à courte durée de vie côté frontend.

**Principe clé :** ne jamais stocker de tokens d'accès à longue durée de vie ni de refresh tokens dans le localStorage du navigateur. Utiliser le backend comme coffre-fort à tokens sécurisé.

---

## Modèle de menaces

### Ce contre quoi nous protégeons

| Menace | Description | Niveau de risque |
|--------|-------------|------------|
| **Attaques XSS** | Des scripts malveillants lisent le localStorage | ÉLEVÉ |
| **Attaques CSRF** | falsification de requête intersites | MOYEN |
| **Vol physique de l'appareil** | Accès non autorisé à l'appareil | MOYEN |
| **Attaques MITM** | Interception réseau (atténuée par HTTPS) | FAIBLE |
| **Menace interne** | Employé/administrateur compromis | FAIBLE |

### Ce que nous protégeons

- **Tokens OAuth des plateformes** (Twitter, GitHub, Discord, etc.)
- **Clés API Idiomark Connect**
- **Refresh tokens** pour un accès de longue durée
- **Sessions d'authentification des utilisateurs**

---

## Comparaison : localStorage vs stockage backend

### localStorage / sessionStorage

#### Avantages
- Implémentation simple
- Aucune infrastructure backend nécessaire
- Réduit la charge serveur
- Lecture/écriture rapides

#### Inconvénients
- **Accessible à tout code JavaScript** (vulnérabilité XSS)
- Pas d'expiration automatique (nettoyage manuel requis)
- Non chiffré par défaut
- Partagé entre sous-domaines (fuite potentielle)
- Ne peut pas être révoqué de manière centralisée
- Limité à environ 5-10 Mo

### Stockage backend sécurisé

#### Avantages
- **Protégé contre le XSS** (JavaScript ne peut pas y accéder)
- Capacité de révocation centralisée
- Chiffrement au repos possible
- Journalisation d'audit
- Prend en charge la rotation sécurisée des tokens
- Fonctionne sur tous les appareils

#### Inconvénients
- Nécessite une infrastructure supplémentaire
- Ajoute de la latence aux opérations sur les tokens
- Implémentation plus complexe
- Nécessite une gestion de session sécurisée

---

## Stratégie recommandée : approche hybride

### Architecture {#architecture}

```
┌─────────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────┐      ┌─────────────────┐                       │
│  │   Frontend      │      │  httpOnly Cookie │                       │
│  │   (Next.js)     │◄────►│  (Session Token) │                       │
│  │                 │      │  - 15 min TTL    │                       │
│  │  No sensitive   │      │  - HttpOnly      │                       │
│  │  tokens stored  │      │  - Secure        │                       │
│  │  in memory only │      │  - SameSite      │                       │
│  └────────┬────────┘      └─────────────────┘                       │
│           │                                                        │
└───────────┼────────────────────────────────────────────────────────┘
            │ HTTPS
            │
┌───────────┼────────────────────────────────────────────────────────┐
│           │              BACKEND (Token Vault)                       │
├───────────┼────────────────────────────────────────────────────────┤
│           ▼                                                        │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Secure Storage                             │   │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │   │
│  │  │ Platform    │ │ Platform    │ │ Idiomark Connect         │   │   │
│  │  │ Tokens      │ │ Refresh     │ │ API Keys            │   │   │
│  │  │ (encrypted) │ │ Tokens      │ │ (encrypted)         │   │   │
│  │  └─────────────┘ └─────────────┘ └─────────────────────┘   │   │
│  │                                                             │   │
│  │  - Encryption at rest (AES-256)                             │   │
│  │  - Token rotation on refresh                               │   │
│  │  - Centralized revocation                                   │   │
│  │  - Audit logging                                            │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Token Proxy Layer                           │   │
│  │  GET  /api/tokens/:platform   → Returns proxied request      │   │
│  │  POST /api/tokens/:platform  → Stores new token             │   │
│  │  DEL  /api/tokens/:platform  → Revokes token                │   │
│  └─────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────┘
```

### Types de tokens et emplacements de stockage

| Type de token | Emplacement de stockage | TTL | Stratégie de rotation |
|------------|------------------|-----|-------------------|
| **Access Token** (plateforme) | Backend chiffré | 1-2 heures | Rafraîchissement automatique avec refresh token |
| **Refresh Token** (plateforme) | Backend chiffré | 30-90 jours | Rotation à l'utilisation |
| **Clé API** (Idiomark) | Backend chiffré | Sans expiration | Rotation manuelle |
| **Token de session** (auth utilisateur) | Cookie httpOnly | 15 minutes | Rafraîchissement à l'activité |
| **Token CSRF** | Validateur adossé au serveur | Par session | Régénération pour les opérations sensibles |

---

## Directives d'implémentation {#implementation-guidelines}

### 1. Frontend (navigateur)

```typescript
// ✅ GOOD: No sensitive tokens stored
// Session handled by httpOnly cookie
const response = await fetch('/api/extract', {
  method: 'POST',
  credentials: 'include', // Sends session cookie
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ platform: 'twitter', username })
})

// ❌ BAD: Never do this
localStorage.setItem('twitter_token', token)
localStorage.setItem('api_key', apiKey)
```

### 2. Backend (coffre-fort à tokens)

```typescript
// Secure token storage interface
interface TokenVault {
  // Store encrypted token
  store(userId: string, platform: string, token: OAuthToken): Promise<void>

  // Retrieve token for API proxying
  retrieve(userId: string, platform: string): Promise<OAuthToken | null>

  // Revoke all tokens for user
  revokeAll(userId: string): Promise<void>

  // Rotate refresh token
  rotateRefreshToken(userId: string, platform: string): Promise<string>
}

// Encryption at rest
class EncryptedTokenVault implements TokenVault {
  private encryptionKey: Buffer

  async store(userId: string, platform: string, token: OAuthToken) {
    const encrypted = await this.encrypt(token)
    await db.tokens.create({
      userId,
      platform,
      accessToken: encrypted.accessToken,
      refreshToken: encrypted.refreshToken,
      expiresAt: token.expiresAt
    })
  }
}
```

### 3. Motif du proxy de tokens

```typescript
// Frontend requests data through our backend
// Backend adds the stored token to the outbound request
app.get('/api/proxy/twitter/user', async (req, res) => {
  const userId = req.session.userId

  // Retrieve stored token
  const token = await tokenVault.retrieve(userId, 'twitter')
  if (!token) {
    return res.status(401).json({ error: 'Not connected' })
  }

  // Make request to Twitter with token
  const twitterResponse = await fetch('https://api.twitter.com/2/users/me', {
    headers: { Authorization: `Bearer ${token.accessToken}` }
  })

  return res.json(await twitterResponse.json())
})
```

### 4. Gestion des sessions

```typescript
// httpOnly cookie configuration
app.use(session({
  store: RedisStore({ client: redisClient }),
  secret: process.env.SESSION_SECRET,
  cookie: {
    httpOnly: true,      // Not accessible to JavaScript
    secure: true,        // HTTPS only
    sameSite: 'strict',  // CSRF protection
    maxAge: 15 * 60 * 1000, // 15 minutes
    path: '/'
  },
  rolling: true,         // Reset expiration on activity
  resave: false,
  saveUninitialized: false
}))
```

---

## Liste de contrôle de sécurité

### Pour le développement
- [ ] Aucun token d'accès dans localStorage ou sessionStorage
- [ ] Aucun token dans les URLs ou paramètres de requête
- [ ] Cookies de session httpOnly et sécurisés
- [ ] Tokens CSRF sur les opérations modifiant l'état
- [ ] HTTPS imposé en production

### Pour le backend
- [ ] Tokens chiffrés au repos (AES-256 ou mieux)
- [ ] Identifiants de base de données séparés des identifiants applicatifs
- [ ] Rotation des tokens implémentée
- [ ] Endpoint de révocation centralisée
- [ ] Journalisation d'audit des opérations sur les tokens

### Pour le flux OAuth
- [ ] Utiliser PKCE (Proof Key for Code Exchange)
- [ ] Paramètre state pour prévenir le CSRF
- [ ] Valider redirect_uri
- [ ] Utiliser des URLs de redirection sécurisées et aléatoires
- [ ] Codes d'autorisation à courte durée de vie

---

## Considérations propres à chaque plateforme

### Twitter/X
- Tokens d'accès : 2 heures
- Nécessite la rotation des refresh tokens
- Exigences de sécurité supplémentaires pour l'API v2

### GitHub
- Tokens d'accès : valides jusqu'à révocation (pas d'expiration automatique)
- À stocker côté backend avec expiration manuelle (30 jours recommandés)
- Prend en charge les scopes de tokens

### Discord
- Tokens d'accès : environ 7 jours
- Refresh tokens : 30 jours
- Nécessite le stockage du token de webhook pour les applications bot

---

## Chemin de migration

### État actuel (si vous utilisez localStorage)
1. **Immédiat** : ajouter les endpoints backend de stockage des tokens
2. **Migrer** : migrer en masse les tokens existants vers le backend
3. **Déprécier** : ajouter des avertissements pour l'accès localStorage
4. **Supprimer** : éliminer la gestion des tokens via localStorage

### Calendrier
| Phase | Durée | Action |
|-------|----------|--------|
| 1 | Immédiat | Construire le coffre-fort à tokens backend |
| 2 | 1 semaine | Implémenter le flux OAuth avec stockage backend |
| 3 | 2 semaines | Migrer les utilisateurs existants |
| 4 | 1 mois | Déprécier le motif localStorage |
| 5 | 2 mois | Supprimer les chemins de code localStorage |

---

## Recommandations pour Idiomark Connect

### Principe fondamental
> **« Le navigateur est un environnement non fiable. Tous les identifiants sensibles doivent être stockés côté serveur avec des identifiants de session à courte durée de vie. »**

### Priorités d'implémentation
1. **Phase 1** (MVP) : coffre-fort à tokens backend avec sessions httpOnly
2. **Phase 2** : rotation des tokens et révocation centralisée
3. **Phase 3** : synchronisation multi-appareils avec sauvegarde chiffrée
4. **Phase 4** : module de sécurité matérielle (HSM) pour l'entreprise

### Cas d'usage acceptables pour localStorage
| Type de données | localStorage OK ? | Remarques |
|-----------|------------------|-------|
| ID de session (référence de token) | ✅ Oui | Référence non sensible uniquement |
| Préférences utilisateur | ✅ Oui | Paramètres non sensibles |
| État de l'interface | ✅ Oui | État d'interface temporaire |
| Tokens d'accès | ❌ NON | Utiliser le backend |
| Refresh tokens | ❌ NON | Utiliser le backend |
| Clés API | ❌ NON | Utiliser le backend |
| Mots de passe | ❌ NON | Ne jamais stocker |

---

## Références

- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [MDN: Web Storage API security considerations](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Stop using JWT for sessions](https://joeprevite.com/stop-using-jwt-for-sessions)

---

*Version du document : 1.0*
*Dernière mise à jour : 2026-02-12*
