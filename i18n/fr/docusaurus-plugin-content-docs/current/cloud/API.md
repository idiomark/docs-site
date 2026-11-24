# Idiomark Cloud - Intégration API

Comment le frontend se connecte aux API backend.

## Architecture

```
┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │
│  (Next.js)      │     │   (Fastify)     │
└─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │     │   PostgreSQL    │
│   (Chrome/FF)   │────▶│   Database      │
└─────────────────┘     └─────────────────┘
```

## Flux d'authentification {#authentication-flow}

### Inscription initiale

```
1. User clicks adapter button
2. Frontend calls /api/v1/auth/adapter-signup
3. Backend generates Ed25519 key pair
4. Private key returned ONCE to frontend
5. User authenticates with OAuth provider
6. Backend stores public key, user ID, provider
7. JWT token issued
```

### Utilisateur revenant

```
1. User clicks adapter button
2. Frontend requests challenge from /api/v1/auth/challenge
3. Backend returns random challenge string
4. Frontend signs challenge with stored private key
5. Frontend sends signature to /api/v1/auth/verify-challenge
6. Backend verifies signature against public key
7. JWT token issued
```

## Endpoints de l'API {#api-endpoints}

### Authentification

| Endpoint | Méthode | Description |
|----------|--------|-------------|
| `/api/v1/auth/adapter-signup` | POST | Créer un compte via OAuth |
| `/api/v1/auth/challenge` | POST | Obtenir un challenge à signer |
| `/api/v1/auth/verify-challenge` | POST | Vérifier le challenge signé |
| `/api/v1/auth/me` | GET | Obtenir les informations de l'utilisateur courant |
| `/api/v1/auth/logout` | POST | Terminer la session |

### Profils

| Endpoint | Méthode | Description |
|----------|--------|-------------|
| `/api/v1/profiles` | GET | Lister les profils de l'utilisateur |
| `/api/v1/profiles` | POST | Créer un nouveau profil |
| `/api/v1/profiles/:id` | GET | Obtenir un profil spécifique |
| `/api/v1/profiles/:id` | PUT | Mettre à jour un profil |
| `/api/v1/profiles/:id` | DELETE | Supprimer un profil |
| `/api/v1/profiles/:id/share` | POST | Générer un jeton de partage |

## Exemples de requêtes/réponses

### Inscription

**Requête :**
```http
POST /api/v1/auth/adapter-signup
Content-Type: application/json

{
  "provider": "github",
  "code": "abc123-oauth-code"
}
```

**Réponse :**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "profile": {
      "id": "user_abc123",
      "identity": {
        "publicKey": "MCowBQYDK2VwAyEA...",
        "privateKey": "MC4CAQAwBQYDK2VwBS..."  // ONLY on signup!
      }
    },
    "isNewUser": true
  }
}
```

### Challenge

**Requête :**
```http
POST /api/v1/auth/challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA..."
}
```

**Réponse :**
```json
{
  "challenge": "idiomark-challenge-1234567890-abc-xyz"
}
```

### Vérification du challenge

**Requête :**
```http
POST /api/v1/auth/verify-challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA...",
  "signature": "signature-base64-string"
}
```

**Réponse :**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

## Gestion des erreurs

Toutes les erreurs suivent ce format :

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

Codes d'erreur courants :

| Code | Description |
|------|-------------|
| `INVALID_PROVIDER` | Fournisseur OAuth non pris en charge |
| `INVALID_CODE` | Code OAuth invalide ou expiré |
| `CHALLENGE_EXPIRED` | Le challenge a expiré |
| `INVALID_SIGNATURE` | La vérification de la signature a échoué |
| `USER_NOT_FOUND` | Clé publique associée à aucun utilisateur |

## Usage du jeton

Incluez le JWT dans l'en-tête Authorization :

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

Le jeton expire au bout de 7 jours. Rafraîchissez-le en vous réauthentifiant via le flux de challenge.
